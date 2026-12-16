import { makeGenericController } from "@arcgis/lumina/controllers";
import type { Ref } from "lit/directives/ref.js";
import {
  Accessibility,
  DragDropManager,
  Droppable,
  Feedback,
  KeyboardSensor,
  PointerActivationConstraints,
  PointerSensor,
  type Draggable,
  type DragOverEvent,
} from "@dnd-kit/dom";
import { Sortable, SortableKeyboardPlugin, isSortable } from "@dnd-kit/dom/sortable";
import { DOMRectangle, getFrameTransform } from "@dnd-kit/dom/utilities";
import { guid } from "../utils/guid";
import { getSlotAssignedElements } from "../utils/dom";
import { createObserver } from "../utils/observers";
import type { BivariantHandler } from "../components/types";
import type { InteractiveComponent } from "./useInteractive";

interface SortableItemData {
  component: SortableComponent;
  item?: HTMLElement;
}
type PullOperation = "move" | "clone";
interface AcceptedPullOperation {
  newIndex: number;
  operation: PullOperation;
  items: HTMLElement[];
}

type SortableItem = HTMLElement & { updateComplete?: Promise<unknown> };

interface ActiveDrag {
  component: SortableComponent;
  item: HTMLElement;
  sortMode: SortMode;
  oldIndex: number;
  oldParent: HTMLElement;
  nextSibling: ChildNode | null;
  copy: HTMLElement;
}

interface DropPosition {
  component: SortableComponent;
  itemBounds?: DOMRectangle;
  horizontal?: boolean;
  copyPlaceholder?: HTMLElement;
  indicatorTarget?: HTMLElement;
  item?: HTMLElement;
  newIndex: number;
  placement?: "before" | "after";
  rejected?: boolean;
}

interface SortableItemState {
  slot: HTMLSlotElement;
  reset: () => void;
}

interface ManualSortableItemState {
  indices?: Map<HTMLElement, number>;
  observer: MutationObserver;
}

interface SortableManagerRecord {
  manager: DragDropManager;
  components: Set<SortableComponent>;
  sortables: Map<SortableComponent, Map<HTMLElement, Sortable>>;
  containerTargets: Map<SortableComponent, Droppable<SortableItemData>>;
  isDragging: boolean;
  isAlive: boolean;
  activeDrag?: ActiveDrag;
  lastOver?: string;
  dropPosition?: DropPosition;
  acceptedDropPosition?: DropPosition;
  dropCanceled: boolean;
  pendingReset: Map<SortableComponent, () => void>;
  itemStates: Map<SortableComponent, SortableItemState>;
  manualItemStates: Map<SortableComponent, ManualSortableItemState>;
  pendingPullOperations: Map<HTMLElement, { newIndex: number; operation: PullOperation | false }>;
  acceptedPullOperations: Map<SortableComponent, AcceptedPullOperation>;
  removeListeners: (() => void)[];
}

const managerRecords = new WeakMap<Document, SortableManagerRecord>();
const componentGroupIds = new WeakMap<SortableComponent, string>();
const sortableItemIds = new WeakMap<HTMLElement, string>();
const sortableComponents = new WeakMap<HTMLElement, SortableComponent>();
const sortableOptionsByComponent = new WeakMap<SortableComponent, SortableOptions>();
const sortPositionAttribute = "data-calcite-sort-position";
const copyPlaceholderAttribute = "data-calcite-sort-placeholder";
const placeholderHeightProperty = "--calcite-internal-sortable-placeholder-height";
const defaultHandleSelector = "calcite-sort-handle";
const placeholderBlockSizeProperty = "--calcite-internal-sortable-placeholder-block-size";

/**
 * Specifies whether Calcite or the application manages sortable item order.
 *
 * @public
 */
export type SortMode = "automatic" | "manual";

/**
 * Describes an order change for the application to render.
 *
 * @public
 */
export type OrderRequestDetail<D extends DragDetail = DragDetail> = D & {
  /**
   * The source index when the operation started.
   *
   * @public
   */
  oldIndex: number;
  /**
   * The destination index after removing the source item for a move.
   *
   * @public
   */
  newIndex: number;
  /**
   * Whether the application should move the item or create a copy in the destination.
   *
   * @public
   */
  operation: "move" | "clone";
};

function isHandleDisabled(handle?: HTMLElement): boolean {
  return (
    !handle ||
    handle.hasAttribute("disabled") ||
    ("disabled" in handle && Boolean((handle as HTMLButtonElement).disabled))
  );
}

/** Finds the configured handle in the event path, including handles inside an item's shadow root. */
function getEventHandle(event: Event, source: Draggable): HTMLElement | undefined {
  if (!isSortable(source)) {
    return undefined;
  }

  const data = getSortableItemData(source);
  const item = data?.item;

  if (!item) {
    return undefined;
  }

  return event
    .composedPath()
    .find(
      (target): target is HTMLElement =>
        target instanceof HTMLElement &&
        target.matches(getSortableOptions(data.component).handleSelector ?? defaultHandleSelector) &&
        (item.contains(target) || item.shadowRoot?.contains(target) === true),
    );
}

export interface MoveDetail<
  To extends HTMLElement = HTMLElement,
  From extends HTMLElement = HTMLElement,
  Drag extends HTMLElement = HTMLElement,
  Related extends HTMLElement = HTMLElement,
> {
  toEl: To;
  fromEl: From;
  dragEl: Drag;
  relatedEl: Related;
}

/** @public */
export interface DragDetail<
  To extends HTMLElement = HTMLElement,
  From extends HTMLElement = HTMLElement,
  Drag extends HTMLElement = HTMLElement,
> {
  /** @public */
  toEl: To;
  /** @public */
  fromEl: From;
  /** @public */
  dragEl: Drag;
  /** @public */
  newIndex: number | undefined;
  /** @public */
  oldIndex: number | undefined;
}

/** @public */
export type DragStartDetail<D extends DragDetail = DragDetail> = Omit<D, "newIndex"> & {
  /** @public */
  newIndex: undefined;
};

/**
 * Defines interface for components with sorting functionality.
 */
interface SortableComponent<
  D extends DragDetail = DragDetail,
  M extends MoveDetail = MoveDetail,
> extends InteractiveComponent {
  /** When `true`, dragging is enabled. */
  dragEnabled: boolean;

  /** When `true`, sorting is disabled. */
  sortDisabled?: boolean;

  /** Specifies whether the component or the application owns item order. */
  sortMode?: SortMode;

  /** The list's group identifier. */
  group?: string;

  /** The sortable items' layout direction. */
  layout?: "horizontal" | "vertical" | "grid";

  /** Whether the element can move from the list. */
  canPull?: BivariantHandler<D, boolean | "clone">;

  /** Whether the element can be added from another list. */
  canPut?: BivariantHandler<D, boolean>;

  /** Refreshes the sort menu when another component's destination policy changes. */
  onSortDestinationChange?: () => void;

  /** Called when any sortable component drag starts. For internal use only. Any public drag events should emit within `onDragStart()`. */
  onGlobalDragStart?: () => void;

  /** Called when any sortable component drag ends. For internal use only. Any public drag events should emit within `onDragEnd()`. */
  onGlobalDragEnd?: () => void;

  /** Called when a component's dragging ends. */
  onDragEnd: BivariantHandler<D, void>;

  /** Called when a component's drag position changes. */
  onDragMove?: BivariantHandler<M, void>;

  /** Called when a component's dragging starts. */
  onDragStart: BivariantHandler<DragStartDetail<D>, void>;

  /** Called before list mutations caused by sorting. */
  onDragBeforeSort?: BivariantHandler<D, Event | void>;

  /** Called by any change to the list (add / update / remove). */
  onDragSort: BivariantHandler<D, void>;
  /** Requests an application-managed order change on the source component only. */
  onOrderRequest?: BivariantHandler<OrderRequestDetail<D>, void>;
}

