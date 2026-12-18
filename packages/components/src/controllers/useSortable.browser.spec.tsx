import { LitElement, property } from "@arcgis/lumina";
import { html } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { mount } from "@arcgis/lumina-compiler/testing";
import { afterEach, beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { page } from "vitest/browser";
import { afterNextFrame } from "../tests/utils/timing";
import { useSortable, type DragDetail } from "./useSortable";

const {
  createSortableSpy,
  destroySortableSpy,
  destroyManagerSpy,
  accessibilityPlugin,
  feedbackPlugin,
  configureFeedbackPlugin,
  otherManagerPlugin,
  configuredPlugins,
  keyboardSensor,
  configuredSensors,
  keyboardPlugin,
  optimisticSortingPlugin,
  monitorListeners,
  sortableInstances,
  dropTargets,
  dragOperation,
} = vi.hoisted(() => ({
  createSortableSpy: vi.fn(),
  destroySortableSpy: vi.fn(),
  destroyManagerSpy: vi.fn(),
  accessibilityPlugin: vi.fn(),
  feedbackPlugin: vi.fn(),
  configureFeedbackPlugin: vi.fn((options: unknown) => ({ plugin: feedbackPlugin, options })),
  otherManagerPlugin: vi.fn(),
  configuredPlugins: vi.fn(),
  keyboardSensor: vi.fn(),
  configuredSensors: vi.fn(),
  keyboardPlugin: vi.fn(),
  optimisticSortingPlugin: vi.fn(),
  monitorListeners: new Map<string, unknown>(),
  dropTargets: new Map<unknown, unknown>(),
  sortableInstances: [] as Array<{
    options: Record<string, unknown>;
    element: HTMLElement;
    index: number;
    initialIndex: number;
    group: unknown;
    data: unknown;
  }>,
  dragOperation: {
    shape: { current: { center: { x: 0, y: 0 } } },
    position: { current: { x: 0, y: 0 } },
    source: undefined as { data: unknown; sortable: unknown } | undefined,
  },
}));

vi.mock("@dnd-kit/dom", () => {
  class PointerSensor {
    static defaults = {};

    static configure(options: unknown): unknown {
      return { sensor: PointerSensor, options };
    }
  }

  class Distance {
    constructor(readonly options: unknown) {}
  }

  class Droppable {
    constructor(
      readonly options: Record<string, unknown>,
      manager: unknown,
    ) {
      void manager;
      void options;
    }

    destroy(): void {}
  }

  class DragDropManager {
    dragOperation = dragOperation;
    // eslint-disable-next-line @cspell/spellchecker
    registry = { droppables: dropTargets };

    actions = {
      stop: vi.fn(),
    };

    renderer = {
      rendering: Promise.resolve(),
    };

    monitor = {
      addEventListener: vi.fn((type: string, listener: unknown) => {
        monitorListeners.set(type, listener);
        return vi.fn();
      }),
    };

    constructor(options: {
      plugins: (plugins: unknown[]) => unknown[];
      sensors: (sensors: unknown[]) => unknown[];
    }) {
      configuredPlugins(options.plugins([accessibilityPlugin, feedbackPlugin, otherManagerPlugin]));
      configuredSensors(options.sensors([PointerSensor, keyboardSensor]));
    }

    destroy(): void {
      destroyManagerSpy();
    }
  }

  return {
    Accessibility: accessibilityPlugin,
    DragDropManager,
    Droppable,
    Feedback: Object.assign(feedbackPlugin, { configure: configureFeedbackPlugin }),
    KeyboardSensor: keyboardSensor,
    PointerActivationConstraints: { Distance },
    PointerSensor,
  };
});

vi.mock("@dnd-kit/dom/sortable", () => {
  class Sortable {
    readonly index: number;
    readonly initialIndex: number;
    readonly group: unknown;
    readonly data: unknown;
    readonly element: HTMLElement;

    constructor(
      readonly options: Record<string, unknown>,
      manager: unknown,
    ) {
      void manager;
      this.index = options.index as number;
      this.initialIndex = this.index;
      this.group = options.group;
      this.data = options.data;
      this.element = options.element as HTMLElement;
      sortableInstances.push(this);
      dropTargets.set(options.id, { element: this.element, data: this.data, sortable: this });
      createSortableSpy(options);
    }

    destroy(): void {
      destroySortableSpy();
    }
  }

  return {
    Sortable,
    OptimisticSortingPlugin: optimisticSortingPlugin,
    SortableKeyboardPlugin: keyboardPlugin,
    isSortable: (draggable: unknown) =>
      !!draggable && typeof draggable === "object" && "data" in draggable,
  };
});

class Test extends LitElement {
  static tagName = "sortable-test";
  sortable: ReturnType<ReturnType<typeof useSortable>> = useSortable<this>({
    handleSelector: ".handle",
  })(this);

  onGlobalDragStart = vi.fn();
  onGlobalDragEnd = vi.fn();
  onDragEnd = vi.fn<(detail: DragDetail) => void>();
  onDragStart = vi.fn<(detail: DragDetail) => void>();
  onDragSort = vi.fn<(detail: DragDetail) => void>();
  canPull?: (detail: DragDetail) => boolean | "clone";
  @property() canPut?: (detail: DragDetail) => boolean;
  @property({ type: Boolean }) dragEnabled = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) sortDisabled = false;
  @property() group?: string;
}

