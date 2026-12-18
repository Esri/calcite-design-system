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
import { DOMRectangle, generateUniqueId } from "@dnd-kit/dom/utilities";
import type { BivariantHandler } from "../components/types";
import type { InteractiveComponent } from "./useInteractive";

interface SortableItemData {
  component: SortableComponent;
  item?: HTMLElement;
}
type PullOperation = "move" | "clone";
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
  copyPlaceholder?: HTMLElement;
  item?: HTMLElement;
  placement?: "before" | "after";
  rejected?: boolean;
}

interface SortableRegistration {
  container: Droppable<SortableItemData>;
  sortables: Map<HTMLElement, Sortable>;
  removeSlotListener?: () => void;
}

interface SortableManagerRecord {
  document: Document;
  manager: DragDropManager;
  registrations: Map<SortableComponent, SortableRegistration>;
  activeDrag?: ActiveDrag;
  dropPosition?: DropPosition;
  acceptedDropPosition?: DropPosition;
  pendingReset: Map<SortableComponent, () => void>;
  pendingPullOperation?: { element: HTMLElement; operation: PullOperation };
  acceptedPullOperations: Map<SortableComponent, PullOperation>;
  removeListeners: (() => void)[];
}

const managerRecords = new WeakMap<Document, SortableManagerRecord>();
const sortableOptionsByComponent = new WeakMap<SortableComponent, SortableOptions>();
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
interface SortableComponent<D extends DragDetail = DragDetail> extends InteractiveComponent {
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

function getSortableItems(component: SortableComponent): SortableItem[] {
  const options = getSortableOptions(component);
  const items = options.slotRef?.value ? options.slotRef.value.assignedElements() : Array.from(component.el.children);
  const { dragSelector } = options;

  return items.filter(
    (item): item is SortableItem =>
      item instanceof HTMLElement &&
      !item.hasAttribute("data-dnd-placeholder") &&
      (!dragSelector || item.matches(dragSelector)),
  );
}

function getSortableComponent(record: SortableManagerRecord, item: HTMLElement): SortableComponent | undefined {
  return Array.from(record.registrations.keys()).find((component) => ownsSortableItem(component, item));
}

function ownsSortableItem(component: SortableComponent, item: HTMLElement): boolean {
  const { dragSelector, slotRef } = getSortableOptions(component);
  const slot = slotRef?.value;
  return (
    (slot ? item.assignedSlot === slot : component.el === item.parentElement) &&
    !item.hasAttribute("data-dnd-placeholder") &&
    (!dragSelector || item.matches(dragSelector))
  );
}

function restoreSortableItem({ item, oldParent, nextSibling }: ActiveDrag): void {
  const referenceNode = nextSibling?.parentNode === oldParent ? nextSibling : null;

  if (item.parentNode !== oldParent || item.nextSibling !== referenceNode) {
    oldParent.insertBefore(item, referenceNode);
  }
}

function restoreActiveDrag(activeDrag: ActiveDrag, sortable: Sortable): void {
  restoreSortableItem(activeDrag);
  activeDrag.provisionalParent = activeDrag.oldParent;
  sortable.group = sortable.initialGroup;
}

function canTransferBetweenComponents(fromComponent: SortableComponent, toComponent: SortableComponent): boolean {
  return !!toComponent.group && (fromComponent.group === toComponent.group || !!toComponent.canPut);
}

function getOtherItems(component: SortableComponent, dragEl: HTMLElement): SortableItem[] {
  return getSortableItems(component).filter((item) => item !== dragEl);
}

function getCopyInsertionIndex(dropPosition: DropPosition, dragEl: HTMLElement): number | undefined {
  const placeholder = dropPosition.copyPlaceholder;
  if (!placeholder?.isConnected) {
    return undefined;
  }

  const items = getOtherItems(dropPosition.component, dragEl);
  const nextItemIndex = items.findIndex(
    (item) => (placeholder.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
  );
  return nextItemIndex < 0 ? items.length : nextItemIndex;
}

function isHorizontalTarget(
  targetItem: HTMLElement,
  center: { x: number; y: number },
  sortables: Map<HTMLElement, Sortable> | undefined,
): boolean {
  for (const item of [targetItem.nextElementSibling, targetItem.previousElementSibling]) {
    if (!(item instanceof HTMLElement)) {
      continue;
    }
    const sortable = sortables?.get(item);
    if (!sortable) {
      continue;
    }
    const shape = sortable.droppable?.shape ?? new DOMRectangle(item);
    const { top, bottom } = shape.boundingRectangle;
    if (top <= center.y && bottom > center.y) {
      const adjacentCenter = shape.center;
      return Math.abs(adjacentCenter.x - center.x) > Math.abs(adjacentCenter.y - center.y);
    }
  }
  return getComputedStyle(targetItem).display.startsWith("inline");
}

function isAfterTarget(
  component: SortableComponent,
  horizontal: boolean,
  position: { x: number; y: number },
  center: { x: number; y: number },
): boolean {
  const rightToLeft = horizontal && getComputedStyle(component.el).direction === "rtl";
  return horizontal ? (rightToLeft ? position.x < center.x : position.x > center.x) : position.y > center.y;
}

function getCopyPlacement(
  record: SortableManagerRecord,
  component: SortableComponent,
  targetItem: HTMLElement,
  position: { x: number; y: number },
  center: { x: number; y: number } = new DOMRectangle(targetItem).center,
): "before" | "after" {
  const horizontal = isHorizontalTarget(targetItem, center, record.registrations.get(component)?.sortables);
  return isAfterTarget(component, horizontal, position, center) ? "after" : "before";
}

function getAcceptedPullOperation(
  record: SortableManagerRecord,
  component: SortableComponent,
): PullOperation | undefined {
  const { activeDrag, acceptedDropPosition } = record;
  return activeDrag &&
    activeDrag.component !== component &&
    acceptedDropPosition?.component === component &&
    ownsSortableItem(component, activeDrag.item)
    ? record.acceptedPullOperations.get(component)
    : undefined;
}

function clearDropPosition(record: SortableManagerRecord): void {
  clearDropIndicator(record.dropPosition);
  clearDropIndicator(record.acceptedDropPosition);
  record.dropPosition = undefined;
  record.acceptedDropPosition = undefined;
}

function clearDropIndicator(position?: DropPosition): void {
  if (position?.copyPlaceholder) {
    position.copyPlaceholder.remove();
    position.copyPlaceholder = undefined;
  }
}

function showDropIndicator(position: DropPosition, dragEl: HTMLElement): void {
  const lastItem = !position.item
    ? getSortableItems(position.component)
        .filter((item) => item !== dragEl && item.slot === dragEl.slot)
        .at(-1)
    : undefined;
  const target = position.item ?? lastItem ?? position.component.el;
  const placement = position.placement ?? (lastItem ? "after" : "inside");
  const bounds = dragEl.getBoundingClientRect();
  const referenceItem = position.item ?? lastItem;
  const display = referenceItem ? getComputedStyle(referenceItem).display : undefined;
  const placeholder = target.ownerDocument.createElement("div");
  placeholder.setAttribute("data-dnd-placeholder", "copy");
  placeholder.ariaHidden = "true";
  placeholder.inert = true;
  placeholder.style.blockSize = `${bounds.height}px`;
  placeholder.style.inlineSize = `${target.getBoundingClientRect().width}px`;
  if (display?.startsWith("inline")) {
    placeholder.style.display = display;
  }
  placeholder.slot = dragEl.slot;
  const parent = referenceItem?.parentElement ?? position.component.el;
  parent.insertBefore(placeholder, (placement === "before" ? referenceItem : referenceItem?.nextSibling) ?? null);
  position.copyPlaceholder = placeholder;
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
  dragEl: HTMLElement,
): PullOperation | false {
  if (!isDropInteractive(fromComponent, toComponent, dragEl)) {
    return false;
  }

  const { dragSelector } = getSortableOptions(toComponent);
  if (fromComponent !== toComponent && dragSelector && !dragEl.matches(dragSelector)) {
    return false;
  }
  if (fromComponent === toComponent) {
    return "move";
  }

  const policyDetail = {
    fromEl: fromComponent.el,
    toEl: toComponent.el,
    dragEl,
    oldIndex: undefined,
    newIndex: undefined,
  };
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
  dragEl: HTMLElement,
): PullOperation | false {
  const currentParent = dragEl.parentElement;
  if (
    !activeDrag ||
    activeDrag.item !== dragEl ||
    !currentParent ||
    fromComponent === toComponent ||
    (!fromComponent.canPull && !toComponent.canPut)
  ) {
    return getPullOperation(fromComponent, toComponent, dragEl);
  }

  if (!ownsSortableItem(toComponent, dragEl)) {
    return getPullOperation(fromComponent, toComponent, dragEl);
  }

  const sourcePlaceholder = Array.from(activeDrag.oldParent.children).find(
    (element) => element.getAttribute("data-dnd-placeholder") === "hidden",
  );
  const placeholder = dragEl.nextElementSibling?.hasAttribute("data-dnd-placeholder")
    ? dragEl.nextElementSibling
    : undefined;
  const placeholderParent = placeholder?.parentElement;
  const placeholderNextSibling = placeholder?.nextSibling ?? null;
  if (placeholderParent && placeholder) {
    placeholderParent.removeChild(placeholder);
  }
  if (sourcePlaceholder) {
    activeDrag.oldParent.removeChild(sourcePlaceholder);
  }
  const nextSibling = dragEl.nextSibling;
  restoreSortableItem(activeDrag);
  try {
    return getPullOperation(fromComponent, toComponent, dragEl);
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
    if (sourcePlaceholder && activeDrag.oldParent.isConnected) {
      activeDrag.oldParent.insertBefore(
        sourcePlaceholder,
        activeDrag.nextSibling?.parentNode === activeDrag.oldParent ? activeDrag.nextSibling : null,
      );
    }
  }
}

function updateSortableIndices(
  record: SortableManagerRecord,
  components: (SortableComponent | undefined)[],
  dragEl: HTMLElement,
  source: Sortable,
): void {
  new Set(components).forEach((component) => {
    if (!component) {
      return;
    }
    getSortableItems(component).forEach((item, index) => {
      const sortable = item === dragEl ? source : record.registrations.get(component)?.sortables.get(item);
      if (sortable) {
        sortable.index = index;
      }
    });
  });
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
                  !!record?.activeDrag ||
                  isHandleDisabled(getEventHandle(event, source)) ||
                  PointerSensor.defaults.preventActivation?.(event, source) === true,
                activationConstraints: (event, source) => {
                  if (event.pointerType === "mouse" || event.pointerType === "touch") {
                    return [new PointerActivationConstraints.Distance({ value: 5 })];
                  }
                  const { activationConstraints } = PointerSensor.defaults;
                  return typeof activationConstraints === "function"
                    ? activationConstraints(event, source)
                    : activationConstraints;
                },
              })
            : sensor,
        ),
  });

  record = {
    document,
    manager,
    registrations: new Map(),
    pendingReset: new Map(),
    acceptedPullOperations: new Map(),
    removeListeners: [],
  };

  const getContainerShape = (component: SortableComponent) =>
    record.registrations.get(component)?.container.shape ?? new DOMRectangle(component.el);

  const flushPendingReset = (): void => {
    if (!record.pendingReset.size) {
      return;
    }

    const pendingResets = [...record.pendingReset.values()];
    record.pendingReset.clear();
    pendingResets.forEach((reset) => reset());
  };

  const startGlobalDrag = (): void => {
    record.registrations.forEach((_registration, component) => component.onGlobalDragStart?.());
  };

  const endGlobalDrag = (): void => {
    if (!record.activeDrag) {
      return;
    }

    record.activeDrag = undefined;
    record.pendingPullOperation = undefined;
    record.acceptedPullOperations.clear();
    record.acceptedDropPosition = undefined;
    record.registrations.forEach((_registration, component) => component.onGlobalDragEnd?.());
    flushPendingReset();
  };

  /** Tracks Calcite-specific destination state and copy feedback from dnd-kit's drag-over targets. */
  const handleDragOver = (
    event: {
      operation: Pick<DragOverEvent["operation"], "source" | "target">;
      preventDefault: () => void;
    },
    pointerPosition?: { x: number; y: number },
    rejected = false,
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
    const currentPosition = pointerPosition ?? record.manager.dragOperation.position.current;
    const copyPlaceholder = record.dropPosition?.copyPlaceholder ?? record.acceptedDropPosition?.copyPlaceholder;
    if (copyPlaceholder && new DOMRectangle(copyPlaceholder).containsPoint(currentPosition)) {
      event.preventDefault();
      return;
    }
    if (!source || !isSortable(source) || !target) {
      clearDropIndicator(record.dropPosition);
      return;
    }

    if (
      sourceData?.item === targetData?.item &&
      record.dropPosition &&
      record.acceptedPullOperations.get(record.dropPosition.component) === "clone"
    ) {
      clearDropPosition(record);
    }

    if (
      !sourceData?.item ||
      !targetData ||
      (targetData.item && sourceData.item === targetData.item) ||
      (targetData.item && !isSortable(target))
    ) {
      clearDropIndicator(record.dropPosition);
      return;
    }

    const { component: fromComponent, item: dragEl } = sourceData;
    const { component: toComponent } = targetData;
    const relatedEl = targetData.item;

    if (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) {
      event.preventDefault();
      if (record.acceptedDropPosition) {
        record.dropPosition = { ...record.acceptedDropPosition, rejected: true };
      } else {
        clearDropPosition(record);
      }
      return;
    }

    const pendingPullOperation = record.pendingPullOperation;
    const pullOperation =
      pendingPullOperation?.element === (relatedEl ?? toComponent.el) ? pendingPullOperation.operation : undefined;
    const rejectedTransfer = fromComponent !== toComponent && rejected;
    if (rejectedTransfer) {
      event.preventDefault();
    }
    const clone = pullOperation === "clone";
    const previousPosition = record.dropPosition?.component === toComponent ? record.dropPosition : undefined;
    if (clone) {
      event.preventDefault();
      if (!getContainerShape(toComponent).containsPoint(currentPosition)) {
        clearDropIndicator(record.dropPosition);
        return;
      }
    }
    const placement =
      clone && relatedEl
        ? getCopyPlacement(record, toComponent, relatedEl, currentPosition, target.shape?.center)
        : undefined;
    const reuseCopyPlaceholder =
      clone &&
      !!previousPosition?.copyPlaceholder?.isConnected &&
      previousPosition.item === relatedEl &&
      previousPosition.placement === placement;
    if (!reuseCopyPlaceholder && !rejectedTransfer) {
      clearDropIndicator(record.dropPosition);
      clearDropIndicator(record.acceptedDropPosition);
    }
    record.dropPosition = {
      component: toComponent,
      item: relatedEl,
      placement,
      copyPlaceholder: reuseCopyPlaceholder ? previousPosition.copyPlaceholder : undefined,
      rejected: rejectedTransfer,
    };
    if (!rejectedTransfer) {
      record.acceptedDropPosition = record.dropPosition;
    }

    const activeDrag = record.activeDrag;
    const restoreSource =
      clone && activeDrag && (source.group !== source.initialGroup || source.index !== source.initialIndex);
    const move = !rejectedTransfer && !clone;
    const manualMove = move && !relatedEl;
    const previousComponent = restoreSource || manualMove ? getSortableComponent(record, dragEl) : undefined;
    if (restoreSource) {
      restoreActiveDrag(activeDrag, source.sortable);
    }
    const placeholder = dragEl.nextElementSibling;
    if (placeholder?.hasAttribute("data-dnd-placeholder")) {
      placeholder.setAttribute("data-dnd-placeholder", clone ? "clone" : "hidden");
    }
    if (move && activeDrag) {
      const parent =
        relatedEl?.parentElement ??
        getOtherItems(toComponent, dragEl).findLast((item) => item.slot === dragEl.slot)?.parentElement ??
        toComponent.el;
      activeDrag.provisionalParent = parent;
      if (manualMove) {
        event.preventDefault();
        parent.append(dragEl);
        source.sortable.group = target.id;
      }
    }
    if (restoreSource || manualMove) {
      updateSortableIndices(
        record,
        [previousComponent, restoreSource ? fromComponent : toComponent],
        dragEl,
        source.sortable,
      );
    }

    if (clone && !reuseCopyPlaceholder) {
      showDropIndicator(record.dropPosition, dragEl);
    }
    if (pullOperation) {
      record.acceptedPullOperations.set(toComponent, pullOperation);
    }
  };

  /** Applies Calcite's final move or clone semantics and invokes the affected component callbacks. */
  const finishAutomaticDrop = (
    activeDrag: ActiveDrag,
    dropPosition: DropPosition | undefined,
    canceled: boolean,
    copyIndex: number | undefined,
  ): void => {
    const { component: fromComponent, item: dragEl, oldIndex } = activeDrag;
    let policyError: unknown;
    let policyFailed = false;
    let currentComponent = getSortableComponent(record, dragEl);
    let toComponent = canceled ? (currentComponent ?? fromComponent) : (dropPosition?.component ?? fromComponent);
    const destinationItems = getSortableItems(toComponent);
    let movedByPolicy = activeDrag.itemMovedByPolicy ?? false;
    let dropCanceled =
      movedByPolicy ||
      canceled ||
      !currentComponent ||
      !isDropInteractive(fromComponent, toComponent, dragEl) ||
      (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent));
    const removedDestination =
      !currentComponent &&
      activeDrag.oldParent.isConnected &&
      ((!!dropPosition &&
        !dropPosition.component.el.isConnected &&
        (dropPosition.component.el.contains(dragEl) || getSortableItems(dropPosition.component).includes(dragEl))) ||
        (!!activeDrag.provisionalParent &&
          dragEl.parentElement === activeDrag.provisionalParent &&
          !activeDrag.provisionalParent.isConnected));

    let cloning = false;
    const otherItems = destinationItems.filter((item) => item !== dragEl);
    let newIndex = dropCanceled ? oldIndex : destinationItems.indexOf(dragEl);
    let referenceItem = otherItems[newIndex] ?? null;
    let referenceParent = referenceItem?.parentElement ?? otherItems.at(-1)?.parentElement ?? toComponent.el;

    if (!dropCanceled && fromComponent !== toComponent) {
      const acceptedOperation = record.acceptedPullOperations.get(toComponent);
      let operation: PullOperation | false;
      const parentBeforePolicy = dragEl.parentElement;
      try {
        operation = dropPosition?.rejected
          ? false
          : (acceptedOperation ?? getPullOperationForActiveDrag(activeDrag, fromComponent, toComponent, dragEl));
      } catch (error) {
        operation = false;
        policyError = error;
        policyFailed = true;
      }
      movedByPolicy = dragEl.parentElement !== parentBeforePolicy;
      dropCanceled = !operation || movedByPolicy;
      cloning = operation === "clone";
      currentComponent = getSortableComponent(record, dragEl);
      dropCanceled ||=
        !currentComponent ||
        (operation === "move" && currentComponent !== toComponent) ||
        !isDropInteractive(fromComponent, toComponent, dragEl) ||
        !canTransferBetweenComponents(fromComponent, toComponent);
      if (!dropCanceled && !acceptedOperation && !cloning && (fromComponent.canPull || toComponent.canPut)) {
        const currentItems = getOtherItems(toComponent, dragEl);
        if (
          referenceItem
            ? referenceItem.parentElement !== referenceParent || currentItems[newIndex] !== referenceItem
            : currentItems.length !== newIndex
        ) {
          dropCanceled = true;
        }
      }
    }

    if (!dropCanceled && cloning && dropPosition) {
      const currentItems = getOtherItems(toComponent, dragEl);
      const targetIndex = dropPosition.item ? currentItems.indexOf(dropPosition.item) : currentItems.length;
      const insertionIndex =
        copyIndex ?? (targetIndex < 0 ? currentItems.length : targetIndex + Number(dropPosition.placement === "after"));
      newIndex = Math.min(insertionIndex, currentItems.length);
      referenceItem = currentItems[newIndex] ?? null;
      referenceParent = referenceItem?.parentElement ?? currentItems.at(-1)?.parentElement ?? toComponent.el;
    }

    if (dropCanceled) {
      if (!movedByPolicy && (currentComponent || removedDestination)) {
        restoreSortableItem(activeDrag);
      }
      toComponent = fromComponent;
      newIndex = oldIndex;
    } else if (cloning) {
      restoreSortableItem(activeDrag);
      dragEl.before(activeDrag.copy);
      referenceParent.insertBefore(dragEl, referenceItem);
    }

    const makeDetail = (): DragDetail => makeDragDetail(fromComponent.el, toComponent.el, dragEl, oldIndex, newIndex);
    const orderChanged = !dropCanceled && (fromComponent !== toComponent || oldIndex !== newIndex);
    endGlobalDrag();
    if (orderChanged) {
      fromComponent.onDragSort(makeDetail());
      if (fromComponent !== toComponent) {
        toComponent.onDragSort(makeDetail());
      }
    }
    fromComponent.onDragEnd(makeDetail());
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

      record.pendingPullOperation = undefined;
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
          if (to && !to.item && rejectedRowComponents.has(to.component)) {
            collisions.shift();
            continue;
          }
          if (to) {
            if (
              record.activeDrag &&
              to.component !== from.component &&
              to.component !== record.dropPosition?.component &&
              !target?.shape?.containsPoint(pointer)
            ) {
              collisions.shift();
              continue;
            }
            if (
              !detached &&
              placeholder &&
              from.component !== to.component &&
              (from.component.canPull || to.component.canPut)
            ) {
              placeholder.remove();
              detached = true;
            }
            const parentBeforePolicy = dragEl.parentElement;
            const operation =
              getAcceptedPullOperation(record, to.component) ??
              getPullOperationForActiveDrag(record.activeDrag, from.component, to.component, dragEl);
            if (record.activeDrag && dragEl.parentElement !== parentBeforePolicy) {
              record.activeDrag.itemMovedByPolicy = true;
              source.sortable.index = source.initialIndex;
              source.sortable.group = source.initialGroup;
              record.pendingPullOperation = undefined;
              clearDropPosition(record);
              event.preventDefault();
              return;
            }
            if (operation && to.item !== dragEl && target?.shape?.containsPoint(pointer) && record.dropPosition) {
              record.dropPosition.rejected = false;
            }
            if (operation) {
              record.pendingPullOperation = { element: to.item ?? to.component.el, operation };
              break;
            }
            if (to.item && target?.shape?.containsPoint(pointer)) {
              rejectedRowComponents.add(to.component);
            }
            handleDragOver({ operation: { source, target }, preventDefault: () => {} }, pointer, true);
          }
          collisions.shift();
        }
      } finally {
        if (
          detached &&
          placeholder &&
          parent &&
          (record.dropPosition?.copyPlaceholder === placeholder ||
            record.acceptedDropPosition?.copyPlaceholder === placeholder)
        ) {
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
      record.acceptedDropPosition = undefined;
      startGlobalDrag();
      component.onDragStart(makeDragDetail(component.el, component.el, item, source.initialIndex, null));
    }),
    // Route dnd-kit's current target through Calcite's destination and clone bookkeeping.
    manager.monitor.addEventListener("dragover", (event) => handleDragOver(event)),
    // Keep copy feedback within the destination and resolve drops over its placeholder.
    manager.monitor.addEventListener("dragmove", (event) => {
      const dropPosition = record.dropPosition;
      const position = event.to;
      const activeDrag = record.activeDrag;
      if (!position || !activeDrag) {
        return;
      }

      const sourceComponent = activeDrag.component;
      const restoreOnReturn = sourceComponent.group && sourceComponent.sortDisabled;
      const acceptedOperation = dropPosition && record.acceptedPullOperations.get(dropPosition.component);
      const acceptedCopy = acceptedOperation === "clone";
      if (
        dropPosition &&
        dropPosition.component !== sourceComponent &&
        (acceptedCopy || (restoreOnReturn && acceptedOperation === "move")) &&
        getContainerShape(dropPosition.component).containsPoint(position)
      ) {
        if (acceptedCopy && event.operation.target?.shape?.containsPoint(position)) {
          handleDragOver({ operation: event.operation, preventDefault: () => {} }, position);
        }
        return;
      }

      if ((acceptedCopy || restoreOnReturn) && getContainerShape(sourceComponent).containsPoint(position)) {
        if (acceptedCopy) {
          clearDropPosition(record);
        } else {
          const source = record.manager.dragOperation.source;
          if (source && isSortable(source)) {
            const currentComponent = getSortableComponent(record, activeDrag.item);
            if (currentComponent && currentComponent !== sourceComponent) {
              restoreActiveDrag(activeDrag, source.sortable);
              updateSortableIndices(record, [currentComponent, sourceComponent], activeDrag.item, source.sortable);
              clearDropPosition(record);
              record.dropPosition = { component: sourceComponent };
            }
          }
        }
        return;
      }
    }),
    // Copy placeholders are plain DOM nodes, so resolve drops over them from pointer bounds rather than dnd-kit targets.
    // Wait for dnd-kit's final render before committing the move/clone or restoring a canceled drag.
    manager.monitor.addEventListener("dragend", (event) => {
      const activeDrag = record.activeDrag;
      const dropPosition = record.dropPosition;
      const previousAcceptedDropPosition = dropPosition?.rejected ? record.acceptedDropPosition : undefined;
      const source = event.operation.source;
      if (activeDrag && !activeDrag.item.isConnected && source && isSortable(source)) {
        source.sortable.index = source.sortable.initialIndex;
        source.sortable.group = source.sortable.initialGroup;
      }
      const targetData = event.operation.target ? getSortableItemData(event.operation.target) : undefined;
      const position = record.manager.dragOperation.position.current;
      const copyPlaceholder = dropPosition?.copyPlaceholder ?? previousAcceptedDropPosition?.copyPlaceholder;
      const overCopyPlaceholder =
        copyPlaceholder?.isConnected && new DOMRectangle(copyPlaceholder).containsPoint(position);
      const currentDragComponent = activeDrag && getSortableComponent(record, activeDrag.item);
      const acceptedDropPosition =
        record.acceptedDropPosition &&
        (dropPosition?.rejected ||
          (!dropPosition &&
            currentDragComponent &&
            currentDragComponent === record.acceptedDropPosition.component &&
            record.acceptedPullOperations.get(currentDragComponent) === "move"))
          ? record.acceptedDropPosition
          : undefined;
      const finalDropPosition = acceptedDropPosition ?? dropPosition;
      const targetComponent =
        acceptedDropPosition?.component ??
        (overCopyPlaceholder && dropPosition
          ? dropPosition.component
          : activeDrag && targetData?.item === activeDrag.item
            ? currentDragComponent
            : (targetData?.component ?? dropPosition?.component));
      const canceled =
        event.canceled || !targetComponent || (!!finalDropPosition && targetComponent !== finalDropPosition.component);

      requestAnimationFrame(async () => {
        await record.manager.renderer.rendering;

        const copyIndex =
          activeDrag && finalDropPosition ? getCopyInsertionIndex(finalDropPosition, activeDrag.item) : undefined;
        clearDropPosition(record);

        if (!activeDrag) {
          return;
        }

        activeDrag.item.style.removeProperty(placeholderBlockSizeProperty);
        try {
          finishAutomaticDrop(activeDrag, finalDropPosition, canceled, copyIndex);
        } finally {
          endGlobalDrag();
        }
      });
    }),
  );

  managerRecords.set(document, record);
  return record;
}

