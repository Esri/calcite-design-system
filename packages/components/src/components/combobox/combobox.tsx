import { debounce } from "es-toolkit";
import { escapeRegExp } from "es-toolkit/compat";
import { calciteSize48 } from "@esri/calcite-design-tokens/dist/es6/core.js";
import { PropertyValues } from "lit";
import { createRef } from "lit/directives/ref.js";
import { isFocusable, tabbable } from "tabbable";
import {
  createEvent,
  h,
  JsxNode,
  LitElement,
  method,
  property,
  state,
  stringOrBoolean,
  ToEvents,
} from "@arcgis/lumina";
import { useDirection } from "@arcgis/lumina/controllers";
import { filter } from "../../utils/filter";
import {
  focusElement,
  getElementWidth,
  getTextWidth,
  slotChangeHasAssignedElement,
  tabbableOptions,
} from "../../utils/dom";
import {
  connectFloatingUI,
  defaultMenuPlacement,
  disconnectFloatingUI,
  filterValidFlipPlacements,
  FlipPlacement,
  FloatingCSS,
  FloatingUIComponent,
  hideFloatingUI,
  LogicalPlacement,
  OverlayPositioning,
  reposition,
} from "../../utils/floating-ui";
import { guid } from "../../utils/guid";
import { getLabelText } from "../../utils/label";
import { createObserver, updateRefObserver } from "../../utils/observers";
import { toggleOpenClose } from "../../utils/openCloseComponent";
import { DEBOUNCE } from "../../utils/resources";
import { type LabelableComponent, useLabel } from "../../controllers/useLabel";
import { Scale, SelectionAppearance, SelectionMode, Status } from "../types";
import { getIconScale, isHidden } from "../../utils/component";
import { ClearButton } from "../functional/ClearButton";
import { InternalLabel } from "../functional/InternalLabel";
import { Validation } from "../functional/Validation";
import { IconName } from "../icon/types";
import { useT9n } from "../../controllers/useT9n";
import type { Chip } from "../chip/chip";
import type { ComboboxItemGroup as HTMLCalciteComboboxItemGroupElement } from "../combobox-item-group/combobox-item-group";
import {
  ComboboxItem,
  ComboboxItem as HTMLCalciteComboboxItemElement,
} from "../combobox-item/combobox-item";
import { highlightText } from "../../utils/text";
import type { Label } from "../label/label";
import { useFocusable } from "../../controllers/useFocusable";
import { useCancelable } from "../../controllers/useCancelable";
import { useInteractive } from "../../controllers/useInteractive";
import { useTopLayer } from "../../controllers/useTopLayer";
import { useForm } from "../../controllers/useForm";
import { isChip } from "../chip/resources";
import T9nStrings from "./assets/t9n/messages.en.json";
import { ComboboxChildElement, GroupData, ItemData, SelectionDisplay } from "./types";
import {
  ComboboxItemGroupSelector,
  ComboboxItemSelector,
  CSS,
  IDS,
  ICONS,
  SLOTS,
} from "./resources";
import {
  getItemAncestors,
  getItemChildren,
  getLabel,
  hasActiveChildren,
  isSingleLike,
  orderByPrevious,
  orderValuesByPrevious,
} from "./utils";
import { styles } from "./combobox.scss";
import { styles as screenReaderStyles } from "../../styles/component/screen-reader.scss";
import { logger } from "../../utils/logger";
import { CSS_UTILITY } from "../../utils/resources";

declare global {
  interface DeclareElements {
    "calcite-combobox": Combobox;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's divider color.
     *
     * @public
     */
    "--calcite-combobox-divider-color": "*";
    /**
     * Specifies the component's icon color.
     *
     * @public
     */
    "--calcite-combobox-icon-color": "*";
    /**
     * Specifies the component's icon color when hovered.
     *
     * @public
     */
    "--calcite-combobox-icon-color-hover": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-combobox-corner-radius": "*";
    /**
     * Specifies the background color of the component's listbox.
     *
     * @public
     */
    "--calcite-combobox-background-color": "*";
    /**
     * Specifies the border color of the component's input.
     *
     * @public
     */
    "--calcite-combobox-input-border-color": "*";
    /**
     * Specifies the background color of the component's input.
     *
     * @public
     */
    "--calcite-combobox-input-background-color": "*";
    /**
     * Specifies the height of the component's input.
     *
     * @public
     */
    "--calcite-combobox-input-height": "*";
    /**
     * When `selectionDisplay` is `"single"`, specifies the text color of the component's input.
     *
     * @public
     */
    "--calcite-combobox-input-text-color": "*";
  }
}

/** @public */
interface ComboboxSlots {
  /**
   * A slot for adding `calcite-combobox-item`s.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for rendering content next to the component's `labelText`.
   *
   * @public
   */
  "label-content": Node[];
  /**
   * A slot for adding content above the combobox items.
   *
   * @public
   */
  "content-top": Node[];
  /**
   * A slot for adding content below the combobox items.
   *
   * @public
   */
  "content-bottom": Node[];
}

/**
 * @public
 * @docGroup Combobox
 */