class SlotTest extends LitElement {
  static tagName = "sortable-slot-test";

  slotRef = createRef<HTMLSlotElement>();
  sortable = useSortable<this>({ handleSelector: ".handle", slotRef: this.slotRef })(this);

  onDragEnd = vi.fn();
  onDragStart = vi.fn();
  onDragSort = vi.fn();
  @property({ type: Boolean }) dragEnabled = false;
  @property({ type: Boolean }) disabled = false;

  render() {
    return html`<slot ${ref(this.slotRef)}></slot>`;
  }
}

const mountedComponents: Array<Test | SlotTest> = [];

beforeEach(() => {
  createSortableSpy.mockClear();
  destroySortableSpy.mockClear();
  destroyManagerSpy.mockClear();
  configuredPlugins.mockClear();
  configureFeedbackPlugin.mockClear();
  configuredSensors.mockClear();
  monitorListeners.clear();
  dropTargets.clear();
  sortableInstances.length = 0;
  dragOperation.shape.current.center.x = 0;
  dragOperation.shape.current.center.y = 0;
  dragOperation.position.current.x = 0;
  dragOperation.position.current.y = 0;
  dragOperation.source = undefined;
});

afterEach(() => {
  mountedComponents.forEach((component) => component.remove());
  mountedComponents.length = 0;
});

const mountDragEnabled = async () => {
  const result = await mount(
    html`<sortable-test drag-enabled group="test-group">
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-test>`,
    { dynamicComponents: [Test] },
  );
  mountedComponents.push(result.component);
  return result;
};

const getSortableFor = (component: Test, itemId: string) =>
  sortableInstances.find(({ options }) => {
    const data = options.data as { component: Test; item: HTMLElement };
    return data.component === component && data.item.id === itemId;
  });

function dragOver(
  source: (typeof sortableInstances)[number],
  target: (typeof sortableInstances)[number],
): void {
  const listener = monitorListeners.get("dragover") as (event: unknown) => void;
  const preventDefault = vi.fn();
  listener({
    operation: { source: { ...source, sortable: source }, target: { ...target, sortable: target } },
    preventDefault,
  });
  // Stand in for dnd-kit's optimistic move in these first-row fixtures.
  if (!preventDefault.mock.calls.length) {
    target.element.before(source.element);
    source.group = target.group;
    source.index = target.index;
  }
}

it("does not create sortables when dragEnabled is false", async () => {
  const { component } = await mount(Test);
  mountedComponents.push(component);

  expect(createSortableSpy).not.toHaveBeenCalled();
  expect(configuredPlugins).not.toHaveBeenCalled();
});

it("creates one dnd-kit sortable per assigned item with the configured handle", async () => {
  const { component } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const [firstOptions, secondOptions] = createSortableSpy.mock.calls.map(([options]) => options);

  expect(firstOptions).toMatchObject({ index: 0 });
  expect(secondOptions).toMatchObject({ index: 1 });
  expect(firstOptions.id).not.toBe(`${firstOptions.group}:item:one`);
  expect(secondOptions.id).not.toBe(`${secondOptions.group}:item:two`);
  expect(firstOptions.id).not.toBe(secondOptions.id);
  expect(firstOptions.group).toBe(secondOptions.group);
  expect(firstOptions.group).not.toBe("test-group");
  expect(firstOptions.transition).toBeUndefined();
  expect(secondOptions.transition).toBeUndefined();
  const list = page.elementLocator(component.el);
  const firstHandle = list.getBySelector("#one .handle");
  expect(firstOptions.handle).toBe(list.getBySelector("#one").element());
  await expect.element(firstHandle).toBeInTheDocument();
});