export interface SortableComponentItem {
  /**
   * When `true`, the item is not draggable.
   *
   *
   * Notes:
   *
   * This property should use the `@property` decorator and reflect.
   * This property should be used to set the configured handle element's disabled property.
   */
  dragDisabled: boolean;
}

interface OrderChangeRequest {
  detail: DragDetail & { oldIndex: number; newIndex: number };
  operation: "move" | "clone";
  onAccepted?: () => void;
  apply: () => void;
}

interface SortableOptions {
  dragSelector?: string;
  handleSelector?: string;
  slotRef?: Ref<HTMLSlotElement>;
}

function getSortableOptions(component: SortableComponent): SortableOptions {
  return sortableOptionsByComponent.get(component) ?? {};
}

interface UseSortable {
  /** Tests whether a menu move or copy is accepted by both components. */
  canTransfer: (request: Pick<OrderChangeRequest, "detail" | "operation">) => boolean;

  /** Runs an application-requested reorder or transfer through the order-change events. */
  requestOrderChange: (request: OrderChangeRequest) => boolean;

  /**
   * Manually resets the Sortable instance. Changes to `dragEnabled` and `disabled` reset automatically.
   */
  reset: () => void;
}

function getSortableItems(component: SortableComponent): SortableItem[] {
  const options = getSortableOptions(component);
  const items = options.slotRef
    ? options.slotRef.value
      ? getSlotAssignedElements<SortableItem>(options.slotRef.value)
      : []
    : Array.from(component.el.children);
  const { dragSelector } = options;

  return items.filter(
    (item): item is SortableItem =>
      item instanceof HTMLElement &&
      !item.hasAttribute("data-dnd-placeholder") &&
      (!dragSelector || item.matches(dragSelector)),
  );
}

function restoreSortableItem({ component, item, oldIndex, oldParent, nextSibling }: ActiveDrag): void {
  const referenceNode =
    nextSibling?.parentNode === oldParent
      ? nextSibling
      : (getSortableItems(component).filter(
          (sortableItem) => sortableItem !== item && sortableItem.parentNode === oldParent,
        )[oldIndex] ?? null);

  oldParent.insertBefore(item, referenceNode);
}

function getSortableItemId(item: HTMLElement): string {
  let id = sortableItemIds.get(item);

  if (!id) {
    id = guid();
    sortableItemIds.set(item, id);
  }

  return id;
}

function getSortableGroup(component: SortableComponent): string {
  let id = componentGroupIds.get(component);

  if (!id) {
    id = guid();
    componentGroupIds.set(component, id);
  }

  return id;
}

function canTransferBetweenComponents(fromComponent: SortableComponent, toComponent: SortableComponent): boolean {
  return (
    !!toComponent.group &&
    (fromComponent.group === toComponent.group || !!toComponent.canPut) &&
    (fromComponent.sortMode ?? "automatic") === (toComponent.sortMode ?? "automatic")
  );
}

function getDragBounds(element: HTMLElement): DOMRectangle {
  return new DOMRectangle(element, { frameTransform: getFrameTransform(element) });
}

function getManualItemIndex(
  record: SortableManagerRecord,
  component: SortableComponent,
  dragEl: HTMLElement,
  targetItem: HTMLElement,
): number {
  let state = record.manualItemStates.get(component);
  if (!state) {
    const nextState: ManualSortableItemState = {
      observer: createObserver("mutation", () => {
        nextState.indices = undefined;
      })!,
    };
    nextState.observer.observe(component.el, { attributes: true, childList: true, subtree: true });
    const slot = getSortableOptions(component).slotRef?.value;
    if (slot) {
      const parents = new Set(
        getSlotAssignedElements<HTMLElement>(slot)
          .map((item) => item.parentElement)
          .filter((parent): parent is HTMLElement => !!parent && !component.el.contains(parent)),
      );
      parents.forEach((parent) =>
        nextState.observer.observe(parent, { attributes: true, childList: true, subtree: true }),
      );
    }
    record.manualItemStates.set(component, nextState);
    state = nextState;
  }
  if (state.observer.takeRecords().length) {
    state.indices = undefined;
  }
  state.indices ??= new Map(getSortableItems(component).map((item, index) => [item, index]));
  const targetIndex = state.indices.get(targetItem) ?? -1;
  const sourceIndex = state.indices.get(dragEl);
  return targetIndex - Number(sourceIndex !== undefined && sourceIndex < targetIndex);
}

function getAdjacentSortableItem(
  component: SortableComponent,
  targetItem: HTMLElement,
  direction: "nextElementSibling" | "previousElementSibling",
): HTMLElement | undefined {
  const { dragSelector } = getSortableOptions(component);
  let adjacentItem = targetItem[direction];
  while (adjacentItem) {
    if (
      adjacentItem instanceof HTMLElement &&
      !adjacentItem.hasAttribute("data-dnd-placeholder") &&
      (!dragSelector || adjacentItem.matches(dragSelector))
    ) {
      return adjacentItem;
    }
    adjacentItem = adjacentItem[direction];
  }
  return undefined;
}

function containsDragPoint(bounds: DOMRectangle, { x, y }: { x: number; y: number }): boolean {
  return (
    Math.round(x) >= Math.round(bounds.left) &&
    Math.round(x) <= Math.round(bounds.right) &&
    Math.round(y) >= Math.round(bounds.top) &&
    Math.round(y) <= Math.round(bounds.bottom)
  );
}

function getAppendIndex(toComponent: SortableComponent, dragEl: HTMLElement): number {
  return getSortableItems(toComponent).filter((item) => item !== dragEl).length;
}

function isHorizontalTarget(
  component: SortableComponent,
  targetItem: HTMLElement,
  position: { x: number; y: number },
  center: { x: number; y: number },
  sortables?: Map<HTMLElement, Sortable>,
): boolean {
  const adjacentItems =
    component.sortMode === "manual"
      ? [
          getAdjacentSortableItem(component, targetItem, "nextElementSibling"),
          getAdjacentSortableItem(component, targetItem, "previousElementSibling"),
        ]
      : [targetItem.nextElementSibling, targetItem.previousElementSibling].filter(
          (item): item is HTMLElement => item instanceof HTMLElement && !!sortables?.has(item),
        );
  const adjacentItemsBounds = adjacentItems
    .filter((item): item is HTMLElement => item instanceof HTMLElement)
    .map(getDragBounds);
  const adjacentBounds =
    adjacentItemsBounds.find((bounds) => bounds.top <= center.y && bounds.bottom > center.y) ?? adjacentItemsBounds[0];
  return (
    component.layout === "horizontal" ||
    (component.layout === "grid" && Math.abs(position.x - center.x) > Math.abs(position.y - center.y)) ||
    (!component.layout &&
      (adjacentBounds
        ? Math.abs(adjacentBounds.left + adjacentBounds.width / 2 - center.x) >
          Math.abs(adjacentBounds.top + adjacentBounds.height / 2 - center.y)
        : getComputedStyle(targetItem).display.startsWith("inline")))
  );
}

function isAfterTarget(
  component: SortableComponent,
  horizontal: boolean,
  position: { x: number; y: number },
  center: { x: number; y: number },
): boolean {
  const rightToLeft = horizontal && getComputedStyle(component.el).direction === "rtl";
  return horizontal
    ? rightToLeft
      ? Math.round(position.x) < Math.round(center.x)
      : Math.round(position.x) > Math.round(center.x)
    : Math.round(position.y) > Math.round(center.y);
}

function getDropPlacement(
  component: SortableComponent,
  targetItem: HTMLElement,
  position: { x: number; y: number },
  center: { x: number; y: number },
  sortables: Map<HTMLElement, Sortable> | undefined,
): { horizontal: boolean; placement: "before" | "after" } {
  const horizontal = isHorizontalTarget(component, targetItem, position, center, sortables);
  return {
    horizontal,
    placement: isAfterTarget(component, horizontal, position, center) ? "after" : "before",
  };
}

