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
  oldIndex: number;
  oldParent: HTMLElement;
  nextSibling: ChildNode | null;
  provisionalParent?: Element;
  itemMovedByPolicy?: boolean;
  copy: HTMLElement;
}

interface DropPosition {
  component: SortableComponent;
  pointerLeft?: boolean;
  itemBounds?: DOMRectangle;
  horizontal?: boolean;
  copyPlaceholder?: HTMLElement;
  copyPosition?: { x: number; y: number };
  copyAppends?: boolean;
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

interface SortableManagerRecord {
  document: Document;
  manager: DragDropManager;
  components: Set<SortableComponent>;
  sortables: Map<SortableComponent, Map<HTMLElement, Sortable>>;
  containerTargets: Map<SortableComponent, Droppable<SortableItemData>>;
  isDragging: boolean;
  isAlive: boolean;
  activeDrag?: ActiveDrag;
  dropPosition?: DropPosition;
  pendingReset: Map<SortableComponent, () => void>;
  itemStates: Map<SortableComponent, SortableItemState>;
  pendingPullOperations: Map<HTMLElement, { newIndex: number; operation: PullOperation | false }>;
  acceptedPullOperations: Map<SortableComponent, AcceptedPullOperation>;
  removeListeners: (() => void)[];
}

const managerRecords = new WeakMap<Document, SortableManagerRecord>();
const componentGroupIds = new WeakMap<SortableComponent, string>();
const sortableItemIds = new WeakMap<HTMLElement, string>();
const sortableOptionsByComponent = new WeakMap<SortableComponent, SortableOptions>();
const sortPositionAttribute = "data-calcite-sort-position";
const copyPlaceholderAttribute = "data-calcite-sort-placeholder";
const defaultHandleSelector = "calcite-sort-handle";
const placeholderBlockSizeProperty = "--calcite-internal-sortable-placeholder-block-size";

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

  /** The list's group identifier. */
  group?: string;

  /** Whether the element can move from the list. */
  canPull?: BivariantHandler<D, boolean | "clone">;

  /** Whether the element can be added from another list. */
  canPut?: BivariantHandler<D, boolean>;

  /** Called when any sortable component drag starts. For internal use only. Any public drag events should emit within `onDragStart()`. */
  onGlobalDragStart?: () => void;

  /** Called when any sortable component drag ends. For internal use only. Any public drag events should emit within `onDragEnd()`. */
  onGlobalDragEnd?: () => void;

  /** Called when a component's dragging ends. */
  onDragEnd: BivariantHandler<D, void>;

  /** Called when a component's drag position changes. */
  onDragMove?: BivariantHandler<M, void>;

  /** Called when a component's dragging starts. */
  onDragStart: BivariantHandler<D, void>;