it("destroys and recreates sortables when dragEnabled changes", async () => {
  const { component } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  component.dragEnabled = false;

  await vi.waitFor(() => expect(destroySortableSpy).toHaveBeenCalledTimes(2));
  expect(createSortableSpy).toHaveBeenCalledTimes(2);

  component.dragEnabled = true;

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));
  expect(destroySortableSpy).toHaveBeenCalledTimes(2);
});

it("queues a reset while a drag is active and flushes it after the drag ends", async () => {
  const { component } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const sortableOptions = createSortableSpy.mock.calls[0][0];
  component.onDragStart.mockImplementation(() => component.sortable.reset());

  dragStartListener({
    operation: {
      source: {
        data: sortableOptions.data,
        initialIndex: sortableOptions.index,
      },
    },
  });

  expect(destroySortableSpy).not.toHaveBeenCalled();

  dragEndListener({
    canceled: false,
    operation: {
      position: { current: { x: 0, y: 0 } },
    },
  });

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));
  expect(destroySortableSpy.mock.calls.length).toBeGreaterThan(0);
});

it("disables dnd-kit drop animation and accessibility attributes", async () => {
  await mountDragEnabled();

  expect(configuredPlugins).toHaveBeenCalledTimes(1);
  expect(configureFeedbackPlugin).toHaveBeenCalledWith({
    dropAnimation: null,
  });
  expect(configuredPlugins.mock.calls[0][0]).toContain(
    configureFeedbackPlugin.mock.results[0].value,
  );
  expect(configuredPlugins.mock.calls[0][0]).toContain(otherManagerPlugin);
  expect(configuredPlugins.mock.calls[0][0]).not.toContain(accessibilityPlugin);
});

it("rejects a destination nested inside the dragged item", async () => {
  const source = await mountDragEnabled();
  const target = await mountDragEnabled();
  source.component.el.querySelector<HTMLElement>("#one")!.append(target.component.el);

  const sourceSortable = getSortableFor(source.component, "one")!;
  const targetSortable = getSortableFor(target.component, "one")!;
  const accept = targetSortable.options.accept as (draggable: { data: unknown }) => boolean;

  expect(accept({ data: sourceSortable.data })).toBe(false);
});

it("preserves ungrouped sorting when sortDisabled is true", async () => {
  const ungrouped = await mount(
    html`<sortable-test drag-enabled sort-disabled>
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-test>`,
    { dynamicComponents: [Test] },
  );
  mountedComponents.push(ungrouped.component);

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const [ungroupedSource, ungroupedTarget] = createSortableSpy.mock.calls.map(
    ([options]) => options,
  );
  const ungroupedAccept = ungroupedTarget.accept as (draggable: { data: unknown }) => boolean;

  expect(ungroupedAccept({ data: ungroupedSource.data })).toBe(true);

  const grouped = await mount(
    html`<sortable-test drag-enabled group="test-group" sort-disabled>
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-test>`,
    { dynamicComponents: [Test] },
  );
  mountedComponents.push(grouped.component);

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const [groupedSource, groupedTarget] = createSortableSpy.mock.calls
    .slice(2)
    .map(([options]) => options);
  const groupedAccept = groupedTarget.accept as (draggable: { data: unknown }) => boolean;

  expect(groupedAccept({ data: groupedSource.data })).toBe(false);
});

it("preserves optimistic sorting without keyboard sorting", async () => {
  await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const sortableOptions = createSortableSpy.mock.calls[0][0] as Record<string, unknown>;
  const getPlugins = sortableOptions.plugins as (plugins: unknown[]) => unknown[];
  const additionalPlugin = vi.fn();

  expect(getPlugins([keyboardPlugin, optimisticSortingPlugin, additionalPlugin])).toEqual([
    optimisticSortingPlugin,
    additionalPlugin,
  ]);
});