export class Combobox extends LitElement implements LabelableComponent, FloatingUIComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ComboboxSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override styles = [styles, screenReaderStyles];

  //#endregion

  //#region Private Properties

  private direction = useDirection();

  private formSupport = useForm<this>({
    inputType: "text",
  })(this);

  private selectAllComboboxItemRef = createRef<HTMLCalciteComboboxItemElement>();

  private stickyHeaderEl?: HTMLDivElement;

  private contentTopSlotRef = createRef<HTMLDivElement>();

  private contentBottomSlotEl?: HTMLDivElement;

  private allSelectedIndicatorChipRef = createRef<Chip["el"]>();

  private chipContainerEl?: HTMLDivElement;

  private data: ItemData[] = [];

  defaultValue?: Combobox["value"];

  private cancelable = useCancelable<this>()(this);

  private filterItems = (() => {
    const find = (item: ComboboxChildElement, filteredData: ItemData[]) =>
      item && filteredData.some(({ el }) => item === el);

    return debounce((text: string, setOpenToEmptyState = false, emit = true): void => {
      const filteredData = filter(
        [...this.data, ...this.groupData],
        text,
        this.effectiveFilterProps,
      );
      const itemsAndGroups = this.getItemsAndGroups();

      const matchAll = text === "";

      itemsAndGroups.forEach((item) => {
        if (matchAll) {
          item.itemHidden = false;
          return;
        }

        const hidden = !find(item, filteredData);
        item.itemHidden = hidden;
        const [parent, grandparent] = item.ancestors!;

        if (find(parent, filteredData) || find(grandparent, filteredData)) {
          item.itemHidden = false;
        }

        if (!hidden) {
          item.ancestors!.forEach((ancestor) => (ancestor.itemHidden = false));
        }
      });

      this.noMatchesFound = this.filteredItems.length === 0 && !!this.filterText;

      if (this.noMatchesFound && this.selectAllEnabled) {
        this.updateActiveItemIndex(-1);
      }

      this.filterTextMatchPattern = this.filterText
        ? new RegExp(`(${escapeRegExp(this.filterText)})`, "i")
        : undefined;

      this.keyboardNavItems.forEach((item) => {
        item.filterTextMatchPattern = this.filterTextMatchPattern;
      });

      if (setOpenToEmptyState) {
        this.open = this.filterText.trim().length > 0;
      }

      if (emit) {
        this.calciteComboboxFilterChange.emit();
      }
    }, DEBOUNCE.filter);
  })();

  private _filterText = "";

  private filterTextMatchPattern?: RegExp;

  private filteredFlipPlacements?: FlipPlacement[];

  floatingEl?: HTMLDivElement;

  private getSelectedItems = (): HTMLCalciteComboboxItemElement["el"][] => {
    if (!this.isMulti()) {
      const match = this.allItems.find(({ selected }) => selected);
      return match ? [match] : [];
    }

    return this.allItems.filter(
      (item) => item.selected && (this.selectionMode !== "ancestors" || !hasActiveChildren(item)),
    );
  };

  private groupData: GroupData[] = [];

  private groupItems: HTMLCalciteComboboxItemGroupElement["el"][] = [];

  private guid = guid();

  private ignoreSelectedEventsFlag = false;

  private internalValueChangeFlag = false;

  private previousAllSelected = false;

  private refreshingSelectionDisplay = false;

  private fitFollowUpRefreshPromise?: Promise<void>;

  labelEl?: Label["el"];

  private listContainerEl?: HTMLDivElement;

  private maxCompactBreakpoint?: number;

  private mutationObserver = createObserver("mutation", () => this.updateItems());

  onLabelClick = (): void => {
    this.setFocus();
  };

  private pointerDownStartedInside = false;

  transitionProp = "opacity" as const;

  referenceEl?: HTMLDivElement;

  private resizeObserver = (() => {
    let resizeWorkQueued = false;

    return createObserver("resize", () => {
      if (resizeWorkQueued) {
        return;
      }

      resizeWorkQueued = true;

      requestAnimationFrame(() => {
        resizeWorkQueued = false;
        this.setMaxScrollerHeight();
        this.refreshSelectionDisplay();
      });
    });
  })();

  private selectedIndicatorChipRef = createRef<Chip["el"]>();

  private selectedChipCountRef = createRef<Chip["el"]>();

  private clearButtonRef = createRef<HTMLDivElement>();

  private _selectedItems: HTMLCalciteComboboxItemElement["el"][] = [];

  private textInputRef = createRef<HTMLInputElement>();

  transitionEl: HTMLDivElement | undefined;

  private _value: string | string[] = "";

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  private focusSetter = useFocusable<this>()(this).setFocus;

  private get effectiveFilterProps(): string[] {
    if (!this.filterProps) {
      return ["description", "label", "metadata", "shortHeading"];
    }

    return this.filterProps.filter((prop) => prop !== "el");
  }

  private get showingInlineIcon(): boolean {
    const { placeholderIcon, selectionMode, selectedItems, open } = this;
    const selectedItem = selectedItems[0];
    const selectedIcon = selectedItem?.icon;
    const singleSelectionMode = isSingleLike(selectionMode);

    return !open && selectedItem
      ? !!selectedIcon && singleSelectionMode
      : !!placeholderIcon && (!selectedItem || singleSelectionMode);
  }

  private customChipAddHandler = (): void => {
    this.addCustomChip(this.filterText, true);
  };

  get allSelected(): boolean {
    const enabledItems = this.allItems.filter((item) => !item.disabled);
    return enabledItems.length > 0 && enabledItems.every((item) => item.selected);
  }

  private get hasDisabledSelected(): boolean {
    return this.allItems.some((item) => item.disabled && item.selected);
  }

  get indeterminate(): boolean {
    const hasAnySelected = this.selectedItems.length > 0 || this.hasDisabledSelected;

    if (!this.selectAllEnabled) {
      return this.selectedItems.length > 0 && !this.allSelected;
    }

    return !this.allSelected && hasAnySelected;
  }

  get keyboardNavItems(): HTMLCalciteComboboxItemElement["el"][] {
    const { selectAllComboboxItemRef } = this;

    const filteredItems = this.filteredItems.filter((item) => !item.disabled);

    if (!this.noMatchesFound && selectAllComboboxItemRef.value) {
      return [selectAllComboboxItemRef.value, ...filteredItems];
    }

    return filteredItems;
  }

  private interactiveContainer = useInteractive(this);

  private topLayer = useTopLayer<this>({
    target: () => this.floatingEl,
  })(this);

  //#endregion

  //#region State Properties

  @state() activeChipIndex = -1;

  @state() activeDescendant = "";

  @state() activeItemIndex = -1;

  @state() compactSelectionDisplay = false;

  @state() deferFitChipCountRender = false;

  @state() selectedHiddenChipsCount = 0;

  @state() selectedVisibleChipsCount = 0;

  @state() fitUsingCompactCountLabel = false;

  @state() allItems: HTMLCalciteComboboxItemElement["el"][] = [];

  @state() items: HTMLCalciteComboboxItemElement["el"][] = [];

  @state() noMatchesFound = false;

  @state() hasContentTop = false;

  @state() hasContentBottom = false;

  //#endregion

  //#region Public Properties

  /**
   * When `true`, allows entry of custom values, which are not in the original set of items.
   *
   * @public
   */
  @property({ reflect: true }) allowCustomValues?: boolean;

  /**
   * When `true`, disables value-clearing.
   *
   * @public
   */
  @property({ reflect: true }) clearDisabled = false;

  /**
   * When `true`, prevents interaction and decreases the component's opacity.
   *
   * @public
   */
  @property({ reflect: true }) disabled = false;

  /**
   * The component's filter input field text.
   *
   * @public
   */
  @property({ reflect: true })
  get filterText(): string {
    return this._filterText;
  }
  set filterText(filterText: string) {
    const oldFilterText = this._filterText;
    if (filterText !== oldFilterText) {
      this._filterText = filterText;
      this.filterTextChange(filterText);
    }
  }

  /**
   * Specifies the properties to match against when filtering. If not set, all properties will be matched (`description`, `label`, `metadata`, `shortHeading`).
   *
   * @public
   */
  @property() filterProps?: string[];

  /**
   * The component's filtered items.
   *
   * @public
   * @readonly
   */
  @property() get filteredItems(): HTMLCalciteComboboxItemElement["el"][] {
    return this.items.filter((item) => !isHidden(item));
  }

  /**
   * @public
   * @copyDoc
   */
  @property() flipPlacements?: FlipPlacement[];

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) form?: string;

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
  @property() labelText?: string;

  /**
   * Specifies the maximum number of `calcite-combobox-item-group`s & `calcite-combobox-item`s (including nested children) to display before displaying a scrollbar.
   *
   * @public
   */
  @property({ reflect: true }) maxItems = 0;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) name?: string;

  /**
   * When `true`, displays and positions the component.
   *
   * @public
   */
  @property({ reflect: true }) open = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) overlayPositioning: OverlayPositioning = "absolute";

  /**
   * Specifies the input's placeholder text.
   *
   * @public
   */
  @property() placeholder?: string;

  /**
   * Specifies the input's placeholder icon.
   *
   * @public
   */
  @property({ reflect: true }) placeholderIcon?: IconName;

  /**
   * When `true` and the element direction is right-to-left (`"rtl"`), flips the input's `placeholderIcon`.
   *
   * @public
   */
  @property({ reflect: true }) placeholderIconFlipRtl = false;

  /**
   * Specifies the component's position relative to the `referenceElement`.
   *
   * @public
   */
  @property({ reflect: true }) placement: LogicalPlacement = defaultMenuPlacement;

  /**
   * When `true`, the component's value can be read, but controls are not accessible and the value cannot be modified.
   *
   * @public
   */
  @property({ reflect: true }) readOnly = false;

  /**
   * When `true` and the component resides in a form,
   * the component must have a value in order for the form to submit.
   *
   * @public
   */
  @property({ reflect: true }) required = false;

  /**
   * Specifies the size of the component.
   *
   * @public
   */
  @property({ reflect: true }) scale: Scale = "m";

  /**
   * When `true` and `selectionMode` is `"multiple"` or `"ancestors"`, displays a checkbox for selecting all `calcite-combobox-item`s.
   *
   * @public
   */
  @property({ reflect: true }) selectAllEnabled = false;

  /**
   * The component's selected items.
   *
   * @public
   * @readonly
   */
  @property() get selectedItems(): HTMLCalciteComboboxItemElement["el"][] {
    return this._selectedItems;
  }
  set selectedItems(selectedItems: HTMLCalciteComboboxItemElement["el"][]) {
    const oldSelectedItems = this._selectedItems;
    if (selectedItems !== oldSelectedItems) {
      this._selectedItems = selectedItems;
      this.selectedItemsHandler();
    }
  }

  /**
   * When `selectionMode` is `"ancestors"` or `"multiple"`, specifies the display of multiple `calcite-combobox-item` selections.
   *
   * - `"all"` displays all selections with individual `calcite-chip`s.
   * - `"fit"` displays individual `calcite-chip`s that scale to the component's size, including a non-closable `calcite-chip`, which provides the number of additional `calcite-combobox-item` selections not visually displayed.
   * - `"single"` displays one `calcite-chip` with the total number of selections.
   *
   * @public
   */
  @property({ reflect: true }) selectionDisplay: SelectionDisplay = "all";

  /**
   * Specifies the selection appearance.
   *
   * - `"icon"` displays a checkmark or dot.
   * - `"highlight"` displays a background highlight.
   *
   * @public
   */
  @property({ reflect: true }) selectionAppearance: Extract<
    "icon" | "highlight",
    SelectionAppearance
  > = "icon";

  /**
   * Specifies the selection mode of the component.
   *
   * - `"multiple"` allows any number of selections.
   * - `"single"` allows only one selection.
   * - `"single-persist"` allows one selection and prevents de-selection.
   * - `"ancestors"` allows multiple selections, but shows ancestors of selected items as selected, with only deepest children shown in chips.
   *
   * @public
   */
  @property({ reflect: true }) selectionMode: Extract<
    "single" | "single-persist" | "ancestors" | "multiple",
    SelectionMode
  > = "multiple";

  /**
   * Specifies the input field's status, which determines message and icons.
   *
   * @public
   */
  @property({ reflect: true }) status: Status = "idle";

  /**
   * @public
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true }) topLayerDisabled = false;

  /**
   * Specifies the validation icon to display under the component.
   *
   * @public
   */
  @property({ reflect: true, converter: stringOrBoolean }) validationIcon?: IconName | boolean;

  /**
   * Specifies the validation message to display under the component.
   *
   * @public
   */
  @property() validationMessage?: string;

  /**
   * @public
   * @copyDoc
   * @see [MDN - ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState)
   */
  @property({ readOnly: true }) validity!: ValidityState;

  /**
   * The component's value(s) from the selected `calcite-combobox-item`(s).
   *
   * @public
   */
  @property()
  get value(): string | string[] {
    return this._value;
  }
  set value(value: string | string[]) {
    const oldValue = this._value;
    if (value !== oldValue) {
      this._value = value;
      this.valueHandler(value);
    }
  }

  //#endregion

  //#region Public Methods

  /**
   * Updates the component's position.
   *
   * @public
   * @param delayed Reposition the component after a delay
   * @returns Promise
   */
  @method()
  async reposition(delayed = false): Promise<void> {
    const { floatingEl, referenceEl, placement, overlayPositioning, filteredFlipPlacements } = this;

    return reposition(
      this,
      {
        direction: this.direction,
        floatingEl,
        referenceEl,
        overlayPositioning,
        placement,
        flipPlacements: filteredFlipPlacements,
        type: "menu",
      },
      delayed,
    );
  }

  /**
   * Sets focus on the component.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => {
      this.activeChipIndex = -1;
      this.activeItemIndex = -1;
      return this.textInputRef.value;
    }, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component is requested to be closed, and before the closing transition begins.
   *
   * @public
   */
  calciteComboboxBeforeClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is added to the DOM but not rendered, and before the opening transition begins.
   *
   * @public
   */
  calciteComboboxBeforeOpen = createEvent({ cancelable: false });

  /**
   * Fires when the selected item(s) changes.
   *
   * @public
   */
  calciteComboboxChange = createEvent({ cancelable: false });

  /**
   * Fires when a selected item in the component is closed via its `calcite-chip`.
   *
   * @public
   */
  calciteComboboxChipClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is closed and animation is complete.
   *
   * @public
   */
  calciteComboboxClose = createEvent({ cancelable: false });

  /**
   * Fires when text is added to filter the options list.
   *
   * @public
   */
  calciteComboboxFilterChange = createEvent({ cancelable: false });

  /**
   * Fires when the component is open and animation is complete.
   *
   * @public
   */
  calciteComboboxOpen = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useLabel(this);
    this.listen<ToEvents<ComboboxItem>["calciteComboboxItemChange"]>(
      "calciteComboboxItemChange",
      this.calciteComboboxItemChangeHandler,
    );
    this.listen<ToEvents<ComboboxItem>["calciteInternalComboboxItemChange"]>(
      "calciteInternalComboboxItemChange",
      this.calciteInternalComboboxItemChangeHandler,
    );
    this.listen("click", this.comboboxFocusHandler);
    this.listen("focusout", this.handleFocusOut);
  }

  override connectedCallback(): void {
    this.mutationObserver?.observe(this.el, { childList: true, subtree: true });

    this.setFilteredPlacements();
    connectFloatingUI(this);
    this.cancelable.add(this.filterItems);
  }

  async load(): Promise<void> {
    this.listenOn(document, "pointerdown", this.documentPointerDownHandler, {
      capture: true,
    });
    this.listenOn(document, "click", this.documentClickHandler);
    this.handleSelectionModeWarning();
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (changes.has("open") && (this.hasUpdated || this.open !== false)) {
      this.openHandler();
    }

    if (changes.has("disabled") && (this.hasUpdated || this.disabled !== false)) {
      this.handleDisabledChange(this.disabled);
    }

    if (changes.has("maxItems") && (this.hasUpdated || this.maxItems !== 0)) {
      this.setMaxScrollerHeight();
    }

    if (
      (changes.has("overlayPositioning") &&
        (this.hasUpdated || this.overlayPositioning !== "absolute")) ||
      (changes.has("placement") && (this.hasUpdated || this.placement !== defaultMenuPlacement))
    ) {
      this.reposition(true);
    }

    if (
      changes.has("selectionMode") ||
      changes.has("scale") ||
      changes.has("selectionAppearance")
    ) {
      this.updateItems();
    }

    if (changes.has("flipPlacements")) {
      this.flipPlacementsHandler();
    }
  }

  loaded(): void {
    connectFloatingUI(this);
    this.updateItems();
    this.filterItems(this.filterText, false, false);
  }

  override disconnectedCallback(): void {
    this.pointerDownStartedInside = false;
    this.mutationObserver?.disconnect();
    this.resizeObserver?.disconnect();
    disconnectFloatingUI(this);
  }

  //#endregion

  //#region Private Methods

  private emitComboboxChange(): void {
    this.calciteComboboxChange.emit();
  }

  private filterTextChange(value: string): void {
    this.updateActiveItemIndex(-1);
    this.filterItems(value, true);
  }

  private openHandler(): void {
    if (this.disabled) {
      return;
    }

    toggleOpenClose(this);
  }

  private handleDisabledChange(value: boolean): void {
    if (!value) {
      this.open = false;
    }
  }

  private valueHandler(value: string | string[]): void {
    if (!this.internalValueChangeFlag) {
      this.items.forEach((item) => {
        item.selected = Array.isArray(value) ? value.includes(item.value) : value === item.value;
      });

      this.updateItems();
    }
  }

  private flipPlacementsHandler(): void {
    this.setFilteredPlacements();
    this.reposition(true);
  }

  private selectedItemsHandler(): void {
    const wasAllSelected = this.previousAllSelected;
    const isAllSelected = this.allSelected;

    this.previousAllSelected = isAllSelected;

    this.internalValueChangeFlag = true;
    this.value = this.getValue();
    this.internalValueChangeFlag = false;

    if (this.selectionDisplay === "fit" && this.isMulti()) {
      const transitioningFromAllSelected = wasAllSelected && !isAllSelected;

      if (wasAllSelected && !isAllSelected) {
        this.selectedHiddenChipsCount = 0;

        this.selectedItems.forEach((item) => {
          const chipEl = this.referenceEl?.querySelector<Chip["el"]>(`#${IDS.chip(item.guid)}`);
          if (chipEl) {
            this.showChip(chipEl);
          }
        });
      }

      this.updateComplete.then(async () => {
        if (transitioningFromAllSelected) {
          await this.updateComplete;
        }

        await this.refreshSelectionDisplay();

        if (this.fitFollowUpRefreshPromise) {
          await this.fitFollowUpRefreshPromise;
        }

        this.deferFitChipCountRender = false;
      });
    }
  }

  private documentPointerDownHandler(event: PointerEvent): void {
    this.pointerDownStartedInside = event.composedPath().includes(this.el);
  }

  private async documentClickHandler(event: MouseEvent): Promise<void> {
    const pointerDownStartedInside = this.pointerDownStartedInside;
    this.pointerDownStartedInside = false;

    if (
      this.disabled ||
      event.composedPath().includes(this.el) ||
      (event.detail > 0 && pointerDownStartedInside)
    ) {
      return;
    }

    await this.componentOnReady();

    this.commitOrClearFilter();
    this.open = false;
  }

  private commitOrClearFilter(): void {
    if (!this.allowCustomValues && this.filterText) {
      this.clearInputValue();
      this.filterItems("");
      this.updateActiveItemIndex(-1);
    }

    if (this.allowCustomValues && this.filterText.trim().length) {
      this.addCustomChip(this.filterText);
    }
  }

  private handleSelectAll(isSelectAllTarget: boolean): void {
    if (!isSelectAllTarget) {
      return;
    }

    this.toggleSelectAll();

    if (this.selectionDisplay !== "fit" && this.allSelected) {
      this.selectedItems.forEach((item) => {
        const chipEl = this.referenceEl!.querySelector<Chip["el"]>(`#${IDS.chip(item.guid)}`);
        if (chipEl) {
          this.hideChip(chipEl);
        }
      });
    }
  }

  private updateSelectedItems(): void {
    this.selectedItems = this.getOrderedSelectedItems(this.getSelectedItems());
  }

  private calciteComboboxItemChangeHandler(event: CustomEvent<void>): void {
    if (this.ignoreSelectedEventsFlag) {
      return;
    }
    const target = event.target as HTMLCalciteComboboxItemElement["el"];
    const isSelectAllTarget = event.composedPath().includes(this.selectAllComboboxItemRef.value!);

    if (this.selectAllEnabled) {
      this.handleSelectAll(isSelectAllTarget);
    }

    const newIndex = this.keyboardNavItems.indexOf(
      isSelectAllTarget ? this.selectAllComboboxItemRef.value! : target,
    );
    this.updateActiveItemIndex(newIndex);
    this.toggleSelection(target, target.selected);
  }

  private calciteInternalComboboxItemChangeHandler(event: CustomEvent<void>): void {
    event.stopPropagation();
    if (this.hasUpdated) {
      this.updateItems();
    }
  }

  private clearValue(): void {
    const enabledSelectedItems = this.items.filter((item) => item.selected && !item.disabled);

    if (enabledSelectedItems.length) {
      this.ignoreSelectedEventsFlag = true;
      enabledSelectedItems.forEach((el) => (el.selected = false));
      this.ignoreSelectedEventsFlag = false;
      this.updateSelectedItems();
      this.emitComboboxChange();
    }

    this.open = false;
    this.updateActiveItemIndex(-1);
    this.resetText();
    this.filterItems("");
    this.setFocus();
  }

  private clearInputValue(): void {
    if (this.textInputRef.value) {
      this.textInputRef.value.value = "";
    }
    this.filterText = "";
  }

  private setFilteredPlacements(): void {
    const { el, flipPlacements } = this;

    this.filteredFlipPlacements = flipPlacements
      ? filterValidFlipPlacements(flipPlacements, el)
      : undefined;
  }

  private getValue(): string | string[] {
    const items = this.getOrderedSelectedValues(
      this.selectedItems.map((item) => item.value?.toString()),
    );

    return items.length ? (items.length > 1 ? items : items[0]) : "";
  }

  private getOrderedSelectedValues(selectedValues: string[]): string[] {
    if (!this.isMulti()) {
      return selectedValues;
    }

    const previousValues = Array.isArray(this.value) ? this.value : this.value ? [this.value] : [];
    return orderValuesByPrevious(selectedValues, previousValues);
  }

  private getOrderedSelectedItems(
    selectedItems: HTMLCalciteComboboxItemElement["el"][],
  ): HTMLCalciteComboboxItemElement["el"][] {
    return this.isMulti() ? orderByPrevious(selectedItems, this.selectedItems) : selectedItems;
  }

  private comboboxInViewport(): boolean {
    const bounding = this.el.getBoundingClientRect();
    return (
      bounding.top >= 0 &&
      bounding.left >= 0 &&
      bounding.right <= (window.innerWidth || document.documentElement.clientWidth) &&
      bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight)
    );
  }

  private toggleSelectAll() {
    const toggledValue = !this.allSelected;
    this.allItems.forEach((item) => {
      if (item.disabled) {
        return;
      }
      item.selected = toggledValue;
    });
    this.updateSelectedItems();
    this.emitComboboxChange();
  }

  private hasHiddenSelectedFitChips(): boolean {
    if (this.selectionDisplay !== "fit" || !this.isMulti()) {
      return false;
    }

    const hiddenCountChip = this.selectedChipCountRef.value;

    return !!hiddenCountChip && !hiddenCountChip.classList.contains(CSS.chipInvisible);
  }

  private keyDownHandler(event: KeyboardEvent): void {
    if (this.readOnly) {
      return;
    }

    const { key } = event;

    switch (key) {
      case "Tab":
        this.activeChipIndex = -1;
        this.activeItemIndex = -1;
        if (
          this.open &&
          !this.noMatchesFound &&
          !event.shiftKey &&
          this.floatingEl &&
          (this.hasContentTop || this.hasContentBottom) &&
          tabbable(this.floatingEl, tabbableOptions).length > 0
        ) {
          break;
        }
        if (this.allowCustomValues && this.filterText) {
          this.addCustomChip(this.filterText, true);
          event.preventDefault();
        } else if (this.open) {
          this.open = false;
          event.preventDefault();
        } else if (!this.allowCustomValues && this.filterText) {
          this.clearInputValue();
          this.filterItems("");
          this.updateActiveItemIndex(-1);
        }
        break;
      case "ArrowLeft":
        if (this.activeChipIndex !== -1 || this.textInputRef.value?.selectionStart === 0) {
          this.previousChip();
          event.preventDefault();
        }
        break;
      case "ArrowRight":
        if (this.activeChipIndex !== -1) {
          this.nextChip();
          event.preventDefault();
        }
        break;
      case "ArrowUp":
        if (this.keyboardNavItems.length) {
          event.preventDefault();
          if (this.open) {
            this.shiftActiveItemIndex(-1);
          }
          this.scrollToActiveOrSelectedItem();

          if (!this.comboboxInViewport()) {
            this.el.scrollIntoView();
          }
        }
        this.scrollToActiveOrSelectedItem();
        break;
      case "ArrowDown":
        if (this.keyboardNavItems.length) {
          event.preventDefault();
          if (this.open) {
            this.shiftActiveItemIndex(1);
          } else {
            this.open = true;
            this.ensureRecentSelectedItemIsActive();
          }
          this.scrollToActiveOrSelectedItem();

          if (!this.comboboxInViewport()) {
            this.el.scrollIntoView();
          }
        }
        break;
      case " ":
        if (!this.textInputRef.value?.value && !event.defaultPrevented) {
          if (!this.open && this.keyboardNavItems.length) {
            this.open = true;
            this.ensureRecentSelectedItemIsActive();
          }
          event.preventDefault();
        }
        break;
      case "Home":
        if (!this.open) {
          return;
        }
        event.preventDefault();
        this.updateActiveItemIndex(0);
        this.scrollToActiveOrSelectedItem();
        if (!this.comboboxInViewport()) {
          this.el.scrollIntoView();
        }
        break;
      case "End":
        if (!this.open) {
          return;
        }
        event.preventDefault();
        this.updateActiveItemIndex(this.filteredItems.length - 1);
        this.scrollToActiveOrSelectedItem();
        if (!this.comboboxInViewport()) {
          this.el.scrollIntoView();
        }
        break;
      case "Escape":
        if (this.open) {
          this.open = false;
          event.preventDefault();
          break;
        }

        if (!this.clearDisabled) {
          if (this.textInputRef.value!.value.length > 0) {
            this.resetText();
            event.preventDefault();
          } else if (this.selectedItems.length > 0 && this.selectionMode !== "single-persist") {
            this.clearValue();
            event.preventDefault();
          }
        }

        break;
      case "Enter":
        if (this.open && this.activeItemIndex > -1) {
          const item = this.keyboardNavItems[this.activeItemIndex];
          item.toggleSelection();
          event.preventDefault();
        } else if (this.activeChipIndex > -1) {
          this.removeActiveChip(event.target as Chip["el"]);
          event.preventDefault();
        } else if (this.allowCustomValues && this.filterText) {
          this.addCustomChip(this.filterText, true);
          event.preventDefault();
        } else if (!event.defaultPrevented && this.formSupport.active) {
          event.preventDefault();
          this.formSupport.requestSubmit();
        }
        break;
      case "Delete":
      case "Backspace": {
        const fitDeleteBlockedByOverflow = this.hasHiddenSelectedFitChips();
        const overflowDeleteBlocked = fitDeleteBlockedByOverflow && this.activeChipIndex === -1;
        const notDeletable = this.selectionDisplay === "single" || overflowDeleteBlocked;
        if (notDeletable) {
          return;
        }
        const deleteTargetChip = event.composedPath().find(isChip);
        if (this.activeChipIndex > -1 && deleteTargetChip) {
          event.preventDefault();
          this.removeActiveChip(deleteTargetChip);
        } else if (!this.filterText && this.isMulti()) {
          event.preventDefault();
          this.removeLastChip();
        }
        break;
      }
    }
  }

  onBeforeOpen(): void {
    this.topLayer.show();
    this.reposition();
    this.calciteComboboxBeforeOpen.emit();

    // scrolling at next tick seems to work best to ensure selected item is immediately focused on open
    // changes from https://github.com/Esri/calcite-design-system/issues/10703 might help improve this
    setTimeout(() => this.scrollToActiveOrSelectedItem(this.activeItemIndex < 0), 0);
  }

  onOpen(): void {
    this.calciteComboboxOpen.emit();
  }

  onBeforeClose(): void {
    this.calciteComboboxBeforeClose.emit();
  }

  onClose(): void {
    this.calciteComboboxClose.emit();
    hideFloatingUI(this);
    this.topLayer.hide();
  }

  private async setMaxScrollerHeight(): Promise<void> {
    const { listContainerEl, open, referenceEl } = this;

    if (!listContainerEl || !open || !referenceEl) {
      return;
    }

    const maxScrollerHeight = this.getMaxScrollerHeight();
    const stickyHeight =
      (this.stickyHeaderEl?.getBoundingClientRect().height || 0) +
      (this.contentBottomSlotEl?.getBoundingClientRect().height || 0);
    listContainerEl.style.maxBlockSize =
      maxScrollerHeight > 0 ? `${maxScrollerHeight + stickyHeight}px` : "";
    listContainerEl.style.inlineSize = `${referenceEl.clientWidth}px`;
  }

  private calciteChipCloseHandler(comboboxItem: HTMLCalciteComboboxItemElement["el"]): void {
    this.open = false;

    const selection = this.items.find((item) => item === comboboxItem);

    if (selection) {
      this.toggleSelection(selection, false);
    }

    this.calciteComboboxChipClose.emit();
  }

  private clickHandler(event: MouseEvent): void {
    if (this.readOnly) {
      return;
    }

    const composedPath = event.composedPath();

    if (composedPath.some((node) => isChip(node))) {
      this.open = false;
      event.preventDefault();
      return;
    }

    const clearButton = this.clearButtonRef.value;

    if (clearButton && composedPath.includes(clearButton)) {
      this.clearValue();
      event.preventDefault();
      return;
    }

    this.open = !this.open;
    this.ensureRecentSelectedItemIsActive();
  }

  private ensureRecentSelectedItemIsActive(): void {
    const { activeItemIndex, selectedItems, keyboardNavItems } = this;

    if (activeItemIndex > -1 && keyboardNavItems[activeItemIndex]) {
      this.updateActiveItemIndex(activeItemIndex);
      return;
    }

    const selectedItem = selectedItems[selectedItems.length - 1];
    const targetIndex = selectedItem
      ? keyboardNavItems.indexOf(selectedItem)
      : keyboardNavItems.length
        ? 0
        : -1;

    this.updateActiveItemIndex(targetIndex > -1 ? targetIndex : keyboardNavItems.length ? 0 : -1);
  }

  private hideChip(chipEl: Chip["el"]): void {
    chipEl.classList.add(CSS.chipInvisible);
  }

  private showChip(chipEl: Chip["el"]): void {
    chipEl.classList.remove(CSS.chipInvisible);
  }

  private refreshChipDisplay({
    chipEls,
    availableHorizontalChipElSpace,
    chipContainerElGap,
    hideSelectedChips,
  }: {
    chipEls: Chip["el"][];
    availableHorizontalChipElSpace: number;
    chipContainerElGap: number;
    hideSelectedChips: boolean;
  }): void {
    const selectedChipEls = chipEls.filter((chipEl) => chipEl.selected);
    const enabledSelectedChipEls = selectedChipEls.filter((chipEl) => !chipEl.disabled);
    const disabledSelectedChipEls = selectedChipEls.filter((chipEl) => chipEl.disabled);
    const getChipWidth = (chipEl: Chip["el"]): number => {
      const computedWidth = getElementWidth(chipEl);
      const fallbackWidth = chipEl.getBoundingClientRect().width;

      return Number.isFinite(computedWidth) && computedWidth > 0 ? computedWidth : fallbackWidth;
    };

    selectedChipEls.forEach((chipEl) => getChipWidth(chipEl));

    chipEls.forEach((chipEl) => {
      this.hideChip(chipEl);
    });

    if (hideSelectedChips) {
      return;
    }

    const renderFittingChips = (chips: Chip["el"][]): number => {
      let visibleChipsCount = 0;

      chips.forEach((chipEl) => {
        const chipElWidth = getChipWidth(chipEl);

        if (chipElWidth && chipElWidth <= availableHorizontalChipElSpace) {
          availableHorizontalChipElSpace -= chipElWidth + chipContainerElGap;
          this.showChip(chipEl);
          visibleChipsCount++;
        }
      });

      return visibleChipsCount;
    };

    const visibleEnabledChipsCount = renderFittingChips(enabledSelectedChipEls);

    if (visibleEnabledChipsCount <= 1) {
      renderFittingChips(disabledSelectedChipEls);
    }
  }

  private async refreshSelectionDisplay(followUpRefresh = true) {
    if (this.refreshingSelectionDisplay) {
      return;
    }

    this.refreshingSelectionDisplay = true;

    await this.componentOnReady();

    if (isSingleLike(this.selectionMode)) {
      this.refreshingSelectionDisplay = false;
      return;
    }

    const {
      allSelectedIndicatorChipRef,
      chipContainerEl,
      selectionDisplay,
      placeholder,
      selectedIndicatorChipRef,
      textInputRef,
    } = this;

    if (!textInputRef.value || !chipContainerEl) {
      this.refreshingSelectionDisplay = false;
      return;
    }

    const chipContainerElGap = parseInt(getComputedStyle(chipContainerEl).gap, 10);
    const chipContainerElWidth = getElementWidth(chipContainerEl);
    const { fontSize, fontFamily, minInlineSize } = getComputedStyle(textInputRef.value);
    // Heuristic placeholder width multiplier for stable hidden chip calculations.
    const placeholderWidthMultiplier = 0.55;
    const inputMinWidth = parseFloat(minInlineSize) || parseInt(calciteSize48, 10);
    const measuredPlaceholderWidth = getTextWidth(placeholder, `${fontSize} ${fontFamily}`);
    const placeholderWidth =
      measuredPlaceholderWidth > 0
        ? measuredPlaceholderWidth
        : Math.max(
            inputMinWidth,
            Math.round(
              (placeholder?.length || 0) *
                (parseFloat(fontSize) || parseInt(calciteSize48, 10)) *
                placeholderWidthMultiplier,
            ),
          );
    const fitInputWidth = Math.max(inputMinWidth, placeholderWidth);
    const inputWidth =
      (selectionDisplay === "fit" ? fitInputWidth : placeholderWidth) + chipContainerElGap;
    const allSelectedIndicatorChipElWidth = getElementWidth(allSelectedIndicatorChipRef.value);
    const selectedIndicatorChipElWidth = getElementWidth(selectedIndicatorChipRef.value);
    const largestSelectedIndicatorChipWidth = Math.max(
      allSelectedIndicatorChipElWidth,
      selectedIndicatorChipElWidth,
    );

    this.setCompactSelectionDisplay({
      chipContainerElGap,
      chipContainerElWidth,
      inputWidth,
      largestSelectedIndicatorChipWidth,
    });

    if (selectionDisplay !== "fit" && this.allSelected && this.selectAllEnabled) {
      this.selectedItems.forEach((item) => {
        const chipEl = this.referenceEl?.querySelector<Chip["el"]>(`#${IDS.chip(item.guid)}`);
        if (chipEl) {
          this.hideChip(chipEl);
        }
      });
    }

    if (this.indeterminate) {
      this.selectedItems.forEach((item) => {
        const chipEl = this.referenceEl?.querySelector<Chip["el"]>(`#${IDS.chip(item.guid)}`);
        if (chipEl) {
          this.showChip(chipEl);
        }
      });
    }

    if (selectionDisplay === "fit") {
      const chipEls = Array.from(this.renderRoot.querySelectorAll("calcite-chip")).filter(
        (chipEl) => {
          const chipValue = chipEl.value;
          const hasValue = chipValue != null && `${chipValue}` !== "";
          return chipEl.disabled || hasValue;
        },
      );

      const { hiddenChipIndicatorWidth, hideSelectedChips, reservedPlaceholderInputWidth } =
        this.getFitCompactDisplayState({
          chipContainerElGap,
          chipContainerElWidth,
          inputMinWidth,
          placeholderWidth,
          selectedIndicatorChipElWidth,
        });

      this.fitUsingCompactCountLabel = hideSelectedChips;

      const availableHorizontalChipElSpace = Math.round(
        chipContainerElWidth -
          (hiddenChipIndicatorWidth +
            chipContainerElGap +
            reservedPlaceholderInputWidth +
            chipContainerElGap),
      );

      this.refreshChipDisplay({
        availableHorizontalChipElSpace,
        chipContainerElGap,
        chipEls,
        hideSelectedChips,
      });
      const previousHiddenChipsCount = this.selectedHiddenChipsCount;
      this.syncChipVisibilityCounts(chipEls);
      const didHiddenCountChange = previousHiddenChipsCount !== this.selectedHiddenChipsCount;

      if (didHiddenCountChange && followUpRefresh) {
        this.fitFollowUpRefreshPromise = this.updateComplete
          .then(() => this.refreshSelectionDisplay(false))
          .then(() => {
            this.fitFollowUpRefreshPromise = undefined;
          });
      }
    }

    this.refreshingSelectionDisplay = false;
  }

  private setFloatingEl(el: HTMLDivElement): void {
    this.floatingEl = el;
    connectFloatingUI(this);
  }

  private shouldUseFitCompactDisplay({
    chipContainerElGap,
    chipContainerElWidth,
    hiddenChipIndicatorWidth,
    inputMinWidth,
    placeholderWidth,
    reservedPlaceholderInputWidth,
  }: {
    chipContainerElGap: number;
    chipContainerElWidth: number;
    hiddenChipIndicatorWidth: number;
    inputMinWidth: number;
    placeholderWidth: number;
    reservedPlaceholderInputWidth: number;
  }): boolean {
    const availableHorizontalChipElSpaceWithPlaceholder = Math.round(
      chipContainerElWidth -
        (hiddenChipIndicatorWidth +
          chipContainerElGap +
          reservedPlaceholderInputWidth +
          chipContainerElGap),
    );
    const placeholderIsReallyLong = placeholderWidth > inputMinWidth * 2;

    return placeholderIsReallyLong && availableHorizontalChipElSpaceWithPlaceholder <= 0;
  }

  private getFitCompactDisplayState({
    chipContainerElGap,
    chipContainerElWidth,
    inputMinWidth,
    placeholderWidth,
    selectedIndicatorChipElWidth,
  }: {
    chipContainerElGap: number;
    chipContainerElWidth: number;
    inputMinWidth: number;
    placeholderWidth: number;
    selectedIndicatorChipElWidth: number;
  }): {
    hiddenChipIndicatorWidth: number;
    hideSelectedChips: boolean;
    reservedPlaceholderInputWidth: number;
  } {
    const selectedChipCountElWidth = getElementWidth(this.selectedChipCountRef.value);
    const hiddenChipIndicatorWidth =
      this.deferFitChipCountRender || this.selectedHiddenChipsCount <= 0
        ? 0
        : selectedChipCountElWidth || selectedIndicatorChipElWidth;
    const reservedPlaceholderInputWidth = Math.max(inputMinWidth, placeholderWidth);
    const hideSelectedChips = this.shouldUseFitCompactDisplay({
      chipContainerElGap,
      chipContainerElWidth,
      hiddenChipIndicatorWidth,
      inputMinWidth,
      placeholderWidth,
      reservedPlaceholderInputWidth,
    });

    return {
      hiddenChipIndicatorWidth,
      hideSelectedChips,
      reservedPlaceholderInputWidth,
    };
  }

  private setCompactSelectionDisplay({
    chipContainerElGap,
    chipContainerElWidth,
    inputWidth,
    largestSelectedIndicatorChipWidth,
  }: {
    chipContainerElGap: number;
    chipContainerElWidth: number;
    inputWidth: number;
    largestSelectedIndicatorChipWidth: number;
  }): void {
    const newCompactBreakpoint = Math.round(
      largestSelectedIndicatorChipWidth + chipContainerElGap + inputWidth,
    );
    if (!this.maxCompactBreakpoint || this.maxCompactBreakpoint < newCompactBreakpoint) {
      this.maxCompactBreakpoint = newCompactBreakpoint;
    }
    this.compactSelectionDisplay = chipContainerElWidth < this.maxCompactBreakpoint;
  }

  private setContainerEl(el: HTMLDivElement): void {
    updateRefObserver(this.resizeObserver, this.listContainerEl, el);
    this.listContainerEl = el;
    this.transitionEl = el;
  }

  private setStickyHeaderEl(el: HTMLDivElement): void {
    updateRefObserver(this.resizeObserver, this.stickyHeaderEl, el);
    this.stickyHeaderEl = el;
  }

  private setContentBottomSlotEl(el: HTMLDivElement): void {
    updateRefObserver(this.resizeObserver, this.contentBottomSlotEl, el);
    this.contentBottomSlotEl = el;
  }

  private setChipContainerEl(el: HTMLDivElement): void {
    updateRefObserver(this.resizeObserver, this.chipContainerEl, el);
    this.chipContainerEl = el;
  }

  private setReferenceEl(el: HTMLDivElement): void {
    this.referenceEl = el;
    connectFloatingUI(this);
  }

  private syncChipVisibilityCounts(chipEls: Chip["el"][]): void {
    let newSelectedVisibleChipsCount = 0;
    let selectedChipCount = 0;
    chipEls.forEach((chipEl) => {
      if (chipEl.selected) {
        selectedChipCount++;

        if (!chipEl.classList.contains(CSS.chipInvisible)) {
          newSelectedVisibleChipsCount++;
        }
      }
    });
    if (newSelectedVisibleChipsCount !== this.selectedVisibleChipsCount) {
      this.selectedVisibleChipsCount = newSelectedVisibleChipsCount;
    }
    const newSelectedHiddenChipsCount = Math.max(
      0,
      selectedChipCount - newSelectedVisibleChipsCount,
    );
    if (newSelectedHiddenChipsCount !== this.selectedHiddenChipsCount) {
      this.selectedHiddenChipsCount = newSelectedHiddenChipsCount;
    }
  }

  private getMaxScrollerHeight(): number {
    const allItemsAndGroups = this.getItemsAndGroups(true);
    const items = allItemsAndGroups.filter((item) => !isHidden(item));

    const { maxItems } = this;

    let itemsToProcess = 0;
    let maxScrollerHeight = 0;

    if (items.length >= maxItems) {
      items.forEach((item) => {
        if (itemsToProcess < maxItems) {
          const height = this.calculateScrollerHeight(item);
          maxScrollerHeight += height;
          itemsToProcess += 1;
        }
      });
    }

    return maxScrollerHeight;
  }

  private calculateScrollerHeight(item: ComboboxChildElement): number {
    if (!item) {
      return 0;
    }

    // if item has children items, don't count their height twice
    const parentHeight = item.getBoundingClientRect().height;
    const DirectComboboxChildrenSelector = `:scope > ${ComboboxItemSelector}, :scope > ${ComboboxItemGroupSelector}`;
    const childrenTotalHeight = Array.from(
      item.querySelectorAll<ComboboxChildElement>(DirectComboboxChildrenSelector),
    ).reduce((total, child) => total + child.getBoundingClientRect().height, 0);

    return parentHeight - childrenTotalHeight;
  }

  private inputHandler(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.filterText = value;
  }

  private getItemsAndGroups(preserveOrder = false): ComboboxChildElement[] {
    if (!preserveOrder) {
      return [...this.groupItems, ...this.items];
    }

    return Array.from(
      this.el.querySelectorAll<ComboboxChildElement>(
        `${ComboboxItemSelector}, ${ComboboxItemGroupSelector}`,
      ),
    );
  }

  private toggleSelection(item: HTMLCalciteComboboxItemElement["el"], value: boolean): void {
    if (
      !item ||
      (this.selectionMode === "single-persist" &&
        item.selected &&
        item.value === this.value &&
        !value)
    ) {
      return;
    }

    if (this.selectionDisplay === "fit" && this.isMulti()) {
      this.deferFitChipCountRender = true;
    }

    if (this.isMulti()) {
      this.handleMultiSelection(item, value);
    } else {
      this.handleSingleSelection(item, value);
    }
  }

  private handleMultiSelection(item: HTMLCalciteComboboxItemElement["el"], value: boolean): void {
    item.selected = value;
    this.updateAncestors(item);
    this.updateSelectedItems();
    this.emitComboboxChange();
    this.resetText();
    this.filterItems("");
  }

  private handleSingleSelection(item: HTMLCalciteComboboxItemElement["el"], value: boolean): void {
    this.ignoreSelectedEventsFlag = true;
    this.items.forEach((el) => (el.selected = el === item ? value : false));
    this.ignoreSelectedEventsFlag = false;
    this.updateSelectedItems();
    this.emitComboboxChange();

    if (this.textInputRef.value) {
      this.textInputRef.value.value = getLabel(item);
    }
    this.open = false;
    this.updateActiveItemIndex(-1);
    this.resetText();
    this.filterItems("");
  }

  private updateAncestors(item: HTMLCalciteComboboxItemElement["el"]): void {
    if (this.selectionMode !== "ancestors") {
      return;
    }
    const ancestors = getItemAncestors(item);
    const children = getItemChildren(item);
    if (item.selected) {
      ancestors.forEach((el) => {
        if (el.disabled) {
          return;
        }
        el.selected = true;
      });
    } else {
      [...children].forEach((el) => {
        if (el.disabled) {
          return;
        }
        el.selected = false;
      });
      [...ancestors].forEach((el) => {
        if (!hasActiveChildren(el)) {
          el.selected = false;
        }
      });
    }
  }

  private updateItems(): void {
    this.allItems = this.getItems(true);
    this.items = this.allItems.filter((item) => !item.disabled);
    this.groupItems = this.getGroupItems();

    this.data = this.getData();
    this.groupData = this.getGroupData();

    this.updateItemProps();

    this.updateSelectedItems();
    this.previousAllSelected = this.allSelected;
  }

  private updateItemProps(): void {
    this.allItems.forEach((item) => {
      item.selectionMode = this.selectionMode;
      item.selectionAppearance = this.selectionAppearance;
      item.scale = this.scale;
    });

    this.groupItems.forEach(
      (groupItem, index) => ((groupItem.scale = this.scale), (groupItem.position = index)),
    );

    if (!this.allowCustomValues) {
      this.setMaxScrollerHeight();
    }

    this.groupItems.forEach((groupItem, index, items) => {
      if (index === 0) {
        groupItem.afterEmptyGroup = false;
      }

      const nextGroupItem = items[index + 1];

      if (nextGroupItem) {
        nextGroupItem.afterEmptyGroup = groupItem.children.length === 0;
      }
    });
  }

  private getData(): ItemData[] {
    return this.items.map((item) => ({
      description: item.description,
      filterDisabled: item.filterDisabled,
      label: item.heading,
      metadata: item.metadata,
      shortHeading: item.shortHeading,
      el: item, // used for matching items to data
    }));
  }

  private getGroupData(): GroupData[] {
    return this.groupItems.map((groupItem) => ({
      label: groupItem.label,
      el: groupItem,
    }));
  }

  private resetText(): void {
    if (this.textInputRef.value) {
      this.textInputRef.value.value = "";
    }
    this.filterText = "";
  }

  private getItems(withDisabled: boolean = false): HTMLCalciteComboboxItemElement["el"][] {
    const items: HTMLCalciteComboboxItemElement["el"][] = Array.from(
      this.el.querySelectorAll(ComboboxItemSelector),
    );

    return items.filter((item) => withDisabled || !item.disabled);
  }

  private getGroupItems(): HTMLCalciteComboboxItemGroupElement["el"][] {
    return Array.from(this.el.querySelectorAll(ComboboxItemGroupSelector));
  }

  private addCustomChip(value: string, focus?: boolean): void {
    const existingItem = this.items.find((el) => el.heading === value);
    if (existingItem) {
      this.toggleSelection(existingItem, true);
    } else {
      const item = document.createElement(
        // TODO: [MIGRATION] If this is dynamically creating a web component, please read the docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-jsx--docs#rendering-jsx-outside-the-component
        "calcite-combobox-item",
      );
      item.value = value;
      item.heading = value;
      this.el.prepend(item);
      this.updateItems();
      this.toggleSelection(item, true);
      this.open = true;
      if (focus) {
        this.setFocus();
      }
    }
  }

  private removeActiveChip(chip: Chip["el"]): void {
    const activeItem = this.selectedItems[this.activeChipIndex];
    if (activeItem && !activeItem.disabled && `${IDS.chip(activeItem.guid)}` === chip.id) {
      this.toggleSelection(activeItem, false);
    }
    this.setFocus();
  }

  private removeLastChip(): void {
    const lastEnabledSelectedItem = this.selectedItems.findLast((item) => !item.disabled);

    if (!lastEnabledSelectedItem) {
      return;
    }

    this.toggleSelection(lastEnabledSelectedItem, false);
    this.setFocus();
  }

  private previousChip(): void {
    const length = this.selectedItems.length - 1;
    const active = this.activeChipIndex;
    this.activeChipIndex = active === -1 ? length : Math.max(active - 1, 0);
    this.updateActiveItemIndex(-1);
    this.focusChip();
  }

  private nextChip(): void {
    const last = this.selectedItems.length - 1;
    const newIndex = this.activeChipIndex + 1;
    if (newIndex > last) {
      this.activeChipIndex = -1;
      focusElement(this.textInputRef.value);
    } else {
      this.activeChipIndex = newIndex;
      this.focusChip();
    }
    this.updateActiveItemIndex(-1);
  }

  private focusChip(): void {
    const guid = this.selectedItems[this.activeChipIndex]?.guid;

    const chip = guid
      ? this.referenceEl?.querySelector<Chip["el"]>(`#${IDS.chip(guid)}`)
      : undefined;
    chip?.setFocus();
  }

  private scrollToActiveOrSelectedItem(scrollToSelected = false): void {
    const item =
      scrollToSelected && this.selectedItems?.length
        ? this.selectedItems[0]
        : this.keyboardNavItems[this.activeItemIndex];
    const listContainer = this.listContainerEl;

    if (!item || !listContainer) {
      return;
    }

    item.scrollIntoView({ block: "nearest" });

    const stickyHeight = this.stickyHeaderEl?.offsetHeight || 0;

    const itemRect = item.getBoundingClientRect();
    const containerRect = listContainer.getBoundingClientRect();

    if (itemRect.top < containerRect.top + stickyHeight) {
      listContainer.scrollTop -= containerRect.top + stickyHeight - itemRect.top;
    } else {
      const stickyFooterHeight = this.contentBottomSlotEl?.getBoundingClientRect().height || 0;
      const visibleBottom = containerRect.bottom - stickyFooterHeight;

      if (itemRect.bottom > visibleBottom) {
        listContainer.scrollTop += Math.ceil(itemRect.bottom - visibleBottom);
      }
    }
  }

  private shiftActiveItemIndex(delta: number): void {
    const { length } = this.keyboardNavItems;
    const newIndex = (this.activeItemIndex + length + delta) % length;
    this.updateActiveItemIndex(newIndex);
    this.scrollToActiveOrSelectedItem();
  }

  private updateActiveItemIndex(index: number): void {
    this.activeItemIndex = index;
    let activeDescendant = "";
    this.keyboardNavItems.forEach((el, i) => {
      if (i === index) {
        el.active = true;
        activeDescendant = `${IDS.item(el.guid)}`;
      } else {
        el.active = false;
      }
    });
    this.activeDescendant = activeDescendant;

    if (this.activeItemIndex > -1) {
      this.activeChipIndex = -1;
    }
  }

  private isMulti(): boolean {
    return !isSingleLike(this.selectionMode);
  }

  private comboboxFocusHandler(event: Event): void {
    const contentTopSlot = this.contentTopSlotRef.value;
    const contentBottomSlot = this.contentBottomSlotEl;
    const path = event.composedPath();

    if (
      this.disabled ||
      (contentTopSlot && path.includes(contentTopSlot)) ||
      (contentBottomSlot && path.includes(contentBottomSlot))
    ) {
      return;
    }

    this.activeChipIndex = -1;
    this.textInputRef.value?.focus();
    if (this.open && this.selectionDisplay === "fit" && this.isMulti()) {
      void this.refreshSelectionDisplay();
    }
  }

  private handleContentTopSlotChange(event: Event): void {
    this.hasContentTop = slotChangeHasAssignedElement(event);
  }

  private handleFloatingKeyDown(event: KeyboardEvent): void {
    if (event.key === "Escape" && !event.defaultPrevented && this.open) {
      this.open = false;
      event.preventDefault();
      void this.setFocus();
    }
  }

  private handleFloatingMouseDown(event: MouseEvent): void {
    for (const target of event.composedPath()) {
      if (target === event.currentTarget) {
        break;
      }

      if (target instanceof Element && isFocusable(target, tabbableOptions)) {
        return;
      }
    }

    event.preventDefault();
  }

  private handleFocusOut(event: FocusEvent): void {
    if (
      (!this.hasContentTop && !this.hasContentBottom) ||
      (event.relatedTarget instanceof Node && this.el.contains(event.relatedTarget))
    ) {
      return;
    }

    this.commitOrClearFilter();
    this.open = false;
  }

  private handleContentBottomSlotChange(event: Event): void {
    this.hasContentBottom = slotChangeHasAssignedElement(event);
  }

  private createScreenReaderItem({
    ariaLabel,
    ariaSelected,
    id,
    textContent,
  }: {
    ariaLabel?: string;
    ariaSelected: boolean;
    id?: string;
    textContent: string | undefined;
  }): JsxNode {
    return (
      <li aria-label={ariaLabel} aria-selected={ariaSelected} id={id} role="option" tabIndex={-1}>
        {textContent}
      </li>
    );
  }

  private handleSelectionModeWarning(): void {
    if (import.meta.env.DEV && this.selectionMode === "single-persist" && this.clearDisabled) {
      logger.warn(`clearDisabled is ignored when selection-mode is set to "single-persist"`);
    }
  }

  private getDescriptionMessage(): string {
    const value = Array.isArray(this.value) ? this.value.join(", ") : this.value;

    return this.readOnly ? this.messages.nonEditable.replace("{value}", `${value}`) : value;
  }

  private getChipLabel(item: HTMLCalciteComboboxItemElement["el"], isAncestors: boolean): string {
    if (!isAncestors) {
      return getLabel(item);
    }

    const ancestors = [...getItemAncestors(item)].reverse();
    return [...ancestors, item].map((el) => getLabel(el)).join(" / ");
  }

  //#endregion

  //#region Rendering

  private renderChip({
    activeChipIndex,
    disabled,
    index,
    item,
    messages,
    readOnly,
    scale,
    isAncestors,
  }: {
    activeChipIndex: number;
    disabled: boolean;
    index: number;
    item: HTMLCalciteComboboxItemElement["el"];
    messages: Combobox["messages"];
    readOnly: boolean;
    scale: Scale;
    isAncestors: boolean;
  }): JsxNode {
    const label = this.getChipLabel(item, isAncestors);

    return (
      <calcite-chip
        appearance={readOnly ? "outline" : "solid"}
        class={{
          [CSS.chip]: true,
          [CSS.disabled]: disabled,
        }}
        closable={!disabled && !readOnly}
        data-testid={`${disabled ? "disabled-chip" : "chip"}-${index}`}
        disabled={disabled}
        icon={item.icon}
        iconFlipRtl={item.iconFlipRtl}
        id={!disabled && item.guid ? `${IDS.chip(item.guid)}` : undefined}
        key={item.guid || item.value || label}
        label={label}
        messageOverrides={
          !disabled
            ? {
                dismissLabel: messages.removeTag.replace("{value}", `${label}`),
              }
            : undefined
        }
        oncalciteChipClose={!disabled ? () => this.calciteChipCloseHandler(item) : undefined}
        onFocusIn={!disabled ? () => (this.activeChipIndex = index) : undefined}
        scale={scale}
        selected={item.selected}
        tabIndex={!disabled && activeChipIndex === index ? 0 : -1}
        title={label}
        value={item.value}
      >
        {label}
      </calcite-chip>
    );
  }

  private renderChipCount(count: number, scale: Scale): JsxNode {
    const label = this.fitUsingCompactCountLabel
      ? `${count}`
      : (this.messages.disabledSelectedCount.replace("{count}", `${count}`) ?? `+${count}`);

    return (
      <calcite-chip
        appearance="solid"
        class={{
          [CSS.chip]: true,
        }}
        closable={false}
        data-testid="selected-chip-count"
        id="selected-chip-count"
        label={label}
        ref={this.selectedChipCountRef}
        scale={scale}
        tabIndex={-1}
        title={label}
      >
        {label}
      </calcite-chip>
    );
  }

  private renderChips(): JsxNode {
    const { activeChipIndex, readOnly, scale, selectionDisplay, selectionMode, messages } = this;
    const chips: JsxNode[] = [];
    const isAncestors = selectionMode === "ancestors";
    const hideSelectedChipsForSelectAll = this.selectAllEnabled && this.allSelected;
    const preserveOrder = selectionDisplay === "all";

    if (hideSelectedChipsForSelectAll) {
      return null;
    }

    let selectedIndex = 0;
    let disabledIndex = 0;

    if (preserveOrder) {
      const selectedChipItems = this.allItems.filter(
        (item) => item.selected && (!isAncestors || !hasActiveChildren(item)),
      );
      const orderedSelectedChipItems = orderByPrevious(selectedChipItems, this.selectedItems);

      orderedSelectedChipItems.forEach((item) => {
        if (item.disabled) {
          chips.push(
            this.renderChip({
              activeChipIndex,
              disabled: true,
              index: disabledIndex++,
              item,
              messages,
              readOnly,
              scale,
              isAncestors,
            }),
          );
          return;
        }

        chips.push(
          this.renderChip({
            activeChipIndex,
            disabled: false,
            index: selectedIndex++,
            item,
            messages,
            readOnly,
            scale,
            isAncestors,
          }),
        );
      });
    } else if (!hideSelectedChipsForSelectAll) {
      this.selectedItems.forEach((item) => {
        chips.push(
          this.renderChip({
            activeChipIndex,
            disabled: item.disabled,
            index: selectedIndex++,
            item,
            messages,
            readOnly,
            scale,
            isAncestors,
          }),
        );
      });
    }

    if (selectionDisplay === "fit") {
      const hiddenSelectedCount = this.selectedHiddenChipsCount;
      const countChipValue =
        this.selectedVisibleChipsCount === 0 ? this.selectedItems.length : hiddenSelectedCount;

      if (hiddenSelectedCount > 0 && !this.deferFitChipCountRender) {
        chips.push(this.renderChipCount(countChipValue, scale));
      }
    }

    return chips.length ? chips : null;
  }

  private renderAllSelectedIndicatorChip(): JsxNode {
    const {
      allSelectedIndicatorChipRef,
      compactSelectionDisplay,
      scale,
      selectedVisibleChipsCount,
    } = this;
    let useFitCompactLabel = false;

    if (this.selectionDisplay === "fit" && this.textInputRef.value && this.chipContainerEl) {
      const chipContainerElGap = parseInt(getComputedStyle(this.chipContainerEl).gap, 10);
      const chipContainerElWidth = getElementWidth(this.chipContainerEl);
      const { fontSize, fontFamily, minInlineSize } = getComputedStyle(this.textInputRef.value);
      // Heuristic placeholder width multiplier for stable hidden chip calculations.
      const placeholderWidthMultiplier = 0.55;
      const inputMinWidth = parseFloat(minInlineSize) || parseInt(calciteSize48, 10);
      const measuredPlaceholderWidth = getTextWidth(this.placeholder, `${fontSize} ${fontFamily}`);
      const placeholderWidth =
        measuredPlaceholderWidth > 0
          ? measuredPlaceholderWidth
          : Math.max(
              inputMinWidth,
              Math.round(
                (this.placeholder?.length || 0) *
                  (parseFloat(fontSize) || parseInt(calciteSize48, 10)) *
                  placeholderWidthMultiplier,
              ),
            );
      const selectedIndicatorChipElWidth = getElementWidth(this.selectedIndicatorChipRef.value);
      useFitCompactLabel = this.getFitCompactDisplayState({
        chipContainerElGap,
        chipContainerElWidth,
        inputMinWidth,
        placeholderWidth,
        selectedIndicatorChipElWidth,
      }).hideSelectedChips;
    }

    const useCompactAllLabel = compactSelectionDisplay || useFitCompactLabel;
    const label = useCompactAllLabel ? this.messages.all : this.messages.allSelected;
    const showAllSelectedChip =
      this.allSelected &&
      (this.selectionDisplay === "single" ||
        !selectedVisibleChipsCount ||
        this.selectionDisplay === "all");

    return (
      <calcite-chip
        class={{
          [CSS.chip]: true,
          [CSS.chipInvisible]: !showAllSelectedChip,
          [CSS.allSelected]: true,
        }}
        data-testid="all-selected-indicator-chip"
        label={label}
        ref={allSelectedIndicatorChipRef}
        scale={scale}
        title={label}
        value=""
      >
        {label}
      </calcite-chip>
    );
  }

  private renderSelectedIndicatorChip(): JsxNode {
    const { compactSelectionDisplay, selectionDisplay, scale, selectedIndicatorChipRef } = this;
    let chipInvisible = false;
    let label: string | undefined;
    const selectedItemsCount = this.getSelectedItems().length;

    if (compactSelectionDisplay) {
      chipInvisible = true;
    } else {
      if (selectionDisplay === "single") {
        if (this.allSelected) {
          chipInvisible = true;
        } else if (selectedItemsCount > 0) {
          chipInvisible = false;
        } else {
          chipInvisible = true;
        }
        label = `${selectedItemsCount} ${this.messages.selected}`;
      }
    }
    return (
      <calcite-chip
        class={{
          [CSS.chip]: true,
          [CSS.chipInvisible]: chipInvisible,
        }}
        label={label}
        ref={selectedIndicatorChipRef}
        scale={scale}
        title={label}
        value=""
      >
        {label}
      </calcite-chip>
    );
  }

  private renderSelectedIndicatorChipCompact(): JsxNode {
    const { compactSelectionDisplay, selectionDisplay, scale } = this;
    let chipInvisible = false;
    let label: string | undefined;
    const selectedItemsCount = this.getSelectedItems().length;

    if (compactSelectionDisplay) {
      if (this.allSelected) {
        chipInvisible = true;
      } else if (selectionDisplay === "single") {
        chipInvisible = !(selectedItemsCount > 0);
        label = `${selectedItemsCount}`;
      }
    } else {
      chipInvisible = true;
    }
    return (
      <calcite-chip
        class={{
          [CSS.chip]: true,
          [CSS.chipInvisible]: chipInvisible,
        }}
        label={label}
        scale={scale}
        title={label}
        value=""
      >
        {label}
      </calcite-chip>
    );
  }

  private renderInput(): JsxNode {
    const { guid, disabled, placeholder, selectionMode, selectedItems, open } = this;
    const single = isSingleLike(selectionMode);
    const selectedItem = selectedItems[0];
    const showLabel = !open && single && !!selectedItem && !this.filterText;

    return (
      <span
        class={{
          [CSS.inputWrap]: true,
          [CSS.inputWrapSingle]: single,
        }}
      >
        {showLabel && (
          <span
            class={{
              [CSS.label]: true,
              [CSS.labelIcon]: !!selectedItem?.icon,
            }}
            key="label"
          >
            {getLabel(selectedItem)}
          </span>
        )}
        <input
          aria-activedescendant={this.activeDescendant}
          aria-controls={`${IDS.listbox(guid)}`}
          aria-errormessage={IDS.validationMessage}
          aria-owns={`${IDS.listbox(guid)}`}
          ariaAutoComplete="list"
          ariaDescription={this.getDescriptionMessage()}
          ariaExpanded={open}
          ariaHasPopup="listbox"
          ariaInvalid={this.status === "invalid"}
          ariaLabel={getLabelText(this)}
          class={{
            [CSS.input]: true,
            [CSS.inputSingle]: true,
            [CSS.inputHidden]: showLabel,
            [CSS.inputIcon]: this.showingInlineIcon && !!this.placeholderIcon,
          }}
          data-testid="input"
          disabled={disabled}
          id={`${IDS.input(guid)}`}
          key="input"
          onFocus={this.comboboxFocusHandler}
          onInput={this.inputHandler}
          placeholder={placeholder}
          readOnly={this.readOnly}
          ref={this.textInputRef}
          required={this.required}
          role="combobox"
          tabIndex={this.activeChipIndex === -1 ? 0 : -1}
          type="text"
          value={this.filterText}
        />
      </span>
    );
  }

  private renderListBoxOptions(): JsxNode {
    const mappedListBoxOptions = this.keyboardNavItems.map((item) =>
      this.createScreenReaderItem({
        ariaLabel: item.label,
        ariaSelected: item.selected,
        id: `${IDS.item(item.guid)}`,
        textContent: item.heading,
      }),
    );

    if (
      this.selectAllEnabled &&
      !this.noMatchesFound &&
      this.selectionMode !== "single" &&
      this.selectionMode !== "single-persist"
    ) {
      const selectAllComboboxItem = this.createScreenReaderItem({
        ariaLabel: this.messages.selectAll,
        ariaSelected: this.allSelected,
        textContent: this.messages.selectAll,
      });

      if (selectAllComboboxItem) {
        mappedListBoxOptions.unshift(selectAllComboboxItem);
      }
    }

    return mappedListBoxOptions;
  }

  private renderFloatingUIContainer(): JsxNode {
    const { messages, setFloatingEl, setContainerEl, open, scale } = this;
    const classes = {
      [CSS.listContainer]: true,
      [FloatingCSS.animation]: true,
      [FloatingCSS.animationActive]: open,
    };

    const label = (this.filterText && messages.add.replace("{text}", `${this.filterText}`)) ?? "";

    return (
      <div
        class={CSS.floatingUIContainer}
        onKeyDown={this.handleFloatingKeyDown}
        onMouseDown={this.handleFloatingMouseDown}
        popover="manual"
        ref={setFloatingEl}
      >
        <div class={classes} ref={setContainerEl}>
          <div class={CSS.stickyHeader} ref={this.setStickyHeaderEl}>
            <div
              class={{
                [CSS.contentTop]: true,
                [CSS.contentTopHidden]: !this.hasContentTop || this.noMatchesFound,
              }}
              ref={this.contentTopSlotRef}
            >
              <slot name={SLOTS.contentTop} onSlotChange={this.handleContentTopSlotChange} />
            </div>
            {this.selectAllEnabled &&
              !this.noMatchesFound &&
              this.selectionMode !== "single" &&
              this.selectionMode !== "single-persist" && (
                <calcite-combobox-item
                  ariaHidden="true"
                  class={CSS.selectAll}
                  data-testid="select-all-item"
                  heading={messages.selectAll}
                  id={`${this.guid}-select-all-enabled-interactive`}
                  indeterminate={this.indeterminate}
                  label={messages.selectAll}
                  ref={this.selectAllComboboxItemRef}
                  scale={scale}
                  selected={this.allSelected}
                  tabIndex="-1"
                  value="select-all"
                />
              )}
          </div>
          <ul ariaHidden="true" class={{ [CSS.list]: true, [CSS.listHide]: !open }}>
            <slot />
            {this.noMatchesFound &&
              (this.allowCustomValues ? (
                <li
                  aria-label={label}
                  class={CSS.noMatches}
                  onClick={this.customChipAddHandler}
                  role="option"
                  tabIndex={0}
                >
                  {highlightText({
                    text: label,
                    pattern: new RegExp(`(${escapeRegExp(this.filterText)})`, "i"),
                  })}
                </li>
              ) : (
                <li
                  class={{
                    [CSS.noMatchesPlaceholder]: true,
                    [CSS.noMatches]: true,
                  }}
                >
                  {messages.noMatches}
                </li>
              ))}
          </ul>
          <div
            class={{
              [CSS.contentBottom]: true,
              [CSS.contentBottomHidden]: !this.hasContentBottom || this.noMatchesFound,
            }}
            ref={this.setContentBottomSlotEl}
          >
            <slot name={SLOTS.contentBottom} onSlotChange={this.handleContentBottomSlotChange} />
          </div>
        </div>
      </div>
    );
  }

  private renderSelectedOrPlaceholderIcon(): JsxNode {
    const { open, placeholderIcon, placeholderIconFlipRtl, selectedItems } = this;
    const selectedItem = selectedItems[0];
    const selectedIcon = selectedItem?.icon;
    const showPlaceholder = placeholderIcon && (open || !selectedItem);

    return (
      this.showingInlineIcon && (
        <span class={CSS.iconStart} key="selected-placeholder-icon">
          <calcite-icon
            class={{
              [CSS.selectedIcon]: !showPlaceholder,
              [CSS.placeholderIcon]: showPlaceholder,
            }}
            flipRtl={showPlaceholder ? placeholderIconFlipRtl : selectedItem.iconFlipRtl}
            icon={showPlaceholder ? placeholderIcon : selectedIcon}
            scale={getIconScale(this.scale)}
          />
        </span>
      )
    );
  }

  private renderChevronIcon(): JsxNode {
    const { open } = this;
    return (
      <span class={CSS.iconEnd} key="chevron">
        <calcite-icon
          class={CSS.icon}
          icon={open ? ICONS.chevronUp : ICONS.chevronDown}
          scale={getIconScale(this.scale)}
        />
      </span>
    );
  }

  override render(): JsxNode {
    const { selectionDisplay, guid, label, open, readOnly } = this;
    const singleSelectionMode = isSingleLike(this.selectionMode);
    const allSelectionDisplay = selectionDisplay === "all";
    const singleSelectionDisplay = selectionDisplay === "single";
    const fitSelectionDisplay = !singleSelectionMode && selectionDisplay === "fit";
    const showIndicatorChips = !singleSelectionMode && !allSelectionDisplay;
    const showSingleIndicatorChips = showIndicatorChips && !fitSelectionDisplay;
    const hasClearableSelection = this.items.some((item) => item.selected && !item.disabled);
    const isClearable =
      !this.clearDisabled &&
      this.selectionMode !== "single-persist" &&
      !!this.value?.length &&
      hasClearableSelection;
    return (
      <this.interactiveContainer disabled={this.disabled}>
        {this.labelText && (
          <InternalLabel
            labelText={this.labelText}
            onClick={this.onLabelClick}
            required={this.required}
            tooltipText={this.messages.required}
          />
        )}
        <div
          ariaLive="polite"
          class={{
            [CSS.wrapper]: true,
            [CSS.wrapperSingle]: singleSelectionMode || !this.selectedItems.length,
            [CSS.wrapperActive]: open,
          }}
          onClick={this.clickHandler}
          onKeyDown={this.keyDownHandler}
          ref={this.setReferenceEl}
        >
          {this.renderSelectedOrPlaceholderIcon()}
          <div
            class={{
              [CSS.gridInput]: true,
              [CSS.selectionDisplayFit]: fitSelectionDisplay,
              [CSS.selectionDisplaySingle]: singleSelectionDisplay,
            }}
            key="grid"
            ref={this.setChipContainerEl}
          >
            {!singleSelectionMode && !singleSelectionDisplay && this.renderChips()}
            {!singleSelectionMode &&
              !singleSelectionDisplay &&
              this.selectAllEnabled &&
              allSelectionDisplay &&
              this.renderAllSelectedIndicatorChip()}
            {showSingleIndicatorChips && this.renderSelectedIndicatorChip()}
            {showSingleIndicatorChips && this.renderSelectedIndicatorChipCompact()}
            {showIndicatorChips && this.renderAllSelectedIndicatorChip()}
            <label
              class={CSS_UTILITY.screenReaderText}
              htmlFor={`${IDS.input(guid)}`}
              id={`${IDS.label(guid)}`}
            >
              {label}
            </label>
            {this.renderInput()}
          </div>
          {!readOnly && isClearable ? (
            <ClearButton
              ariaLabel={this.messages.clear}
              disabled={this.disabled}
              ref={this.clearButtonRef}
              scale={this.scale}
              title={this.messages.clear}
            />
          ) : null}
          {!readOnly && this.renderChevronIcon()}
        </div>
        <ul
          aria-labelledby={`${IDS.label(guid)}`}
          ariaMultiSelectable="true"
          class={CSS_UTILITY.screenReaderText}
          id={`${IDS.listbox(guid)}`}
          role="listbox"
          tabIndex={-1}
        >
          {this.renderListBoxOptions()}
        </ul>
        {this.renderFloatingUIContainer()}
        {this.validationMessage && this.status === "invalid" ? (
          <Validation
            icon={this.validationIcon}
            id={IDS.validationMessage}
            message={this.validationMessage}
            scale={this.scale}
            status={this.status}
          />
        ) : null}
      </this.interactiveContainer>
    );
  }

  //#endregion
}