function getDropIndex(
  record: SortableManagerRecord,
  toComponent: SortableComponent,
  sourceSortable: Sortable | undefined,
  targetSortable: Sortable,
  pointerPosition?: { x: number; y: number },
): number {
  const targetIndex = targetSortable.index;

  const sameGroup = sourceSortable?.group === targetSortable.group;
  const activeDrag = record.activeDrag;
  const crossComponentTransfer = !!activeDrag && activeDrag.component !== toComponent;
  const provisionalTransfer = crossComponentTransfer && activeDrag.item.parentElement === toComponent.el;

  if (!sourceSortable) {
    return targetIndex;
  }

  const position = pointerPosition ?? record.manager.dragOperation.position.current;
  const targetShape = targetSortable.droppable.shape;
  let center = targetShape?.center;
  const targetItem = targetSortable.element;
  if (targetItem instanceof HTMLElement && targetItem.hasAttribute(copyPlaceholderAttribute)) {
    center = getDragBounds(targetItem).center;
  }
  const horizontal =
    !!center &&
    targetItem instanceof HTMLElement &&
    isHorizontalTarget(toComponent, targetItem, position, center, record.sortables.get(toComponent));
  const after = !!center && isAfterTarget(toComponent, horizontal, position, center);
  if (crossComponentTransfer && targetItem instanceof HTMLElement) {
    const targetIndexWithoutDraggedItem = getSortableItems(toComponent)
      .filter((item) => item !== activeDrag?.item)
      .indexOf(targetItem);
    if (
      targetIndexWithoutDraggedItem !== -1 &&
      (provisionalTransfer || targetIndexWithoutDraggedItem !== targetIndex)
    ) {
      return targetIndexWithoutDraggedItem + Number(after);
    }
  }
  return targetIndex + Number(after) * Number(!sameGroup);
}

function clearDropPosition(record: SortableManagerRecord): void {
  const position = record.dropPosition;
  clearDropIndicator(position);
  record.dropPosition = undefined;
}

function clearDropIndicator(position?: DropPosition): void {
  if (position?.copyPlaceholder) {
    position.copyPlaceholder.remove();
    position.copyPlaceholder = undefined;
  }
  const target = position?.indicatorTarget ?? position?.item ?? position?.component.el;
  target?.removeAttribute(sortPositionAttribute);
  target?.removeAttribute(copyPlaceholderAttribute);
  target?.style.removeProperty(placeholderHeightProperty);
}

function showDropIndicator(
  position: DropPosition,
  dragEl: HTMLElement,
  clone = false,
  items?: HTMLElement[],
  dragBounds?: DOMRect,
): void {
  const lastItem =
    (clone || position.component.sortMode === "manual") && !position.item
      ? (items ?? getSortableItems(position.component)).filter((item) => item !== dragEl).at(-1)
      : undefined;
  const target = position.item ?? lastItem ?? position.component.el;
  position.indicatorTarget = target;
  const placement = position.placement ?? (lastItem ? "after" : "inside");
  if (clone) {
    const bounds = dragEl.getBoundingClientRect();
    const placeholder = target.ownerDocument.createElement("div");
    placeholder.setAttribute("data-dnd-placeholder", "copy");
    placeholder.ariaHidden = "true";
    placeholder.inert = true;
    placeholder.style.blockSize = `${bounds.height}px`;
    placeholder.style.inlineSize = `${
      position.component.layout === "horizontal" || position.component.layout === "grid"
        ? bounds.width
        : target.getBoundingClientRect().width
    }px`;
    const referenceItem = position.item ?? lastItem;
    const display = referenceItem ? getComputedStyle(referenceItem).display : undefined;
    if (display?.startsWith("inline")) {
      placeholder.style.display = display;
    }
    const parent = referenceItem?.parentElement ?? position.component.el;
    parent.insertBefore(placeholder, (placement === "before" ? referenceItem : referenceItem?.nextSibling) ?? null);
    position.copyPlaceholder = placeholder;
  } else {
    const height = `${(dragBounds ?? dragEl.getBoundingClientRect()).height}px`;
    if (target.style.getPropertyValue(placeholderHeightProperty) !== height) {
      target.style.setProperty(placeholderHeightProperty, height);
    }
  }
  target.toggleAttribute(copyPlaceholderAttribute, clone);
  if (target.getAttribute(sortPositionAttribute) !== placement) {
    target.setAttribute(sortPositionAttribute, placement);
  }
}

function isDropInteractive(
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
  dragEl: HTMLElement,
): boolean {
  if (
    !fromComponent.dragEnabled ||
    fromComponent.disabled ||
    !toComponent.dragEnabled ||
    toComponent.disabled ||
    dragEl.contains(toComponent.el)
  ) {
    return false;
  }

  if (fromComponent === toComponent) {
    return !toComponent.group || !toComponent.sortDisabled;
  }

  return true;
}

function canTransferOrder({ detail, operation }: Pick<OrderChangeRequest, "detail" | "operation">): boolean {
  const fromComponent = sortableComponents.get(detail.fromEl);
  const toComponent = sortableComponents.get(detail.toEl);
  if (
    !fromComponent ||
    !toComponent ||
    fromComponent === toComponent ||
    !detail.toEl.isConnected ||
    !isDropInteractive(fromComponent, toComponent, detail.dragEl) ||
    !canTransferBetweenComponents(fromComponent, toComponent)
  ) {
    return false;
  }

  const canPull = fromComponent.canPull?.call(detail.fromEl, detail) ?? true;
  const canPut = toComponent.canPut?.call(detail.toEl, detail) ?? fromComponent.group === toComponent.group;
  return (
    (operation === "clone" ? canPull === "clone" : canPull === true) &&
    canPut &&
    detail.toEl.isConnected &&
    isDropInteractive(fromComponent, toComponent, detail.dragEl) &&
    canTransferBetweenComponents(fromComponent, toComponent)
  );
}

function dispatchBeforeOrderChange(
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
  detail: DragDetail,
): boolean {
  const fromResult = fromComponent.onDragBeforeSort?.(detail);
  const toResult = fromComponent === toComponent ? undefined : toComponent.onDragBeforeSort?.(detail);
  return (
    !(fromResult instanceof Event && fromResult.defaultPrevented) &&
    !(toResult instanceof Event && toResult.defaultPrevented)
  );
}

function getPullOperation(
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
  detail: DragDetail,
): PullOperation | false {
  if (!isDropInteractive(fromComponent, toComponent, detail.dragEl)) {
    return false;
  }

  if (fromComponent === toComponent) {
    return "move";
  }

  const pullResult = fromComponent.canPull?.(detail);
  if (
    pullResult === false ||
    !canTransferBetweenComponents(fromComponent, toComponent) ||
    (toComponent.canPut && !toComponent.canPut(detail))
  ) {
    return false;
  }

  return pullResult === "clone" ? "clone" : "move";
}

function getPullOperationForActiveDrag(
  activeDrag: ActiveDrag | undefined,
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
  detail: DragDetail,
): PullOperation | false {
  const { dragEl } = detail;
  const currentParent = dragEl.parentElement;
  if (
    !activeDrag ||
    activeDrag.item !== dragEl ||
    !currentParent ||
    !toComponent.el.contains(dragEl) ||
    fromComponent === toComponent ||
    (!fromComponent.canPull && !toComponent.canPut)
  ) {
    return getPullOperation(fromComponent, toComponent, detail);
  }

  const placeholder = dragEl.nextElementSibling?.hasAttribute("data-dnd-placeholder")
    ? dragEl.nextElementSibling
    : undefined;
  const placeholderParent = placeholder?.parentElement;
  const placeholderNextSibling = placeholder?.nextSibling ?? null;
  placeholder?.remove();
  const nextSibling = dragEl.nextSibling;
  restoreSortableItem(activeDrag);
  try {
    return getPullOperation(fromComponent, toComponent, detail);
  } finally {
    if (dragEl.parentElement === activeDrag.oldParent && toComponent.el.isConnected) {
      currentParent.insertBefore(dragEl, nextSibling?.parentNode === currentParent ? nextSibling : null);
    }
    if (placeholder && placeholderParent) {
      placeholderParent.insertBefore(
        placeholder,
        placeholderNextSibling?.parentNode === placeholderParent ? placeholderNextSibling : null,
      );
    }
  }
}