it("flushes queued resets and restores the item when a transfer policy throws", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const frameCompletion = Promise.withResolvers<void>();
  const error = new Error("canPut failed");
  const canPut = vi.fn(() => {
    throw error;
  });

  dragStartListener({ operation: { source: sourceDraggable } });
  source.sortable.reset();
  dragOver(sourceSortable, targetSortable);
  expect(item.parentElement).toBe(destination.el);

  destination.canPut = canPut;
  const bounds = destination.el.getBoundingClientRect();
  dragOperation.position.current.x = bounds.left + bounds.width / 2;
  dragOperation.position.current.y = bounds.top + bounds.height / 2;
  const requestAnimationFrameSpy = vi
    .spyOn(window, "requestAnimationFrame")
    .mockImplementation((callback) => {
      Promise.resolve(callback(0)).then(frameCompletion.resolve, frameCompletion.reject);
      return 0;
    });
  onTestFinished(() => requestAnimationFrameSpy.mockRestore());
  dragEndListener({ canceled: false, operation: { target: targetDraggable } });

  await expect(frameCompletion.promise).rejects.toBe(error);
  expect(canPut).toHaveBeenCalledOnce();
  expect(item.parentElement).toBe(source.el);
  expect(source.onDragEnd).toHaveBeenCalledWith(
    expect.objectContaining({
      fromEl: source.el,
      toEl: source.el,
      dragEl: item,
      oldIndex: 0,
      newIndex: 0,
    }),
  );
  expect(source.onGlobalDragEnd).toHaveBeenCalledOnce();
  expect(destination.onGlobalDragEnd).toHaveBeenCalledOnce();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));
});

it("keeps an accepted transfer when policy changes before the deferred commit", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  dropTargets.set(targetSortable.options.id, {
    element: targetSortable.options.element,
    data: targetSortable.options.data,
    sortable: targetSortable,
    shape: { containsPoint: () => true },
  });
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  let canAccept = true;
  const canPut = vi.fn(() => canAccept);
  destination.canPut = canPut;
  const bounds = destination.el.getBoundingClientRect();
  dragOperation.position.current.x = bounds.left + bounds.width / 2;
  dragOperation.position.current.y = bounds.top + bounds.height / 2;

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOver(sourceSortable, targetSortable);
  expect(canPut).toHaveBeenCalledOnce();
  expect(item.parentElement).toBe(destination.el);

  let runFrame: (() => void) | undefined;
  const frameCompletion = Promise.withResolvers<void>();
  const requestAnimationFrameSpy = vi
    .spyOn(window, "requestAnimationFrame")
    .mockImplementation((callback) => {
      runFrame = () => {
        Promise.resolve(callback(0)).then(frameCompletion.resolve, frameCompletion.reject);
      };
      return 0;
    });
  onTestFinished(() => requestAnimationFrameSpy.mockRestore());
  dragEndListener({ canceled: false, operation: { target: targetDraggable } });
  canAccept = false;
  runFrame!();

  await expect(frameCompletion.promise).resolves.toBeUndefined();
  expect(canPut).toHaveBeenCalledOnce();
  expect(item.parentElement).toBe(destination.el);
});

it("reuses an accepted move policy as the pointer crosses rows", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  const secondTargetSortable = getSortableFor(destination, "two")!;
  for (const target of [targetSortable, secondTargetSortable]) {
    dropTargets.set(target.options.id, {
      element: target.options.element,
      data: target.options.data,
      sortable: target,
      shape: { containsPoint: () => true },
    });
  }
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const canPull = vi.fn(() => true);
  const canPut = vi.fn(() => true);
  source.canPull = canPull;
  destination.canPut = canPut;

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOver(sourceSortable, targetSortable);
  expect(item.parentElement).toBe(destination.el);

  collisionListener({ collisions: [{ id: secondTargetSortable.options.id }] });
  dragOver(sourceSortable, secondTargetSortable);

  expect(canPull).toHaveBeenCalledOnce();
  expect(canPut).toHaveBeenCalledOnce();
  expect(item.parentElement).toBe(destination.el);
  dragEndListener({ canceled: true, operation: { source: sourceDraggable, target: undefined } });
  await afterNextFrame();
});

