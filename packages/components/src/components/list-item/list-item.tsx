import { isEqual } from "es-toolkit";
import { PropertyValues } from "lit";
import { createRef } from "lit/directives/ref.js";
import {
  LitElement,
  property,
  createEvent,
  h,
  method,
  state,
  JsxNode,
  ToEvents,
} from "@arcgis/lumina";
import { useDirection } from "@arcgis/lumina/controllers";
import {
  getFirstTabbable,
  slotChangeGetAssignedElements,
  slotChangeHasAssignedElement,
} from "../../utils/dom";
import type {
  SelectionMode,
  SelectionAppearance,
  InteractionMode,
  Scale,
  FlipContext,
} from "../types";
import type { IconName } from "../icon/types";
import { type SortableComponentItem } from "../../controllers/useSortable";
import type { SortMenuItem } from "../sort-handle/types";
import { useT9n } from "../../controllers/useT9n";
import type { SortHandle } from "../sort-handle/sort-handle";
import type { List } from "../list/list";
import { getIconScale } from "../../utils/component";
import { ListDisplayMode } from "../list/types";
import { styles as sortableStyles } from "../../styles/component/sortable.scss";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import T9nStrings from "./assets/t9n/messages.en.json";
import { getDepth, getListItemChildren, listSelector } from "./utils";
import { CSS, activeCellTestAttribute, ICONS, SLOTS } from "./resources";
import { styles } from "./list-item.scss";
import type { ListItemGroup } from "../list-item-group/list-item-group";
import { createObserver } from "../../utils/observers";

declare global {
  interface DeclareElements {
    "calcite-list-item": ListItem;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color when hovered.
     *
     * @public
     */
    "--calcite-list-background-color-hover": "*";
    /**
     * Specifies the component's background color when pressed.
     *
     * @public
     */
    "--calcite-list-background-color-press": "*";
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-list-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-list-border-color": "*";
    /**
     * Specifies the content color.
     *
     * @public
     */
    "--calcite-list-content-text-color": "*";
    /**
     * Specifies the `description` color.
     *
     * @public
     */
    "--calcite-list-description-text-color": "*";
    /**
     * Specifies the component's icon color.
     *
     * @public
     */
    "--calcite-list-icon-color": "*";
    /**
     * Specifies the `label` color.
     *
     * @public
     */
    "--calcite-list-label-text-color": "*";
    /**
     * Specifies the component's selection border color.
     *
     * @public
     */
    "--calcite-list-selection-border-color": "*";
  }
}

/** @public */
interface ListItemSlots {
  /**
   * A slot for adding `calcite-list`, `calcite-list-item` and `calcite-list-item-group` elements.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding actionable `calcite-action` elements before the content of the component.
   *
   * @public
   */
  "actions-start": Node[];
  /**
   * A slot for adding non-actionable elements before the component's `label` and `description`.
   *
   * @public
   */
  "content-start": Node[];
  /**
   * A slot for adding non-actionable, centered content in place of the component's `label` and `description`.
   *
   * @public
   */
  content: Node[];
  /**
   * A slot for adding non-actionable elements after the component's `label` and `description`.
   *
   * @public
   */
  "content-end": Node[];
  /**
   * A slot for adding actionable `calcite-action` elements after the component's content.
   *
   * @public
   */
  "actions-end": Node[];
  /**
   * A slot for adding content below the component's `label` and `description`.
   *
   * @public
   */
  "content-bottom": Node[];
  /**
   * A slot for adding description.
   *
   * @public
   */
  description: Node[];
}

const focusMap = new Map<List["el"], number | undefined>();

/**
 * @public
 * @docGroup List
 * @parent calcite-list
 */
export class ListItem extends LitElement implements SortableComponentItem {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ListItemSlots;

  //#endregion

  //#region Static Members

  static override styles = [styles, sortableStyles];

  //#endregion

  //#region Private Properties

  private actionsEndRef = createRef<HTMLDivElement>();

  private actionsStartRef = createRef<HTMLDivElement>();