function getSortableItemData(draggable: { data: unknown }): SortableItemData | undefined {
  return draggable.data as SortableItemData;
}

function makeDragDetail(
  fromEl: HTMLElement,
  toEl: HTMLElement,
  dragEl: HTMLElement,
  oldIndex: number,
  newIndex: number,
): DragDetail {
  return { fromEl, toEl, dragEl, oldIndex, newIndex };
}

function makeDragStartDetail(fromEl: HTMLElement, dragEl: HTMLElement, oldIndex: number): DragStartDetail {
  return { fromEl, toEl: fromEl, dragEl, oldIndex, newIndex: undefined };
}

function getManagerRecord(document: Document): SortableManagerRecord {
  let record = managerRecords.get(document);

  if (record) {
    return record;
  }

  let dragPreview: HTMLElement | undefined;
  const clearDragPreview = (): void => {
    if (!dragPreview) {
      return;
    }
    manager.registry.plugins.get(Feedback)!.overlay = undefined;
    dragPreview.remove();
    dragPreview = undefined;
  };

  const manager = new DragDropManager({
    plugins: (plugins) =>
      plugins
        .filter((plugin) => plugin !== Accessibility)
        .map((plugin) =>
          plugin === Feedback
            ? Feedback.configure({
                dropAnimation: null,
                feedback: (source, manager) => {
                  const data = getSortableItemData(source);
                  if (data?.component.sortMode !== "manual" || !data.item) {
                    return "default";
                  }

                  // Use an overlay so neither the source nor its framework-managed siblings move.
                  if (!dragPreview) {
                    // Native cloning intentionally omits non-reflected properties, runtime state, and non-cloneable shadow roots.
                    dragPreview = data.item.cloneNode(true) as HTMLElement;
                    dragPreview.inert = true;
                    dragPreview.setAttribute("aria-hidden", "true");
                    dragPreview.style.pointerEvents = "none";
                    document.body.append(dragPreview);
                    manager.registry.plugins.get(Feedback)!.overlay = dragPreview;
                  }
                  return "move";
                },
              })
            : plugin,
        ),
    sensors: (sensors) =>
      sensors
        .filter((sensor) => sensor !== KeyboardSensor)
        .map((sensor) =>
          sensor === PointerSensor
            ? PointerSensor.configure({
                preventActivation: (event, source) =>
                  isHandleDisabled(getEventHandle(event, source)) ||
                  PointerSensor.defaults.preventActivation?.(event, source) === true,
                activationConstraints: (event) =>
                  event.pointerType === "mouse" || event.pointerType === "touch"
                    ? [new PointerActivationConstraints.Distance({ value: 5 })]
                    : [
                        new PointerActivationConstraints.Delay({ value: 200, tolerance: 10 }),
                        new PointerActivationConstraints.Distance({ value: 5 }),
                      ],
              })
            : sensor,
        ),
  });

  record = {
    manager,
    components: new Set(),
    sortables: new Map(),
    containerTargets: new Map(),
    isDragging: false,
    isAlive: true,
    dropCanceled: false,
    pendingReset: new Map(),
    itemStates: new Map(),
    manualItemStates: new Map(),
    pendingPullOperations: new Map(),
    acceptedPullOperations: new Map(),
    removeListeners: [clearDragPreview],
  };

  const flushPendingReset = (): void => {
    if (!record.pendingReset.size) {
      return;
    }

    const pendingResets = [...record.pendingReset.values()];
    record.pendingReset.clear();
    pendingResets.forEach((reset) => reset());
  };

  const setGlobalDragActive = (active: boolean): void => {
    if (record.isDragging === active) {
      return;
    }

    record.isDragging = active;

    if (active) {
      record.components.forEach((component) => component.onGlobalDragStart?.());
      return;
    }

    record.pendingPullOperations.clear();
    record.acceptedPullOperations.clear();
    record.components.forEach((component) => component.onGlobalDragEnd?.());
    record.manualItemStates.forEach(({ observer }) => observer.disconnect());
    record.manualItemStates.clear();
    flushPendingReset();
  };

  const getSortableTarget = (target: unknown): Sortable | undefined => {
    if (!target || typeof target !== "object" || !("sortable" in target)) {
      return undefined;
    }

    return (target as { sortable?: Sortable }).sortable;
  };

  /** Tracks Calcite-specific destination state and copy feedback from dnd-kit's drag-over targets. */
  const handleDragOver = (
    event: {
      operation: Pick<DragOverEvent["operation"], "source" | "target">;
      preventDefault: () => void;
    },
    pointerPosition?: { x: number; y: number },
  ): void => {
    if (record.activeDrag && !record.activeDrag.item.isConnected) {
      event.preventDefault();
      record.manager.actions.stop({ canceled: true });
      return;
    }

    const { source, target } = event.operation;
    const sourceData = source ? getSortableItemData(source) : undefined;
    const manual = sourceData?.component.sortMode === "manual";
    const previousPosition = record.dropPosition;
    const targetData = target && "data" in target ? (target.data as SortableItemData) : undefined;
    const targetSortable = getSortableTarget(target);
    const currentPosition = pointerPosition ?? record.manager.dragOperation.position.current;
    if (record.dropPosition?.rejected && targetData?.item === sourceData?.item) {
      event.preventDefault();
    }
    const copyPlaceholder = record.dropPosition?.copyPlaceholder;
    if (copyPlaceholder) {
      if (containsDragPoint(getDragBounds(copyPlaceholder), currentPosition)) {
        event.preventDefault();
        return;
      }
    }
    const automaticDropIndex =
      !manual && source && isSortable(source) && targetData && targetSortable
        ? getDropIndex(record, targetData.component, source.sortable, targetSortable, pointerPosition)
        : undefined;

    if (manual) {
      // The optimistic plugin is shared by every sortable in this document.
      event.preventDefault();
      record.dropPosition = undefined;
    } else {
      clearDropIndicator(record.dropPosition);
    }

    if (!source || !isSortable(source) || !target) {
      if (manual) {
        clearDropIndicator(previousPosition);
      }
      return;
    }

    if (
      sourceData?.item === targetData?.item &&
      record.dropPosition &&
      record.acceptedPullOperations.get(record.dropPosition.component)?.operation === "clone"
    ) {
      clearDropPosition(record);
      record.dropCanceled = false;
    }

    if (
      !sourceData?.item ||
      !targetData ||
      (targetData.item && sourceData.item === targetData.item) ||
      (targetData.item && !targetSortable)
    ) {
      if (manual) {
        clearDropIndicator(previousPosition);
      }
      return;
    }

    const { component: fromComponent, item: dragEl } = sourceData;
    const { component: toComponent } = targetData;
    const manualItems = manual ? getSortableItems(toComponent) : undefined;
    const sourceIndex = manualItems?.indexOf(dragEl) ?? -1;
    let relatedBounds: DOMRectangle | undefined;
    let relatedIndex = -1;
    const relatedEl = manual
      ? manualItems!.find((item, index) => {
          const bounds = getDragBounds(item);
          const containsPointer = containsDragPoint(bounds, currentPosition);
          if (containsPointer) {
            relatedBounds = bounds;
            relatedIndex = index - Number(sourceIndex !== -1 && sourceIndex < index);
          }
          return containsPointer;
        })
      : targetData.item;

    if (manual && relatedEl === dragEl) {
      clearDropIndicator(previousPosition);
      return;
    }

    if (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) {
      event.preventDefault();
      record.lastOver = undefined;
      record.dropPosition = undefined;
      record.dropCanceled = false;
      if (manual) {
        clearDropIndicator(previousPosition);
      }
      return;
    }

    const itemBounds = relatedEl
      ? manual
        ? relatedBounds
        : previousPosition?.component === toComponent && previousPosition.item === relatedEl
          ? previousPosition.itemBounds
          : getDragBounds(relatedEl)
      : undefined;
    const dropPlacement =
      relatedEl && itemBounds
        ? getDropPlacement(
            toComponent,
            relatedEl,
            currentPosition,
            itemBounds.center,
            record.sortables.get(toComponent),
          )
        : undefined;
    const newIndex =
      manual && relatedEl
        ? relatedIndex + Number(dropPlacement?.placement === "after")
        : manual
          ? manualItems!.length - Number(sourceIndex !== -1)
          : targetSortable && relatedEl
            ? automaticDropIndex!
            : getAppendIndex(toComponent, dragEl);
    const detail = makeDragDetail(fromComponent.el, toComponent.el, dragEl, source.initialIndex, newIndex);
    if (manual && !getPullOperation(fromComponent, toComponent, detail)) {
      clearDropIndicator(previousPosition);
      return;
    }
    const signature = `${getSortableGroup(toComponent)}:${relatedEl ? getSortableItemId(relatedEl) : "container"}:${newIndex}`;
    const pullOperationKey = relatedEl ?? toComponent.el;
    const pullOperation = record.pendingPullOperations.get(pullOperationKey);
    const rejectedTransfer = fromComponent !== toComponent && pullOperation?.operation === false;
    if (rejectedTransfer) {
      event.preventDefault();
    }
    const clone = fromComponent !== toComponent && pullOperation?.operation === "clone";
    const previousComponent = Array.from(record.components).find((component) => component.el === dragEl.parentElement);
    const moveAcross = !manual && !clone && !rejectedTransfer && previousComponent !== toComponent;
    if (clone || moveAcross) {
      event.preventDefault();
    }

    record.dropPosition = {
      component: toComponent,
      item: relatedEl,
      itemBounds,
      horizontal: dropPlacement?.horizontal,
      newIndex,
      rejected: rejectedTransfer,
      placement:
        clone && relatedEl
          ? newIndex >
            getSortableItems(toComponent)
              .filter((item) => item !== dragEl)
              .indexOf(relatedEl)
            ? "after"
            : "before"
          : dropPlacement?.placement,
    };

    fromComponent.onDragMove?.({ ...detail, relatedEl: relatedEl ?? toComponent.el });

    if (manual) {
      if (fromComponent !== toComponent || sourceIndex !== newIndex) {
        const indicatorTarget = relatedEl ?? manualItems!.filter((item) => item !== dragEl).at(-1) ?? toComponent.el;
        const bounds = dragEl.getBoundingClientRect();
        if (previousPosition?.indicatorTarget !== indicatorTarget) {
          clearDropIndicator(previousPosition);
        }
        showDropIndicator(record.dropPosition, dragEl, false, manualItems, bounds);
      } else {
        clearDropIndicator(previousPosition);
      }
      return;
    }

    if (rejectedTransfer) {
      record.lastOver = undefined;
      record.dropCanceled = false;
      return;
    }

    if (record.lastOver === signature && record.dropCanceled) {
      event.preventDefault();
      return;
    }

    if (record.lastOver !== signature) {
      record.lastOver = signature;
      record.dropCanceled = false;

      if (!dispatchBeforeOrderChange(fromComponent, toComponent, detail)) {
        event.preventDefault();
        record.dropCanceled = true;
        return;
      }
    }
    const restoreSource =
      clone && record.activeDrag && (source.group !== source.initialGroup || source.index !== source.initialIndex);
    if (restoreSource) {
      restoreSortableItem(record.activeDrag!);
      source.sortable.group = source.initialGroup;
    }
    const placeholder = dragEl.nextElementSibling;
    if (placeholder?.hasAttribute("data-dnd-placeholder")) {
      placeholder.setAttribute("data-dnd-placeholder", clone ? "clone" : "hidden");
    }
    if (moveAcross || (!clone && !relatedEl)) {
      const items = getSortableItems(toComponent).filter((item) => item !== dragEl);
      const reference = items[newIndex] ?? null;
      const parent = reference?.parentElement ?? items.at(-1)?.parentElement ?? toComponent.el;
      parent.insertBefore(dragEl, reference);
      source.sortable.refreshShape();
      source.sortable.group = getSortableGroup(toComponent);
    }
    if (restoreSource || moveAcross || (!clone && !relatedEl)) {
      new Set([fromComponent, previousComponent, toComponent]).forEach((component) => {
        if (!component) {
          return;
        }
        getSortableItems(component)
          .filter((item) => restoreSource || item !== dragEl)
          .forEach((item, index) => {
            const sortable = item === dragEl ? source.sortable : record.sortables.get(component)?.get(item);
            if (sortable) {
              sortable.index = index;
            }
          });
      });
      source.sortable.index = restoreSource ? source.initialIndex : newIndex;
    }

    if (clone) {
      showDropIndicator(record.dropPosition, dragEl, clone);
    }
    record.acceptedDropPosition = record.dropPosition;
    const accepted = record.acceptedPullOperations.get(toComponent);
    if (
      pullOperation?.operation &&
      pullOperation.newIndex === newIndex &&
      (accepted?.operation !== pullOperation.operation ||
        dragEl.parentElement !== toComponent.el ||
        accepted?.newIndex !== newIndex)
    ) {
      record.acceptedPullOperations.set(toComponent, {
        newIndex,
        operation: pullOperation.operation,
        items: getSortableItems(toComponent).filter((item) => item !== dragEl),
      });
    }
  };

  const finishManualDrop = (
    activeDrag: ActiveDrag,
    dropPosition: DropPosition | undefined,
    canceled: boolean,
  ): void => {
    const { component: fromComponent, item: dragEl, oldIndex } = activeDrag;
    setGlobalDragActive(false);
    const sourceItems = getSortableItems(fromComponent);
    const destinationItems =
      dropPosition && dropPosition.component !== fromComponent ? getSortableItems(dropPosition.component) : sourceItems;
    const dropCanceled =
      canceled ||
      !sourceItems.includes(dragEl) ||
      (!!dropPosition?.item && !destinationItems.includes(dropPosition.item));
    const toComponent = !dropCanceled && dropPosition ? dropPosition.component : fromComponent;
    const insertionItems = destinationItems.filter((item) => item !== dragEl);
    const newIndex =
      !dropCanceled && dropPosition
        ? dropPosition.item
          ? insertionItems.indexOf(dropPosition.item) + Number(dropPosition.placement === "after")
          : insertionItems.length
        : oldIndex;
    const detail = makeDragDetail(fromComponent.el, toComponent.el, dragEl, oldIndex, newIndex);

    if (!dropCanceled && dropPosition && (fromComponent !== toComponent || sourceItems.indexOf(dragEl) !== newIndex)) {
      const operation = getPullOperation(fromComponent, toComponent, detail);
      if (
        operation &&
        dispatchBeforeOrderChange(fromComponent, toComponent, detail) &&
        dragEl.isConnected &&
        toComponent.el.isConnected &&
        fromComponent.sortMode === "manual" &&
        isDropInteractive(fromComponent, toComponent, dragEl) &&
        (fromComponent === toComponent || canTransferBetweenComponents(fromComponent, toComponent))
      ) {
        fromComponent.onOrderRequest?.({ ...detail, oldIndex, newIndex, operation });
      }
    }
    fromComponent.onDragEnd(detail);
  };

  /** Applies Calcite's final move or clone semantics and invokes the affected component callbacks. */
  const finishAutomaticDrop = (
    activeDrag: ActiveDrag,
    dropPosition: DropPosition | undefined,
    canceled: boolean,
    position: { x: number; y: number },
  ): void => {
    const { component: fromComponent, item: dragEl, oldIndex } = activeDrag;
    let policyError: unknown;
    let policyFailed = false;
    let currentComponent = Array.from(record.components).find((component) => dragEl.parentElement === component.el);
    let toComponent = canceled ? (currentComponent ?? fromComponent) : (dropPosition?.component ?? fromComponent);
    let dropCanceled =
      canceled ||
      !currentComponent ||
      !isDropInteractive(fromComponent, toComponent, dragEl) ||
      (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) ||
      (!!dropPosition?.item &&
        record.acceptedPullOperations.get(toComponent)?.operation === "clone" &&
        !getSortableItems(toComponent).includes(dropPosition.item));
    const removedDestination =
      !currentComponent &&
      !!dropPosition &&
      !dropPosition.component.el.isConnected &&
      dropPosition.component.el.contains(dragEl) &&
      activeDrag.oldParent.isConnected;

    let cloning =
      !dropCanceled &&
      !!dropPosition &&
      fromComponent !== toComponent &&
      record.acceptedPullOperations.get(toComponent)?.operation === "clone";
    const destinationItems = getSortableItems(toComponent);
    const otherItems = destinationItems.filter((item) => item !== dragEl);
    let newIndex = dropCanceled
      ? oldIndex
      : cloning && dropPosition
        ? dropPosition.item
          ? otherItems.indexOf(dropPosition.item) + Number(dropPosition.placement === "after")
          : otherItems.length
        : destinationItems.indexOf(dragEl);

    if (!dropCanceled && dropPosition?.rejected) {
      newIndex = dropPosition.newIndex;
    }

    if (!dropCanceled && !cloning && fromComponent !== toComponent && dropPosition?.item && !dropPosition.rejected) {
      const { item, itemBounds, horizontal } = dropPosition;
      const relatedIndex = otherItems.indexOf(item);
      if (relatedIndex !== -1 && itemBounds && containsDragPoint(itemBounds, position)) {
        newIndex = relatedIndex + Number(isAfterTarget(toComponent, !!horizontal, position, itemBounds.center));
      }
    }

    const referenceItem = otherItems[newIndex] ?? null;
    const referenceParent = referenceItem?.parentElement ?? otherItems.at(-1)?.parentElement ?? toComponent.el;

    if (!dropCanceled && fromComponent !== toComponent) {
      const detail = makeDragDetail(fromComponent.el, toComponent.el, dragEl, oldIndex, newIndex);
      let operation: PullOperation | false;
      try {
        operation = getPullOperationForActiveDrag(activeDrag, fromComponent, toComponent, detail);
      } catch (error) {
        operation = false;
        policyError = error;
        policyFailed = true;
      }
      dropCanceled = !operation;
      cloning = operation === "clone";
      currentComponent = Array.from(record.components).find((component) => dragEl.parentElement === component.el);
      dropCanceled ||=
        !currentComponent ||
        !toComponent.el.isConnected ||
        !isDropInteractive(fromComponent, toComponent, dragEl) ||
        !canTransferBetweenComponents(fromComponent, toComponent);
      const currentItems = getSortableItems(toComponent).filter((item) => item !== dragEl);
      if (
        !dropCanceled &&
        (referenceItem
          ? referenceItem.parentElement !== referenceParent || currentItems[newIndex] !== referenceItem
          : currentItems.length !== newIndex)
      ) {
        dropCanceled = true;
      }
    }

    if (dropCanceled) {
      if (currentComponent || removedDestination) {
        restoreSortableItem(activeDrag);
      }
      toComponent = fromComponent;
      newIndex = oldIndex;
    } else if (cloning || newIndex !== destinationItems.indexOf(dragEl)) {
      if (cloning) {
        restoreSortableItem(activeDrag);
        dragEl.before(activeDrag.copy);
      }
      referenceParent.insertBefore(dragEl, referenceItem);
    }

    const detail = makeDragDetail(fromComponent.el, toComponent.el, dragEl, oldIndex, newIndex);
    const orderChanged = !dropCanceled && (fromComponent !== toComponent || oldIndex !== newIndex);
    setGlobalDragActive(false);
    if (orderChanged) {
      fromComponent.onDragSort(detail);
      if (fromComponent !== toComponent) {
        toComponent.onDragSort(detail);
      }
    }
    fromComponent.onDragEnd(detail);
    if (policyFailed) {
      throw policyError;
    }
  };

  record.removeListeners.push(
    // Prefer a nested sortable over an ancestor list container that also contains the pointer.
    manager.monitor.addEventListener("collision", ({ collisions }) => {
      let targetIndex = 0;
      const pointer = manager.dragOperation.position.current;
      // eslint-disable-next-line @cspell/spellchecker
      const { droppables: dropTargets } = manager.registry;

      for (let index = 1; index < collisions.length; index++) {
        const target = dropTargets.get(collisions[targetIndex].id);
        const candidate = dropTargets.get(collisions[index].id);

        if (
          target?.element &&
          candidate?.element &&
          target.element.contains(candidate.element) &&
          candidate.shape?.containsPoint(pointer)
        ) {
          targetIndex = index;
        }
      }

      if (targetIndex) {
        const [collision] = collisions.splice(targetIndex, 1);
        collisions.unshift(collision);
      }

      const source = manager.dragOperation.source;
      const from = source && getSortableItemData(source);
      if (!from?.item || !source || !isSortable(source) || from.component.sortMode === "manual") {
        return;
      }

      record.pendingPullOperations.clear();
      const dragEl = from.item;
      const placeholder = record.dropPosition?.copyPlaceholder;
      const parent = placeholder?.parentElement;
      const nextSibling = placeholder?.nextSibling ?? null;
      let detached = false;
      // Measure collisions first, then hide the placeholder from policy callbacks once for this pass.
      try {
        while (collisions.length) {
          const target = dropTargets.get(collisions[0].id);
          const to = target && getSortableItemData(target);
          const rejectedPosition = record.dropPosition;
          if (
            to &&
            !to.item &&
            rejectedPosition?.rejected &&
            rejectedPosition.component === to.component &&
            rejectedPosition.item &&
            to.component.el.contains(rejectedPosition.item) &&
            containsDragPoint(getDragBounds(rejectedPosition.item), pointer)
          ) {
            collisions.shift();
            continue;
          }
          if (to) {
            const sortable = getSortableTarget(target);
            if (
              record.activeDrag &&
              to.component !== from.component &&
              to.component !== record.dropPosition?.component &&
              !target?.shape?.containsPoint(pointer)
            ) {
              collisions.shift();
              continue;
            }
            const newIndex = sortable
              ? getDropIndex(record, to.component, source.sortable, sortable)
              : getAppendIndex(to.component, dragEl);
            if (
              !detached &&
              placeholder &&
              from.component !== to.component &&
              (from.component.canPull || to.component.canPut)
            ) {
              placeholder.remove();
              detached = true;
            }
            const accepted = record.acceptedPullOperations.get(to.component);
            const previousPosition = record.dropPosition;
            const destinationItems = getSortableItems(to.component).filter((item) => item !== dragEl);
            const destinationUnchanged =
              accepted?.items.length === destinationItems.length &&
              accepted.items.every((item, index) => item === destinationItems[index]);
            const canReuseAcceptedMove =
              !from.component.canPull &&
              record.activeDrag?.item === dragEl &&
              dragEl.parentElement === to.component.el &&
              accepted?.operation === "move" &&
              destinationUnchanged &&
              previousPosition?.component === to.component &&
              previousPosition.item === to.item;
            const targetItem = canReuseAcceptedMove ? sortable?.element : undefined;
            const targetBounds = targetItem instanceof HTMLElement ? getDragBounds(targetItem) : undefined;
            const targetPlacement =
              targetItem instanceof HTMLElement && targetBounds
                ? getDropPlacement(
                    to.component,
                    targetItem,
                    pointer,
                    targetBounds.center,
                    record.sortables.get(to.component),
                  )
                : undefined;
            const movingWithinAcceptedDestination =
              canReuseAcceptedMove &&
              previousPosition?.placement === targetPlacement?.placement &&
              previousPosition?.horizontal === targetPlacement?.horizontal;
            const operation = movingWithinAcceptedDestination
              ? "move"
              : getPullOperationForActiveDrag(
                  record.activeDrag,
                  from.component,
                  to.component,
                  makeDragDetail(from.component.el, to.component.el, dragEl, source.initialIndex, newIndex),
                );
            record.pendingPullOperations.set(to.item ?? to.component.el, { newIndex, operation });
            if (operation && to.item !== dragEl && target?.shape?.containsPoint(pointer) && record.dropPosition) {
              record.dropPosition.rejected = false;
            }
            if (operation) {
              break;
            }
            handleDragOver({ operation: { source, target }, preventDefault: () => {} }, pointer);
          }
          collisions.shift();
        }
      } finally {
        if (detached && placeholder && parent && record.dropPosition?.copyPlaceholder === placeholder) {
          parent.insertBefore(placeholder, nextSibling?.parentNode === parent ? nextSibling : null);
        }
      }
    }),
    // Snapshot the source location for cancellation recovery and notify components that dragging began.
    manager.monitor.addEventListener("dragstart", ({ operation }) => {
      const source = operation.source;

      if (!source || !isSortable(source)) {
        return;
      }

      const sourceData = getSortableItemData(source);

      if (!sourceData) {
        return;
      }

      const { component, item } = sourceData;
      if (!item) {
        return;
      }

      const oldParent = item.parentElement;

      if (!oldParent) {
        return;
      }

      const copy = item.cloneNode(true) as HTMLElement;
      copy.removeAttribute("id");
      const { width, height } = item.getBoundingClientRect();
      const blockSize = getComputedStyle(item).writingMode === "horizontal-tb" ? height : width;
      item.style.setProperty(placeholderBlockSizeProperty, `${blockSize}px`);
      record.activeDrag = {
        component,
        item,
        sortMode: component.sortMode ?? "automatic",
        oldIndex: source.initialIndex,
        oldParent,
        nextSibling: item.nextSibling,
        copy,
      };
      record.lastOver = undefined;
      record.dropPosition = undefined;
      record.acceptedDropPosition = undefined;
      record.dropCanceled = false;
      component.onDragStart(makeDragStartDetail(component.el, item, source.initialIndex));
      setGlobalDragActive(true);
    }),
    // Route dnd-kit's current target through Calcite's destination and clone bookkeeping.
    manager.monitor.addEventListener("dragover", (event) => handleDragOver(event)),
    // Reconcile copy feedback with pointer movement, including when the pointer leaves a destination.
    manager.monitor.addEventListener("dragmove", (event) => {
      const manual = record.activeDrag?.component.sortMode === "manual";
      const clone =
        record.dropPosition && record.acceptedPullOperations.get(record.dropPosition.component)?.operation === "clone";
      if (manual || clone) {
        const position = event.to ?? {
          x: manager.dragOperation.position.current.x + (event.by?.x ?? 0),
          y: manager.dragOperation.position.current.y + (event.by?.y ?? 0),
        };
        if (clone && record.dropPosition) {
          if (!getDragBounds(record.dropPosition.component.el).containsPoint(position)) {
            const hadCopyPlaceholder = !!record.dropPosition.copyPlaceholder;
            clearDropIndicator(record.dropPosition);
            if (hadCopyPlaceholder) {
              record.sortables.get(record.dropPosition.component)?.forEach((sortable) => sortable.refreshShape());
              record.containerTargets.get(record.dropPosition.component)?.refreshShape();
            }
            return;
          }
        }
        if (!manual && !event.operation.target?.shape?.containsPoint(position)) {
          return;
        }
        handleDragOver({ operation: event.operation, preventDefault: () => {} }, position);
      }
    }),
    // Copy placeholders are plain DOM nodes, so resolve drops over them from pointer bounds rather than dnd-kit targets.
    // Wait for dnd-kit's final render before committing the move/clone or restoring a canceled drag.
    manager.monitor.addEventListener("dragend", (event) => {
      const activeDrag = record.activeDrag;
      const dropPosition = record.dropCanceled ? record.acceptedDropPosition : record.dropPosition;
      const canceledBeforeOrder = record.dropCanceled;
      const source = event.operation.source;
      if (activeDrag && !activeDrag.item.isConnected && source && isSortable(source)) {
        source.sortable.index = source.sortable.initialIndex;
        source.sortable.group = source.sortable.initialGroup;
      }
      const targetData = event.operation.target ? getSortableItemData(event.operation.target) : undefined;
      const position = record.manager.dragOperation.position.current;
      const overCopyPlaceholder =
        dropPosition?.copyPlaceholder?.isConnected &&
        containsDragPoint(getDragBounds(dropPosition.copyPlaceholder), position);
      const targetComponent =
        overCopyPlaceholder && dropPosition
          ? dropPosition.component
          : activeDrag && targetData?.item === activeDrag.item
            ? Array.from(record.components).find((component) => activeDrag.item.parentElement === component.el)
            : (targetData?.component ?? dropPosition?.component);
      const acceptedMoveApplied =
        canceledBeforeOrder &&
        !!activeDrag &&
        activeDrag.component.sortMode !== "manual" &&
        !!dropPosition &&
        record.acceptedPullOperations.get(dropPosition.component)?.operation !== "clone" &&
        activeDrag.item.parentElement === dropPosition.component.el;
      const canceled =
        event.canceled ||
        !targetComponent ||
        (!acceptedMoveApplied && !!dropPosition && targetComponent !== dropPosition.component);

      requestAnimationFrame(async () => {
        await record.manager.renderer.rendering;

        record.activeDrag = undefined;
        record.lastOver = undefined;
        clearDropPosition(record);
        record.acceptedDropPosition = undefined;
        clearDragPreview();
        record.dropCanceled = false;

        if (!activeDrag) {
          setGlobalDragActive(false);
          return;
        }

        activeDrag.item.style.removeProperty(placeholderBlockSizeProperty);
        const outsideTarget =
          !overCopyPlaceholder && !!targetComponent && !containsDragPoint(getDragBounds(targetComponent.el), position);
        const dropCanceled =
          canceled ||
          (!acceptedMoveApplied && outsideTarget) ||
          activeDrag.sortMode !== (activeDrag.component.sortMode ?? "automatic");
        try {
          if (activeDrag.sortMode === "manual") {
            finishManualDrop(activeDrag, dropPosition, dropCanceled);
          } else {
            finishAutomaticDrop(activeDrag, dropPosition, dropCanceled, position);
          }
        } finally {
          setGlobalDragActive(false);
        }
      });
    }),
  );

  managerRecords.set(document, record);
  return record;
}