function tearDownSortable(component: SortableComponent, record: SortableManagerRecord): void {
  const registration = record.registrations.get(component);
  if (!registration) {
    return;
  }
  registration.removeSlotListener?.();
  registration.sortables.forEach((sortable) => sortable.destroy());
  registration.container.destroy();
  record.registrations.delete(component);
}

function createSortable(component: SortableComponent, record: SortableManagerRecord): SortableRegistration {
  const sortables = new Map<HTMLElement, Sortable>();
  const group = generateUniqueId("calcite-sortable-group");
  const accept = (draggable: { data: unknown }): boolean => {
    const source = getSortableItemData(draggable);
    return !!source?.item && isDropInteractive(source.component, component, source.item);
  };
  const containerDroppable = new Droppable<SortableItemData>(
    {
      id: group,
      element: component.el,
      data: { component },
      collisionPriority: -1,
      accept,
    },
    record.manager,
  );

  const registration = { container: containerDroppable, sortables };
  record.registrations.set(component, registration);

  getSortableItems(component).forEach((item, index) => {
    const sortable = new Sortable(
      {
        id: generateUniqueId("calcite-sortable-item"),
        index,
        group,
        element: item,
        handle: item,
        data: { component, item },
        plugins: (plugins) => plugins.filter((plugin) => plugin !== SortableKeyboardPlugin),
        accept,
      },
      record.manager,
    );

    sortables.set(item, sortable);
  });

  return registration;
}

