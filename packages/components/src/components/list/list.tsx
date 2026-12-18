import { debounce } from "es-toolkit";
import { PropertyValues } from "lit";
import { fetchT9nStringsBundle, type SupportedLocale } from "@arcgis/toolkit/intl";
import { getElementLocale } from "@arcgis/toolkit/intl/dom";
import {
  createEvent,
  h,
  JsxNode,
  LitElement,
  method,
  property,
  state,
  ToEvents,
} from "@arcgis/lumina";
import { getRootNode, slotChangeHasAssignedElement, slotChangeHasContent } from "../../utils/dom";
import { createObserver } from "../../utils/observers";
import { InteractionMode, Scale, SelectionMode, SelectionAppearance } from "../types";
import { ItemData } from "../list-item/types";
import {
  expandedAncestors,
  listItemGroupSelector,
  listItemSelector,
  listSelector,
  updateListItemChildren,
} from "../list-item/utils";
import { SLOTS as STACK_SLOTS } from "../stack/resources";
import { NumberingSystem, numberStringFormatter } from "../../utils/locale";
import {
  AddEventDetail,
  MoveEventDetail,
  ReorderEventDetail,
  SortMenuItem,
} from "../sort-handle/types";
import { guid } from "../../utils/guid";
import { useT9n } from "../../controllers/useT9n";
import { useCancelable } from "../../controllers/useCancelable";
import type { ListItem } from "../list-item/list-item";
import type { Filter } from "../filter/filter";
import type { ListItemGroup } from "../list-item-group/list-item-group";
import { CSS_UTILITY, DEBOUNCE } from "../../utils/resources";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { useSortable } from "../../controllers/useSortable";
import { CSS, SLOTS } from "./resources";
import T9nStrings from "./assets/t9n/messages.en.json";
import { ListDisplayMode, ListDragDetail, ListElement } from "./types";
import { styles } from "./list.scss";
import { styles as screenReaderStyles } from "../../styles/component/screen-reader.scss";
import type { SortHandle } from "../sort-handle/sort-handle";
import { isListItem } from "../list-item/resources";
import { toAriaBoolean } from "../../utils/aria";
import { logger } from "../../utils/logger";
import { getAssetPath } from "../../runtime";

declare global {
  interface DeclareElements {
    "calcite-list": List;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-list-background-color": "*";
  }
}

/** @public */
interface ListSlots {
  /**
   * A slot for adding `calcite-list-item` and `calcite-list-item-group` elements.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding content to display when the component has no `calcite-list-item`s.
   *
   * @public
   */
  "empty-content": Node[];
  /**
   * A slot for adding actionable `calcite-action` elements before the filter component.
   *
   * @public
   */
  "filter-actions-start": Node[];
  /**
   * A slot for adding actionable `calcite-action` elements after the filter component.
   *
   * @public
   */
  "filter-actions-end": Node[];
  /**
   * When `filterEnabled` is `true`, a slot for adding content to display when no results are found.
   *
   * @public
   */
  "filter-no-results": Node[];
}

const parentSelector = `${listItemGroupSelector}, ${listItemSelector}`;

/**
 * @public
 * @docGroup List
 */