it("reports the committed destination index when a row is inserted before the target", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  dropTargets.set(targetSortable.options.id, {
    element: targetSortable.options.element,
    data: targetSortable.options.data,
    sortable: targetSortable,
    shape: { containsPoint: () => true },
  });
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const targetItem = destination.el.querySelector<HTMLElement>("#one")!;
  const policyDetails: Array<{ oldIndex: number | undefined; newIndex: number | undefined }> = [];
  destination.canPut = ({ oldIndex, newIndex }) => {
    policyDetails.push({ oldIndex, newIndex });
    return true;
  };
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const insertedItem = document.createElement("div");

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  targetItem.before(insertedItem);
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOver(sourceSortable, targetSortable);

  expect(policyDetails).toEqual([{ oldIndex: undefined, newIndex: undefined }]);
  expect(item.parentElement).toBe(destination.el);
  expect(item.previousElementSibling).toBe(insertedItem);
  dragEndListener({
    canceled: false,
    operation: { source: sourceDraggable, target: { ...targetSortable, sortable: targetSortable } },
  });
  await afterNextFrame();
  expect(source.onDragSort).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ dragEl: item, toEl: destination.el, newIndex: 1 }),
  );
});

it("does not reinsert an item already restored by dnd-kit on cancellation", async () => {
  const { component } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));
  const sortable = getSortableFor(component, "one")!;
  const source = { ...sortable, sortable };
  const dragStart = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEnd = monitorListeners.get("dragend") as (event: unknown) => void;
  const { element } = sortable;
  const nextSibling = element.nextSibling;

  dragStart({ operation: { source } });
  component.el.append(element);
  dragEnd({ canceled: true, operation: { source } });
  component.el.insertBefore(element, nextSibling);

  const insertBefore = vi.spyOn(component.el, "insertBefore");
  await vi.waitFor(() => expect(component.onDragEnd).toHaveBeenCalledOnce());
  expect(insertBefore).not.toHaveBeenCalled();
  expect(component.onDragSort).not.toHaveBeenCalled();
});

it("does not temporarily move a drop when no transfer policy is configured", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  expect(source.group).toBe(destination.group);
  expect(source.canPull).toBeUndefined();
  expect(destination.canPut).toBeUndefined();
  destination.el.style.display = "block";
  destination.el.style.inlineSize = "400px";
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const targetItem = destination.el.querySelector<HTMLElement>("#one")!;
  const targetBounds = targetItem.getBoundingClientRect();
  dragOperation.position.current.x = targetBounds.left + targetBounds.width / 2;
  dragOperation.position.current.y = targetBounds.top + targetBounds.height / 2;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOver(sourceSortable, targetSortable);
  expect(item.parentElement).toBe(destination.el);

  const sourceInsertBefore = vi.spyOn(source.el, "insertBefore");
  const destinationInsertBefore = vi.spyOn(destination.el, "insertBefore");
  const frameCompletion = Promise.withResolvers<void>();
  const requestAnimationFrameSpy = vi
    .spyOn(window, "requestAnimationFrame")
    .mockImplementation((callback) => {
      Promise.resolve(callback(0)).then(frameCompletion.resolve, frameCompletion.reject);
      return 0;
    });
  onTestFinished(() => requestAnimationFrameSpy.mockRestore());
  dragEndListener({ canceled: false, operation: { target: targetDraggable } });

  await expect(frameCompletion.promise).resolves.toBeUndefined();
  expect(item.parentElement).toBe(destination.el);
  expect(source.onDragSort).toHaveBeenCalledOnce();
  expect(sourceInsertBefore).not.toHaveBeenCalled();
  expect(destinationInsertBefore).not.toHaveBeenCalled();
});

it("does not rebuild untouched slot sortables after a drag", async () => {
  const mountSlot = () =>
    mount(
      html`<sortable-slot-test drag-enabled>
        <div id="one"><button class="handle"></button></div>
        <div id="two"><button class="handle"></button></div>
      </sortable-slot-test>`,
      { dynamicComponents: [SlotTest] },
    );
  const { component } = await mountSlot();
  const { component: peer } = await mountSlot();
  mountedComponents.push(component, peer);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sortableOptions = createSortableSpy.mock.calls[0][0];
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  dragStartListener({
    operation: {
      source: {
        data: sortableOptions.data,
        initialIndex: sortableOptions.index,
      },
    },
  });
  component.sortable.reset();
  dragEndListener({
    canceled: false,
    operation: {
      position: { current: { x: 0, y: 0 } },
    },
  });

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));
  expect(destroySortableSpy).toHaveBeenCalledTimes(2);
  expect(createSortableSpy.mock.calls.slice(-2).map(([options]) => options.data.component)).toEqual(
    [component, component],
  );
});