function tearDownSortable(component: SortableComponent, record: SortableManagerRecord): void {
  const state = record.itemStates.get(component);
  if (state) {
    state.slot.removeEventListener("slotchange", state.reset);
  }
  record.itemStates.delete(component);
  record.manualItemStates.get(component)?.observer.disconnect();
  record.manualItemStates.delete(component);
  const sortables = record.sortables.get(component);

  sortables?.forEach((sortable) => sortable.destroy());
  record.sortables.delete(component);
  record.containerTargets.get(component)?.destroy();
  record.containerTargets.delete(component);
}

function createSortable(component: SortableComponent, record: SortableManagerRecord): void {
  const sortables = new Map<HTMLElement, Sortable>();
  const group = getSortableGroup(component);
  const accept = (draggable: { data: unknown }, item?: HTMLElement): boolean => {
    const source = getSortableItemData(draggable);
    if (!source?.item || !isDropInteractive(source.component, component, source.item)) {
      return false;
    }
    const { component: fromComponent, item: dragEl } = source;
    if (fromComponent.sortMode !== "manual" || fromComponent === component) {
      return true;
    }

    let newIndex: number;
    if (item) {
      const position = record.manager.dragOperation.position.current;
      const { placement } = getDropPlacement(component, item, position, getDragBounds(item).center, sortables);
      newIndex = getManualItemIndex(record, component, dragEl, item) + Number(placement === "after");
    } else {
      newIndex = getAppendIndex(component, dragEl);
    }
    const oldIndex = record.sortables.get(fromComponent)?.get(dragEl)?.initialIndex ?? 0;
    return !!getPullOperation(
      fromComponent,
      component,
      makeDragDetail(fromComponent.el, component.el, dragEl, oldIndex, newIndex),
    );
  };
  const containerDroppable = new Droppable<SortableItemData>(
    {
      id: `${group}:container`,
      element: component.el,
      data: { component },
      collisionPriority: -1,
      accept,
    },
    record.manager,
  );

  record.containerTargets.set(component, containerDroppable);

  getSortableItems(component).forEach((item, index) => {
    const sortable = new Sortable(
      {
        id: `${group}:item:${getSortableItemId(item)}`,
        index,
        group,
        element: item,
        handle: item,
        disabled: !!component.disabled,
        data: { component, item },
        plugins: (plugins) => plugins.filter((plugin) => plugin !== SortableKeyboardPlugin),
        accept: (draggable) => accept(draggable, item),
      },
      record.manager,
    );

    sortables.set(item, sortable);
  });

  record.sortables.set(component, sortables);
}