  private containerRef = createRef<HTMLDivElement>();

  private contentRef = createRef<HTMLDivElement>();

  private defaultSlotRef = createRef<HTMLSlotElement>();

  private direction = useDirection();

  private handleGridRef = createRef<HTMLDivElement>();

  private sortHandleEl?: SortHandle["el"];

  private descriptionSlotElements: Element[] = [];

  private descriptionSlotObserver = createObserver("mutation", () =>
    this.updateDescription(this.descriptionSlotElements),
  );

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  @state() hasActionsEnd = false;

  @state() hasActionsStart = false;

  @state() hasContentBottom = false;

  @state() hasContentEnd = false;

  @state() hasContentStart = false;

  @state() hasCustomContent = false;

  @state() hasSlottedDescription = false;

  @state() level?: number;

  @state() expandable = false;

  @state() parentListEl?: List["el"];

  //#endregion

  //#region Public Properties

  /**
   * Sets the item as focusable. Only one item should be focusable within a list.
   */
  @property({ useDefault: true }) active = false;

  /**
   * Sets the item to display a border.
   */
  @property({ useDefault: true }) bordered = false;

  /**
   * Prevents reordering the component.
   */
  @property({ useDefault: true }) sortDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) closable = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) closed = false;

  /**
   * @public
   * @copyDoc
   */
  @property() description?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * When `true`, the item is not draggable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) dragDisabled = false;

  /**
   * When `true`, the component displays a draggable button.
   */
  @property({ reflect: true, useDefault: true }) dragHandle = false;

  /**
   * When `true`, expands the component and its contents.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) expanded = false;

  /**
   * Hides the component when filtered.
   */
  @property({ reflect: true, useDefault: true }) filterHidden = false;

  /**
   * Specifies the interaction mode of the component - `"interactive"` (allows interaction styling and pointer changes on hover), `"static"` (does not allow interaction styling and pointer changes on hover), The `"static"` value should only be used when `selectionMode` is `"none"`.
   */
  @property({ reflect: true }) interactionMode?: InteractionMode;

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * Provides additional metadata to the component. Primary use is for a filter on the parent `calcite-list`.
   *
   * @public
   */
  @property() metadata?: Record<string, unknown>;

  /**
   * Specifies the nesting behavior of `calcite-list-item`s.
   */
  @property({ reflect: true, useDefault: true }) displayMode: ListDisplayMode = "flat";

  /**
   * Defines the "Add to" items.
   */
  @property({ useDefault: true }) addToItems: SortMenuItem[] = [];

  /**
   * Defines the "Move to" items.
   */
  @property({ useDefault: true }) moveToItems: SortMenuItem[] = [];

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) selected = false;

  /**
   * Specifies the component's selection appearance.
   *
   * - `"icon"` displays a checkmark or dot.
   * - `"highlight"` displays background highlight.
   * - `"border"` displays a border. [Deprecated] in v5.0.0, removal target v7.0.0 - use `"highlight"` instead.
   * @internal
   */
  @property({ reflect: true }) selectionAppearance!: Extract<
    "icon" | "border" | "highlight",
    SelectionAppearance
  >;

  /**
   * Specifies the selection mode of the component.
   *
   * - `"multiple"` allows any number of selections.
   * - `"single"` allows only one selection.
   * - `"single-persist"` allows one selection and prevents de-selection.
   * - `"none"` does not allow any selections.
   */
  @property({ reflect: true }) selectionMode!: Extract<
    "none" | "multiple" | "single" | "single-persist",
    SelectionMode
  >;

  /**
   * Used to determine what menu options are available in the sort-handle
   */
  @property() setPosition?: number;

  /**
   * Used to determine what menu options are available in the sort-handle
   */
  @property() setSize?: number;

  /**
   * When `true`, displays and positions the sort handle.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) sortHandleOpen = false;

  /**
   * When `true`, the component's content displays as inactive.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) unavailable = false;

  /**
   * Specifies the component's value.
   *
   * @public
   */
  @property() value: any;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconStart?: IconName;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconEnd?: IconName;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconFlipRtl?: FlipContext;

  /**
   * @public
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true, useDefault: true }) topLayerDisabled = false;

  /**
   * @internal
   */
  @property() slottedDescription = "";

  //#endregion

  //#region Public Methods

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
      const { containerRef, parentListEl } = this;
      const focusIndex = focusMap.get(parentListEl!);

      if (typeof focusIndex === "number") {
        const cell = this.getGridCells()[focusIndex];
        if (cell) {
          this.focusCell(cell);
          return;
        }
      }

      return {
        target: containerRef.value!,
        includeContainer: true,
        strategy: "focusable",
      };
    }, options);
  }

  //#endregion

  //#region Events

  calciteInternalFocusPreviousItem = createEvent({ cancelable: false });

  calciteInternalListItemActive = createEvent({ cancelable: false });

  calciteInternalListItemChange = createEvent({ cancelable: false });

  calciteInternalListItemSelect = createEvent({ cancelable: false });

  calciteInternalListItemSelectMultiple = createEvent<{
    selectMultiple: boolean;
  }>({ cancelable: false });

  calciteInternalListItemToggle = createEvent({ cancelable: false });

  /**
   * Fires when the close button is clicked.
   *
   * @public
   */
  calciteListItemClose = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is collapsed.
   *
   * @public
   */
  calciteListItemCollapse = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is expanded.
   *
   * @public
   */
  calciteListItemExpand = createEvent({ cancelable: false });

  /**
   * Fires when the component is selected.
   *
   * @public
   */
  calciteListItemSelect = createEvent({ cancelable: false });

  /**
   * Fires when the sort handle is requested to be closed and before the closing transition begins.
   *
   * @public
   */
  calciteListItemSortHandleBeforeClose = createEvent({ cancelable: false });

  /**
   * Fires when the sort handle is added to the DOM but not rendered, and before the opening transition begins.
   *
   * @public
   */
  calciteListItemSortHandleBeforeOpen = createEvent({ cancelable: false });

  /**
   * Fires when the sort handle is closed and animation is complete.
   *
   * @public
   */
  calciteListItemSortHandleClose = createEvent({ cancelable: false });

  /**
   * Fires when the sort handle is open and animation is complete.
   *
   * @public
   */
  calciteListItemSortHandleOpen = createEvent({ cancelable: false });

  /**
   * Fires when the open button is clicked.
   *
   * @public
   */
  calciteListItemToggle = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen<ToEvents<ListItemGroup>["calciteInternalListItemGroupDefaultSlotChange"]>(
      "calciteInternalListItemGroupDefaultSlotChange",
      this.handleCalciteInternalListDefaultSlotChanges,
    );
    this.listen<ToEvents<List>["calciteInternalListDefaultSlotChange"]>(
      "calciteInternalListDefaultSlotChange",
      this.handleCalciteInternalListDefaultSlotChanges,
    );
  }

  override connectedCallback(): void {
    const { el } = this;
    this.parentListEl = el.closest(listSelector) || undefined;
    this.level = getDepth(el) + 1;
    this.setSelectionDefaults();
    if (this.descriptionSlotElements.length > 0) {
      this.updateDescription(this.descriptionSlotElements);
      this.observeDescriptionSlot(this.descriptionSlotElements);
    }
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
    if (changes.has("active") && (this.hasUpdated || this.active !== false)) {
      this.activeHandler(this.active);
    }

    if (changes.has("closed") && (this.hasUpdated || this.closed !== false)) {
      this.handleClosedChange();
    }

    if (changes.has("disabled") && (this.hasUpdated || this.disabled !== false)) {
      this.handleDisabledChange();
    }

    if (changes.has("selected") && (this.hasUpdated || this.selected !== false)) {
      this.handleSelectedChange();
    }

    if (changes.has("sortHandleOpen") && (this.hasUpdated || this.sortHandleOpen !== false)) {
      this.sortHandleOpenHandler();
    }

    if (changes.has("displayMode") && this.hasUpdated) {
      this.handleExpandableChange(this.defaultSlotRef.value);
    }

    const metadataChanged = changes.has("metadata");
    const previousMetadata = changes.get("metadata");
    const shouldEmitMetadataChange = metadataChanged && !isEqual(this.metadata, previousMetadata);

    if (
      (changes.has("label") ||
        changes.has("description") ||
        shouldEmitMetadataChange ||
        changes.has("slottedDescription")) &&
      this.hasUpdated
    ) {
      this.emitCalciteInternalListItemChange();
    }

    if (changes.has("expanded") && changes.get("expanded") !== this.expanded && this.hasUpdated) {
      if (this.expanded) {
        this.handleExpandedChange();
        this.calciteListItemExpand.emit();
      } else {
        this.calciteListItemCollapse.emit();
      }
    }
  }

  disconnectedCallback() {
    this.descriptionSlotObserver?.disconnect();
    focusMap.clear();
  }

  //#endregion

  //#region Private Methods

  private activeHandler(active: boolean): void {
    if (!active) {
      this.focusCell(undefined, false);
    }
  }

  private handleClosedChange(): void {
    this.emitCalciteInternalListItemChange();
  }

  private handleDisabledChange(): void {
    this.emitCalciteInternalListItemChange();
  }

  private handleExpandedChange(): void {
    this.emitCalciteInternalListItemToggle();
  }

  private handleSelectedChange(): void {
    this.calciteInternalListItemSelect.emit();
  }

  private sortHandleOpenHandler(): void {
    if (!this.sortHandleEl || this.sortHandleEl.open === this.sortHandleOpen) {
      return;
    }

    // we set the property instead of the attribute to ensure open/close events are emitted properly
    this.sortHandleEl.open = this.sortHandleOpen;
  }

  private handleCalciteInternalListDefaultSlotChanges(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.handleExpandableChange(this.defaultSlotRef.value);
  }

  private setSortHandleEl(el: SortHandle["el"]): void {
    this.sortHandleEl = el;
    this.sortHandleOpenHandler();
  }

  private handleSortHandleBeforeOpen(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteListItemSortHandleBeforeOpen.emit();
  }

  private handleSortHandleBeforeClose(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteListItemSortHandleBeforeClose.emit();
  }

  private handleSortHandleClose(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.sortHandleOpen = false;
    this.calciteListItemSortHandleClose.emit();
  }

  private handleSortHandleOpen(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.sortHandleOpen = true;
    this.calciteListItemSortHandleOpen.emit();
  }

  private emitInternalListItemActive(): void {
    this.calciteInternalListItemActive.emit();
  }

  private emitCalciteInternalListItemToggle(): void {
    this.calciteInternalListItemToggle.emit();
  }

  private emitCalciteInternalListItemChange(): void {
    this.calciteInternalListItemChange.emit();
  }

  private handleCloseClick(): void {
    this.closed = true;
    this.calciteListItemClose.emit();
  }

  private handleContentSlotChange(event: Event): void {
    this.hasCustomContent = slotChangeHasAssignedElement(event);
  }

  private handleActionsStartSlotChange(event: Event): void {
    this.hasActionsStart = slotChangeHasAssignedElement(event);
  }

  private handleActionsEndSlotChange(event: Event): void {
    this.hasActionsEnd = slotChangeHasAssignedElement(event);
  }

  private handleContentStartSlotChange(event: Event): void {
    this.hasContentStart = slotChangeHasAssignedElement(event);
  }

  private handleContentEndSlotChange(event: Event): void {
    this.hasContentEnd = slotChangeHasAssignedElement(event);
  }

  private handleContentBottomSlotChange(event: Event): void {
    this.hasContentBottom = slotChangeHasAssignedElement(event);
  }

  private setSelectionDefaults(): void {
    const { parentListEl, selectionMode, selectionAppearance } = this;

    if (!parentListEl) {
      return;
    }

    if (!selectionMode) {
      this.selectionMode = parentListEl.selectionMode;
    }

    if (!selectionAppearance) {
      this.selectionAppearance = parentListEl.selectionAppearance;
    }
  }

  private handleExpandableChange(slotEl?: HTMLSlotElement): void {
    if (!slotEl) {
      return;
    }

    const children = getListItemChildren(slotEl);

    children.lists.forEach((list) => {
      list.displayMode = this.displayMode;
    });

    this.expandable =
      this.displayMode === "nested" && (children.lists.length > 0 || children.items.length > 0);
  }

  private handleDefaultSlotChange(event: Event): void {
    this.handleExpandableChange(event.target as HTMLSlotElement);
  }

  private handleDescriptionSlotChange(event: Event): void {
    this.descriptionSlotElements = slotChangeGetAssignedElements(event);
    this.hasSlottedDescription = this.descriptionSlotElements.length > 0;
    this.updateDescription(this.descriptionSlotElements);
    this.descriptionSlotObserver?.disconnect();
    if (this.hasSlottedDescription) {
      this.observeDescriptionSlot(this.descriptionSlotElements);
    }
  }

  private observeDescriptionSlot(assignedElements: Element[]): void {
    assignedElements.forEach((element) =>
      this.descriptionSlotObserver?.observe(element, {
        characterData: true,
        childList: true,
        subtree: true,
      }),
    );
  }

  private updateDescription(elements: Element[]): void {
    this.slottedDescription = elements?.map((el) => el.textContent?.trim()).join(" ");
  }

  private handleToggleClick(): void {
    this.toggle();
  }

  private toggle(value = !this.expanded): void {
    this.expanded = value;
    this.calciteListItemToggle.emit();
  }

  private handleItemClick(event: PointerEvent): void {
    if (event.defaultPrevented) {
      return;
    }

    this.toggleSelected(event.shiftKey);
  }

  private async toggleSelected(shiftKey: boolean): Promise<void> {
    const { selectionMode, selected } = this;

    if (this.disabled) {
      return;
    }

    if (selectionMode === "multiple" || selectionMode === "single") {
      this.selected = !selected;
    } else if (selectionMode === "single-persist") {
      this.selected = true;
    }

    this.calciteInternalListItemSelectMultiple.emit({
      selectMultiple: shiftKey && selectionMode === "multiple",
    });

    await this.updateComplete;
    this.calciteListItemSelect.emit();
  }

  private getGridCells(): HTMLDivElement[] {
    return [
      this.handleGridRef.value,
      this.actionsStartRef.value,
      this.contentRef.value,
      this.actionsEndRef.value,
    ].filter((el): el is HTMLDivElement => !!(el && !el.hidden));
  }

  private handleItemKeyDown(event: KeyboardEvent): void {
    if (event.defaultPrevented) {
      return;
    }

    const { key } = event;
    const composedPath = event.composedPath();
    const {
      containerRef,
      actionsStartRef: { value: actionsStartEl },
      actionsEndRef: { value: actionsEndEl },
      expanded,
      expandable,
    } = this;

    const cells = this.getGridCells();
    const currentIndex = cells.findIndex((cell) => composedPath.includes(cell));

    if (
      key === "Enter" &&
      actionsStartEl &&
      !composedPath.includes(actionsStartEl) &&
      actionsEndEl &&
      !composedPath.includes(actionsEndEl)
    ) {
      event.preventDefault();
      this.toggleSelected(event.shiftKey);
    } else if (key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = currentIndex + 1;
      if (currentIndex === -1) {
        if (!expanded && expandable) {
          this.toggle(true);
          this.focusCell();
        } else if (cells[0]) {
          this.focusCell(cells[0]);
        }
      } else if (cells[currentIndex] && cells[nextIndex]) {
        this.focusCell(cells[nextIndex]);
      }
    } else if (key === "ArrowLeft") {
      event.preventDefault();
      const prevIndex = currentIndex - 1;
      if (currentIndex === -1) {
        this.focusCell();
        if (expanded && expandable) {
          this.toggle(false);
        } else {
          this.calciteInternalFocusPreviousItem.emit();
        }
      } else if (currentIndex === 0) {
        this.focusCell();
        containerRef.value!.focus();
      } else if (cells[currentIndex] && cells[prevIndex]) {
        this.focusCell(cells[prevIndex]);
      }
    }
  }

  private clearCellFocus(): void {
    this.focusCell();
  }

  private setFocusCell(
    focusEl: HTMLDivElement | undefined,
    focusedEl: HTMLElement | undefined,
    saveFocusIndex: boolean,
  ): void {
    const { parentListEl } = this;

    if (saveFocusIndex) {
      focusMap.set(parentListEl!, undefined);
    }

    const gridCells = this.getGridCells();

    gridCells.forEach((tableCell) => {
      tableCell.removeAttribute("tabindex");
      tableCell.removeAttribute(activeCellTestAttribute);
    });

    if (!focusEl) {
      return;
    }

    if (focusEl === focusedEl) {
      focusEl.tabIndex = 0;
    } else {
      focusEl.removeAttribute("tabindex");
    }

    focusEl.setAttribute(activeCellTestAttribute, "");

    if (saveFocusIndex) {
      focusMap.set(parentListEl!, gridCells.indexOf(focusEl));
    }
  }

  private focusCell(focusEl?: HTMLDivElement, saveFocusIndex = true): void {
    const focusedEl = getFirstTabbable(focusEl);
    this.setFocusCell(focusEl, focusedEl, saveFocusIndex);
    focusedEl?.focus();
  }

  //#endregion

  //#region Rendering

  private renderSelected(): JsxNode {
    const { selected, selectionMode, selectionAppearance } = this;

    if (selectionMode === "none" || selectionAppearance !== "icon") {
      return null;
    }

    return (
      <div
        class={{
          [CSS.selectionContainer]: true,
          [CSS.selectionContainerSingle]:
            selectionMode === "single" || selectionMode === "single-persist",
        }}
        key="selection-container"
        onClick={this.handleItemClick}
      >
        <calcite-icon
          icon={
            selected
              ? selectionMode === "multiple"
                ? ICONS.selectedMultiple
                : ICONS.selectedSingle
              : selectionMode === "multiple"
                ? ICONS.unselectedMultiple
                : ICONS.unselectedSingle
          }
          scale={getIconScale(this.scale)}
        />
      </div>
    );
  }

  private renderDragHandle(): JsxNode {
    const {
      label,
      dragHandle,
      dragDisabled,
      setPosition,
      setSize,
      moveToItems,
      sortDisabled,
      addToItems,
    } = this;

    return dragHandle ? (
      <div
        ariaLabel={label}
        class={{ [CSS.dragContainer]: true, [CSS.gridCell]: true }}
        key="drag-handle-container"
        ref={this.handleGridRef}
        role="gridcell"
      >
        <calcite-sort-handle
          addToItems={addToItems}
          disabled={dragDisabled}
          label={label}
          moveToItems={moveToItems}
          oncalciteSortHandleBeforeClose={this.handleSortHandleBeforeClose}
          oncalciteSortHandleBeforeOpen={this.handleSortHandleBeforeOpen}
          oncalciteSortHandleClose={this.handleSortHandleClose}
          oncalciteSortHandleOpen={this.handleSortHandleOpen}
          overlayPositioning="fixed"
          ref={this.setSortHandleEl}
          scale={this.scale}
          setPosition={setPosition}
          setSize={setSize}
          sortDisabled={sortDisabled}
          topLayerDisabled={this.topLayerDisabled}
        />
      </div>
    ) : null;
  }

  private renderExpanded(): JsxNode {
    const { expanded, expandable, messages, displayMode, scale } = this;

    if (displayMode !== "nested") {
      return null;
    }

    const dir = this.direction;

    const icon = expandable
      ? expanded
        ? ICONS.open
        : dir === "rtl"
          ? ICONS.collapsedRTL
          : ICONS.collapsedLTR
      : ICONS.blank;

    const iconScale = getIconScale(scale);

    const tooltip = expandable ? (expanded ? messages.collapse : messages.expand) : undefined;

    const expandedClickHandler = expandable ? this.handleToggleClick : undefined;

    return (
      <div
        class={CSS.expandedContainer}
        key="expanded-container"
        onClick={expandedClickHandler}
        title={tooltip}
      >
        <calcite-icon icon={icon} key={icon} scale={iconScale} />
      </div>
    );
  }

  private renderActionsStart(): JsxNode {
    const { label, hasActionsStart } = this;
    return (
      <div
        ariaLabel={label}
        class={{ [CSS.actionsStart]: true, [CSS.gridCell]: true }}
        hidden={!hasActionsStart}
        key="actions-start-container"
        ref={this.actionsStartRef}
        role="gridcell"
      >
        <slot name={SLOTS.actionsStart} onSlotChange={this.handleActionsStartSlotChange} />
      </div>
    );
  }

  private renderActionsEnd(): JsxNode {
    const { label, hasActionsEnd, closable, messages } = this;
    return (
      <div
        ariaLabel={label}
        class={{ [CSS.actionsEnd]: true, [CSS.gridCell]: true }}
        hidden={!(hasActionsEnd || closable)}
        key="actions-end-container"
        ref={this.actionsEndRef}
        role="gridcell"
      >
        <slot name={SLOTS.actionsEnd} onSlotChange={this.handleActionsEndSlotChange} />
        {closable ? (
          <calcite-action
            class={CSS.close}
            icon={ICONS.close}
            key="close-action"
            label={messages.close}
            onClick={this.handleCloseClick}
            scale={this.scale}
            text={messages.close}
          />
        ) : null}
      </div>
    );
  }

  private renderContentStart(): JsxNode {
    const { hasContentStart } = this;
    return (
      <div class={CSS.contentStart} hidden={!hasContentStart}>
        <slot name={SLOTS.contentStart} onSlotChange={this.handleContentStartSlotChange} />
      </div>
    );
  }

  private renderCustomContent(): JsxNode {
    const { hasCustomContent } = this;
    return (
      <div class={CSS.customContent} hidden={!hasCustomContent}>
        <slot name={SLOTS.content} onSlotChange={this.handleContentSlotChange} />
      </div>
    );
  }

  private renderIconStart(): JsxNode {
    const { iconStart, iconFlipRtl, scale } = this;

    return iconStart ? (
      <calcite-icon
        class={CSS.icon}
        flipRtl={iconFlipRtl === "both" || iconFlipRtl === "start"}
        icon={iconStart}
        key="icon-start"
        scale={getIconScale(scale)}
      />
    ) : null;
  }

  private renderIconEnd(): JsxNode {
    const { iconEnd, iconFlipRtl, scale } = this;

    return iconEnd ? (
      <calcite-icon
        class={CSS.icon}
        flipRtl={iconFlipRtl === "both" || iconFlipRtl === "end"}
        icon={iconEnd}
        key="icon-end"
        scale={getIconScale(scale)}
      />
    ) : null;
  }

  private renderContentEnd(): JsxNode {
    const { hasContentEnd } = this;
    return (
      <div class={CSS.contentEnd} hidden={!hasContentEnd}>
        <slot name={SLOTS.contentEnd} onSlotChange={this.handleContentEndSlotChange} />
      </div>
    );
  }

  private renderContentBottom(): JsxNode {
    const { hasContentBottom } = this;
    return (
      <div class={CSS.contentBottom} hidden={!hasContentBottom}>
        <slot name={SLOTS.contentBottom} onSlotChange={this.handleContentBottomSlotChange} />
      </div>
    );
  }

  private renderDefaultContainer(): JsxNode {
    return (
      <div
        class={{
          [CSS.nestedContainer]: true,
          [CSS.nestedContainerExpanded]: this.expandable && this.expanded,
        }}
      >
        <slot onSlotChange={this.handleDefaultSlotChange} ref={this.defaultSlotRef} />
      </div>
    );
  }

  private renderContentProperties(): JsxNode {
    const { label, description, hasCustomContent, hasSlottedDescription } = this;

    return (
      <div
        class={CSS.content}
        hidden={hasCustomContent || !(hasSlottedDescription || description || label)}
        key="content"
      >
        {label ? (
          <div class={CSS.label} key="label">
            {label}
          </div>
        ) : null}

        <div
          class={CSS.description}
          hidden={!(hasSlottedDescription || description)}
          key="description"
        >
          <slot name={SLOTS.description} onSlotChange={this.handleDescriptionSlotChange}>
            {description}
          </slot>
        </div>
      </div>
    );
  }

  private renderContentContainer(): JsxNode {
    const { description, label, selectionMode, hasCustomContent, unavailable } = this;
    const hasCenterContent = hasCustomContent || !!label || !!description;
    const content = [
      this.renderContentStart(),
      this.renderIconStart(),
      this.renderCustomContent(),
      this.renderContentProperties(),
      this.renderIconEnd(),
      this.renderContentEnd(),
    ];

    return (
      <div
        ariaLabel={label}
        class={{
          [CSS.gridCell]: true,
          [CSS.contentContainer]: true,
          [CSS.contentContainerUnavailable]: unavailable,
          [CSS.contentContainerSelectable]: selectionMode !== "none",
          [CSS.contentContainerHasCenterContent]: hasCenterContent,
        }}
        key="content-container"
        onClick={this.handleItemClick}
        ref={this.contentRef}
        role="gridcell"
      >
        {content}
      </div>
    );
  }

  override render(): JsxNode {
    const {
      expandable,
      expanded,
      level,
      active,
      label,
      selected,
      selectionAppearance,
      selectionMode,
      interactionMode,
      closed,
      filterHidden,
      bordered,
      disabled,
      hasContentBottom,
    } = this;

    const wrapperBordered = bordered && hasContentBottom;
    const contentContainerWrapperBordered = bordered && !hasContentBottom;
    const showSelectionBorder = selectionMode !== "none" && selectionAppearance === "border";
    const showSelectionHighlight = selectionMode !== "none" && selectionAppearance === "highlight";
    const containerInteractive = interactionMode === "interactive";

    return (
      <this.interactiveContainer disabled={disabled}>
        <div
          class={{
            [CSS.wrapper]: true,
            [CSS.wrapperBordered]: wrapperBordered,
          }}
        >
          <div
            ariaExpanded={expandable ? expanded : undefined}
            ariaLabel={label}
            ariaLevel={level}
            ariaSelected={selected}
            class={{
              [CSS.row]: true,
              [CSS.container]: true,
              [CSS.containerHover]: containerInteractive,
              [CSS.containerBorder]: showSelectionBorder,
              [CSS.containerBorderSelected]: showSelectionBorder && selected,
              [CSS.containerHighlightSelected]: showSelectionHighlight && selected,
            }}
            hidden={closed || filterHidden}
            onFocus={this.clearCellFocus}
            onFocusIn={this.emitInternalListItemActive}
            onKeyDown={this.handleItemKeyDown}
            ref={this.containerRef}
            role="row"
            tabIndex={active ? 0 : -1}
          >
            {this.renderDragHandle()}
            {this.renderSelected()}
            {this.renderExpanded()}
            <div
              class={{
                [CSS.contentContainerWrapper]: true,
                [CSS.contentContainerWrapperBordered]: contentContainerWrapperBordered,
              }}
            >
              {this.renderActionsStart()}
              {this.renderContentContainer()}
              {this.renderActionsEnd()}
            </div>
          </div>
          {this.renderContentBottom()}
        </div>
        {this.renderDefaultContainer()}
      </this.interactiveContainer>
    );
  }

  //#endregion
}
