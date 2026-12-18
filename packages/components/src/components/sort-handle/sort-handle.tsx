import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, method, JsxNode } from "@arcgis/lumina";
import { Scale } from "../types";
import {
  type FlipPlacement,
  type LogicalPlacement,
  type OverlayPositioning,
  defaultMenuPlacement,
} from "../../controllers/useFloatingUi";
import { useT9n } from "../../controllers/useT9n";
import type { Dropdown } from "../dropdown/dropdown";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, ICONS, IDS, REORDER_VALUES, SLOTS, SUBSTITUTIONS } from "./resources";
import {
  MoveEventDetail,
  SortMenuItem,
  Reorder,
  ReorderEventDetail,
  AddEventDetail,
} from "./types";
import { styles } from "./sort-handle.scss";

declare global {
  interface DeclareElements {
    "calcite-sort-handle": SortHandle;
  }
}

/** @internal */
export class SortHandle extends LitElement {
  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private dropdownEl?: Dropdown["el"];

  private focusSetter = useFocusable<this>()(this).setFocus;

  get hasSetInfo(): boolean {
    return typeof this.setPosition === "number" && typeof this.setSize === "number";
  }

  get hasValidSetInfo(): boolean {
    return this.hasSetInfo
      ? this.setPosition! > 0 && this.setPosition! <= this.setSize! && this.setSize! > 0
      : true;
  }

  get hasReorderItems(): boolean {
    return !this.sortDisabled && this.hasValidSetInfo;
  }

  get hasMoveToItems(): boolean {
    return this.moveToItems.length > 0;
  }

  get hasAddToItems(): boolean {
    return this.addToItems.length > 0;
  }

  get reorderGroupTitle(): string {
    return this.hasMoveToItems || this.hasAddToItems ? this.messages.reorder : "";
  }

  get hasNoItems(): boolean {
    return !this.hasReorderItems && !this.hasMoveToItems && !this.hasAddToItems;
  }

  get hasAllReorderItemsDisabled(): boolean {
    return (
      this.hasReorderItems &&
      this.isTopReorderDisabled &&
      this.isUpReorderDisabled &&
      this.isDownReorderDisabled &&
      this.isBottomReorderDisabled
    );
  }

  get hasOnlyDisabledReorderItems(): boolean {
    return (
      this.hasReorderItems &&
      !this.hasMoveToItems &&
      !this.hasAddToItems &&
      this.hasAllReorderItemsDisabled
    );
  }

  get isTopReorderDisabled(): boolean {
    const { setPosition } = this;

    return setPosition === 1 || setPosition === 2;
  }

  get isUpReorderDisabled(): boolean {
    return this.setPosition === 1;
  }

  get isDownReorderDisabled(): boolean {
    return this.hasSetInfo && this.setPosition === this.setSize;
  }

  get isBottomReorderDisabled(): boolean {
    const { setPosition, setSize } = this;

    return this.hasSetInfo && (setPosition === setSize || setPosition === setSize! - 1);
  }

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region Public Properties

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * @internal
   * @copyDoc
   */
  @property() flipPlacements?: FlipPlacement[];

  /**
   * @internal
   * @copyDoc
   */
  @property() label?: string;

  /**
   * @internal
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * Made into a prop for testing purposes only.
   */
  @property({ useDefault: true }) messages = useT9n<typeof T9nStrings>({ blocking: true });

  /**
   * Defines the "Add to" items.
   *
   * @internal
   */
  @property({ useDefault: true }) addToItems: SortMenuItem[] = [];

  /**
   * Defines the "Move to" items.
   *
   * @internal
   */
  @property({ useDefault: true }) moveToItems: SortMenuItem[] = [];

  /**
   * When `true`, displays and positions the component.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) open = false;

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) overlayPositioning: OverlayPositioning =
    "absolute";

  /**
   * Determines where the component will be positioned relative to the container element.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) placement: LogicalPlacement = defaultMenuPlacement;

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the handle's current position.
   *
   * @internal
   */
  @property() setPosition?: number;

  /**
   * Specifies the total number of sortable items.
   *
   * @internal
   */
  @property() setSize?: number;