it("retries setup when a peer starts dragging while component updates are pending", async () => {
  const { component } = await mountDragEnabled();
  const { component: peer } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const update = Promise.withResolvers<boolean>();
  const updateComplete = vi
    .spyOn(component, "updateComplete", "get")
    .mockReturnValue(update.promise);
  onTestFinished(() => {
    update.resolve(true);
    updateComplete.mockRestore();
  });

  component.sortable.reset();
  expect(destroySortableSpy).toHaveBeenCalledTimes(2);

  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  dragStartListener({ operation: { source: getSortableFor(peer, "one") } });
  expect(peer.onGlobalDragStart).toHaveBeenCalledTimes(1);

  update.resolve(true);
  await afterNextFrame();
  expect(createSortableSpy).toHaveBeenCalledTimes(4);

  updateComplete.mockRestore();
  dragEndListener({ canceled: false, operation: { target: getSortableFor(peer, "one") } });

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));
  expect(getSortableFor(component, "one")).toBeDefined();
});

it("retries pending setup when the last registered peer disconnects", async () => {
  const { component } = await mountDragEnabled();
  const { component: peer } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const update = Promise.withResolvers<boolean>();
  const updateComplete = vi
    .spyOn(component, "updateComplete", "get")
    .mockReturnValue(update.promise);
  onTestFinished(() => {
    update.resolve(true);
    updateComplete.mockRestore();
  });

  component.sortable.reset();
  expect(destroySortableSpy).toHaveBeenCalledTimes(2);

  peer.remove();
  expect(destroyManagerSpy).toHaveBeenCalledTimes(1);
  expect(createSortableSpy).toHaveBeenCalledTimes(4);

  updateComplete.mockRestore();
  update.resolve(true);

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));
  expect(configuredPlugins).toHaveBeenCalledTimes(2);
  expect(createSortableSpy.mock.calls.slice(-2).map(([options]) => options.data.component)).toEqual(
    [component, component],
  );
});

it("destroys and recreates sortables when disabled changes", async () => {
  const { component } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  component.disabled = true;

  await vi.waitFor(() => expect(destroySortableSpy).toHaveBeenCalledTimes(2));
  expect(createSortableSpy).toHaveBeenCalledTimes(2);

  component.disabled = false;

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));
  expect(destroySortableSpy).toHaveBeenCalledTimes(2);
});

it("reacquires the shared manager after its last peer disconnects", async () => {
  const { component } = await mountDragEnabled();
  const { component: peer } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  component.dragEnabled = false;
  component.sortable.reset();

  await vi.waitFor(() => expect(destroySortableSpy).toHaveBeenCalledTimes(2));

  peer.remove();
  expect(destroyManagerSpy).toHaveBeenCalledTimes(1);

  component.dragEnabled = true;
  component.sortable.reset();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));
});

it("keeps managers associated with their original documents when a host is adopted", async () => {
  const { component } = await mountDragEnabled();
  const { component: destinationPeer } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const iframe = document.createElement("iframe");
  document.body.append(iframe);
  onTestFinished(() => iframe.remove());
  const destination = iframe.contentDocument!;

  destination.body.append(destinationPeer.el);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));
  expect(configuredPlugins).toHaveBeenCalledTimes(2);

  destination.body.append(component.el);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(8));
  const managersAfterAdoption = configuredPlugins.mock.calls.length;
  expect.soft(managersAfterAdoption).toBe(2);

  const { component: newSourcePeer } = await mount(
    html`<sortable-test>
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-test>`,
    { dynamicComponents: [Test] },
  );
  mountedComponents.push(newSourcePeer);
  expect(configuredPlugins).toHaveBeenCalledTimes(managersAfterAdoption);
  newSourcePeer.dragEnabled = true;
  await vi.waitFor(() =>
    expect(configuredPlugins).toHaveBeenCalledTimes(managersAfterAdoption + 1),
  );
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(10));
});

it("preserves the replacement manager when an inactive peer disconnects", async () => {
  const { component: inactive } = await mountDragEnabled();
  const { component: peer } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  inactive.dragEnabled = false;
  inactive.sortable.reset();
  await vi.waitFor(() => expect(destroySortableSpy).toHaveBeenCalledTimes(2));

  peer.remove();
  expect(destroyManagerSpy).toHaveBeenCalledTimes(1);

  await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));

  inactive.remove();
  await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(8));

  expect(configuredPlugins).toHaveBeenCalledTimes(2);
  expect(destroyManagerSpy).toHaveBeenCalledTimes(1);
});

