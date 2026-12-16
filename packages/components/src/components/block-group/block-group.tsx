import { debounce } from "es-toolkit";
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
import { createObserver } from "../../utils/observers";
import {
  AddEventDetail,
  MoveEventDetail,
  ReorderEventDetail,
  SortMenuItem,
} from "../sort-handle/types";
import { DEBOUNCE } from "../../utils/resources";
import { Block } from "../block/block";
import { getRootNode, slotChangeGetAssignedElements } from "../../utils/dom";
import { guid } from "../../utils/guid";
import { useFocusable } from "../../controllers/useFocusable";
import { useCancelable } from "../../controllers/useCancelable";
import { Scale, SelectionMode } from "../types";
import { useInteractive } from "../../controllers/useInteractive";
import { useSortable, type SortMode } from "../../controllers/useSortable";
import { blockGroupSelector, blockSelector, CSS, isBlockGroup } from "./resources";
import { styles } from "./block-group.scss";
import { styles as sortableStyles } from "../../styles/component/sortable.scss";
import { styles as screenReaderStyles } from "../../styles/component/screen-reader.scss";
import type { BlockDragDetail } from "./types";
import type { BlockDragStartDetail } from "./types";
import type { BlockOrderRequestDetail } from "./types";
import { updateBlockChildren } from "./utils";
import type { SortHandle } from "../sort-handle/sort-handle";
import { isBlock } from "../block/resources";
import { toAriaBoolean } from "../../utils/aria";
import { CSS_UTILITY } from "../../utils/resources";

declare global {
  interface DeclareElements {
    "calcite-block-group": BlockGroup;
  }
}

/** @public */
interface BlockGroupSlots {
  /**
   * A slot for adding `calcite-block` elements.
   *
   * @public
   */
  "": Node[];
}

/**
 * @public
 * @docGroup Blocks
 */