  /**
   * When `true`, prevents sorting of items.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) sortDisabled = false;

  /**
   * @internal
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true, useDefault: true }) topLayerDisabled = false;

  /**
   * Specifies the width of the component.
   *
   * @internal
   */
  @property({ reflect: true }) widthScale?: Scale;

  //#endregion

  //#region Public Methods

  /**
   * Sets focus on the component.
   *
   * @internal
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => this.dropdownEl, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when an add item has been selected.
   *
   * @internal
   */
  calciteSortHandleAdd = createEvent<AddEventDetail>({ cancelable: true });

  /**
   * Fires when the component is requested to be closed and before the closing transition begins.
   *
   * @internal
   */
  calciteSortHandleBeforeClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is added to the DOM but not rendered, and before the opening transition begins.
   *
   * @internal
   */
  calciteSortHandleBeforeOpen = createEvent({ cancelable: false });

  /**
   * Fires when the component is closed and animation is complete.
   *
   * @internal
   */
  calciteSortHandleClose = createEvent({ cancelable: false });

  /**
   * Fires when a move item has been selected.
   *
   * @internal
   */
  calciteSortHandleMove = createEvent<MoveEventDetail>({ cancelable: true });

  /**
   * Fires when the component is open and animation is complete.
   *
   * @internal
   */
  calciteSortHandleOpen = createEvent({ cancelable: false });

  /**
   * Fires when a reorder has been selected.
   *
   * @internal
   */
  calciteSortHandleReorder = createEvent<ReorderEventDetail>({ cancelable: true });

  //#endregion