it("does not rebuild sortables when nested content changes", async () => {
  const { component } = await mount(
    html`<sortable-slot-test drag-enabled>
      <div id="one">
        <div id="nested"></div>
        <button class="handle"></button>
      </div>
      <div id="two"><button class="handle"></button></div>
    </sortable-slot-test>`,
    { dynamicComponents: [SlotTest] },
  );
  mountedComponents.push(component);

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const nested = page.getBySelector("#nested").element();
  nested.append(nested.ownerDocument.createElement("span"));
  await afterNextFrame();
  await afterNextFrame();

  expect(destroySortableSpy).not.toHaveBeenCalled();
  expect(createSortableSpy).toHaveBeenCalledTimes(2);

  const thirdItem = nested.ownerDocument.createElement("div");
  thirdItem.id = "three";
  component.el.append(thirdItem);

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(5));
  expect(destroySortableSpy).toHaveBeenCalledTimes(2);
});

it("keeps sortable IDs unique when item IDs are reused", async () => {
  const { component } = await mount(
    html`<sortable-slot-test drag-enabled>
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-slot-test>`,
    { dynamicComponents: [SlotTest] },
  );
  mountedComponents.push(component);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  page.getBySelector("#one").element().id = "renamed";
  const thirdItem = component.el.ownerDocument.createElement("div");
  thirdItem.id = "one";
  component.el.append(thirdItem);

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(5));
  const itemIds = createSortableSpy.mock.calls.slice(-3).map(([options]) => options.id);
  expect(new Set(itemIds).size).toBe(3);
});

it("does not notify components whose dragging is disabled", async () => {
  const { component: inactiveComponent } = await mount(Test);
  mountedComponents.push(inactiveComponent);
  const { component: activeComponent } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const sortableOptions = createSortableSpy.mock.calls[0][0];

  dragStartListener({
    operation: {
      source: {
        data: sortableOptions.data,
        initialIndex: sortableOptions.index,
      },
    },
  });

  expect(activeComponent.onGlobalDragStart).toHaveBeenCalledTimes(1);
  expect(inactiveComponent.onGlobalDragStart).not.toHaveBeenCalled();
  expect(activeComponent.onDragStart).toHaveBeenCalledWith(
    expect.objectContaining({ newIndex: null, oldIndex: 0 }),
  );
});

it("uses pointer input without the dnd-kit keyboard sensor", async () => {
  await mountDragEnabled();

  expect(configuredSensors).toHaveBeenCalledTimes(1);
  expect(configuredSensors.mock.calls[0][0]).toHaveLength(1);
  expect(configuredSensors.mock.calls[0][0]).not.toContain(keyboardSensor);
});

it("keeps the accepted copy when a later destination rejects the drop", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: acceptedDestination } = await mountDragEnabled();
  const { component: rejectedDestination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));

  const sourceSortable = getSortableFor(source, "one")!;
  const acceptedTarget = getSortableFor(acceptedDestination, "one")!;
  const rejectedTarget = getSortableFor(rejectedDestination, "one")!;
  for (const target of [acceptedTarget, rejectedTarget]) {
    dropTargets.set(target.options.id, {
      element: target.options.element,
      data: target.options.data,
      sortable: target,
      shape: { containsPoint: () => true },
    });
  }
  source.canPull = () => "clone";
  rejectedDestination.canPut = () => false;
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;

  acceptedDestination.el.style.display = "block";
  acceptedDestination.el.style.inlineSize = "400px";
  rejectedDestination.el.style.display = "block";
  rejectedDestination.el.style.inlineSize = "400px";
  rejectedDestination.el.style.marginInlineStart = "600px";
  const acceptedBounds = acceptedDestination.el.getBoundingClientRect();
  dragOperation.position.current.x = acceptedBounds.left + acceptedBounds.width / 2;
  dragOperation.position.current.y = acceptedBounds.top + acceptedBounds.height / 2;
  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  collisionListener({ collisions: [{ id: acceptedTarget.options.id }] });
  dragOver(sourceSortable, acceptedTarget);
  expect(acceptedDestination.el.querySelector('[data-dnd-placeholder="copy"]')).not.toBeNull();

  const rejectedBounds = rejectedDestination.el.getBoundingClientRect();
  dragOperation.position.current.x = rejectedBounds.left + rejectedBounds.width / 2;
  dragOperation.position.current.y = rejectedBounds.top + rejectedBounds.height / 2;
  collisionListener({ collisions: [{ id: rejectedTarget.options.id }] });

  expect(acceptedDestination.el.querySelector('[data-dnd-placeholder="copy"]')).not.toBeNull();
  dragEndListener({ canceled: false, operation: { source: sourceDraggable, target: undefined } });
  await afterNextFrame();

  expect(item.parentElement).toBe(acceptedDestination.el);
  const sourceClone = Array.from(source.el.children).find(
    (element) => element instanceof HTMLElement && element.localName === "div" && !element.id,
  );
  expect(sourceClone).toBeDefined();
  expect(sourceClone).not.toBe(item);
  expect(acceptedDestination.el.querySelector('[data-dnd-placeholder="copy"]')).toBeNull();
});