/**
 * Installs Calcite sorting behavior on a component using dnd-kit Sortable primitives.
 *
 * One dnd-kit manager is shared per document. When `dragEnabled` is true and the component is not disabled, each
 * eligible direct child gets a dnd-kit Sortable and the component host gets a Droppable. `dragSelector` filters
 * eligible children, `handleSelector` selects the pointer handle (defaulting to `calcite-sort-handle`), and
 * `slotRef` switches item discovery to the slot's assigned elements and resets on `slotchange`.
 *
 * dnd-kit provides pointer sensing, collision detection, and per-item sortable state. This controller adds
 * Calcite's transfer policy: cross-component drops require a matching group and may be further restricted by
 * `canPull` and `canPut`. It also manages copy placeholders, restores canceled moves, and clones accepted copy drops
 * with `cloneNode(true)` before invoking the component callbacks. Components apply their own order/data updates in
 * `onDragSort`.
 *
 * Changes to `dragEnabled` and `disabled` reset sortable setup automatically. Use the returned `reset` method when
 * another relevant change is not observed by the controller.
 */
export const useSortable = <T extends SortableComponent>(
  options: SortableOptions = {},
): ReturnType<typeof makeGenericController<UseSortable, T>> => {
  return makeGenericController<UseSortable, T>((component, controller) => {
    const sortableComponent = component as T & SortableComponent;
    sortableOptionsByComponent.set(sortableComponent, options);
    let record: SortableManagerRecord | undefined;
    let setupGeneration = 0;

    function dragActive(): boolean {
      return !!record?.isDragging;
    }

    async function setUpSortable(): Promise<void> {
      if (!sortableComponent.isConnected) {
        return;
      }

      if (!record?.isAlive) {
        record = getManagerRecord(sortableComponent.el.ownerDocument);
      }

      if (dragActive()) {
        record.pendingReset.set(sortableComponent, reset);
        return;
      }

      const generation = ++setupGeneration;
      const currentRecord = record;
      tearDownSortable(sortableComponent, currentRecord);
      currentRecord.components.delete(sortableComponent);
      currentRecord.pendingReset.delete(sortableComponent);

      if (!sortableComponent.dragEnabled || sortableComponent.disabled) {
        return;
      }

      // Await rendered items; generation checks below discard setup made stale by a reset or disconnect.
      await sortableComponent.updateComplete;
      const items = getSortableItems(sortableComponent);
      await Promise.all(items.map((item) => item.updateComplete));

      if (generation !== setupGeneration || !sortableComponent.isConnected || record !== currentRecord) {
        return;
      }

      if (!currentRecord.isAlive) {
        await setUpSortable();
        return;
      }

      if (currentRecord.isDragging || currentRecord.activeDrag) {
        currentRecord.pendingReset.set(sortableComponent, reset);
        return;
      }

      currentRecord.components.add(sortableComponent);
      createSortable(sortableComponent, currentRecord);
      if (options.slotRef) {
        const slot = options.slotRef.value;
        if (slot) {
          slot.addEventListener("slotchange", reset);
          currentRecord.itemStates.set(sortableComponent, { slot, reset });
        }
      }
    }

    function tearDown(force = false): void {
      setupGeneration++;

      if (!record?.isAlive || (!force && dragActive())) {
        if (record?.isAlive && dragActive()) {
          record.pendingReset.set(sortableComponent, reset);
        }
        return;
      }

      if (record.activeDrag?.component === sortableComponent || record.dropPosition?.component === sortableComponent) {
        record.manager.actions.stop({ canceled: true });
      }

      tearDownSortable(sortableComponent, record);
      record.components.delete(sortableComponent);
      record.pendingReset.delete(sortableComponent);

      if (!record.components.size) {
        if (record.activeDrag) {
          record.activeDrag.component.onGlobalDragEnd?.();
        }

        record.isAlive = false;
        record.removeListeners.forEach((removeListener) => removeListener());
        record.manager.destroy();
        managerRecords.delete(sortableComponent.el.ownerDocument);
        record = undefined;
      }
    }

    function reset(): void {
      const state = record?.manualItemStates.get(sortableComponent);
      if (state) {
        state.indices = undefined;
      }
      if (record?.isAlive && dragActive()) {
        record.pendingReset.set(sortableComponent, reset);
        const activeDrag = record.activeDrag;
        if (
          activeDrag?.component === sortableComponent &&
          activeDrag.sortMode !== (sortableComponent.sortMode ?? "automatic")
        ) {
          record.manager.actions.stop({ canceled: true });
        }
        return;
      }

      record?.pendingReset.delete(sortableComponent);
      void setUpSortable();
    }

    controller.onConnected(() => {
      sortableComponents.set(sortableComponent.el, sortableComponent);
      record = getManagerRecord(sortableComponent.el.ownerDocument);
      void setUpSortable();
    });

    controller.onUpdate((changes) => {
      if (changes.has("disabled") || changes.has("dragEnabled") || (changes.has("sortMode") && dragActive())) {
        reset();
      }

      const destinationChanged =
        changes.has("group") ||
        (!!sortableComponent.group &&
          (changes.has("canPut") || changes.has("disabled") || changes.has("dragEnabled") || changes.has("sortMode")));
      if (sortableComponent.hasUpdated && destinationChanged) {
        record?.components.forEach((peer) => {
          if (peer !== sortableComponent && peer.el.getRootNode() === sortableComponent.el.getRootNode()) {
            peer.onSortDestinationChange?.();
          }
        });
      }
    });

    controller.onDisconnected(() => {
      sortableComponents.delete(sortableComponent.el);
      tearDown(true);
    });

    return {
      canTransfer: canTransferOrder,
      requestOrderChange: ({ detail, operation, onAccepted, apply }) => {
        const fromComponent = sortableComponents.get(detail.fromEl);
        const toComponent = sortableComponents.get(detail.toEl);
        if (
          !fromComponent ||
          !toComponent ||
          !isDropInteractive(fromComponent, toComponent, detail.dragEl) ||
          (fromComponent !== toComponent && !canTransferOrder({ detail, operation })) ||
          (fromComponent.sortMode === "manual" &&
            fromComponent === toComponent &&
            detail.oldIndex === detail.newIndex) ||
          !dispatchBeforeOrderChange(fromComponent, toComponent, detail) ||
          !detail.dragEl.isConnected ||
          !detail.toEl.isConnected ||
          !isDropInteractive(fromComponent, toComponent, detail.dragEl) ||
          (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent))
        ) {
          return false;
        }

        onAccepted?.();
        if (fromComponent.sortMode === "manual") {
          fromComponent.onOrderRequest?.({ ...detail, operation });
        } else {
          apply();
          fromComponent.onDragSort(detail);
          if (fromComponent !== toComponent) {
            toComponent.onDragSort(detail);
          }
        }
        return true;
      },
      reset,
    };
  });
};
