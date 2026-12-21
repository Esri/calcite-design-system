import { makeGenericController } from "@arcgis/lumina/controllers";
import type { Ref } from "lit/directives/ref.js";
import { defaultCollisionDetection, pointerDistance } from "@dnd-kit/collision";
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
import { DOMRectangle, generateUniqueId, getFinalKeyframe } from "@dnd-kit/dom/utilities";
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
  placeholderBlockSize: string;
  policyDestination?: SortableComponent;
  copy?: HTMLElement;
  copyObserver?: MutationObserver;
}

interface AcceptedDrop {
  component: SortableComponent;
  operation: PullOperation;
}

interface SortableRegistration {
  component: SortableComponent;
  container: Droppable<SortableItemData>;
  group: string;
  sortables: Map<HTMLElement, Sortable>;
  removeSlotListener?: () => void;
}

interface SortableManagerRecord {
  document: Document;
  manager: DragDropManager;
  registrations: Map<Element, SortableRegistration>;
  activeDrag?: ActiveDrag;
  acceptedDrop?: AcceptedDrop;
  pendingReset: Map<SortableComponent, () => void>;
  pendingPullOperation?: { id: Droppable["id"]; operation: PullOperation };
  removeListeners: (() => void)[];
}

const managerRecords = new WeakMap<Document, SortableManagerRecord>();
const sortableOptionsByComponent = new WeakMap<SortableComponent, SortableOptions>();
const defaultHandleSelector = "calcite-sort-handle";
const placeholderBlockSizeProperty = "--calcite-internal-sortable-placeholder-block-size";
const emptyContainerHitTolerance = 5;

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

  const handleSelector = getSortableOptions(data.component).handleSelector ?? defaultHandleSelector;

  return event
    .composedPath()
    .find(
      (target): target is HTMLElement =>
        target instanceof HTMLElement &&
        target.matches(handleSelector) &&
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

function getSortableContainer(component: SortableComponent): Element {
  return getSortableOptions(component).slotRef?.value ?? component.el;
}

interface UseSortable {
  /**
   * Manually syncs sortable items. Changes to `dragEnabled` and `disabled` reset automatically.
   */
  reset: () => void;
}

function getSortableItems(component: SortableComponent): SortableItem[] {
  const options = getSortableOptions(component);
  const items = options.slotRef?.value ? options.slotRef.value.assignedElements() : Array.from(component.el.children);

  return items.filter(
    (item): item is SortableItem => item instanceof HTMLElement && isSortableItem(item, options.dragSelector),
  );
}

function getSortableRegistration(
  record: SortableManagerRecord,
  component: SortableComponent,
): SortableRegistration | undefined {
  return record.registrations.get(getSortableContainer(component));
}

function isNearEmptyContainer(
  component: SortableComponent,
  shape: Droppable["shape"],
  { x, y }: { x: number; y: number },
): boolean {
  if (!shape) {
    return false;
  }

  const { top, right, bottom, left } = shape.boundingRectangle;
  return (
    x >= left - emptyContainerHitTolerance &&
    x <= right + emptyContainerHitTolerance &&
    y >= top - emptyContainerHitTolerance &&
    y <= bottom + emptyContainerHitTolerance &&
    getSortableItems(component).length === 0
  );
}

function isSortableItem(item: HTMLElement, dragSelector?: string): boolean {
  return !item.hasAttribute("data-dnd-placeholder") && (!dragSelector || item.matches(dragSelector));
}

function getSortableComponent(record: SortableManagerRecord, item: HTMLElement): SortableComponent | undefined {
  const component =
    (item.parentElement && record.registrations.get(item.parentElement)?.component) ??
    (item.assignedSlot && record.registrations.get(item.assignedSlot)?.component);
  return component && ownsSortableItem(component, item) ? component : undefined;
}

function ownsSortableItem(component: SortableComponent, item: HTMLElement): boolean {
  const { dragSelector, slotRef } = getSortableOptions(component);
  const slot = slotRef?.value;
  return (
    (slot ? item.assignedSlot === slot : component.el === item.parentElement) && isSortableItem(item, dragSelector)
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
  sortable.group = sortable.initialGroup;
}

function getAcceptedPullOperation(
  record: SortableManagerRecord,
  component: SortableComponent,
): PullOperation | undefined {
  const { activeDrag, acceptedDrop } = record;
  return activeDrag &&
    activeDrag.component !== component &&
    acceptedDrop?.component === component &&
    ownsSortableItem(component, activeDrag.item)
    ? acceptedDrop.operation
    : undefined;
}

function stopCopyPreview(activeDrag: ActiveDrag): void {
  activeDrag.copyObserver?.disconnect();
  activeDrag.copyObserver = undefined;
  activeDrag.copy?.remove();
}

function createSourceCopy(item: HTMLElement): HTMLElement {
  const copy = item.cloneNode(true) as HTMLElement;
  copy.removeAttribute("id");
  copy.setAttribute("data-dnd-placeholder", "clone");
  copy.inert = true;
  return copy;
}

function getSourceCopy(activeDrag: ActiveDrag): HTMLElement {
  return (activeDrag.copy ??= createSourceCopy(activeDrag.item));
}

function insertSourceCopy(copy: HTMLElement, { oldParent, nextSibling }: ActiveDrag): void {
  if (copy.parentNode !== oldParent) {
    oldParent.insertBefore(copy, nextSibling?.parentNode === oldParent ? nextSibling : null);
  }
}

function startCopyPreview(activeDrag: ActiveDrag): void {
  const copy = getSourceCopy(activeDrag);
  if (activeDrag.copyObserver) {
    return;
  }
  const { item, oldParent } = activeDrag;
  const syncCopy = (): void => {
    if (item.parentElement === oldParent) {
      copy.remove();
    } else {
      insertSourceCopy(copy, activeDrag);
    }
  };
  // dnd-kit moves the original and its feedback after dragover listeners finish.
  activeDrag.copyObserver = new MutationObserver(syncCopy);
  activeDrag.copyObserver.observe(oldParent, { childList: true });
  syncCopy();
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

  return fromComponent !== toComponent || !toComponent.group || !toComponent.sortDisabled;
}

function createDropAcceptance(
  component: SortableComponent,
  record: SortableManagerRecord,
  targetItem?: HTMLElement,
): (draggable: { data: unknown }) => boolean {
  const { dragSelector } = getSortableOptions(component);
  return (draggable) => {
    const source = getSortableItemData(draggable);
    if (!source?.item) {
      return false;
    }

    const { component: fromComponent, item } = source;
    // dnd-kit still needs the source placeholder's shape for copies from a sort-disabled group.
    if (item === targetItem && component.sortDisabled && component.canPull) {
      return true;
    }

    if (!isDropInteractive(fromComponent, component, item)) {
      return false;
    }

    if (fromComponent === component) {
      return true;
    }

    // Keep measuring the host, not its rows, when canPull must run for an incompatible group.
    return (
      (!dragSelector || item.matches(dragSelector)) &&
      ((!!component.group && (fromComponent.group === component.group || !!component.canPut)) ||
        (!targetItem && !!fromComponent.group && !!fromComponent.canPull) ||
        !!getAcceptedPullOperation(record, component))
    );
  };
}

function getPullOperation(
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
  dragEl: HTMLElement,
): PullOperation | false {
  if (!isDropInteractive(fromComponent, toComponent, dragEl)) {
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
  const pullResult = fromComponent.group ? fromComponent.canPull?.({ ...policyDetail }) : undefined;
  if (
    pullResult === false ||
    !toComponent.group ||
    !(toComponent.canPut ? toComponent.canPut({ ...policyDetail }) : fromComponent.group === toComponent.group)
  ) {
    return false;
  }

  return pullResult === "clone" ? "clone" : "move";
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
    const sortables = getSortableRegistration(record, component)?.sortables;
    getSortableItems(component).forEach((item, index) => {
      const sortable = item === dragEl ? source : sortables?.get(item);
      if (sortable) {
        sortable.index = index;
      }
    });
  });
}

function getSortableItemData(draggable: { data: unknown }): SortableItemData | undefined {
  return draggable.data as SortableItemData;
}

function preventInvalidDrag(record: SortableManagerRecord, event: { preventDefault: () => void }): boolean {
  const { activeDrag } = record;
  if (activeDrag && !activeDrag.item.isConnected) {
    event.preventDefault();
    record.manager.actions.stop({ canceled: true });
    return true;
  }
  return false;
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
    removeListeners: [],
  };

  const getContainerShape = (component: SortableComponent) =>
    getSortableRegistration(record, component)?.container.shape ?? new DOMRectangle(component.el);

  const flushPendingReset = (): void => {
    if (!record.pendingReset.size) {
      return;
    }

    const pendingResets = [...record.pendingReset.values()];
    record.pendingReset.clear();
    pendingResets.forEach((reset) => reset());
  };

  const startGlobalDrag = (): void => {
    record.registrations.forEach(({ component }) => component.onGlobalDragStart?.());
  };

  const endGlobalDrag = (): void => {
    if (!record.activeDrag) {
      return;
    }

    record.activeDrag = undefined;
    record.pendingPullOperation = undefined;
    record.registrations.forEach(({ component }) => component.onGlobalDragEnd?.());
    flushPendingReset();
  };

  /** Tracks Calcite-specific destination state and copy feedback from dnd-kit's drag-over targets. */
  const handleDragOver = (event: DragOverEvent): void => {
    if (preventInvalidDrag(record, event)) {
      return;
    }

    const { source, target } = event.operation;
    const activeDrag = record.activeDrag;
    if (!activeDrag || !source || !isSortable(source) || !target) {
      return;
    }

    const targetData = getSortableItemData(target);
    if (!targetData || targetData.item === activeDrag.item || (targetData.item && !isSortable(target))) {
      return;
    }

    const { item: dragEl } = activeDrag;
    const { component: toComponent, item: relatedEl } = targetData;
    const pending = record.pendingPullOperation;
    if (!pending || pending.id !== target.id) {
      event.preventDefault();
      return;
    }

    const { operation } = pending;
    if (activeDrag.policyDestination && toComponent === activeDrag.component) {
      event.preventDefault();
      return;
    }

    record.acceptedDrop = { component: toComponent, operation };
    activeDrag.policyDestination = undefined;

    if (operation === "clone") {
      activeDrag.item.style.removeProperty(placeholderBlockSizeProperty);
      startCopyPreview(activeDrag);
    } else {
      if (activeDrag.item.style.getPropertyValue(placeholderBlockSizeProperty) !== activeDrag.placeholderBlockSize) {
        activeDrag.item.style.setProperty(placeholderBlockSizeProperty, activeDrag.placeholderBlockSize);
      }
      stopCopyPreview(activeDrag);
    }

    if (!relatedEl) {
      const previousComponent = getSortableComponent(record, dragEl);
      event.preventDefault();
      toComponent.el.append(dragEl);
      // Finish any ongoing move and discard the old position before dnd-kit animates the group change.
      const { sortable } = source;
      const placeholder = sortable.element;
      if (placeholder) {
        getFinalKeyframe(placeholder, (keyframe) => "translate" in keyframe)?.[1].finish();
      }
      sortable.droppable.shape = undefined;
      sortable.group = target.id;
      updateSortableIndices(record, [previousComponent, toComponent], dragEl, sortable);
    }
  };

  /** Applies Calcite's final move or clone semantics and invokes the affected component callbacks. */
  const finishDrop = (
    activeDrag: ActiveDrag,
    acceptedDrop: AcceptedDrop | undefined,
    canceled: boolean,
    dndKitCanceled: boolean,
  ): void => {
    const { component: fromComponent, item: dragEl, oldIndex } = activeDrag;
    const currentComponent = getSortableComponent(record, dragEl);
    const toComponent = acceptedDrop?.component ?? fromComponent;
    const dropCanceled =
      canceled || currentComponent !== toComponent || !isDropInteractive(fromComponent, toComponent, dragEl);
    const newIndex = dropCanceled ? oldIndex : getSortableItems(toComponent).indexOf(dragEl);

    activeDrag.copyObserver?.disconnect();
    if (dropCanceled) {
      const removedDestination =
        !currentComponent &&
        activeDrag.oldParent.isConnected &&
        !!acceptedDrop &&
        !toComponent.el.isConnected &&
        toComponent.el.contains(dragEl);
      if (removedDestination || currentComponent || (dndKitCanceled && dragEl.isConnected)) {
        restoreSortableItem(activeDrag);
      }
    }
    if (!dropCanceled && acceptedDrop?.operation === "clone") {
      const copy = getSourceCopy(activeDrag);
      insertSourceCopy(copy, activeDrag);
      copy.removeAttribute("data-dnd-placeholder");
      copy.inert = dragEl.inert;
    } else {
      activeDrag.copy?.remove();
    }

    const makeDetail = (): DragDetail =>
      makeDragDetail(fromComponent.el, dropCanceled ? fromComponent.el : toComponent.el, dragEl, oldIndex, newIndex);
    const orderChanged = !dropCanceled && (fromComponent !== toComponent || oldIndex !== newIndex);
    endGlobalDrag();
    if (orderChanged) {
      if (fromComponent !== toComponent) {
        toComponent.onDragSort(makeDetail());
      }
      fromComponent.onDragSort(makeDetail());
    }
    fromComponent.onDragEnd(makeDetail());
  };

  record.removeListeners.push(
    // Prefer a nested sortable over an ancestor list container that also contains the pointer.
    manager.monitor.addEventListener("collision", (event) => {
      const { collisions } = event;
      if (preventInvalidDrag(record, event)) {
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
      let rejectedRowComponents: Set<SortableComponent> | undefined;
      const dragEl = from.item;
      while (collisions.length) {
        const target = dropTargets.get(collisions[0].id);
        const to = target && getSortableItemData(target);
        if (to?.item && to.item !== dragEl && !ownsSortableItem(to.component, to.item)) {
          collisions.shift();
          continue;
        }
        const destination = record.acceptedDrop?.component;
        if (
          to?.item === dragEl &&
          destination &&
          getAcceptedPullOperation(record, destination) === "clone" &&
          target?.shape?.containsPoint(pointer)
        ) {
          break;
        }
        if (to && !to.item && rejectedRowComponents?.has(to.component)) {
          collisions.shift();
          continue;
        }
        if (to) {
          const cachedOperation = getAcceptedPullOperation(record, to.component);
          if (
            record.activeDrag &&
            to.component !== from.component &&
            to.component !== record.acceptedDrop?.component &&
            !target?.shape?.containsPoint(pointer) &&
            (to.item || !isNearEmptyContainer(to.component, target?.shape, pointer))
          ) {
            collisions.shift();
            continue;
          }
          const parentBeforePolicy = dragEl.parentElement;
          const operation = cachedOperation ?? getPullOperation(from.component, to.component, dragEl);
          if (record.activeDrag && dragEl.parentElement !== parentBeforePolicy) {
            source.sortable.index = source.initialIndex;
            source.sortable.group = source.initialGroup;
            if (!operation) {
              const policyDestination = getSortableComponent(record, dragEl);
              if (policyDestination && isDropInteractive(from.component, policyDestination, dragEl)) {
                record.acceptedDrop = { component: policyDestination, operation: "move" };
                record.activeDrag.policyDestination = policyDestination;
                updateSortableIndices(record, [from.component, policyDestination], dragEl, source.sortable);
              }
              event.preventDefault();
              return;
            }
          }
          if (operation) {
            if (!to.item && target?.shape?.containsPoint(pointer)) {
              const sortables = getSortableRegistration(record, to.component)?.sortables;
              if (sortables?.size) {
                const rows = [...sortables]
                  .filter(([item, { droppable }]) => ownsSortableItem(to.component, item) && !!droppable.shape?.area)
                  .map(([, { droppable }]) => droppable);
                if (!sortables.has(dragEl) && ownsSortableItem(to.component, dragEl)) {
                  rows.push(source.sortable.droppable);
                }
                const [closestRow] = manager.collisionObserver.computeCollisions(rows, pointerDistance);
                if (closestRow) {
                  collisions[0] = closestRow;
                }
              }
            }
            record.pendingPullOperation = { id: collisions[0].id, operation };
            break;
          }
          if (to.item && target?.shape?.containsPoint(pointer)) {
            (rejectedRowComponents ??= new Set()).add(to.component);
          }
        }
        collisions.shift();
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

      const copy = component.group && component.canPull ? createSourceCopy(item) : undefined;
      const { width, height } = item.getBoundingClientRect();
      const placeholderBlockSize = `${getComputedStyle(item).writingMode === "horizontal-tb" ? height : width}px`;
      item.style.setProperty(placeholderBlockSizeProperty, placeholderBlockSize);
      record.activeDrag = {
        component,
        item,
        oldIndex: source.initialIndex,
        oldParent,
        nextSibling: item.nextSibling,
        placeholderBlockSize,
        copy,
      };
      record.acceptedDrop = undefined;
      startGlobalDrag();
      component.onDragStart(makeDragDetail(component.el, component.el, item, source.initialIndex, null));
    }),
    // Route dnd-kit's current target through Calcite's destination and clone bookkeeping.
    manager.monitor.addEventListener("dragover", handleDragOver),
    // Neither a copy preview nor a sort-disabled source offers an item target to move back to.
    manager.monitor.addEventListener("dragmove", (event) => {
      const acceptedDrop = record.acceptedDrop;
      const position = event.to;
      const activeDrag = record.activeDrag;
      if (!position || !activeDrag || activeDrag.item.parentElement === activeDrag.oldParent) {
        return;
      }

      const sourceComponent = activeDrag.component;
      if (
        acceptedDrop &&
        acceptedDrop.component !== sourceComponent &&
        getContainerShape(acceptedDrop.component).containsPoint(position)
      ) {
        return;
      }

      const overReturnTarget =
        (activeDrag.copy?.isConnected && new DOMRectangle(activeDrag.copy).containsPoint(position)) ||
        (sourceComponent.group &&
          sourceComponent.sortDisabled &&
          getContainerShape(sourceComponent).containsPoint(position));
      if (!overReturnTarget) {
        return;
      }

      const source = record.manager.dragOperation.source;
      if (source && isSortable(source)) {
        const currentComponent = getSortableComponent(record, activeDrag.item);
        if (currentComponent && currentComponent !== sourceComponent) {
          stopCopyPreview(activeDrag);
          restoreActiveDrag(activeDrag, source.sortable);
          updateSortableIndices(record, [currentComponent, sourceComponent], activeDrag.item, source.sortable);
          record.acceptedDrop = { component: sourceComponent, operation: "move" };
          activeDrag.policyDestination = undefined;
        }
      }
    }),
    // Wait for dnd-kit's final render before committing the move/clone or restoring a canceled drag.
    manager.monitor.addEventListener("dragend", (event) => {
      const activeDrag = record.activeDrag;
      if (!activeDrag) {
        return;
      }

      const acceptedDrop = record.acceptedDrop;
      const source = event.operation.source;
      if (!activeDrag.item.isConnected && source && isSortable(source)) {
        source.sortable.index = source.sortable.initialIndex;
        source.sortable.group = source.sortable.initialGroup;
      }
      const canceled = event.canceled || (!acceptedDrop && !event.operation.target);

      requestAnimationFrame(async () => {
        await record.manager.renderer.rendering;

        const policyDestination = activeDrag.policyDestination;
        const currentComponent = getSortableComponent(record, activeDrag.item);
        if (
          !event.canceled &&
          record.acceptedDrop?.component === policyDestination &&
          policyDestination &&
          currentComponent &&
          currentComponent !== policyDestination &&
          isDropInteractive(activeDrag.component, policyDestination, activeDrag.item)
        ) {
          policyDestination.el.append(activeDrag.item);
          if (source && isSortable(source)) {
            updateSortableIndices(record, [activeDrag.component, policyDestination], activeDrag.item, source.sortable);
          }
        }

        record.acceptedDrop = undefined;
        activeDrag.item.style.removeProperty(placeholderBlockSizeProperty);
        try {
          finishDrop(activeDrag, acceptedDrop, canceled, event.canceled);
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
  const registration = getSortableRegistration(record, component);
  if (!registration) {
    return;
  }
  registration.removeSlotListener?.();
  registration.sortables.forEach((sortable) => sortable.destroy());
  registration.container.destroy();
  record.registrations.delete(getSortableContainer(component));
}

function updateSortableItems(
  component: SortableComponent,
  record: SortableManagerRecord,
  registration: SortableRegistration,
): void {
  const items = getSortableItems(component);
  const currentItems = new Set(items);

  registration.sortables.forEach((sortable, item) => {
    if (!currentItems.has(item)) {
      sortable.destroy();
      registration.sortables.delete(item);
    }
  });

  items.forEach((item, index) => {
    const existingSortable = registration.sortables.get(item);
    if (existingSortable) {
      existingSortable.index = index;
      existingSortable.group = registration.group;
      return;
    }

    const sortable = new Sortable(
      {
        id: generateUniqueId("calcite-sortable-item"),
        index,
        group: registration.group,
        element: item,
        handle: item,
        data: { component, item },
        plugins: (plugins) => plugins.filter((plugin) => plugin !== SortableKeyboardPlugin),
        accept: createDropAcceptance(component, record, item),
      },
      record.manager,
    );

    registration.sortables.set(item, sortable);
  });
}

function createSortable(component: SortableComponent, record: SortableManagerRecord): SortableRegistration {
  const group = generateUniqueId("calcite-sortable-group");
  const containerDroppable = new Droppable<SortableItemData>(
    {
      id: group,
      element: component.el,
      data: { component },
      collisionPriority: -1,
      collisionDetector: (input) =>
        defaultCollisionDetection(input) ??
        (isNearEmptyContainer(component, input.droppable.shape, input.dragOperation.position.current)
          ? pointerDistance(input)
          : null),
      accept: createDropAcceptance(component, record),
    },
    record.manager,
  );

  const ownerContainer = getSortableContainer(component);
  const registration = { component, container: containerDroppable, group, sortables: new Map<HTMLElement, Sortable>() };
  record.registrations.set(ownerContainer, registration);

  return registration;
}

/**
 * Installs Calcite sorting behavior on a component using dnd-kit Sortable primitives.
 *
 * One dnd-kit manager is shared per document. When `dragEnabled` is true and the component is not disabled, each
 * eligible direct child gets a dnd-kit Sortable and the component host gets a Droppable. `dragSelector` filters
 * eligible children, `handleSelector` selects the pointer handle (defaulting to `calcite-sort-handle`), and
 * `slotRef` switches item discovery to the slot's assigned elements and syncs when those items change.
 *
 * dnd-kit handles pointer sensing, collisions, and optimistic placement, including when a pointer over a
 * container hits no row but there is a sortable row nearby. Calcite keeps the legacy 5 px hit tolerance for
 * empty container drops and retains a copy at the source for clone transfers.
 * Calcite's transfer policy requires a destination group. Groups must match unless the destination's `canPut` allows
 * the transfer; the source's `canPull` can reject or clone it. This controller restores canceled transfers
 * and commits the source copy (`cloneNode(true)`) before invoking component callbacks.
 * If the original next sibling was removed, restoration appends to the original parent.
 * An accepted transfer is reused while the dragged item remains in the accepted destination.
 * Components apply their own order/data updates in `onDragSort`.
 *
 * Changes to `dragEnabled` and `disabled` reset sortable setup automatically. Use the returned `reset` method when
 * item membership or order changes without a `slotchange` event.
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

    async function setUpSortable(): Promise<void> {
      if (!sortableComponent.isConnected) {
        return;
      }

      if (!sortableComponent.dragEnabled || sortableComponent.disabled) {
        tearDown();
        return;
      }

      const generation = ++setupGeneration;
      await sortableComponent.updateComplete;
      if (generation !== setupGeneration || !sortableComponent.isConnected) {
        return;
      }

      record = getManagerRecord(sortableComponent.el.ownerDocument);
      if (record.activeDrag) {
        record.pendingReset.set(sortableComponent, reset);
        return;
      }

      record.pendingReset.delete(sortableComponent);
      const registration =
        getSortableRegistration(record, sortableComponent) ?? createSortable(sortableComponent, record);
      updateSortableItems(sortableComponent, record, registration);
      const slot = options.slotRef?.value;
      if (slot && !registration.removeSlotListener) {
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

      if (!isCurrentRecord(record)) {
        return;
      }

      if (!force && record.activeDrag) {
        record.pendingReset.set(sortableComponent, reset);
        return;
      }

      if (record.activeDrag?.component === sortableComponent || record.acceptedDrop?.component === sortableComponent) {
        record.manager.actions.stop({ canceled: true });
      }

      tearDownSortable(sortableComponent, record);
      record.pendingReset.delete(sortableComponent);

      if (!record.registrations.size) {
        if (record.activeDrag) {
          stopCopyPreview(record.activeDrag);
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

      if (
        record &&
        (changes.has("group") || changes.has("canPut") || changes.has("sortDisabled") || changes.has("canPull"))
      ) {
        const registration = getSortableRegistration(record, sortableComponent);
        if (registration) {
          // Lit properties do not invalidate dnd-kit's target measurement on their own.
          registration.container.accept = createDropAcceptance(sortableComponent, record);
          const sourcePolicyChanged = changes.has("group") || changes.has("canPull");
          for (const [item, sortable] of registration.sortables) {
            if (sourcePolicyChanged) {
              sortable.data = { component: sortableComponent, item };
            }
            sortable.accept = createDropAcceptance(sortableComponent, record, item);
          }
        }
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