it("cancels a move when dnd-kit does not place the item in the accepted destination", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
  expect(item.parentElement).toBe(source.el);

  dragEndListener({
    canceled: false,
    operation: { source: sourceDraggable, target: targetDraggable },
  });
  await afterNextFrame();

  expect(item.parentElement).toBe(source.el);
  expect(source.onDragSort).not.toHaveBeenCalled();
  expect(destination.onDragSort).not.toHaveBeenCalled();
  expect(source.onDragEnd).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ toEl: source.el, oldIndex: 0, newIndex: 0 }),
  );
});

it("does not rebuild slot sortables when copy placeholders change assigned elements", async () => {
  const result = await mount(
    html`<sortable-slot-test drag-enabled>
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-slot-test>`,
    { dynamicComponents: [SlotTest] },
  );
  const { component } = result;
  mountedComponents.push(component);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const placeholder = document.createElement("div");
  placeholder.setAttribute("data-dnd-placeholder", "copy");
  component.el.append(placeholder);
  await afterNextFrame();
  expect(createSortableSpy).toHaveBeenCalledTimes(2);

  placeholder.remove();
  await afterNextFrame();
  expect(createSortableSpy).toHaveBeenCalledTimes(2);
});

it("passes a separate drag detail to each callback", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "two")!;
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  source.onDragSort.mockImplementation((detail) => {
    detail.newIndex = 99;
  });

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOver(sourceSortable, targetSortable);
  dragEndListener({
    canceled: false,
    operation: { source: sourceDraggable, target: targetDraggable },
  });
  await afterNextFrame();

  const sourceSortDetail = source.onDragSort.mock.calls[0][0];
  const destinationSortDetail = destination.onDragSort.mock.calls[0][0];
  const dragEndDetail = source.onDragEnd.mock.calls[0][0];
  expect(sourceSortDetail.newIndex).toBe(99);
  expect(destinationSortDetail.newIndex).toBe(1);
  expect(dragEndDetail.newIndex).toBe(1);
  expect(destinationSortDetail).not.toBe(sourceSortDetail);
  expect(dragEndDetail).not.toBe(sourceSortDetail);
});

it("reuses slot sortables when dnd-kit indices match the reordered items", async () => {
  const { component } = await mount(
    html`<sortable-slot-test drag-enabled>
      <div id="one"><button class="handle"></button></div>
      <div id="two"><button class="handle"></button></div>
    </sortable-slot-test>`,
    { dynamicComponents: [SlotTest] },
  );
  mountedComponents.push(component);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const [one, two] = component.el.children;
  const slot = component.slotRef.value!;
  const sortableFor = (item: Element) =>
    sortableInstances.find((sortable) => sortable.element === item)!;
  const waitForSlotChange = () =>
    new Promise<void>((resolve) =>
      slot.addEventListener("slotchange", () => resolve(), { once: true }),
    );

  let slotChanged = waitForSlotChange();
  one.before(two);
  sortableFor(two).index = 0;
  sortableFor(one).index = 1;
  await slotChanged;
  await afterNextFrame();

  expect(destroySortableSpy).not.toHaveBeenCalled();
  expect(createSortableSpy).toHaveBeenCalledTimes(2);

  slotChanged = waitForSlotChange();
  two.before(one);
  await slotChanged;
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  expect(destroySortableSpy).toHaveBeenCalledTimes(2);
});
