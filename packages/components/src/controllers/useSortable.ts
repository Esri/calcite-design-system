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
  copy?: HTMLElement;
  copyObserver?: MutationObserver;
}

interface DropPosition {
  component: SortableComponent;
  operation?: PullOperation;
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
  acceptedTransfer?: DropPosition;
  pendingReset: Map<SortableComponent, () => void>;
  pendingPullOperation?: { element: HTMLElement; operation: PullOperation };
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

  return items.filter(
    (item): item is SortableItem => item instanceof HTMLElement && isSortableItem(item, options.dragSelector),
  );
}

function isSortableItem(item: HTMLElement, dragSelector?: string): boolean {
  return !item.hasAttribute("data-dnd-placeholder") && (!dragSelector || item.matches(dragSelector));
}

function getSortableComponent(
  record: SortableManagerRecord,
  item: HTMLElement,
  sortable?: Sortable,
): SortableComponent | undefined {
  const group = sortable?.group;
  if (group !== undefined) {
    // eslint-disable-next-line @cspell/spellchecker
    const container = record.manager.registry.droppables.get(group);
    const component = container && getSortableItemData(container)?.component;
    if (component && ownsSortableItem(component, item)) {
      return component;
    }
  }

  for (const component of record.registrations.keys()) {
    if (ownsSortableItem(component, item)) {
      return component;
    }
  }
  return undefined;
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
  activeDrag.provisionalParent = activeDrag.oldParent;
  sortable.group = sortable.initialGroup;
}

function canTransferBetweenComponents(fromComponent: SortableComponent, toComponent: SortableComponent): boolean {
  return !!toComponent.group && (fromComponent.group === toComponent.group || !!toComponent.canPut);
}

function getOtherItems(component: SortableComponent, dragEl: HTMLElement): SortableItem[] {
  return getSortableItems(component).filter((item) => item !== dragEl);
}

function getAcceptedPullOperation(
  record: SortableManagerRecord,
  component: SortableComponent,
): PullOperation | undefined {
  const { activeDrag, acceptedTransfer } = record;
  return activeDrag &&
    activeDrag.component !== component &&
    acceptedTransfer?.component === component &&
    ownsSortableItem(component, activeDrag.item)
    ? acceptedTransfer.operation
    : undefined;
}

function clearDropPosition(record: SortableManagerRecord): void {
  record.dropPosition = undefined;
  record.acceptedTransfer = undefined;
}

function rejectDragOver(
  record: SortableManagerRecord,
  fromComponent: SortableComponent,
  toComponent: SortableComponent,
): void {
  if (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) {
    if (record.acceptedTransfer) {
      record.dropPosition = { component: record.acceptedTransfer.component, rejected: true };
    } else {
      clearDropPosition(record);
    }
    return;
  }

  record.dropPosition = { component: toComponent, rejected: fromComponent !== toComponent };
}