export class BlockGroup extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: BlockGroupSlots;

  //#endregion

  //#region Static Members

  static override styles = [styles, screenReaderStyles, sortableStyles];

  //#endregion

  //#region Private Properties

  defaultSlotRef = createRef<HTMLSlotElement>();

  private sortable = useSortable<this>({
    dragSelector: blockSelector,
    handleSelector: "calcite-sort-handle",
    slotRef: this.defaultSlotRef,
  })(this);

  mutationObserver = createObserver("mutation", () => {
    this.updateBlockItemsDebounced();
  });

  private blockAndGroups: (Block["el"] | BlockGroup["el"])[] = [];

  private cancelable = useCancelable<this>()(this);

  private focusSetter = useFocusable<this>()(this).setFocus;

  private parentBlockGroupEl?: BlockGroup["el"];

  private updateBlockItemsDebounced = debounce(this.updateBlockItems, DEBOUNCE.nextTick);

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  @state() assistiveText?: string;

  @state() sortHandleMenuItems: SortMenuItem[] = [];

  //#endregion

  //#region Public Properties

  /**
   * When provided, the method will be called to determine whether the element can be moved from the component.
   * During automatic drag-and-drop, returning `"clone"` leaves a deep DOM clone in the source and moves the original item
   * to the destination. The clone captures the light DOM and attributes at drag start, except for the block's
   * `id`. It does not preserve non-reflected properties or listeners.
   * In automatic mode, the sort menu instead creates a shallow clone in the destination and leaves the original in the source.
   *
   * @public
   */
  @property() canPull?: (detail: BlockDragDetail) => boolean | "clone";

  /**
   * When provided and this block group has a group, the method determines whether an item can be added
   * from another `calcite-block-group`, including one with a different group.
   *
   * @public
   */
  @property() canPut?: (detail: BlockDragDetail) => boolean;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * When `true`, `calcite-block`s are sortable via a draggable button.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) dragEnabled = false;

  /**
   * Specifies the component's group identifier.
   *
   * To drag elements from one `calcite-block-group` into another, both must have the same group value,
   * unless the destination has a group and its `canPut` method allows the transfer.
   *
   * @public
   */
  @property({ reflect: true }) group?: string;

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
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the expansion mode of the component, where:
   *
   * `"multiple"` allows any number of `calcite-block`s to be expanded,
   *
   * `"single"` allows only one `calcite-block` to be expanded, and
   *
   * `"single-persist"` allows one `calcite-block` to be expanded and prevents collapsing.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) expandMode: Extract<
    "single" | "single-persist" | "multiple",
    SelectionMode
  > = "multiple";

  /**
   * When `true`, and a `group` is defined, `calcite-block`s are no longer sortable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) sortDisabled = false;

  /**
   * Specifies who manages item order.
   *
   * In `"manual"` mode, the application handles `calciteBlockGroupOrderRequest` and renders the new order.
   * Items do not reorder during dragging. Transfers require both components to have the same mode.
   *
   * @public
   */
  @property({ reflect: true }) sortMode: SortMode = "automatic";

  //#endregion

  //#region Public Methods

  /**
   * Emits the `calciteBlockGroupOrderChange` event.
   */
  @method()
  emitOrderChangeEvent(detail: BlockDragDetail): void {
    this.calciteBlockGroupOrderChange.emit(detail);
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
    return this.focusSetter(() => this.el, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component's dragging has ended.
   *
   * @public
   */
  calciteBlockGroupDragEnd = createEvent<BlockDragDetail>({
    cancelable: false,
  });

  /**
   * Fires when the component's dragging has started.
   *
   * @public
   */
  calciteBlockGroupDragStart = createEvent<BlockDragStartDetail>({ cancelable: false });

  /**
   * Fires before the component's item order changes.
   *
   * Calling `event.preventDefault()` cancels the proposed reorder, allowing apps to control item order.
   * In automatic mode, earlier accepted changes in the same drag still emit an order-change event unless the drag is canceled.
   * In manual mode, fires on drop or a sort-menu action before an order request, rather than during dragging.
   *
   * @public
   */
  calciteBlockGroupBeforeOrderChange = createEvent<BlockDragDetail>({ cancelable: true });

  /**
   * Fires when the component's item order changes.
   *
   * @public
   */
  calciteBlockGroupOrderChange = createEvent<BlockDragDetail>({
    cancelable: false,
  });

  /**
   * Fires on the source component when a drop or sort-menu action requests an order change in `"manual"` mode.
   *
   * The application must update its data and render the new order. No items are moved or cloned by the component.
   * `newIndex` is the destination index after removing the source item for a move.
   * Canceled and unchanged operations do not emit this event. `calciteBlockGroupOrderChange` is not emitted in this mode.
   *
   * @public
   */
  calciteBlockGroupOrderRequest = createEvent<BlockOrderRequestDetail>({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen(
      "calciteInternalAssistiveTextChange",
      this.handleCalciteInternalAssistiveTextChange,
    );
    this.listen("calciteBlockSortHandleBeforeOpen", this.updateBlockItemsDebounced);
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
    this.listen<ToEvents<Block>["calciteInternalBlockChange"]>(
      "calciteInternalBlockChange",
      this.updateBlockChildrenExpanded,
    );
    this.listen<ToEvents<Block>["calciteInternalBlockDragDisabledChange"]>(
      "calciteInternalBlockDragDisabledChange",
      this.handleCalciteInternalBlockDragDisabledChange,
    );
  }

  override connectedCallback(): void {
    this.connectObserver();
    this.updateBlockItemsDebounced();
    this.setParentBlockGroup();
    this.cancelable.add(this.updateBlockItemsDebounced);
  }

  override willUpdate(changes: PropertyValues<this>): void {
    if (
      changes.has("group") ||
      (changes.has("disabled") && (this.hasUpdated || this.disabled !== false)) ||
      (changes.has("canPull") && this.hasUpdated) ||
      (changes.has("canPut") && this.hasUpdated) ||
      (changes.has("dragEnabled") && (this.hasUpdated || this.dragEnabled !== false)) ||
      (changes.has("sortMode") && this.hasUpdated) ||
      (changes.has("sortDisabled") && (this.hasUpdated || this.sortDisabled !== false))
    ) {
      this.updateBlockItemsDebounced();
    }
    if (changes.has("scale") && this.hasUpdated) {
      this.updateBlockAndGroupScale();
    }
  }

  override disconnectedCallback(): void {
    this.disconnectObserver();
  }

  //#endregion

  //#region Private Methods

  private updateBlockItems(): void {
    this.updateGroupItems();
    const { dragEnabled, el, sortDisabled, sortHandleMenuItems } = this;

    const items = Array.from(this.el.querySelectorAll(blockSelector));
    const fromEl = el;
    const fromElItems = Array.from(fromEl.children).filter(isBlock);

    items.forEach((item) => {
      if (item.closest(blockGroupSelector) === el) {
        item.moveToItems = sortHandleMenuItems.filter((moveToItem) =>
          this.sortable.canTransfer({
            operation: "move",
            detail: {
              fromEl,
              toEl: moveToItem.element,
              dragEl: item,
              newIndex: 0,
              oldIndex: fromElItems.indexOf(item),
            },
          }),
        );

        item.addToItems = this.sortHandleMenuItems.filter((moveToItem) =>
          this.sortable.canTransfer({
            operation: "clone",
            detail: {
              fromEl,
              toEl: moveToItem.element,
              dragEl: item,
              newIndex: 0,
              oldIndex: fromElItems.indexOf(item),
            },
          }),
        );
        item.dragHandle = dragEnabled;
        item.sortDisabled = sortDisabled;
      }
    });
  }

  private updateGroupItems(): void {
    const { dragEnabled, el, group } = this;

    const blockGroups = dragEnabled
      ? Array.from(
          getRootNode(el).querySelectorAll<BlockGroup["el"]>(`${blockGroupSelector}[group]`),
        ).filter(
          (blockGroup) =>
            blockGroup.group &&
            !blockGroup.disabled &&
            blockGroup.dragEnabled &&
            (blockGroup.group === group || !!blockGroup.canPut),
        )
      : [];

    this.sortHandleMenuItems = blockGroups.map((element) => ({
      element,
      label: element.label ?? element.id,
      id: guid(),
    }));
  }

  private handleCalciteInternalAssistiveTextChange(event: CustomEvent): void {
    this.assistiveText = event.detail.message;
    event.stopPropagation();
  }

  private handleCalciteInternalBlockDragDisabledChange(
    event: ToEvents<Block>["calciteInternalBlockDragDisabledChange"],
  ): void {
    if (event.target.parentElement?.closest(blockGroupSelector) !== this.el) {
      return;
    }

    event.stopPropagation();
    this.updateBlockItemsDebounced();
  }

  private handleSortReorder(event: ToEvents<SortHandle>["calciteSortHandleReorder"]): void {
    if ((this.parentBlockGroupEl && this.sortMode !== "manual") || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    this.handleReorder(event);
  }

  private handleSortAdd(event: ToEvents<SortHandle>["calciteSortHandleAdd"]): void {
    if ((this.parentBlockGroupEl && this.sortMode !== "manual") || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    this.handleAdd(event);
  }

  private handleSortMove(event: ToEvents<SortHandle>["calciteSortHandleMove"]): void {
    if ((this.parentBlockGroupEl && this.sortMode !== "manual") || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    this.handleMove(event);
  }

  private connectObserver(): void {
    this.mutationObserver?.observe(this.el, { childList: true, subtree: true });
  }

  private disconnectObserver(): void {
    this.mutationObserver?.disconnect();
  }

  onGlobalDragStart(): void {
    if (this.sortMode !== "manual") {
      this.disconnectObserver();
    }
  }

  onGlobalDragEnd(): void {
    this.connectObserver();
    if (this.sortMode !== "manual") {
      this.updateBlockItemsDebounced();
    }
  }

  onSortDestinationChange(): void {
    this.updateBlockItemsDebounced();
  }

  onDragEnd(detail: BlockDragDetail): void {
    this.calciteBlockGroupDragEnd.emit(detail);
  }

  onDragStart(detail: BlockDragStartDetail): void {
    detail.dragEl.sortHandleOpen = false;
    this.calciteBlockGroupDragStart.emit(detail);
  }

  onDragBeforeSort(detail: BlockDragDetail): Event {
    return this.calciteBlockGroupBeforeOrderChange.emit(detail);
  }

  onDragSort(detail: BlockDragDetail): void {
    this.setParentBlockGroup();
    this.updateBlockItemsDebounced();

    this.calciteBlockGroupOrderChange.emit(detail);
  }

  onOrderRequest(detail: BlockOrderRequestDetail): void {
    this.calciteBlockGroupOrderRequest.emit(detail);
  }

  private setParentBlockGroup(): void {
    this.parentBlockGroupEl = this.el.parentElement?.closest(blockGroupSelector) || undefined;
  }

  private handleDefaultSlotChange(event: Event): void {
    const blockChildren: Block["el"][] = [];

    this.blockAndGroups = slotChangeGetAssignedElements(event).filter(
      (el): el is Block["el"] | BlockGroup["el"] => {
        if (isBlock(el)) {
          blockChildren.push(el);
          return true;
        }
        return isBlockGroup(el);
      },
    );

    updateBlockChildren(blockChildren);
    this.updateBlockAndGroupScale();
  }

  private updateBlockAndGroupScale(): void {
    this.blockAndGroups.forEach((el) => {
      el.scale = this.scale;
    });
  }

  private updateBlockChildrenExpanded(event: ToEvents<Block>["calciteInternalBlockChange"]): void {
    const el = event.target;
    if (el.parentElement?.closest(blockGroupSelector) === this.el) {
      event.stopPropagation();

      const blockChildren: Block["el"][] = this.blockAndGroups.filter((item): item is Block["el"] =>
        isBlock(item),
      );

      switch (this.expandMode) {
        case "multiple":
          el.expanded = !el.expanded;
          break;
        case "single":
          el.expanded = !el.expanded;
          this.collapseAllBlockElements(blockChildren, el);
          break;
        case "single-persist":
          if (!el.expanded) {
            el.expanded = true;
            this.collapseAllBlockElements(blockChildren, el);
          } else if (el.expanded) {
            blockChildren.forEach((item) => {
              if (item.contains(el) && item !== el) {
                el.expanded = false;
              }
            });
          }
          break;
      }
    }
  }

  private collapseAllBlockElements(blockChildren: Block["el"][], el: Block["el"]): void {
    blockChildren.forEach((item) => {
      if (item !== el && !item.contains(el)) {
        item.expanded = false;
      }
    });
  }

  private handleAdd(event: CustomEvent<AddEventDetail>): void {
    this.handleTransfer(
      event.target as Block["el"],
      event.detail.addTo.element as BlockGroup["el"],
      "clone",
    );
  }

  private handleMove(event: CustomEvent<MoveEventDetail>): void {
    this.handleTransfer(
      event.target as Block["el"],
      event.detail.moveTo.element as BlockGroup["el"],
      "move",
    );
  }

  private handleTransfer(
    dragEl: Block["el"],
    toEl: BlockGroup["el"],
    operation: "move" | "clone",
  ): void {
    const parentEl = dragEl?.parentElement;
    const fromEl = dragEl?.closest<BlockGroup["el"]>(blockGroupSelector);

    if (!parentEl || !fromEl) {
      return;
    }

    const fromElItems = Array.from(parentEl.children).filter(isBlock);
    const oldIndex = fromElItems.indexOf(dragEl);
    const newIndex = 0;

    const eventDetail = { dragEl, fromEl, toEl, newIndex, oldIndex };

    this.sortable.requestOrderChange({
      detail: eventDetail,
      operation,
      onAccepted: () => (dragEl.sortHandleOpen = false),
      apply: () => {
        this.disconnectObserver();
        toEl.prepend(operation === "clone" ? dragEl.cloneNode() : dragEl);
        this.connectObserver();
      },
    });
  }

  private handleReorder(event: CustomEvent<ReorderEventDetail>): void {
    const { reorder } = event.detail;

    const dragEl = event.target as Block["el"];
    const parentEl = dragEl?.parentElement;
    const blockGroupEl = dragEl?.closest<BlockGroup["el"]>(blockGroupSelector);

    if (!parentEl || !blockGroupEl) {
      return;
    }

    dragEl.sortHandleOpen = false;

    const sameParentItems = Array.from(parentEl.children).filter(isBlock);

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

    const eventDetail = { dragEl, fromEl: blockGroupEl, toEl: blockGroupEl, newIndex, oldIndex };

    this.sortable.requestOrderChange({
      detail: eventDetail,
      operation: "move",
      apply: () => {
        this.disconnectObserver();
        const referenceEl =
          reorder === "up" || reorder === "top"
            ? sameParentItems[newIndex]
            : sameParentItems[newIndex].nextSibling;
        parentEl.insertBefore(dragEl, referenceEl);
        this.connectObserver();
      },
    });
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { loading, label } = this;
    return (
      <this.interactiveContainer disabled={this.disabled}>
        <div class={CSS.container}>
          {this.dragEnabled ? (
            <span ariaLive="assertive" class={CSS_UTILITY.screenReaderText}>
              {this.assistiveText}
            </span>
          ) : null}
          <div
            ariaBusy={toAriaBoolean(loading, undefined)}
            ariaLabel={label || ""}
            class={CSS.groupContainer}
            role="group"
          >
            <slot onSlotChange={this.handleDefaultSlotChange} ref={this.defaultSlotRef} />
          </div>
          {loading ? <calcite-scrim class={CSS.scrim} loading={loading} /> : null}
        </div>
      </this.interactiveContainer>
    );
  }

  //#endregion
}