  /** Called by any change to the list (add / update / remove). */
  onDragSort: BivariantHandler<D, void>;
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

interface SortableOptions {
  dragSelector?: string;
  handleSelector?: string;
  slotRef?: Ref<HTMLSlotElement>;
}

function getSortableOptions(component: SortableComponent): SortableOptions {
  return sortableOptionsByComponent.get(component) ?? {};
}

interface UseSortable {
  /**
   * Manually resets the Sortable instance. Changes to `dragEnabled` and `disabled` reset automatically.
   */
  reset: () => void;
}

function getSortableItems(component: SortableComponent, includeCopyPlaceholder = false): SortableItem[] {
  const options = getSortableOptions(component);
  const items = options.slotRef?.value ? options.slotRef.value.assignedElements() : Array.from(component.el.children);
  const { dragSelector } = options;

  return items.filter(
    (item): item is SortableItem =>
      item instanceof HTMLElement &&
      (item.hasAttribute("data-dnd-placeholder")
        ? includeCopyPlaceholder && item.getAttribute("data-dnd-placeholder") === "copy"
        : !dragSelector || item.matches(dragSelector)),
  );
}

function getSortableComponent(record: SortableManagerRecord, item: HTMLElement): SortableComponent | undefined {
  return Array.from(record.components).find((component) => ownsSortableItem(component, item));
}

function ownsSortableItem(component: SortableComponent, item: HTMLElement): boolean {
  return getSortableOptions(component).slotRef
    ? getSortableItems(component).includes(item)
    : component.el === item.parentElement;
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
  return !!toComponent.group && (fromComponent.group === toComponent.group || !!toComponent.canPut);
}

function getDragBounds(element: HTMLElement): DOMRectangle {
  return new DOMRectangle(element, { frameTransform: getFrameTransform(element) });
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
  targetItem: HTMLElement,
  center: { x: number; y: number },
  sortables: Map<HTMLElement, Sortable> | undefined,
): boolean {
  const adjacentItemsBounds = [targetItem.nextElementSibling, targetItem.previousElementSibling]
    .filter((item): item is HTMLElement => item instanceof HTMLElement && !!sortables?.has(item))
    .map(getDragBounds);
  const adjacentBounds =
    adjacentItemsBounds.find((bounds) => bounds.top <= center.y && bounds.bottom > center.y) ?? adjacentItemsBounds[0];
  return adjacentBounds
    ? Math.abs(adjacentBounds.left + adjacentBounds.width / 2 - center.x) >
        Math.abs(adjacentBounds.top + adjacentBounds.height / 2 - center.y)
    : getComputedStyle(targetItem).display.startsWith("inline");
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
  const horizontal = isHorizontalTarget(targetItem, center, sortables);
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
  const provisionalTransfer = crossComponentTransfer && ownsSortableItem(toComponent, activeDrag.item);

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
    isHorizontalTarget(targetItem, center, record.sortables.get(toComponent));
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
}

function showDropIndicator(position: DropPosition, dragEl: HTMLElement): void {
  const lastItem = !position.item
    ? getSortableItems(position.component)
        .filter((item) => item !== dragEl && item.slot === dragEl.slot)
        .at(-1)
    : undefined;
  const target = position.item ?? lastItem ?? position.component.el;
  position.indicatorTarget = target;
  const placement = position.placement ?? (lastItem ? "after" : "inside");
  const bounds = dragEl.getBoundingClientRect();
  const referenceItem = position.item ?? lastItem;
  const display = referenceItem ? getComputedStyle(referenceItem).display : undefined;
  const referenceBounds = display?.startsWith("inline") ? referenceItem?.getBoundingClientRect() : undefined;
  const placeholder = target.ownerDocument.createElement("div");
  placeholder.setAttribute("data-dnd-placeholder", "copy");
  placeholder.ariaHidden = "true";
  placeholder.inert = true;
  placeholder.style.blockSize = `${bounds.height}px`;
  placeholder.style.inlineSize = `${referenceBounds?.width ?? target.getBoundingClientRect().width}px`;
  if (display?.startsWith("inline")) {
    placeholder.style.display = display;
  }
  placeholder.slot = dragEl.slot;
  const parent = referenceItem?.parentElement ?? position.component.el;
  parent.insertBefore(placeholder, (placement === "before" ? referenceItem : referenceItem?.nextSibling) ?? null);
  position.copyPlaceholder = placeholder;
  target.setAttribute(copyPlaceholderAttribute, "");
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
    !fromComponent.el.isConnected ||
    !fromComponent.dragEnabled ||
    fromComponent.disabled ||
    !toComponent.el.isConnected ||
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

function getPullOperation(
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
  detail: DragDetail,
): PullOperation | false {
  const policyDetail = { ...detail, oldIndex: undefined, newIndex: undefined };
  if (!isDropInteractive(fromComponent, toComponent, detail.dragEl)) {
    return false;
  }

  const { dragSelector } = getSortableOptions(toComponent);
  if (fromComponent !== toComponent && dragSelector && !detail.dragEl.matches(dragSelector)) {
    return false;
  }
  if (fromComponent === toComponent) {
    return "move";
  }

  const pullResult = fromComponent.group ? fromComponent.canPull?.(policyDetail) : undefined;
  if (
    pullResult === false ||
    !toComponent.group ||
    !(toComponent.canPut ? toComponent.canPut(policyDetail) : fromComponent.group === toComponent.group)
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
    fromComponent === toComponent ||
    (!fromComponent.canPull && !toComponent.canPut) ||
    !ownsSortableItem(toComponent, dragEl)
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
    if (
      dragEl.parentElement === activeDrag.oldParent &&
      dragEl.isConnected &&
      fromComponent.el.isConnected &&
      toComponent.el.isConnected
    ) {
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
  newIndex: number | null | undefined,
): DragDetail {
  // Keep the legacy null payload without widening the public DragDetail type.
  return { fromEl, toEl, dragEl, oldIndex, newIndex: newIndex as number | undefined };
}

function getManagerRecord(document: Document): SortableManagerRecord {
  let record = managerRecords.get(document);

  if (record) {
    return record;
  }

  const manager = new DragDropManager({
    plugins: (plugins) =>
      plugins
        .filter((plugin) => plugin !== Accessibility)
        .map((plugin) =>
          plugin === Feedback
            ? Feedback.configure({
                dropAnimation: null,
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
    document,
    manager,
    components: new Set(),
    sortables: new Map(),
    containerTargets: new Map(),
    isDragging: false,
    isAlive: true,
    pendingReset: new Map(),
    itemStates: new Map(),
    pendingPullOperations: new Map(),
    acceptedPullOperations: new Map(),
    removeListeners: [],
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
    flushPendingReset();
  };

  const getSortableTarget = (target: unknown): Sortable | undefined => {
    if (!target || typeof target !== "object" || !("sortable" in target)) {
      return undefined;
    }

    return (target as { sortable?: Sortable }).sortable;
  };

  const markAcceptedSourceReorderRejected = (component: SortableComponent): boolean => {
    const activeDrag = record.activeDrag;
    const dropPosition = record.dropPosition;
    const acceptedPosition = record.acceptedPullOperations.get(component);
    if (
      !activeDrag ||
      activeDrag.component !== component ||
      !dropPosition ||
      dropPosition.component !== component ||
      acceptedPosition?.operation !== "move" ||
      acceptedPosition.newIndex === activeDrag.oldIndex
    ) {
      return false;
    }

    clearDropIndicator(dropPosition);
    dropPosition.rejected = true;
    return true;
  };

  /** Tracks Calcite-specific destination state and copy feedback from dnd-kit's drag-over targets. */
  const handleDragOver = (
    event: {
      operation: Pick<DragOverEvent["operation"], "source" | "target">;
      preventDefault: () => void;
    },
    pointerPosition?: { x: number; y: number },
  ): void => {
    if (record.activeDrag?.itemMovedByPolicy) {
      event.preventDefault();
      return;
    }

    if (record.activeDrag && !record.activeDrag.item.isConnected) {
      event.preventDefault();
      record.manager.actions.stop({ canceled: true });
      return;
    }

    const { source, target } = event.operation;
    const sourceData = source ? getSortableItemData(source) : undefined;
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
      source && isSortable(source) && targetData && targetSortable
        ? getDropIndex(record, targetData.component, source.sortable, targetSortable, pointerPosition)
        : undefined;

    if (!source || !isSortable(source) || !target) {
      clearDropIndicator(record.dropPosition);
      return;
    }

    if (
      sourceData?.item === targetData?.item &&
      record.dropPosition &&
      record.acceptedPullOperations.get(record.dropPosition.component)?.operation === "clone"
    ) {
      clearDropPosition(record);
    }

    if (
      !sourceData?.item ||
      !targetData ||
      (targetData.item && sourceData.item === targetData.item) ||
      (targetData.item && !targetSortable)
    ) {
      clearDropIndicator(record.dropPosition);
      return;
    }

    const { component: fromComponent, item: dragEl } = sourceData;
    const { component: toComponent } = targetData;
    const relatedEl = targetData.item;

    if (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) {
      event.preventDefault();
      if (!markAcceptedSourceReorderRejected(fromComponent)) {
        clearDropPosition(record);
      }
      return;
    }

    const pullOperationKey = relatedEl ?? toComponent.el;
    const pullOperation = record.pendingPullOperations.get(pullOperationKey);
    const rejectedTransfer = fromComponent !== toComponent && pullOperation?.operation === false;
    if (rejectedTransfer) {
      event.preventDefault();
      if (markAcceptedSourceReorderRejected(fromComponent)) {
        return;
      }
    }
    const clone = fromComponent !== toComponent && pullOperation?.operation === "clone";
    const cloneItems = clone ? getSortableItems(toComponent).filter((item) => item !== dragEl) : [];
    const newIndex =
      targetSortable && relatedEl
        ? automaticDropIndex!
        : clone
          ? cloneItems.length
          : getAppendIndex(toComponent, dragEl);
    const detail = makeDragDetail(fromComponent.el, toComponent.el, dragEl, source.initialIndex, newIndex);
    const previousComponent = getSortableComponent(record, dragEl);
    const moveAcross = !clone && !rejectedTransfer && previousComponent !== toComponent;
    if (clone || moveAcross) {
      event.preventDefault();
    }

    const previousPosition = record.dropPosition?.component === toComponent ? record.dropPosition : undefined;
    const copyPosition =
      clone && containsDragPoint(getDragBounds(toComponent.el), currentPosition) ? currentPosition : undefined;
    if (clone && !copyPosition && previousPosition?.copyPosition) {
      clearDropIndicator(record.dropPosition);
      return;
    }
    if (previousPosition?.item !== relatedEl) {
      clearDropIndicator(record.dropPosition);
    }
    const itemBounds = relatedEl
      ? previousPosition?.item === relatedEl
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
    const placement =
      clone && relatedEl ? (newIndex > cloneItems.indexOf(relatedEl) ? "after" : "before") : dropPlacement?.placement;
    const reuseCopyPlaceholder =
      clone &&
      !!previousPosition?.copyPlaceholder?.isConnected &&
      previousPosition.item === relatedEl &&
      previousPosition.placement === placement;
    if (!reuseCopyPlaceholder) {
      clearDropIndicator(record.dropPosition);
    }
    record.dropPosition = {
      component: toComponent,
      copyPosition,
      item: relatedEl,
      itemBounds,
      horizontal: dropPlacement?.horizontal,
      copyAppends: clone && newIndex === cloneItems.length,
      copyPlaceholder: reuseCopyPlaceholder ? previousPosition.copyPlaceholder : undefined,
      indicatorTarget: reuseCopyPlaceholder ? previousPosition.indicatorTarget : undefined,
      newIndex,
      rejected: rejectedTransfer,
      placement,
    };

    fromComponent.onDragMove?.({ ...detail, relatedEl: relatedEl ?? toComponent.el });

    const restoreSource =
      clone && record.activeDrag && (source.group !== source.initialGroup || source.index !== source.initialIndex);
    if (restoreSource) {
      restoreSortableItem(record.activeDrag!);
      record.activeDrag!.provisionalParent = record.activeDrag!.oldParent;
      source.sortable.group = source.initialGroup;
    }
    const placeholder = dragEl.nextElementSibling;
    if (placeholder?.hasAttribute("data-dnd-placeholder")) {
      placeholder.setAttribute("data-dnd-placeholder", clone ? "clone" : "hidden");
    }
    if (!rejectedTransfer && (moveAcross || (!clone && !relatedEl))) {
      const items = getSortableItems(toComponent).filter((item) => item !== dragEl);
      const reference = items[newIndex] ?? null;
      const parent =
        reference?.parentElement ??
        items.filter((item) => item.slot === dragEl.slot).at(-1)?.parentElement ??
        toComponent.el;
      parent.insertBefore(dragEl, reference);
      if (record.activeDrag?.item === dragEl) {
        record.activeDrag.provisionalParent = parent;
      }
      source.sortable.refreshShape();
      source.sortable.group = getSortableGroup(toComponent);
    }
    if (!rejectedTransfer && (restoreSource || moveAcross || (!clone && !relatedEl))) {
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
      if (!reuseCopyPlaceholder) {
        showDropIndicator(record.dropPosition, dragEl);
      }
    }
    const accepted = record.acceptedPullOperations.get(toComponent);
    if (
      pullOperation?.operation &&
      pullOperation.newIndex === newIndex &&
      (accepted?.operation !== pullOperation.operation ||
        !ownsSortableItem(toComponent, dragEl) ||
        accepted?.newIndex !== newIndex)
    ) {
      record.acceptedPullOperations.set(toComponent, {
        newIndex,
        operation: pullOperation.operation,
        items: getSortableItems(toComponent).filter((item) => item !== dragEl),
      });
    }
  };

  /** Applies Calcite's final move or clone semantics and invokes the affected component callbacks. */
  const finishAutomaticDrop = (
    activeDrag: ActiveDrag,
    dropPosition: DropPosition | undefined,
    canceled: boolean,
    position: { x: number; y: number },
    outsideOperation?: PullOperation,
    copyIndex?: number,
  ): void => {
    const { component: fromComponent, item: dragEl, oldIndex } = activeDrag;
    let policyError: unknown;
    let policyFailed = false;
    let currentComponent = getSortableComponent(record, dragEl);
    let toComponent = canceled ? (currentComponent ?? fromComponent) : (dropPosition?.component ?? fromComponent);
    let movedByPolicy = activeDrag.itemMovedByPolicy ?? false;
    let dropCanceled =
      movedByPolicy ||
      canceled ||
      !currentComponent ||
      !isDropInteractive(fromComponent, toComponent, dragEl) ||
      (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) ||
      (!!dropPosition?.item &&
        record.acceptedPullOperations.get(toComponent)?.operation === "clone" &&
        !getSortableItems(toComponent).includes(dropPosition.item));
    const removedDestination =
      !currentComponent &&
      activeDrag.oldParent.isConnected &&
      ((!!dropPosition &&
        !dropPosition.component.el.isConnected &&
        (dropPosition.component.el.contains(dragEl) || getSortableItems(dropPosition.component).includes(dragEl))) ||
        (!!activeDrag.provisionalParent &&
          dragEl.parentElement === activeDrag.provisionalParent &&
          !activeDrag.provisionalParent.isConnected));

    let cloning =
      !dropCanceled &&
      !!dropPosition &&
      fromComponent !== toComponent &&
      record.acceptedPullOperations.get(toComponent)?.operation === "clone";
    const destinationItems = getSortableItems(toComponent);
    const otherItems = destinationItems.filter((item) => item !== dragEl);
    let newIndex = dropCanceled ? oldIndex : destinationItems.indexOf(dragEl);
    if (cloning && dropPosition) {
      if (copyIndex !== undefined) {
        newIndex = copyIndex;
      } else if (dropPosition.item) {
        newIndex = otherItems.indexOf(dropPosition.item) + Number(dropPosition.placement === "after");
      } else {
        const anchor = record.acceptedPullOperations.get(toComponent)?.items[dropPosition.newIndex - 1];
        const anchorIndex = anchor ? otherItems.indexOf(anchor) : -1;
        newIndex = anchorIndex === -1 ? Math.min(dropPosition.newIndex, otherItems.length) : anchorIndex + 1;
      }
    }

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
      const currentItems = getSortableItems(toComponent).filter((item) => item !== dragEl);
      const accepted = record.acceptedPullOperations.get(toComponent);
      const acceptedOperation = !dropPosition?.rejected && accepted ? accepted.operation : undefined;
      let operation: PullOperation | false;
      const parentBeforePolicy = dragEl.parentElement;
      try {
        operation = dropPosition?.rejected
          ? false
          : (acceptedOperation ?? getPullOperationForActiveDrag(activeDrag, fromComponent, toComponent, detail));
      } catch (error) {
        operation = false;
        policyError = error;
        policyFailed = true;
      }
      movedByPolicy = dragEl.parentElement !== parentBeforePolicy;
      dropCanceled = !operation || movedByPolicy || (!!outsideOperation && operation !== outsideOperation);
      cloning = operation === "clone";
      currentComponent = getSortableComponent(record, dragEl);
      dropCanceled ||=
        !currentComponent ||
        !isDropInteractive(fromComponent, toComponent, dragEl) ||
        !canTransferBetweenComponents(fromComponent, toComponent);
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
      if (!movedByPolicy && (currentComponent || removedDestination)) {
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
    manager.monitor.addEventListener("collision", (event) => {
      const { collisions } = event;
      if (record.activeDrag?.itemMovedByPolicy) {
        event.preventDefault();
        return;
      }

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
      if (!from?.item || !source || !isSortable(source)) {
        return;
      }

      record.pendingPullOperations.clear();
      const rejectedRowComponents = new Set<SortableComponent>();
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
            (rejectedRowComponents.has(to.component) ||
              (rejectedPosition?.rejected &&
                rejectedPosition.component === to.component &&
                rejectedPosition.item &&
                getSortableItems(to.component).includes(rejectedPosition.item) &&
                containsDragPoint(getDragBounds(rejectedPosition.item), pointer)))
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
              accepted?.operation === "move" &&
              destinationUnchanged &&
              previousPosition?.component === to.component &&
              previousPosition.item === to.item &&
              ownsSortableItem(to.component, dragEl);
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
            const parentBeforePolicy = dragEl.parentElement;
            const operation = movingWithinAcceptedDestination
              ? "move"
              : getPullOperationForActiveDrag(
                  record.activeDrag,
                  from.component,
                  to.component,
                  makeDragDetail(from.component.el, to.component.el, dragEl, source.initialIndex, newIndex),
                );
            if (record.activeDrag && dragEl.parentElement !== parentBeforePolicy) {
              record.activeDrag.itemMovedByPolicy = true;
              source.sortable.index = source.initialIndex;
              source.sortable.group = source.initialGroup;
              record.pendingPullOperations.clear();
              clearDropPosition(record);
              event.preventDefault();
              return;
            }
            record.pendingPullOperations.set(to.item ?? to.component.el, { newIndex, operation });
            if (operation && to.item !== dragEl && target?.shape?.containsPoint(pointer) && record.dropPosition) {
              record.dropPosition.rejected = false;
            }
            if (operation) {
              break;
            }
            if (to.item && containsDragPoint(getDragBounds(to.item), pointer)) {
              rejectedRowComponents.add(to.component);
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
        oldIndex: source.initialIndex,
        oldParent,
        nextSibling: item.nextSibling,
        copy,
      };
      record.dropPosition = undefined;
      component.onDragStart(makeDragDetail(component.el, component.el, item, source.initialIndex, null));
      setGlobalDragActive(true);
    }),
    // Route dnd-kit's current target through Calcite's destination and clone bookkeeping.
    manager.monitor.addEventListener("dragover", (event) => handleDragOver(event)),
    // Track pointer departures and reconcile copy feedback.
    manager.monitor.addEventListener("dragmove", (event) => {
      const dropPosition = record.dropPosition;
      if (!dropPosition) {
        return;
      }

      const position = event.to ?? {
        x: manager.dragOperation.position.current.x + (event.by?.x ?? 0),
        y: manager.dragOperation.position.current.y + (event.by?.y ?? 0),
      };
      const clone = record.acceptedPullOperations.get(dropPosition.component)?.operation === "clone";
      if (!clone) {
        dropPosition.pointerLeft =
          record.containerTargets.get(dropPosition.component)?.shape?.containsPoint(position) === false;
        return;
      }

      if (!getDragBounds(dropPosition.component.el).containsPoint(position)) {
        const hadCopyPlaceholder = !!dropPosition.copyPlaceholder;
        clearDropIndicator(dropPosition);
        if (hadCopyPlaceholder) {
          record.sortables.get(dropPosition.component)?.forEach((sortable) => sortable.refreshShape());
          record.containerTargets.get(dropPosition.component)?.refreshShape();
        }
        return;
      }

      const activeDrag = record.activeDrag;
      const placeholder = dropPosition.copyPlaceholder;
      const nextItem = placeholder?.nextElementSibling;
      const items =
        activeDrag && dropPosition.copyAppends && nextItem
          ? getSortableItems(dropPosition.component).filter((item) => item !== activeDrag.item)
          : [];
      const lastItem = items.at(-1);
      const firstAppendedItem = items[dropPosition.newIndex];
      const appendedAfterPreview =
        firstAppendedItem === nextItem &&
        dropPosition.newIndex < items.length &&
        (!dropPosition.item ||
          (dropPosition.placement === "after" && items[dropPosition.newIndex - 1] === dropPosition.item));
      if (activeDrag && lastItem && appendedAfterPreview) {
        const itemBounds = getDragBounds(lastItem);
        const horizontal = isHorizontalTarget(
          lastItem,
          itemBounds.center,
          record.sortables.get(dropPosition.component),
        );
        if (isAfterTarget(dropPosition.component, horizontal, position, itemBounds.center)) {
          clearDropIndicator(dropPosition);
          dropPosition.item = lastItem;
          dropPosition.itemBounds = itemBounds;
          dropPosition.horizontal = horizontal;
          dropPosition.newIndex = items.length;
          dropPosition.placement = "after";
          showDropIndicator(dropPosition, activeDrag.item);
        }
      }

      if (event.operation.target?.shape?.containsPoint(position)) {
        handleDragOver({ operation: event.operation, preventDefault: () => {} }, position);
      }
    }),
    // Copy placeholders are plain DOM nodes, so resolve drops over them from pointer bounds rather than dnd-kit targets.
    // Wait for dnd-kit's final render before committing the move/clone or restoring a canceled drag.
    manager.monitor.addEventListener("dragend", (event) => {
      const activeDrag = record.activeDrag;
      const dropPosition = record.dropPosition;
      const source = event.operation.source;
      if (activeDrag && !activeDrag.item.isConnected && source && isSortable(source)) {
        source.sortable.index = source.sortable.initialIndex;
        source.sortable.group = source.sortable.initialGroup;
      }
      const targetData = event.operation.target ? getSortableItemData(event.operation.target) : undefined;
      const position = record.manager.dragOperation.position.current;
      const copyPlaceholder = dropPosition?.copyPlaceholder;
      const overCopyPlaceholder =
        copyPlaceholder?.isConnected && containsDragPoint(getDragBounds(copyPlaceholder), position);
      const currentDragComponent = activeDrag && getSortableComponent(record, activeDrag.item);
      const preserveAcceptedMove =
        !!activeDrag &&
        !!currentDragComponent &&
        currentDragComponent !== activeDrag.component &&
        record.acceptedPullOperations.get(currentDragComponent)?.operation === "move" &&
        (!dropPosition || dropPosition.rejected);
      const acceptedSourcePosition =
        activeDrag && dropPosition?.component === activeDrag.component
          ? record.acceptedPullOperations.get(activeDrag.component)
          : undefined;
      const preserveAcceptedReorder =
        !!activeDrag &&
        !!dropPosition?.rejected &&
        dropPosition.component === activeDrag.component &&
        acceptedSourcePosition?.operation === "move" &&
        acceptedSourcePosition.newIndex !== activeDrag.oldIndex;
      const finalDropPosition =
        preserveAcceptedMove && activeDrag && currentDragComponent
          ? {
              component: currentDragComponent,
              newIndex: getSortableItems(currentDragComponent).indexOf(activeDrag.item),
            }
          : preserveAcceptedReorder && dropPosition
            ? { ...dropPosition, rejected: false }
            : dropPosition;
      const targetComponent =
        preserveAcceptedMove && currentDragComponent
          ? currentDragComponent
          : preserveAcceptedReorder && activeDrag
            ? activeDrag.component
            : overCopyPlaceholder && dropPosition
              ? dropPosition.component
              : activeDrag && targetData?.item === activeDrag.item
                ? getSortableComponent(record, activeDrag.item)
                : (targetData?.component ?? dropPosition?.component);
      const canceled =
        event.canceled ||
        !targetComponent ||
        (!preserveAcceptedMove &&
          !preserveAcceptedReorder &&
          !!dropPosition &&
          targetComponent !== dropPosition.component);

      requestAnimationFrame(async () => {
        await record.manager.renderer.rendering;

        record.activeDrag = undefined;
        const outsideTarget =
          !preserveAcceptedMove &&
          !preserveAcceptedReorder &&
          !overCopyPlaceholder &&
          !!targetComponent &&
          !containsDragPoint(getDragBounds(targetComponent.el), position);
        const copyIndex =
          overCopyPlaceholder && copyPlaceholder && dropPosition && activeDrag
            ? getSortableItems(dropPosition.component, true)
                .filter((item) => item !== activeDrag.item)
                .indexOf(copyPlaceholder)
            : undefined;
        clearDropPosition(record);

        if (!activeDrag) {
          setGlobalDragActive(false);
          return;
        }

        // Keep an accepted operation only if the pointer left, not if the destination moved away.
        let outsideOperation: PullOperation | undefined;
        if (outsideTarget && dropPosition && !dropPosition.rejected) {
          const { component, copyPosition } = dropPosition;
          if (
            copyPosition &&
            (!targetData || targetData.component === component) &&
            (position.x !== copyPosition.x || position.y !== copyPosition.y) &&
            !containsDragPoint(getDragBounds(activeDrag.component.el), position) &&
            record.acceptedPullOperations.get(component)?.operation === "clone"
          ) {
            outsideOperation = "clone";
          } else if (!targetData && dropPosition.pointerLeft && ownsSortableItem(component, activeDrag.item)) {
            outsideOperation = "move";
          }
        }
        activeDrag.item.style.removeProperty(placeholderBlockSizeProperty);
        try {
          finishAutomaticDrop(
            activeDrag,
            finalDropPosition,
            canceled || copyIndex === -1 || (outsideTarget && !outsideOperation),
            position,
            outsideOperation,
            copyIndex,
          );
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
  const sortables = record.sortables.get(component);

  sortables?.forEach((sortable) => sortable.destroy());
  record.sortables.delete(component);
  record.containerTargets.get(component)?.destroy();
  record.containerTargets.delete(component);
}

function createSortable(component: SortableComponent, record: SortableManagerRecord): void {
  const sortables = new Map<HTMLElement, Sortable>();
  const group = getSortableGroup(component);
  const accept = (draggable: { data: unknown }): boolean => {
    const source = getSortableItemData(draggable);
    return !!source?.item && isDropInteractive(source.component, component, source.item);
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
        accept,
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
 * dnd-kit provides pointer sensing, collision detection, and per-item sortable state. Calcite's transfer policy
 * requires a destination group. Groups must match unless the destination's `canPut` allows
 * the transfer; the source's `canPull` can reject or clone it. This controller also manages copy placeholders,
 * restores canceled moves, and clones accepted copy drops with `cloneNode(true)` before invoking component callbacks.
 * Releasing outside after the pointer leaves an
 * accepted move or copy keeps the new position, subject to the final transfer policy. Components apply their own order/data
 * updates in `onDragSort`.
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

      if (!sortableComponent.dragEnabled || sortableComponent.disabled) {
        tearDown();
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
        managerRecords.delete(record.document);
        record = undefined;
      }
    }

    function reset(): void {
      if (record?.isAlive && dragActive()) {
        record.pendingReset.set(sortableComponent, reset);
        return;
      }

      record?.pendingReset.delete(sortableComponent);
      void setUpSortable();
    }

    controller.onConnected(() => {
      record = undefined;
      if (sortableComponent.dragEnabled && !sortableComponent.disabled) {
        record = getManagerRecord(sortableComponent.el.ownerDocument);
      }
      void setUpSortable();
    });

    controller.onUpdate((changes) => {
      if (changes.has("disabled") || changes.has("dragEnabled")) {
        reset();
      }
    });

    controller.onDisconnected(() => {
      tearDown(true);
    });

    return {
      reset,
    };
  });
};