export class List extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ListSlots;

  //#endregion

  //#region Static Members

  static override styles = [styles, screenReaderStyles];

  //#endregion

  //#region Private Properties

  dragSelector = listItemSelector;

  filterEl?: Filter["el"];

  defaultSlotEl?: HTMLSlotElement;

  private focusableItems: ListItem["el"][] = [];

  handleSelector = "calcite-sort-handle";

  private lastSelectedInfo?: {
    selectedItem: ListItem["el"];
    selected: boolean;
  };

  private listItems: ListItem["el"][] = [];

  private listItemGroups: ListItemGroup["el"][] = [];

  private itemLocaleMessages = new Map<
    SupportedLocale,
    { path: string; bundle: typeof T9nStrings; messages: typeof T9nStrings }
  >();

  private globalDragActive = false;

  private listItemsUpdatePending = false;

  private pendingItemLocaleBundles = new Map<string, Promise<typeof T9nStrings>>();

  mutationObserver = createObserver("mutation", (records) => {
    if (records.some((record) => record.type === "childList")) {
      if (this.globalDragActive) {
        this.listItemsUpdatePending = true;
      } else {
        this.willPerformFilter = true;
        this.updateListItemsDebounced();
      }
    }

    if (this.messages._loading) {
      return;
    }

    const affectedItems = new Set<ListItem["el"]>();
    for (const record of records) {
      if (record.type !== "childList") {
        continue;
      }
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) {
          continue;
        }
        const element = node as Element;
        if (isListItem(element) && element.closest(listSelector) === this.el) {
          affectedItems.add(element);
        }
        for (const item of element.querySelectorAll(listItemSelector)) {
          if (item.closest(listSelector) === this.el) {
            affectedItems.add(item);
          }
        }
      }
    }

    const languageTargets = new Set(
      records
        .filter((record) => record.type === "attributes")
        .map((record) => record.target as Element),
    );
    for (const target of languageTargets) {
      if (
        target === this.el ||
        !this.el.contains(target) ||
        target.closest(listSelector) !== this.el
      ) {
        continue;
      }

      const items = target.querySelectorAll(listItemSelector);
      if (isListItem(target)) {
        affectedItems.add(target);
      }
      for (const item of items) {
        const closestLanguage = item.closest("[lang]");
        if (
          item.closest(listSelector) === this.el &&
          (closestLanguage === target || !closestLanguage || !target.contains(closestLanguage))
        ) {
          affectedItems.add(item);
        }
      }
    }

    affectedItems.forEach((item) => this.updateItemMessages(item));
  });

  private parentListEl?: List["el"];

  private propagatedMessages?: typeof this.messages;

  private cancelable = useCancelable<this>()(this);

  private sortable = useSortable<this>()(this);

  private updateListItemsDebounced = debounce(this.updateListItems, DEBOUNCE.nextTick);

  private visibleItems: ListItem["el"][] = [];

  /** TODO: [MIGRATION] this flag was used to work around an issue with debounce using the last args passed when invoking the debounced fn, causing events to not emit */
  private willFilterEmit: boolean = false;

  /** TODO: [MIGRATION] this flag was used to work around an issue with debounce using the last args passed when invoking the debounced fn, causing events to not emit */
  private willPerformFilter: boolean = false;

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  private focusSetter = useFocusable<this>()(this).setFocus;

  get hasActiveFilter(): boolean {
    return !!(
      this.filterEnabled &&
      this.filterText &&
      this.filteredItems.length !== this.visibleItems.length
    );
  }

  get showEmptyContentContainer(): boolean {
    return !this.hasContent && this.hasEmptyContent;
  }

  get showNoResultsContainer(): boolean {
    return !!(
      this.filterEnabled &&
      this.filterText &&
      this.hasFilterNoResults &&
      this.visibleItems.length &&
      !this.filteredItems.length
    );
  }

  private interactiveContainer = useInteractive(this);

  private get effectiveFilterProps(): string[] {
    if (!this.filterProps) {
      return ["description", "label", "metadata", "heading"];
    }

    return this.filterProps.filter((prop) => prop !== "el");
  }

  private filterRowResizeObserver = createObserver("resize", () => this.updateFilterRowHeight());

  private setFilterContainerEl = (el: HTMLDivElement): void => {
    this.filterContainerEl = el;
    this.observeFilterRow();
  };

  private filterContainerEl?: HTMLDivElement;

  //#endregion

  //#region State Properties

  @state() assistiveText?: string;

  @state() dataForFilter: ItemData[] = [];

  @state() hasFilterActionsEnd = false;

  @state() hasFilterActionsStart = false;

  @state() hasFilterNoResults = false;

  @state() sortHandleMenuItems: SortMenuItem[] = [];

  @state() hasContent = false;

  @state() hasEmptyContent = false;

  @state() filterRowHeight = 0;

  //#endregion

  //#region Public Properties

  /**
   * When provided, the method will be called to determine whether the element can be moved from the component.
   *
   * @public
   */
  @property() canPull?: (detail: ListDragDetail) => boolean | "clone";

  /**
   * When provided, the method will be called to determine whether the element can be added from another `calcite-list`.
   *
   * @public
   */
  @property() canPut?: (detail: ListDragDetail) => boolean;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * When `true`, `calcite-list-item`s are sortable via a draggable button.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) dragEnabled = false;

  /**
   * When `true`, an input appears at the top of the component that can be used by end users to filter `calcite-list-item`s.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) filterEnabled = false;

  /**
   * Specifies a function to control the filtering of `calcite-list-item`s.
   *
   * The function is called for each `calcite-list-item` and should return `true` to show the item or `false` to hide it.
   *
   * @public
   * @example
   * ```ts
   * myList.filterPredicate = (myListItem) => {
   *   // Returns `true` to show the `calcite-list-item` if some condition is met
   *   return myListItem.label.includes("someValue");
   * };
   * ```
   */
  @property() filterPredicate?: (item: ListItem["el"]) => boolean;

  /**
   * Specifies an accessible name for the filter input field.
   *
   * @public
   */
  @property({ reflect: true }) filterLabel?: string;

  /**
   * Specifies placeholder text for the component's filter input field.
   *
   * @public
   */
  @property({ reflect: true }) filterPlaceholder?: string;

  /**
   * Specifies the properties to match against when filtering. If not set, all properties will be matched (`description`, `label`, `metadata`, and the `calcite-list-item-group`'s `heading`).
   *
   * @public
   */
  @property() filterProps?: string[];

  /**
   * Text for the component's filter input field.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) filterText: string = "";

  /**
   * The currently filtered `calcite-list-item` data.
   *
   * @public
   * @readonly
   */
  @property({ useDefault: true }) filteredData: ItemData[] = [];

  /**
   * The currently filtered `calcite-list-item`s.
   *
   * @public
   * @readonly
   */
  @property({ useDefault: true }) filteredItems: ListItem["el"][] = [];

  /**
   * Specifies the component's group identifier.
   *
   * To drag elements from one `calcite-list` into another, both must have the same group value.
   *
   * @public
   */
  @property({ reflect: true }) group?: string;

  /**
   * Specifies the interaction mode of the component.
   *
   * - `"interactive"` allows interaction styling and pointer changes on hover.
   * - `"static"` does not allow interaction styling and pointer changes on hover. Should only be used when `selectionMode` is `"none"`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) interactionMode: InteractionMode = "interactive";

  /**
   * @public
   * @copyDoc
   * @required
   */
  @property() label!: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) loading = false;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * Specifies the nesting behavior of `calcite-list-item`s.
   *
   * - `"flat"` displays `calcite-list-item`s in a uniform list.
   * - `"nested"` displays `calcite-list-item`s under their parent element.
   *
   *  The parent component's behavior should follow throughout its child elements.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) displayMode: ListDisplayMode = "flat";

  /**
   * @public
   * @copyDoc
   */
  @property() numberingSystem?: NumberingSystem;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * The currently selected items.
   *
   * @public
   * @readonly
   */
  @property({ useDefault: true }) selectedItems: ListItem["el"][] = [];

  /**
   * Specifies the component's selection appearance.
   *
   * - `"icon"` displays a checkmark or dot.
   * - `"highlight"` displays background highlight.
   * - `"border"` displays a border. [Deprecated] in v5.0.0, removal target v7.0.0 - use `"highlight"` instead.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionAppearance: Extract<
    "icon" | "border" | "highlight",
    SelectionAppearance
  > = "icon";

  /**
   * Specifies the selection mode of the component.
   *
   * - `"multiple"` allows any number of selections.
   * - `"single"` allows only one selection.
   * - `"single-persist"` allows one selection and prevents de-selection.
   * - `"none"` does not allow any selections.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionMode: Extract<
    "none" | "multiple" | "single" | "single-persist",
    SelectionMode
  > = "none";

  /**
   * When `true`, and a `group` is defined, `calcite-list-item`s are no longer sortable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) sortDisabled = false;

  //#endregion

  //#region Public Methods

  /**
   * Emits the `calciteListOrderChange` event.
   */
  @method()
  emitOrderChangeEvent(detail: ListDragDetail): void {
    this.calciteListOrderChange.emit(detail);
  }

  /**
   * Sets focus on the component's first focusable element.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(
      () =>
        this.filterEnabled
          ? this.filterEl
          : this.focusableItems.find((listItem) => listItem.active),
      options,
    );
  }

  //#endregion

  //#region Events

  /**
   * Fires when the default slot has changes in order to notify parent lists.
   */
  calciteInternalListDefaultSlotChange = createEvent({ cancelable: false });

  /**
   * Fires when the component's selected items have changed.
   *
   * @public
   */
  calciteListChange = createEvent({ cancelable: false });

  /**
   * Fires when the component's dragging has ended.
   *
   * @public
   */
  calciteListDragEnd = createEvent<ListDragDetail>({ cancelable: false });

  /**
   * Fires when the component's dragging has started.
   *
   * @public
   */
  calciteListDragStart = createEvent<ListDragDetail>({ cancelable: false });

  /**
   * Fires when the component's filter has changed.
   *
   * @public
   */
  calciteListFilter = createEvent({ cancelable: false });

  /**
   * Fires when the component's item order changes.
   *
   * @public
   */
  calciteListOrderChange = createEvent<ListDragDetail>({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("calciteInternalListItemToggle", this.handleCalciteListItemToggle);
    this.listen("calciteInternalFocusPreviousItem", this.handleCalciteInternalFocusPreviousItem);
    this.listen("calciteInternalListItemActive", this.handleCalciteInternalListItemActive);
    this.listen("calciteListItemSelect", this.handleCalciteListItemSelect);
    this.listen(
      "calciteInternalAssistiveTextChange",
      this.handleCalciteInternalAssistiveTextChange,
    );
    this.listen("calciteListItemSortHandleBeforeOpen", this.updateListItemsDebounced);
    this.listen<ToEvents<SortHandle>["calciteSortHandleReorder"]>(
      "calciteSortHandleReorder",
      this.handleSortReorder,
    );
    this.listen<ToEvents<SortHandle>["calciteSortHandleMove"]>(
      "calciteSortHandleMove",
      this.handleSortMove,
    );
    this.listen<ToEvents<SortHandle>["calciteSortHandleAdd"]>(
      "calciteSortHandleAdd",
      this.handleSortAdd,
    );
    this.listen("calciteInternalListItemSelect", this.handleCalciteInternalListItemSelect);
    this.listen<ToEvents<ListItem>["calciteInternalListItemSelectMultiple"]>(
      "calciteInternalListItemSelectMultiple",
      this.handleCalciteInternalListItemSelectMultiple,
    );
    this.listen("calciteInternalListItemChange", this.handleCalciteInternalListItemChange);
    this.listen(
      "calciteInternalListItemGroupDefaultSlotChange",
      this.handleCalciteInternalListItemGroupDefaultSlotChange,
    );
    this.listen("calciteInternalListItemGroupChange", this.handleCalciteInternalListItemChange);
  }

  override connectedCallback(): void {
    this.connectObserver();
    this.willPerformFilter = true;
    this.updateListItemsDebounced();
    this.setUpSorting();
    this.setParentList();
    this.setListItemGroups();
    this.cancelable.add(this.updateListItemsDebounced);
    if (this.hasUpdated) {
      this.updateAllItemMessages();
    }
  }

  async load(): Promise<void> {
    this.handleInteractionModeWarning();
  }

  /**
   * TODO: [MIGRATION] Consider inlining some of the watch functions called inside of this method to reduce boilerplate code
   *
   * @param changes
   */
  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (changes.has("filterText") || changes.has("filterProps") || changes.has("filterPredicate")) {
      this.performFilter();
    }

    if (
      (changes.has("filterEnabled") && (this.hasUpdated || this.filterEnabled !== false)) ||
      changes.has("group") ||
      (changes.has("sortDisabled") && (this.hasUpdated || this.sortDisabled !== false)) ||
      (changes.has("dragEnabled") && (this.hasUpdated || this.dragEnabled !== false)) ||
      (changes.has("selectionMode") && (this.hasUpdated || this.selectionMode !== "none")) ||
      (changes.has("selectionAppearance") &&
        (this.hasUpdated || this.selectionAppearance !== "icon")) ||
      (changes.has("displayMode") && this.hasUpdated) ||
      (changes.has("scale") && this.hasUpdated) ||
      (changes.has("canPull") && this.hasUpdated) ||
      (changes.has("canPut") && this.hasUpdated) ||
      (changes.has("filterPredicate") && this.hasUpdated)
    ) {
      this.handleListItemChange();
    }
  }

  override updated(): void {
    if (this.messages._loading || this.messages === this.propagatedMessages) {
      return;
    }

    this.propagatedMessages = this.messages;
    this.updateAllItemMessages();
  }

  override disconnectedCallback(): void {
    this.globalDragActive = false;
    this.listItemsUpdatePending = false;
    this.disconnectObserver();
    this.unobserveFilterRow();
  }

  //#endregion

  //#region Private Methods

  private updateAllItemMessages(): void {
    if (this.messages._loading) {
      return;
    }

    for (const item of this.el.querySelectorAll(listItemSelector)) {
      if (item.closest(listSelector) === this.el) {
        this.updateItemMessages(item);
      }
    }
  }

  private updateItemTreeMessages(item: ListItem["el"]): void {
    if (this.messages._loading) {
      return;
    }

    this.updateItemMessages(item);
    for (const descendant of item.querySelectorAll(listItemSelector)) {
      if (descendant.closest(listSelector) === this.el) {
        this.updateItemMessages(descendant);
      }
    }
  }

  private updateItemMessages(item: ListItem["el"]): void {
    const { t9nLocale } = getElementLocale(item);
    if (t9nLocale === this.messages._t9nLocale) {
      if (item.messages !== this.messages) {
        item.messages = this.messages;
      }
      return;
    }

    const cached = this.itemLocaleMessages.get(t9nLocale);
    if (
      cached?.path === getAssetPath("./assets/list/t9n") &&
      item.messages === cached.messages &&
      cached.messages.close === (this.messageOverrides?.close ?? cached.bundle.close) &&
      cached.messages.collapse === (this.messageOverrides?.collapse ?? cached.bundle.collapse) &&
      cached.messages.expand === (this.messageOverrides?.expand ?? cached.bundle.expand)
    ) {
      return;
    }

    void this.updateItemLocaleMessages(item, t9nLocale);
  }

  private async updateItemLocaleMessages(
    item: ListItem["el"],
    t9nLocale: SupportedLocale,
  ): Promise<void> {
    const path = getAssetPath("./assets/list/t9n");
    const key = `${path}/messages.${t9nLocale}.json`;
    const cachedEntry = this.itemLocaleMessages.get(t9nLocale);
    let pending =
      cachedEntry?.path === path
        ? Promise.resolve(cachedEntry.bundle)
        : this.pendingItemLocaleBundles.get(key);
    if (!pending) {
      pending = fetchT9nStringsBundle<typeof T9nStrings>(t9nLocale, path, "messages.");
      this.pendingItemLocaleBundles.set(key, pending);
      void pending.then(
        () => this.pendingItemLocaleBundles.delete(key),
        () => this.pendingItemLocaleBundles.delete(key),
      );
    }
    const messages = await pending;
    if (typeof item.componentOnReady !== "function") {
      await customElements.whenDefined(listItemSelector);
    }
    if (!item.isConnected || item.closest(listSelector) !== this.el) {
      return;
    }

    await item.componentOnReady();
    if (
      !item.isConnected ||
      item.closest(listSelector) !== this.el ||
      getElementLocale(item).t9nLocale !== t9nLocale ||
      this.messages._loading
    ) {
      return;
    }

    if (t9nLocale === this.messages._t9nLocale) {
      item.messages = this.messages;
      return;
    }

    if (path !== getAssetPath("./assets/list/t9n")) {
      this.updateItemMessages(item);
      return;
    }

    const close = this.messageOverrides?.close ?? messages.close;
    const collapse = this.messageOverrides?.collapse ?? messages.collapse;
    const expand = this.messageOverrides?.expand ?? messages.expand;
    const cached = this.itemLocaleMessages.get(t9nLocale);

    if (
      cached?.path === path &&
      cached.bundle === messages &&
      cached.messages.close === close &&
      cached.messages.collapse === collapse &&
      cached.messages.expand === expand
    ) {
      item.messages = cached.messages;
    } else {
      const resolved = { ...messages, close, collapse, expand };
      this.itemLocaleMessages.set(t9nLocale, { path, bundle: messages, messages: resolved });
      item.messages = resolved;
    }
  }

  private updateListItems(): void {
    if (this.globalDragActive) {
      this.listItemsUpdatePending = true;
      return;
    }

    this.updateFilterRowHeight();
    this.updateGroupItems();

    const {
      selectionAppearance,
      selectionMode,
      interactionMode,
      dragEnabled,
      el,
      filterEl,
      displayMode,
      scale,
      sortDisabled,
      sortHandleMenuItems,
    } = this;

    const items = Array.from(this.el.querySelectorAll(listItemSelector));
    const fromEl = el;
    const fromElItems = Array.from(fromEl.children).filter(isListItem);

    items.forEach((item) => {
      if (item.closest(listSelector) === el) {
        item.scale = scale;
        item.selectionAppearance = selectionAppearance;
        item.selectionMode = selectionMode;
        item.interactionMode = interactionMode;

        item.moveToItems = sortHandleMenuItems.filter((moveToItem) =>
          this.validateSortMenuItem({
            type: "move",
            fromEl,
            toEl: moveToItem.element as List["el"],
            dragEl: item,
            newIndex: 0,
            oldIndex: fromElItems.indexOf(item),
          }),
        );

        item.addToItems = this.sortHandleMenuItems.filter((moveToItem) =>
          this.validateSortMenuItem({
            type: "add",
            fromEl,
            toEl: moveToItem.element as List["el"],
            dragEl: item,
            newIndex: 0,
            oldIndex: fromElItems.indexOf(item),
          }),
        );

        item.dragHandle = dragEnabled;
        item.displayMode = displayMode;
        item.sortDisabled = sortDisabled;
      }
    });

    if (this.parentListEl) {
      this.setUpSorting();
      return;
    }

    this.listItems = items;
    if (this.filterEnabled && this.willPerformFilter) {
      this.willPerformFilter = false;
      this.dataForFilter = this.getItemData();

      if (filterEl) {
        filterEl.items = this.dataForFilter;
        this.filterAndUpdateData();
      }
    }
    this.visibleItems = this.listItems.filter((item) => !item.closed && !item.hidden);
    this.updateFilteredItems();
    this.borderItems();
    this.focusableItems = this.filteredItems.filter((item) => !item.disabled);
    this.setActiveListItem();
    this.updateSelectedItems();
    this.setUpSorting();
  }

  private unobserveFilterRow(): void {
    this.filterRowResizeObserver?.disconnect();
  }

  private observeFilterRow(): void {
    this.unobserveFilterRow();

    const filterRowEl = this.filterContainerEl;

    if (filterRowEl) {
      this.filterRowResizeObserver?.observe(filterRowEl);
    }
  }

  private updateFilterRowHeight(): void {
    this.filterRowHeight = this.filterContainerEl?.clientHeight ?? 0;
  }

  private handleListItemChange(): void {
    this.willPerformFilter = true;
    this.updateListItemsDebounced();
  }

  private handleCalciteListItemToggle(event: CustomEvent): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();
    this.borderItems();
  }

  private handleCalciteInternalFocusPreviousItem(event: CustomEvent): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();

    const { focusableItems } = this;
    const currentIndex = focusableItems.findIndex((listItem) => listItem.active);

    const prevIndex = currentIndex - 1;

    if (focusableItems[prevIndex]) {
      this.focusRow(focusableItems[prevIndex]);
    }
  }

  private handleCalciteInternalListItemActive(event: CustomEvent): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();
    const target = event.target as ListItem["el"];
    const { listItems } = this;

    listItems.forEach((listItem) => {
      listItem.active = listItem === target;
    });
  }

  private handleCalciteListItemSelect(): void {
    if (this.parentListEl) {
      return;
    }

    this.updateSelectedItems(true);
  }

  private handleCalciteInternalAssistiveTextChange(event: CustomEvent): void {
    this.assistiveText = event.detail.message;
    event.stopPropagation();
  }

  private handleSortReorder(event: CustomEvent<ReorderEventDetail>): void {
    if (this.parentListEl || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    this.handleReorder(event);
  }

  private handleSortAdd(event: CustomEvent<AddEventDetail>): void {
    if (this.parentListEl || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    this.handleAdd(event);
  }

  private handleSortMove(event: CustomEvent<MoveEventDetail>): void {
    if (this.parentListEl || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    this.handleMove(event);
  }

  private handleCalciteInternalListItemSelect(event: CustomEvent): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();
    const target = event.target as ListItem["el"];
    const { listItems, selectionMode } = this;

    if (target.selected && (selectionMode === "single" || selectionMode === "single-persist")) {
      listItems.forEach((listItem) => (listItem.selected = listItem === target));
    }

    this.updateSelectedItems();
  }

  private handleCalciteInternalListItemSelectMultiple(
    event: CustomEvent<{
      selectMultiple: boolean;
    }>,
  ): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();
    const { target, detail } = event;
    const { focusableItems, lastSelectedInfo } = this;
    const selectedItem = target as ListItem["el"];

    if (detail.selectMultiple && !!lastSelectedInfo) {
      const currentIndex = focusableItems.indexOf(selectedItem);
      const lastSelectedIndex = focusableItems.indexOf(lastSelectedInfo.selectedItem);
      const startIndex = Math.min(lastSelectedIndex, currentIndex);
      const endIndex = Math.max(lastSelectedIndex, currentIndex);

      focusableItems
        .slice(startIndex, endIndex + 1)
        .forEach((item) => (item.selected = lastSelectedInfo.selected));
    } else {
      this.lastSelectedInfo = { selectedItem, selected: selectedItem.selected };
    }
  }

  private handleCalciteInternalListItemChange(event: CustomEvent): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();
    this.handleListItemChange();
  }

  private handleCalciteInternalListItemGroupDefaultSlotChange(event: CustomEvent): void {
    if (this.parentListEl) {
      return;
    }

    event.stopPropagation();
    this.handleListItemChange();
  }

  private connectObserver(): void {
    this.mutationObserver?.observe(this.el, {
      attributes: true,
      attributeFilter: ["lang"],
      childList: true,
      subtree: true,
    });
  }

  private disconnectObserver(): void {
    this.mutationObserver?.disconnect();
  }

  private setUpSorting(): void {
    const { dragEnabled, defaultSlotEl } = this;

    if (dragEnabled && defaultSlotEl) {
      updateListItemChildren(defaultSlotEl);
    }

    this.sortable.reset();
  }

  onGlobalDragStart(): void {
    this.globalDragActive = true;
    this.connectObserver();
  }

  onGlobalDragEnd(): void {
    this.globalDragActive = false;
    this.connectObserver();
    this.updateAllItemMessages();
    if (this.listItemsUpdatePending) {
      this.listItemsUpdatePending = false;
      this.willPerformFilter = true;
      this.updateListItemsDebounced();
    }
  }

  onDragEnd(detail: ListDragDetail): void {
    this.calciteListDragEnd.emit(detail);
  }

  onDragStart(detail: ListDragDetail): void {
    detail.dragEl.sortHandleOpen = false;
    this.calciteListDragStart.emit(detail);
  }

  onDragSort(detail: ListDragDetail): void {
    this.setParentList();
    this.updateListItemsDebounced();

    this.calciteListOrderChange.emit(detail);
  }

  private setParentList(): void {
    this.parentListEl = this.el.parentElement?.closest(listSelector) || undefined;
  }

  private handleDefaultSlotChange(event: Event): void {
    if (this.parentListEl) {
      this.calciteInternalListDefaultSlotChange.emit();
    }
    this.hasContent = slotChangeHasContent(event);
  }

  private handleEmptyContentSlotChange(event: Event): void {
    this.hasEmptyContent = slotChangeHasContent(event);
  }

  private setListItemGroups(): void {
    this.listItemGroups = Array.from(this.el.querySelectorAll(listItemGroupSelector));
  }

  private handleFilterActionsStartSlotChange(event: Event): void {
    this.hasFilterActionsStart = slotChangeHasAssignedElement(event);
  }

  private handleFilterActionsEndSlotChange(event: Event): void {
    this.hasFilterActionsEnd = slotChangeHasAssignedElement(event);
  }

  private handleFilterNoResultsSlotChange(event: Event): void {
    this.hasFilterNoResults = slotChangeHasAssignedElement(event);
  }

  private setActiveListItem(): void {
    const { focusableItems } = this;

    if (!focusableItems.some((item) => item.active)) {
      if (focusableItems[0]) {
        focusableItems[0].active = true;
      }
    }
  }

  private async updateSelectedItems(emit = false): Promise<void> {
    await this.updateComplete;

    this.selectedItems = this.visibleItems.filter((item) => item.selected);
    if (emit) {
      this.calciteListChange.emit();
    }
  }

  private filterElements({
    el,
    filteredItems,
    visibleParents,
  }: {
    el: ListElement;
    filteredItems: ListItem["el"][];
    visibleParents: WeakSet<ListElement>;
  }): void {
    const filterHidden = !visibleParents.has(el) && !filteredItems.includes(el as ListItem["el"]);

    el.filterHidden = filterHidden;

    const closestParent = el.parentElement!.closest<ListElement>(parentSelector);

    if (!closestParent) {
      return;
    }

    if (!filterHidden) {
      visibleParents.add(closestParent);
    }

    this.filterElements({
      el: closestParent,
      filteredItems,
      visibleParents,
    });
  }

  private allParentListItemsExpanded(item: ListItem["el"]): boolean {
    const parentItem = item.parentElement?.closest(listItemSelector);

    if (!parentItem) {
      return true;
    } else if (!parentItem.expanded) {
      return false;
    }

    return this.allParentListItemsExpanded(parentItem);
  }

  private borderItems(): void {
    const visibleItems = this.visibleItems.filter(
      (item) => !item.filterHidden && this.allParentListItemsExpanded(item),
    );

    visibleItems.forEach(
      (item) => (item.bordered = item !== visibleItems[visibleItems.length - 1]),
    );
  }

  private updateFilteredItems(): void {
    const { visibleItems, filteredData, filterText, filterPredicate } = this;

    const lastDescendantItems = visibleItems?.filter((listItem) =>
      visibleItems.every((li) => li === listItem || !listItem.contains(li)),
    );

    const filteredItems = filterPredicate
      ? visibleItems.filter(filterPredicate)
      : !filterText
        ? visibleItems || []
        : filteredData.map((item) => item.el);

    const visibleParents = new WeakSet<HTMLElement>();

    lastDescendantItems.forEach((listItem) =>
      this.filterElements({ el: listItem, filteredItems, visibleParents }),
    );

    this.filteredItems = filteredItems;

    if (this.willFilterEmit) {
      this.willFilterEmit = false;
      this.calciteListFilter.emit();
    }
  }

  private updateFilteredData(): void {
    const { filterEl } = this;

    if (!filterEl) {
      return;
    }

    if (filterEl.filteredItems) {
      this.filteredData = filterEl.filteredItems as ItemData[];
    }

    this.updateListItemsDebounced();
  }

  private async filterAndUpdateData(): Promise<void> {
    // Keep in-progress user input as source-of-truth during rapid item updates.
    const filterValue = this.filterEl?.value ?? this.filterText;
    await this.filterEl?.filter(filterValue);
    this.updateFilteredData();
  }

  private performFilter(): void {
    const { filterEl, filterText, effectiveFilterProps } = this;

    if (!filterEl) {
      return;
    }

    filterEl.value = filterText;
    filterEl.filterProps = effectiveFilterProps;
    this.filterAndUpdateData();
  }

  private setDefaultSlotEl(el: HTMLSlotElement): void {
    this.defaultSlotEl = el;
  }

  private setFilterEl(el: Filter["el"]): void {
    this.filterEl = el;
    this.performFilter();
  }

  private handleFilterChange(event: CustomEvent): void {
    event.stopPropagation();
    const { value } = event.currentTarget as Filter["el"];
    this.filterText = value;
    this.willFilterEmit = true;
    this.updateFilteredData();
  }

  private getItemData(): ItemData[] {
    return this.listItems.map((item) => ({
      label: item.label,
      description: item.description,
      metadata: item.metadata,
      heading: this.getGroupHeading(item),
      el: item,
    }));
  }

  private getGroupHeading(item: ListItem["el"]): string[] {
    return this.listItemGroups
      .filter((group) => group.contains(item) && group.heading)
      .map((group) => group.heading!);
  }

  private updateGroupItems(): void {
    const { el, group, scale } = this;

    const rootNode = getRootNode(el);

    const lists = group
      ? Array.from(
          rootNode.querySelectorAll<List["el"]>(`${listSelector}[group="${group}"]`),
        ).filter((list) => !list.disabled && list.dragEnabled)
      : [];

    this.sortHandleMenuItems = lists.map((element) => ({
      element,
      label: element.label ?? element.id,
      id: guid(),
    }));

    const groupItems = Array.from(this.el.querySelectorAll(listItemGroupSelector));

    groupItems.forEach((item) => {
      item.scale = scale;
    });
  }

  private focusRow(focusEl: ListItem["el"]): void {
    const { focusableItems } = this;

    if (!focusEl) {
      return;
    }

    focusableItems.forEach((listItem) => (listItem.active = listItem === focusEl));

    focusEl.setFocus();
  }

  private isNavigable(listItem: ListItem["el"]): boolean {
    const parentListItemEl = listItem.parentElement?.closest(listItemSelector);

    if (!parentListItemEl) {
      return true;
    }

    return parentListItemEl.expanded && this.isNavigable(parentListItemEl);
  }

  private handleListKeydown(event: KeyboardEvent): void {
    if (event.defaultPrevented || !!this.parentListEl) {
      return;
    }

    const { key } = event;
    const navigableItems = this.focusableItems.filter((listItem) => this.isNavigable(listItem));
    const currentIndex = navigableItems.findIndex((listItem) => listItem.active);

    if (key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = event.target === this.filterEl ? 0 : currentIndex + 1;

      if (navigableItems[nextIndex]) {
        this.focusRow(navigableItems[nextIndex]);
      }
    } else if (key === "ArrowUp") {
      event.preventDefault();

      if (currentIndex === 0 && this.filterEnabled) {
        this.filterEl!.setFocus();
        return;
      }

      const prevIndex = currentIndex - 1;

      if (navigableItems[prevIndex]) {
        this.focusRow(navigableItems[prevIndex]);
      }
    } else if (key === "Home") {
      event.preventDefault();
      const homeItem = navigableItems[0];

      if (homeItem) {
        this.focusRow(homeItem);
      }
    } else if (key === "End") {
      event.preventDefault();
      const endItem = navigableItems[navigableItems.length - 1];

      if (endItem) {
        this.focusRow(endItem);
      }
    }
  }

  private handleInteractionModeWarning(): void {
    if (
      this.interactionMode === "static" &&
      this.selectionMode !== "none" &&
      this.selectionAppearance === "border"
    ) {
      logger.warn(`selection-appearance="border" requires interaction-mode="interactive"`);
    }
  }

  private validateSortMenuItem({
    fromEl,
    toEl,
    dragEl,
    newIndex,
    oldIndex,
    type,
  }: {
    fromEl?: List["el"];
    toEl?: List["el"];
    dragEl: ListItem["el"];
    newIndex: number;
    oldIndex: number;
    type: "move" | "add";
  }): boolean {
    if (!fromEl || !toEl || toEl === fromEl || dragEl.contains(toEl)) {
      return false;
    }

    const canPull =
      fromEl.canPull?.({
        toEl,
        fromEl,
        dragEl,
        newIndex,
        oldIndex,
      }) ?? true;

    const canPut =
      toEl.canPut?.({
        toEl,
        fromEl,
        dragEl,
        newIndex,
        oldIndex,
      }) ?? true;

    return (type === "add" ? canPull === "clone" : canPull === true) && canPut;
  }

  private handleAdd(event: CustomEvent<AddEventDetail>): void {
    const { addTo } = event.detail;

    const dragEl = event.target as ListItem["el"];
    const fromEl = dragEl?.parentElement as List["el"];
    const toEl = addTo.element as List["el"];
    const fromElItems = Array.from(fromEl.children).filter(isListItem);
    const oldIndex = fromElItems.indexOf(dragEl);
    const newIndex = 0;

    if (
      !this.validateSortMenuItem({
        type: "add",
        fromEl,
        toEl,
        dragEl,
        newIndex,
        oldIndex,
      })
    ) {
      return;
    }

    dragEl.sortHandleOpen = false;

    this.disconnectObserver();

    const newEl = dragEl.cloneNode() as ListItem["el"];
    toEl.prepend(newEl);
    expandedAncestors(dragEl);
    this.updateListItemsDebounced();
    this.connectObserver();
    if (toEl === this.el) {
      this.updateItemTreeMessages(newEl);
    }

    const eventDetail = {
      dragEl,
      fromEl,
      toEl,
      newIndex,
      oldIndex,
    };

    this.calciteListOrderChange.emit(eventDetail);
    toEl.emitOrderChangeEvent(eventDetail);
  }

  private handleMove(event: CustomEvent<MoveEventDetail>): void {
    const { moveTo } = event.detail;

    const dragEl = event.target as ListItem["el"];
    const fromEl = dragEl?.parentElement as List["el"];
    const toEl = moveTo.element as List["el"];
    const fromElItems = Array.from(fromEl.children).filter(isListItem);
    const oldIndex = fromElItems.indexOf(dragEl);
    const newIndex = 0;

    if (
      !this.validateSortMenuItem({
        type: "move",
        fromEl,
        toEl,
        dragEl,
        newIndex,
        oldIndex,
      })
    ) {
      return;
    }

    dragEl.sortHandleOpen = false;

    this.disconnectObserver();

    toEl.prepend(dragEl);
    expandedAncestors(dragEl);
    this.updateListItemsDebounced();
    this.connectObserver();
    if (toEl === this.el) {
      this.updateItemTreeMessages(dragEl);
    }

    const eventDetail = {
      dragEl,
      fromEl,
      toEl,
      newIndex,
      oldIndex,
    };

    this.calciteListOrderChange.emit(eventDetail);
    toEl.emitOrderChangeEvent(eventDetail);
  }

  private handleReorder(event: CustomEvent<ReorderEventDetail>): void {
    const { reorder } = event.detail;

    const dragEl = event.target as ListItem["el"];
    const parentEl = dragEl?.parentElement as List["el"];

    if (!parentEl) {
      return;
    }

    dragEl.sortHandleOpen = false;

    const sameParentItems = Array.from(parentEl.children).filter(isListItem);

    const lastIndex = sameParentItems.length - 1;
    const oldIndex = sameParentItems.indexOf(dragEl);
    let newIndex: number = oldIndex;

    switch (reorder) {
      case "top":
        newIndex = 0;
        break;
      case "bottom":
        newIndex = lastIndex;
        break;
      case "up":
        newIndex = oldIndex === 0 ? 0 : oldIndex - 1;
        break;
      case "down":
        newIndex = oldIndex === lastIndex ? lastIndex : oldIndex + 1;
        break;
    }

    this.disconnectObserver();

    const referenceEl =
      reorder === "up" || reorder === "top"
        ? sameParentItems[newIndex]
        : sameParentItems[newIndex].nextSibling;

    parentEl.insertBefore(dragEl, referenceEl);

    this.updateListItemsDebounced();
    this.connectObserver();

    this.calciteListOrderChange.emit({
      dragEl,
      fromEl: parentEl,
      toEl: parentEl,
      newIndex,
      oldIndex,
    });
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const {
      loading,
      label,
      disabled,
      dataForFilter,
      filterEnabled,
      filterPlaceholder,
      filterLabel,
      hasFilterActionsStart,
      hasFilterActionsEnd,
      effectiveFilterProps,
    } = this;
    return (
      <this.interactiveContainer disabled={this.disabled}>
        <div
          class={{
            [CSS.container]: true,
            [CSS.containerHeight]: this.listItems.length < 1 && loading,
          }}
          style={{
            ["--calcite-internal-filter-enabled-offset"]: `${this.filterRowHeight}px`,
          }}
        >
          {this.dragEnabled ? (
            <span ariaLive="assertive" class={CSS_UTILITY.screenReaderText}>
              {this.assistiveText}
            </span>
          ) : null}
          {this.renderItemAriaLive()}
          <div
            ariaBusy={toAriaBoolean(loading, undefined)}
            ariaLabel={label || ""}
            class={CSS.table}
            onKeyDown={this.handleListKeydown}
            role="treegrid"
          >
            {filterEnabled || hasFilterActionsStart || hasFilterActionsEnd ? (
              <div class={CSS.sticky} ref={this.setFilterContainerEl} role="rowgroup">
                <div role="row">
                  <div role="columnheader">
                    <calcite-stack class={CSS.stack}>
                      <slot
                        name={SLOTS.filterActionsStart}
                        onSlotChange={this.handleFilterActionsStartSlotChange}
                        slot={STACK_SLOTS.actionsStart}
                      />
                      <calcite-filter
                        ariaLabel={filterPlaceholder}
                        disabled={disabled}
                        filterProps={effectiveFilterProps}
                        items={dataForFilter}
                        label={filterLabel}
                        oncalciteFilterChange={this.handleFilterChange}
                        placeholder={filterPlaceholder}
                        ref={this.setFilterEl}
                        scale={this.scale}
                      />
                      <slot
                        name={SLOTS.filterActionsEnd}
                        onSlotChange={this.handleFilterActionsEndSlotChange}
                        slot={STACK_SLOTS.actionsEnd}
                      />
                    </calcite-stack>
                  </div>
                </div>
              </div>
            ) : null}
            <div class={CSS.tableContainer} role="rowgroup">
              <div hidden={!this.showEmptyContentContainer}>
                <slot name={SLOTS.emptyContent} onSlotChange={this.handleEmptyContentSlotChange} />
              </div>
              <slot onSlotChange={this.handleDefaultSlotChange} ref={this.setDefaultSlotEl} />
            </div>
          </div>
          <div
            ariaLive="polite"
            data-test-id="no-results-container"
            hidden={!this.showNoResultsContainer}
          >
            <slot
              name={SLOTS.filterNoResults}
              onSlotChange={this.handleFilterNoResultsSlotChange}
            />
          </div>
          {loading ? <calcite-scrim class={CSS.scrim} loading={loading} /> : null}
        </div>
      </this.interactiveContainer>
    );
  }

  private renderItemAriaLive(): JsxNode {
    const {
      messages,
      filteredItems,
      parentListEl,
      messages: { _lang: effectiveLocale },
      numberingSystem,
    } = this;

    numberStringFormatter.numberFormatOptions = {
      locale: effectiveLocale,
      numberingSystem,
    };

    return !parentListEl ? (
      <div ariaLive="polite" class={CSS_UTILITY.screenReaderText}>
        {this.hasActiveFilter ? (
          <div key="aria-filter-enabled">{messages.filterEnabled}</div>
        ) : null}
        <div key="aria-item-count">
          {messages.total.replace(
            "{count}",
            numberStringFormatter.localize(filteredItems.length.toString()),
          )}
        </div>
        {filteredItems.length ? (
          <ol key="aria-item-list">
            {filteredItems.map((item) => (
              <li>{item.label}</li>
            ))}
          </ol>
        ) : null}
      </div>
    ) : null;
  }

  //#endregion
}