function stopCopyPreview(activeDrag: ActiveDrag): void {
  if (!activeDrag.copyObserver && !activeDrag.copy?.isConnected) {
    return;
  }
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
    const sortables = record.registrations.get(component)?.sortables;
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
  if (activeDrag?.itemMovedByPolicy) {
    event.preventDefault();
    return true;
  }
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
    record.registrations.forEach((_registration, component) => component.onGlobalDragEnd?.());
    flushPendingReset();
  };

  /** Tracks Calcite-specific destination state and copy feedback from dnd-kit's drag-over targets. */
  const handleDragOver = (event: DragOverEvent): void => {
    if (preventInvalidDrag(record, event)) {
      return;
    }

    const { source, target } = event.operation;
    const sourceData = source ? getSortableItemData(source) : undefined;
    const targetData = target && "data" in target ? getSortableItemData(target) : undefined;
    if (!source || !isSortable(source) || !target) {
      return;
    }

    if (
      !sourceData?.item ||
      !targetData ||
      (targetData.item && sourceData.item === targetData.item) ||
      (targetData.item && !isSortable(target))
    ) {
      return;
    }

    const { component: fromComponent, item: dragEl } = sourceData;
    const { component: toComponent } = targetData;
    const relatedEl = targetData.item;

    if (fromComponent !== toComponent && !canTransferBetweenComponents(fromComponent, toComponent)) {
      event.preventDefault();
      rejectDragOver(record, fromComponent, toComponent);
      return;
    }

    const previousAcceptedTransfer = record.acceptedTransfer;
    const pendingPullOperation = record.pendingPullOperation;
    const operation =
      pendingPullOperation?.element === (relatedEl ?? toComponent.el)
        ? pendingPullOperation.operation
        : previousAcceptedTransfer?.component === toComponent
          ? previousAcceptedTransfer.operation
          : undefined;
    record.dropPosition = { component: toComponent };
    record.acceptedTransfer = { component: toComponent, operation };

    const activeDrag = record.activeDrag;
    const manualMove = !relatedEl;
    if (activeDrag) {
      const previousComponent = manualMove ? getSortableComponent(record, dragEl, source.sortable) : undefined;
      if (operation === "clone") {
        startCopyPreview(activeDrag);
      } else {
        stopCopyPreview(activeDrag);
      }
      const parent =
        relatedEl?.parentElement ??
        getOtherItems(toComponent, dragEl).findLast((item) => item.slot === dragEl.slot)?.parentElement ??
        toComponent.el;
      activeDrag.provisionalParent = parent;
      if (manualMove) {
        event.preventDefault();
        parent.append(dragEl);
        source.sortable.group = target.id;
        updateSortableIndices(record, [previousComponent, toComponent], dragEl, source.sortable);
      }
    }
  };

  /** Applies Calcite's final move or clone semantics and invokes the affected component callbacks. */
  const finishAutomaticDrop = (
    activeDrag: ActiveDrag,
    dropPosition: DropPosition | undefined,
    canceled: boolean,
    sortable?: Sortable,
    dndKitCanceled = false,
  ): void => {
    const { component: fromComponent, item: dragEl, oldIndex } = activeDrag;
    let policyError: unknown;
    let policyFailed = false;
    let currentComponent = getSortableComponent(record, dragEl, sortable);
    let toComponent = canceled ? (currentComponent ?? fromComponent) : (dropPosition?.component ?? fromComponent);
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
    const destinationItems = dropCanceled ? [] : getSortableItems(toComponent);
    let newIndex = dropCanceled ? oldIndex : destinationItems.indexOf(dragEl);

    if (!dropCanceled && fromComponent !== toComponent) {
      const acceptedOperation = !dropPosition?.rejected ? dropPosition?.operation : undefined;
      if (dropPosition?.rejected) {
        dropCanceled = true;
      } else if (acceptedOperation) {
        cloning = acceptedOperation === "clone";
      } else {
        const previousItems =
          fromComponent.canPull || toComponent.canPut ? destinationItems.filter((item) => item !== dragEl) : undefined;
        const referenceItem = previousItems?.[newIndex] ?? null;
        const referenceParent = referenceItem?.parentElement ?? previousItems?.at(-1)?.parentElement ?? toComponent.el;
        const parentBeforePolicy = dragEl.parentElement;
        let operation: PullOperation | false;
        try {
          operation = getPullOperation(fromComponent, toComponent, dragEl);
        } catch (error) {
          operation = false;
          policyError = error;
          policyFailed = true;
        }
        movedByPolicy = dragEl.parentElement !== parentBeforePolicy;
        dropCanceled = !operation || movedByPolicy;
        cloning = operation === "clone";
        if (!dropCanceled && !cloning && previousItems) {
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
      currentComponent = getSortableComponent(record, dragEl, sortable);
      dropCanceled ||=
        currentComponent !== toComponent ||
        !isDropInteractive(fromComponent, toComponent, dragEl) ||
        !canTransferBetweenComponents(fromComponent, toComponent);
    }

    activeDrag.copyObserver?.disconnect();
    if (dropCanceled) {
      const originalNextSibling =
        activeDrag.nextSibling?.parentNode === activeDrag.oldParent ? activeDrag.nextSibling : null;
      const isAtOriginalPosition =
        dragEl.parentNode === activeDrag.oldParent && dragEl.nextSibling === originalNextSibling;
      if (
        !movedByPolicy &&
        !isAtOriginalPosition &&
        (removedDestination || currentComponent || (dndKitCanceled && dragEl.isConnected))
      ) {
        restoreSortableItem(activeDrag);
      }
      toComponent = fromComponent;
      newIndex = oldIndex;
    }
    if (!dropCanceled && cloning) {
      const copy = getSourceCopy(activeDrag);
      insertSourceCopy(copy, activeDrag);
      copy.removeAttribute("data-dnd-placeholder");
      copy.inert = dragEl.inert;
    } else {
      activeDrag.copy?.remove();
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
        if (to && !to.item && rejectedRowComponents?.has(to.component)) {
          collisions.shift();
          continue;
        }
        if (to) {
          const cachedOperation = getAcceptedPullOperation(record, to.component);
          const checkPointerBeforePolicy =
            record.activeDrag && to.component !== from.component && to.component !== record.dropPosition?.component;
          let containsPointer = checkPointerBeforePolicy ? (target?.shape?.containsPoint(pointer) ?? false) : undefined;
          if (containsPointer === false) {
            collisions.shift();
            continue;
          }
          const parentBeforePolicy = dragEl.parentElement;
          const operation = cachedOperation ?? getPullOperation(from.component, to.component, dragEl);
          if (record.activeDrag && dragEl.parentElement !== parentBeforePolicy) {
            record.activeDrag.itemMovedByPolicy = true;
            source.sortable.index = source.initialIndex;
            source.sortable.group = source.initialGroup;
            clearDropPosition(record);
            event.preventDefault();
            return;
          }
          const updateRejectedPosition = !!operation && to.item !== dragEl && !!record.dropPosition;
          const skipRejectedRow = !operation && !!to.item;
          if (updateRejectedPosition || skipRejectedRow) {
            const policyCanChangeGeometry =
              !cachedOperation && from.component !== to.component && (from.component.canPull || to.component.canPut);
            if (policyCanChangeGeometry || containsPointer === undefined) {
              containsPointer = target?.shape?.containsPoint(pointer) ?? false;
            }
          }
          if (updateRejectedPosition && containsPointer && record.dropPosition) {
            record.dropPosition.rejected = false;
          }
          if (operation) {
            record.pendingPullOperation = { element: to.item ?? to.component.el, operation };
            break;
          }
          if (skipRejectedRow && containsPointer) {
            (rejectedRowComponents ??= new Set()).add(to.component);
          }
          rejectDragOver(record, from.component, to.component);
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

      const copy = component.group ? createSourceCopy(item) : undefined;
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
      clearDropPosition(record);
      startGlobalDrag();
      component.onDragStart(makeDragDetail(component.el, component.el, item, source.initialIndex, null));
    }),
    // Route dnd-kit's current target through Calcite's destination and clone bookkeeping.
    manager.monitor.addEventListener("dragover", handleDragOver),
    // Neither a copy preview nor a sort-disabled source offers an item target to move back to.
    manager.monitor.addEventListener("dragmove", (event) => {
      const dropPosition = record.dropPosition;
      const position = event.to;
      const activeDrag = record.activeDrag;
      if (!position || !activeDrag) {
        return;
      }

      const sourceComponent = activeDrag.component;
      const overReturnTarget =
        (activeDrag.copy?.isConnected && new DOMRectangle(activeDrag.copy).containsPoint(position)) ||
        (sourceComponent.group &&
          sourceComponent.sortDisabled &&
          getContainerShape(sourceComponent).containsPoint(position));
      if (
        !overReturnTarget ||
        (dropPosition &&
          dropPosition.component !== sourceComponent &&
          getContainerShape(dropPosition.component).containsPoint(position))
      ) {
        return;
      }

      const source = record.manager.dragOperation.source;
      if (source && isSortable(source)) {
        const currentComponent = getSortableComponent(record, activeDrag.item, source.sortable);
        if (currentComponent && currentComponent !== sourceComponent) {
          stopCopyPreview(activeDrag);
          restoreActiveDrag(activeDrag, source.sortable);
          updateSortableIndices(record, [currentComponent, sourceComponent], activeDrag.item, source.sortable);
          clearDropPosition(record);
          record.dropPosition = { component: sourceComponent };
        }
      }
    }),
    // Wait for dnd-kit's final render before committing the move/clone or restoring a canceled drag.
    manager.monitor.addEventListener("dragend", (event) => {
      const activeDrag = record.activeDrag;
      const dropPosition = record.dropPosition;
      const source = event.operation.source;
      if (activeDrag && !activeDrag.item.isConnected && source && isSortable(source)) {
        source.sortable.index = source.sortable.initialIndex;
        source.sortable.group = source.sortable.initialGroup;
      }
      const target = event.operation.target;
      const targetData = target ? getSortableItemData(target) : undefined;
      const acceptedTransfer =
        record.acceptedTransfer &&
        (dropPosition?.rejected || record.acceptedTransfer.component === dropPosition?.component)
          ? record.acceptedTransfer
          : undefined;
      const resolvedDropPosition = acceptedTransfer ?? dropPosition;
      const targetIsDraggedItem = !!activeDrag && targetData?.item === activeDrag.item;
      const currentDragComponent =
        !resolvedDropPosition && activeDrag && targetIsDraggedItem && source && isSortable(source)
          ? getSortableComponent(record, activeDrag.item, source.sortable)
          : undefined;
      const targetComponent =
        resolvedDropPosition?.component ?? (targetIsDraggedItem ? currentDragComponent : targetData?.component);
      const canceled = event.canceled || !targetComponent;

      requestAnimationFrame(async () => {
        await record.manager.renderer.rendering;

        clearDropPosition(record);

        if (!activeDrag) {
          return;
        }

        activeDrag.item.style.removeProperty(placeholderBlockSizeProperty);
        try {
          finishAutomaticDrop(
            activeDrag,
            resolvedDropPosition,
            canceled,
            source && isSortable(source) ? source.sortable : undefined,
            event.canceled,
          );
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
 * dnd-kit handles pointer sensing, collisions, and optimistic placement for item-to-item moves and copies.
 * Calcite handles container drops and retains a copy at the source for clone transfers.
 * Calcite's transfer policy requires a destination group. Groups must match unless the destination's `canPut` allows
 * the transfer; the source's `canPull` can reject or clone it. This controller restores canceled transfers
 * and commits the source copy (`cloneNode(true)`) before invoking component callbacks.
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

      if (record.activeDrag) {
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

      if (!isCurrentRecord(record)) {
        return;
      }

      if (!force && record.activeDrag) {
        record.pendingReset.set(sortableComponent, reset);
        return;
      }

      if (record.activeDrag?.component === sortableComponent || record.dropPosition?.component === sortableComponent) {
        record.manager.actions.stop({ canceled: true });
      }

      tearDownSortable(sortableComponent, record);
      record.pendingReset.delete(sortableComponent);

      if (!record.registrations.size) {
        if (record.activeDrag) {
          stopCopyPreview(record.activeDrag);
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