/**
 * Installs Calcite sorting behavior on a component using dnd-kit Sortable primitives.
 *
 * One dnd-kit manager is shared per document. When `dragEnabled` is true and the component is not disabled, each
 * eligible direct child gets a dnd-kit Sortable and the component host gets a Droppable. `dragSelector` filters
 * eligible children, `handleSelector` selects the pointer handle (defaulting to `calcite-sort-handle`), and
 * `slotRef` switches item discovery to the slot's assigned elements and resets when those items change.
 *
 * dnd-kit handles pointer sensing, collisions, and optimistic placement for item-to-item moves.
 * Calcite handles placement for container drops and copy previews.
 * Calcite's transfer policy requires a destination group. Groups must match unless the destination's `canPut` allows
 * the transfer; the source's `canPull` can reject or clone it. This controller also manages copy placeholders,
 * restores canceled moves, and clones accepted copy drops with `cloneNode(true)` before invoking component callbacks.
 * If the original next sibling was removed, restoration appends to the original parent.
 * Without `canPull`, an accepted `canPut` move over the same target is reused even if other rows change.
 * Components apply their own order/data updates in `onDragSort`.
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

    function isCurrentRecord(candidate: SortableManagerRecord | undefined): candidate is SortableManagerRecord {
      return !!candidate && managerRecords.get(candidate.document) === candidate;
    }

    function dragActive(): boolean {
      return !!record?.activeDrag;
    }

    async function setUpSortable(): Promise<void> {
      if (!sortableComponent.isConnected) {
        return;
      }

      if (!sortableComponent.dragEnabled || sortableComponent.disabled) {
        tearDown();
        return;
      }

      if (!isCurrentRecord(record)) {
        record = getManagerRecord(sortableComponent.el.ownerDocument);
      }

      if (dragActive()) {
        record.pendingReset.set(sortableComponent, reset);
        return;
      }

      const generation = ++setupGeneration;
      const currentRecord = record;
      tearDownSortable(sortableComponent, currentRecord);
      currentRecord.pendingReset.delete(sortableComponent);

      // Await rendered items; generation checks below discard setup made stale by a reset or disconnect.
      await sortableComponent.updateComplete;
      const items = getSortableItems(sortableComponent);
      await Promise.all(items.map((item) => item.updateComplete));

      if (generation !== setupGeneration || !sortableComponent.isConnected || record !== currentRecord) {
        return;
      }

      if (!isCurrentRecord(currentRecord)) {
        await setUpSortable();
        return;
      }

      if (currentRecord.activeDrag) {
        currentRecord.pendingReset.set(sortableComponent, reset);
        return;
      }

      const registration = createSortable(sortableComponent, currentRecord);
      const slot = options.slotRef?.value;
      if (slot) {
        const resetIfItemsChanged = (): void => {
          const currentItems = getSortableItems(sortableComponent);
          if (
            registration.sortables.size !== currentItems.length ||
            currentItems.some((item, index) => {
              const sortable = registration.sortables.get(item);
              return !sortable || sortable.index !== index;
            })
          ) {
            reset();
          }
        };
        slot.addEventListener("slotchange", resetIfItemsChanged);
        registration.removeSlotListener = () => slot.removeEventListener("slotchange", resetIfItemsChanged);
      }
    }

    function tearDown(force = false): void {
      setupGeneration++;

      if (!isCurrentRecord(record) || (!force && dragActive())) {
        if (isCurrentRecord(record) && dragActive()) {
          record.pendingReset.set(sortableComponent, reset);
        }
        return;
      }

      if (record.activeDrag?.component === sortableComponent || record.dropPosition?.component === sortableComponent) {
        record.manager.actions.stop({ canceled: true });
      }

      tearDownSortable(sortableComponent, record);
      record.pendingReset.delete(sortableComponent);

      if (!record.registrations.size) {
        if (record.activeDrag) {
          record.activeDrag.component.onGlobalDragEnd?.();
        }

        record.removeListeners.forEach((removeListener) => removeListener());
        record.manager.destroy();
        managerRecords.delete(record.document);
        record = undefined;
      }
    }

    function reset(): void {
      void setUpSortable();
    }

    controller.onConnected(() => {
      record = undefined;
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