  //#region Lifecycle

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (changes.has("open") && (this.hasUpdated || this.open !== false)) {
      this.openHandler();
    }
  }

  //#endregion

  //#region Private Methods

  private openHandler(): void {
    if (this.disabled) {
      this.open = false;
      return;
    }

    if (this.dropdownEl && this.dropdownEl.open !== this.open) {
      // we set the property instead of the attribute to ensure dropdown's open/close events are emitted properly
      this.dropdownEl.open = this.open;
    }
  }

  private setDropdownEl(el: Dropdown["el"]): void {
    if (!el) {
      return;
    }
    this.dropdownEl = el;
    this.openHandler();
  }

  private getLabel(): string {
    const { label, messages, setPosition, setSize, hasSetInfo } = this;

    if (!hasSetInfo) {
      return label ?? "";
    }

    let formattedLabel = label
      ? messages.repositionLabel.replace(SUBSTITUTIONS.label, label)
      : messages.reposition;

    formattedLabel = formattedLabel.replace(
      SUBSTITUTIONS.position,
      setPosition ? setPosition.toString() : "",
    );

    return formattedLabel.replace(SUBSTITUTIONS.total, setSize ? setSize.toString() : "");
  }

  private handleBeforeOpen(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteSortHandleBeforeOpen.emit();
  }

  private handleOpen(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteSortHandleOpen.emit();
    this.open = true;
  }

  private handleBeforeClose(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteSortHandleBeforeClose.emit();
  }

  private handleClose(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteSortHandleClose.emit();
    this.open = false;
  }

  private handleReorder(event: Event): void {
    this.calciteSortHandleReorder.emit({
      reorder: (event.target as HTMLElement).dataset.value as Reorder,
    });
  }

  private handleMoveTo(event: Event): void {
    const id = (event.target as HTMLElement).dataset.id;
    const moveTo = this.moveToItems.find((item) => item.id === id)!;
    this.calciteSortHandleMove.emit({ moveTo });
  }

  private handleAddTo(event: Event): void {
    const id = (event.target as HTMLElement).dataset.id;
    const addTo = this.addToItems.find((item) => item.id === id)!;
    this.calciteSortHandleAdd.emit({ addTo });
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const {
      disabled,
      flipPlacements,
      hasOnlyDisabledReorderItems,
      open,
      overlayPositioning,
      placement,
      scale,
      widthScale,
      hasNoItems,
    } = this;

    const text = this.getLabel();
    const isDisabled = disabled || hasNoItems || hasOnlyDisabledReorderItems;

    return (
      <this.interactiveContainer disabled={disabled}>
        <calcite-dropdown
          class={CSS.dropdown}
          disabled={isDisabled}
          flipPlacements={flipPlacements}
          oncalciteDropdownBeforeClose={this.handleBeforeClose}
          oncalciteDropdownBeforeOpen={this.handleBeforeOpen}
          oncalciteDropdownClose={this.handleClose}
          oncalciteDropdownOpen={this.handleOpen}
          overlayPositioning={overlayPositioning}
          placement={placement}
          ref={this.setDropdownEl}
          scale={scale}
          topLayerDisabled={this.topLayerDisabled}
          width={widthScale}
        >
          <calcite-action
            active={open}
            aria={{ expanded: open }}
            class={CSS.handle}
            dragHandle
            icon={disabled ? ICONS.blank : ICONS.drag}
            label={text}
            scale={scale}
            slot={SLOTS.trigger}
            text={text}
            title={text}
          />
          {this.renderReorderGroup()}
          {this.renderMoveToGroup()}
          {this.renderAddToGroup()}
        </calcite-dropdown>
      </this.interactiveContainer>
    );
  }

  private renderAddToItem(addToItem: SortMenuItem): JsxNode {
    return (
      <calcite-dropdown-item
        data-id={addToItem.id}
        key={addToItem.id}
        label={addToItem.label}
        oncalciteDropdownItemSelect={this.handleAddTo}
      >
        {addToItem.label}
      </calcite-dropdown-item>
    );
  }

  private renderMoveToItem(moveToItem: SortMenuItem): JsxNode {
    return (
      <calcite-dropdown-item
        data-id={moveToItem.id}
        key={moveToItem.id}
        label={moveToItem.label}
        oncalciteDropdownItemSelect={this.handleMoveTo}
      >
        {moveToItem.label}
      </calcite-dropdown-item>
    );
  }

  private renderReorderGroup(): JsxNode {
    return this.hasReorderItems ? (
      <calcite-dropdown-group
        groupTitle={this.reorderGroupTitle}
        id={IDS.reorder}
        key="reorder"
        scale={this.scale}
        selectionMode="none"
      >
        {this.renderTop()}
        {this.renderUp()}
        {this.renderDown()}
        {this.renderBottom()}
      </calcite-dropdown-group>
    ) : null;
  }

  private renderAddToGroup(): JsxNode {
    const { messages, addToItems, scale, hasAddToItems } = this;

    return hasAddToItems ? (
      <calcite-dropdown-group
        groupTitle={messages.addTo}
        id={IDS.add}
        key="add-to-items"
        scale={scale}
        selectionMode="none"
      >
        {addToItems.map((addToItem) => this.renderAddToItem(addToItem))}
      </calcite-dropdown-group>
    ) : null;
  }

  private renderMoveToGroup(): JsxNode {
    const { messages, moveToItems, scale, hasMoveToItems } = this;

    return hasMoveToItems ? (
      <calcite-dropdown-group
        groupTitle={messages.moveTo}
        id={IDS.move}
        key="move-to-items"
        scale={scale}
        selectionMode="none"
      >
        {moveToItems.map((moveToItem) => this.renderMoveToItem(moveToItem))}
      </calcite-dropdown-group>
    ) : null;
  }

  private renderDropdownItem(positionIndex: number, label: string, disabled = false): JsxNode {
    return (
      <calcite-dropdown-item
        data-value={REORDER_VALUES[positionIndex]}
        disabled={disabled}
        key={REORDER_VALUES[positionIndex]}
        label={label}
        oncalciteDropdownItemSelect={this.handleReorder}
      >
        {label}
      </calcite-dropdown-item>
    );
  }

  private renderTop(): JsxNode {
    return this.renderDropdownItem(0, this.messages.moveToTop, this.isTopReorderDisabled);
  }

  private renderUp(): JsxNode {
    return this.renderDropdownItem(1, this.messages.moveUp, this.isUpReorderDisabled);
  }

  private renderDown(): JsxNode {
    return this.renderDropdownItem(2, this.messages.moveDown, this.isDownReorderDisabled);
  }

  private renderBottom(): JsxNode {
    return this.renderDropdownItem(3, this.messages.moveToBottom, this.isBottomReorderDisabled);
  }

  //#endregion
}
