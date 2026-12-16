import { LitElement, property } from "@arcgis/lumina";
import { html } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { mount } from "@arcgis/lumina-compiler/testing";
import { afterEach, beforeEach, expect, it, onTestFinished, vi } from "vitest";
import { page } from "vitest/browser";
import { afterNextFrame } from "../tests/utils/timing";
import { useSortable, type DragDetail, type OrderRequestDetail } from "./useSortable";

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
    index: number;
    initialIndex: number;
    group: unknown;
    data: unknown;
    droppable: { shape: { center: { x: number; y: number } } };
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
    readonly droppable: { shape: { center: { x: number; y: number } } };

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
      this.droppable = { shape: { center: { x: this.index * 100 + 50, y: 50 } } };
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
  sortableOptions: { handleSelector: string; dragSelector?: string } = {
    handleSelector: ".handle",
  };
  sortable: ReturnType<ReturnType<typeof useSortable>> = useSortable<this>(this.sortableOptions)(
    this,
  );

  onGlobalDragStart = vi.fn();
  onGlobalDragEnd = vi.fn();
  onDragEnd = vi.fn();
  onDragMove = vi.fn();
  onDragStart = vi.fn<(detail: DragDetail) => void>();
  onDragBeforeSort = vi.fn<(detail: DragDetail) => Event | void>();
  onDragSort = vi.fn();
  onOrderRequest = vi.fn<(detail: OrderRequestDetail) => void>();
  onSortDestinationChange = vi.fn();
  canPull?: (detail: DragDetail) => boolean | "clone";
  @property() canPut?: (detail: DragDetail) => boolean;
  @property({ type: Boolean }) dragEnabled = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) sortDisabled = false;
  @property() sortMode: "automatic" | "manual" = "automatic";
  @property() group?: string;
  @property() layout: "horizontal" | "vertical" | "grid" = "vertical";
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

const mountDragEnabled = async (layout: "horizontal" | "vertical" | "grid" = "vertical") => {
  const result = await mount(
    html`<sortable-test drag-enabled group="test-group" layout=${layout}>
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

it("commits menu transactions between before-order and order-change callbacks", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  const dragEl = page.elementLocator(source.el).getBySelector("#two").element() as HTMLElement;
  const detail = { fromEl: source.el, toEl: destination.el, dragEl, oldIndex: 1, newIndex: 0 };
  const calls: string[] = [];
  source.onDragBeforeSort.mockImplementation(() => {
    calls.push("source-before");
  });
  destination.onDragBeforeSort.mockImplementation(() => {
    calls.push("destination-before");
  });
  source.onDragSort.mockImplementation(() => {
    expect(dragEl.parentElement).toBe(destination.el);
    calls.push("source-sort");
  });
  destination.onDragSort.mockImplementation(() => calls.push("destination-sort"));

  expect(
    source.sortable.requestOrderChange({
      detail,
      operation: "move",
      apply: () => {
        calls.push("apply");
        destination.el.prepend(dragEl);
      },
    }),
  ).toBe(true);

  expect(calls).toEqual([
    "source-before",
    "destination-before",
    "apply",
    "source-sort",
    "destination-sort",
  ]);
});

it("rejects menu transactions vetoed by the destination", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  const dragEl = page.elementLocator(source.el).getBySelector("#two").element() as HTMLElement;
  const veto = new Event("before-order", { cancelable: true });
  veto.preventDefault();
  destination.onDragBeforeSort.mockReturnValue(veto);
  const apply = vi.fn();
  const onAccepted = vi.fn();

  expect(
    source.sortable.requestOrderChange({
      detail: { fromEl: source.el, toEl: destination.el, dragEl, oldIndex: 1, newIndex: 0 },
      operation: "move",
      apply,
      onAccepted,
    }),
  ).toBe(false);

  expect(apply).not.toHaveBeenCalled();
  expect(onAccepted).not.toHaveBeenCalled();
  expect(source.onDragSort).not.toHaveBeenCalled();
  expect(destination.onDragSort).not.toHaveBeenCalled();
  expect(dragEl.parentElement).toBe(source.el);
});

it("requests manual menu clones on the source without applying DOM changes", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  source.sortMode = "manual";
  destination.sortMode = "manual";
  const canPull = vi.fn<NonNullable<Test["canPull"]>>(() => "clone");
  source.canPull = canPull;
  const dragEl = page.elementLocator(source.el).getBySelector("#two").element() as HTMLElement;
  const detail = { fromEl: source.el, toEl: destination.el, dragEl, oldIndex: 1, newIndex: 0 };
  const apply = vi.fn();

  expect(source.sortable.requestOrderChange({ detail, operation: "clone", apply })).toBe(true);

  expect(canPull.mock.contexts).toEqual([source.el]);
  expect(source.onOrderRequest).toHaveBeenCalledExactlyOnceWith({ ...detail, operation: "clone" });
  expect(destination.onOrderRequest).not.toHaveBeenCalled();
  expect(source.onDragSort).not.toHaveBeenCalled();
  expect(destination.onDragSort).not.toHaveBeenCalled();
  expect(apply).not.toHaveBeenCalled();
  expect(dragEl.parentElement).toBe(source.el);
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

it("does not create sortables when dragEnabled is false", async () => {
  const { component } = await mount(Test);
  mountedComponents.push(component);

  expect(createSortableSpy).not.toHaveBeenCalled();
});

it("uses pointer input without the dnd-kit keyboard sensor", async () => {
  await mountDragEnabled();

  expect(configuredSensors).toHaveBeenCalledTimes(1);
  expect(configuredSensors.mock.calls[0][0]).toHaveLength(1);
  expect(configuredSensors.mock.calls[0][0]).not.toContain(keyboardSensor);
});

it("disables dnd-kit drop animation and accessibility attributes", async () => {
  await mountDragEnabled();

  expect(configuredPlugins).toHaveBeenCalledTimes(1);
  expect(configureFeedbackPlugin).toHaveBeenCalledWith({
    dropAnimation: null,
    feedback: expect.any(Function),
  });
  expect(configuredPlugins.mock.calls[0][0]).toContain(
    configureFeedbackPlugin.mock.results[0].value,
  );
  expect(configuredPlugins.mock.calls[0][0]).toContain(otherManagerPlugin);
  expect(configuredPlugins.mock.calls[0][0]).not.toContain(accessibilityPlugin);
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

it("ignores live self-targets when the cached collision points to another item", async () => {
  const { component } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));
  component.sortMode = "manual";
  const draggedItem = page.elementLocator(component.el).getBySelector("#one").element();
  const bounds = draggedItem.getBoundingClientRect();
  dragOperation.position.current.x = bounds.x + bounds.width / 2;
  dragOperation.position.current.y = bounds.y + bounds.height / 4;
  const sourceSortable = getSortableFor(component, "one")!;
  const targetSortable = getSortableFor(component, "two")!;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;

  dragOverListener({
    operation: {
      source: { data: sourceSortable.data, sortable: sourceSortable, initialIndex: 0 },
      target: { data: targetSortable.data, sortable: targetSortable },
    },
    preventDefault: vi.fn(),
  });

  expect(component.onDragMove).not.toHaveBeenCalled();
});

it("uses the live source index for manual drop indicators", async () => {
  const { component } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));
  component.sortMode = "manual";
  const items = page.elementLocator(component.el);
  const draggedItem = items.getBySelector("#two").element();
  const target = items.getBySelector("#one");
  component.el.prepend(draggedItem);
  const getItems = vi.spyOn(component.el, "children", "get");
  onTestFinished(() => getItems.mockRestore());
  const draggedBoundsSpy = vi
    .spyOn(draggedItem, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(0, 0, 100, 40));
  onTestFinished(() => draggedBoundsSpy.mockRestore());
  const targetBoundsSpy = vi
    .spyOn(target.element(), "getBoundingClientRect")
    .mockReturnValue(new DOMRect(0, 40, 100, 40));
  onTestFinished(() => targetBoundsSpy.mockRestore());
  const bounds = target.element().getBoundingClientRect();
  const sourceSortable = getSortableFor(component, "two")!;
  const targetSortable = getSortableFor(component, "one")!;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const event = {
    operation: {
      source: { data: sourceSortable.data, sortable: sourceSortable, initialIndex: 1 },
      target: { data: targetSortable.data, sortable: targetSortable },
    },
    preventDefault: vi.fn(),
  };
  dragOperation.position.current.x = bounds.x + bounds.width / 2;
  dragOperation.position.current.y = bounds.y + (bounds.height * 3) / 4;

  dragOverListener(event);
  await expect.element(target).toHaveAttribute("data-calcite-sort-position", "after");

  const observer = new MutationObserver(() => {});
  observer.observe(target.element(), { attributes: true });
  observer.observe(component.el, { childList: true });
  onTestFinished(() => observer.disconnect());
  getItems.mockClear();
  targetBoundsSpy.mockClear();
  dragOverListener(event);
  expect(getItems).toHaveBeenCalledTimes(1);
  expect(targetBoundsSpy).toHaveBeenCalledTimes(1);
  expect(observer.takeRecords()).toEqual([]);

  draggedBoundsSpy.mockReturnValue(new DOMRect(0, 0, 100, 48));
  dragOverListener(event);
  const resizeMutations = observer.takeRecords();
  expect(
    target.element().style.getPropertyValue("--calcite-internal-sortable-placeholder-height"),
  ).toBe("48px");
  await expect.element(target).toHaveAttribute("data-calcite-sort-position", "after");
  expect(resizeMutations.filter((mutation) => mutation.type === "childList")).toEqual([]);

  dragOperation.position.current.y = bounds.y + bounds.height / 4;
  dragOverListener(event);
  await expect.element(target).not.toHaveAttribute("data-calcite-sort-position");
});

it("reuses manual acceptance indices across candidates and refreshes them after mutations", async () => {
  const { component: source } = await mountDragEnabled();
  source.sortMode = "manual";
  const { component: target } = await mount(
    html`<sortable-test drag-enabled group="test-group" sort-mode="manual">
      ${Array.from(
        { length: 200 },
        (_, index) => html`<div id=${`target-${index}`}><button class="handle"></button></div>`,
      )}
    </sortable-test>`,
    { dynamicComponents: [Test] },
  );
  mountedComponents.push(target);
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(202));
  const getItems = vi.spyOn(target.el, "children", "get");
  onTestFinished(() => getItems.mockRestore());
  const canPut = vi.fn<(detail: DragDetail) => boolean>(() => true);
  target.canPut = canPut;
  const sourceSortable = getSortableFor(source, "one")!;
  const candidates = sortableInstances.slice(2);

  for (const candidate of candidates) {
    const accept = candidate.options.accept as (draggable: { data: unknown }) => boolean;
    expect(accept({ data: sourceSortable.data })).toBe(true);
  }

  expect(getItems).toHaveBeenCalledTimes(1);
  expect(canPut.mock.calls.map(([detail]) => detail.newIndex)).toEqual(
    Array.from({ length: 200 }, (_, index) => index),
  );

  const lastItem = page.elementLocator(target.el).getBySelector("#target-199").element();
  target.el.prepend(lastItem);
  const acceptLast = candidates[199].options.accept as (draggable: { data: unknown }) => boolean;
  expect(acceptLast({ data: sourceSortable.data })).toBe(true);
  expect(target.canPut).toHaveBeenLastCalledWith(expect.objectContaining({ newIndex: 0 }));
  expect(getItems).toHaveBeenCalledTimes(2);
});

it("refreshes manual acceptance indices after selector membership changes", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: target } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));
  source.sortMode = "manual";
  target.sortMode = "manual";
  target.sortableOptions.dragSelector = ".included";
  const targetItems = page.elementLocator(target.el);
  const first = targetItems.getBySelector("#one").element();
  const second = targetItems.getBySelector("#two").element();
  first.classList.add("included");
  second.classList.add("included");
  target.canPut = vi.fn(() => true);
  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(target, "two")!;
  const accept = targetSortable.options.accept as (draggable: { data: unknown }) => boolean;

  expect(accept({ data: sourceSortable.data })).toBe(true);
  expect(target.canPut).toHaveBeenLastCalledWith(expect.objectContaining({ newIndex: 1 }));

  first.classList.remove("included");
  expect(accept({ data: sourceSortable.data })).toBe(true);
  expect(target.canPut).toHaveBeenLastCalledWith(expect.objectContaining({ newIndex: 0 }));
});

it("refreshes manual acceptance indices when a reset is queued during a drag", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: target } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));
  source.sortMode = "manual";
  target.sortMode = "manual";
  const targetItems = page.elementLocator(target.el);
  const first = targetItems.getBySelector("#one").element() as HTMLDivElement;
  target.canPut = vi.fn(() => true);
  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(target, "two")!;
  const accept = targetSortable.options.accept as (draggable: { data: unknown }) => boolean;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  dragStartListener({ operation: { source: { data: sourceSortable.data, initialIndex: 0 } } });

  expect(accept({ data: sourceSortable.data })).toBe(true);
  expect(target.canPut).toHaveBeenLastCalledWith(expect.objectContaining({ newIndex: 1 }));

  first.remove();
  target.sortable.reset();
  expect(accept({ data: sourceSortable.data })).toBe(true);
  expect(target.canPut).toHaveBeenLastCalledWith(expect.objectContaining({ newIndex: 0 }));
  expect(createSortableSpy).toHaveBeenCalledTimes(4);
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

it.each([
  { layout: "horizontal", direction: "ltr", position: { x: 100, y: 50 } },
  { layout: "horizontal", direction: "rtl", position: { x: 0, y: 50 } },
  { layout: "vertical", direction: "ltr", position: { x: 50, y: 100 } },
  { layout: "grid", direction: "ltr", position: { x: 100, y: 60 } },
] as const)(
  "uses the $layout destination axis ($direction)",
  async ({ layout, direction, position }) => {
    const source = await mountDragEnabled();
    const target = await mountDragEnabled(layout);
    target.component.el.dir = direction;
    target.component.canPut = vi.fn(() => true);

    await vi.waitFor(() => expect(sortableInstances).toHaveLength(4));

    const sourceSortable = getSortableFor(source.component, "one")!;
    const targetSortable = getSortableFor(target.component, "one")!;
    dragOperation.position.current.x = position.x;
    dragOperation.position.current.y = position.y;
    dragOperation.source = { ...sourceSortable, sortable: sourceSortable };

    const collide = monitorListeners.get("collision") as (event: {
      collisions: { id: unknown }[];
    }) => void;
    const collisions = [{ id: targetSortable.options.id }];
    collide({ collisions });
    expect(collisions).toHaveLength(1);
    expect(target.component.canPut).toHaveBeenCalledWith(expect.objectContaining({ newIndex: 1 }));
  },
);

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

it.each(["horizontal", "vertical"] as const)(
  "preserves optimistic sorting for %s layout without keyboard sorting",
  async (layout) => {
    await mountDragEnabled(layout);

    await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

    const sortableOptions = createSortableSpy.mock.calls[0][0] as Record<string, unknown>;
    const getPlugins = sortableOptions.plugins as (plugins: unknown[]) => unknown[];
    const additionalPlugin = vi.fn();

    expect(getPlugins([keyboardPlugin, optimisticSortingPlugin, additionalPlugin])).toEqual([
      optimisticSortingPlugin,
      additionalPlugin,
    ]);
  },
);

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
    expect.objectContaining({ newIndex: undefined, oldIndex: 0 }),
  );
});

it("does not refresh peer menus for transfer-policy changes on an ungrouped component", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  destination.group = undefined;
  await vi.waitFor(() => expect(source.onSortDestinationChange).toHaveBeenCalledOnce());
  source.onSortDestinationChange.mockClear();

  destination.canPut = () => true;
  await destination.updateComplete;

  expect(source.onSortDestinationChange).not.toHaveBeenCalled();
});

it("queues a reset while a drag is active and flushes it after the drag ends", async () => {
  const { component } = await mountDragEnabled();

  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));

  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const sortableOptions = createSortableSpy.mock.calls[0][0];

  dragStartListener({
    operation: {
      source: {
        data: sortableOptions.data,
        initialIndex: sortableOptions.index,
      },
    },
  });

  component.sortable.reset();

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

it("restores an automatic reorder when the mode changes after release but before finalization", async () => {
  const { component } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(2));
  const originalItems = Array.from(component.el.children);
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;

  dragStartListener({ operation: { source: getSortableFor(component, "one") } });
  component.el.append(originalItems[0]);
  expect(Array.from(component.el.children)).toEqual([originalItems[1], originalItems[0]]);
  const bounds = component.el.getBoundingClientRect();
  dragOperation.position.current.x = bounds.left;
  dragOperation.position.current.y = bounds.top;
  dragEndListener({ canceled: false, operation: { target: getSortableFor(component, "two") } });
  expect(component.onDragEnd).not.toHaveBeenCalled();
  component.sortMode = "manual";

  await vi.waitFor(() => expect(component.onDragEnd).toHaveBeenCalledTimes(1));
  expect(Array.from(component.el.children)).toEqual(originalItems);
  expect(component.onDragSort).not.toHaveBeenCalled();
  expect(component.onOrderRequest).not.toHaveBeenCalled();
  expect(component.onDragEnd).toHaveBeenCalledWith({
    fromEl: component.el,
    toEl: component.el,
    dragEl: originalItems[0],
    oldIndex: 0,
    newIndex: 0,
  });
});

it("flushes queued resets and restores the item when a transfer policy throws", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const frameCompletion = Promise.withResolvers<void>();
  const error = new Error("canPut failed");
  const canPut = vi.fn(() => {
    throw error;
  });

  dragStartListener({ operation: { source: sourceDraggable } });
  source.sortable.reset();
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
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

it("rechecks the transfer policy after drag end is scheduled", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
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
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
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
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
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
  expect(canPut).toHaveBeenCalledTimes(2);
  expect(item.parentElement).toBe(source.el);
});

it("updates the accepted operation when a clone becomes a move at the same index", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
  dropTargets.set(targetSortable.options.id, {
    element: targetSortable.options.element,
    data: targetSortable.options.data,
    sortable: targetSortable,
    shape: { containsPoint: () => true },
  });
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = {
    ...targetSortable,
    sortable: targetSortable,
    shape: { containsPoint: () => true },
  };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const dragMoveListener = monitorListeners.get("dragmove") as (event: unknown) => void;
  let pullOperation: boolean | "clone" = "clone";
  source.canPull = () => pullOperation;
  destination.el.style.display = "block";
  destination.el.style.inlineSize = "400px";
  const targetBounds = destination.el.getBoundingClientRect();
  dragOperation.position.current.x = targetBounds.left + targetBounds.width / 2;
  dragOperation.position.current.y = targetBounds.top + targetBounds.height / 2;

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
  expect(item.parentElement).toBe(source.el);
  expect(destination.el.querySelector('[data-dnd-placeholder="copy"]')).not.toBeNull();

  pullOperation = true;
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
  expect(item.parentElement).toBe(destination.el);
  const dragMoveCalls = source.onDragMove.mock.calls.length;
  dragMoveListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    to: dragOperation.position.current,
  });

  expect(source.onDragMove).toHaveBeenCalledTimes(dragMoveCalls);
});

it("does not restore a copy placeholder after moving to a rejected destination", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: acceptedDestination } = await mountDragEnabled();
  const { component: rejectedDestination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(6));

  const sourceSortable = getSortableFor(source, "one")!;
  const acceptedTarget = getSortableFor(acceptedDestination, "one")!;
  const rejectedTarget = getSortableFor(rejectedDestination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
  dropTargets.set(acceptedTarget.options.id, {
    element: acceptedTarget.options.element,
    data: acceptedTarget.options.data,
    sortable: acceptedTarget,
    shape: { containsPoint: () => true },
  });
  dropTargets.set(rejectedTarget.options.id, {
    element: rejectedTarget.options.element,
    data: rejectedTarget.options.data,
    sortable: rejectedTarget,
    shape: { containsPoint: () => true },
  });
  source.canPull = () => "clone";
  rejectedDestination.canPut = () => false;
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const acceptedDraggable = { ...acceptedTarget, sortable: acceptedTarget };
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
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
  dragOverListener({
    operation: { source: sourceDraggable, target: acceptedDraggable },
    preventDefault: vi.fn(),
  });
  expect(acceptedDestination.el.querySelector('[data-dnd-placeholder="copy"]')).not.toBeNull();

  const rejectedBounds = rejectedDestination.el.getBoundingClientRect();
  dragOperation.position.current.x = rejectedBounds.left + rejectedBounds.width / 2;
  dragOperation.position.current.y = rejectedBounds.top + rejectedBounds.height / 2;
  collisionListener({ collisions: [{ id: rejectedTarget.options.id }] });

  expect(acceptedDestination.el.querySelector('[data-dnd-placeholder="copy"]')).toBeNull();
  dragEndListener({ canceled: true, operation: { source: sourceDraggable, target: undefined } });
  await afterNextFrame();
});

it("rechecks the transfer policy when the candidate index changes during a drag", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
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
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const policyIndexes: Array<number | undefined> = [];
  destination.canPut = ({ newIndex }) => {
    policyIndexes.push(newIndex);
    return newIndex === 0;
  };

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
  expect(item.parentElement).toBe(destination.el);

  const insertedItem = document.createElement("div");
  destination.el.querySelector<HTMLElement>("#one")!.before(insertedItem);
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });

  expect(policyIndexes).toContain(1);
  expect(item.parentElement).toBe(destination.el);
  dragEndListener({ canceled: true, operation: { source: sourceDraggable, target: undefined } });
  await afterNextFrame();
});

it("uses the current destination order before provisionally moving the dragged item", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
  dropTargets.set(targetSortable.options.id, {
    element: targetSortable.options.element,
    data: targetSortable.options.data,
    sortable: targetSortable,
    shape: { containsPoint: () => true },
  });
  const sourceDraggable = { ...sourceSortable, sortable: sourceSortable };
  const targetDraggable = { ...targetSortable, sortable: targetSortable };
  const item = source.el.querySelector<HTMLElement>("#one")!;
  const targetItem = destination.el.querySelector<HTMLElement>("#one")!;
  const policyIndexes: Array<number | undefined> = [];
  destination.canPut = ({ newIndex }) => {
    policyIndexes.push(newIndex);
    return newIndex === 1;
  };
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const collisionListener = monitorListeners.get("collision") as (event: {
    collisions: { id: unknown }[];
  }) => void;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;
  const insertedItem = document.createElement("div");

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOperation.source = sourceDraggable;
  targetItem.before(insertedItem);
  collisionListener({ collisions: [{ id: targetSortable.options.id }] });
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });

  expect(policyIndexes).toContain(1);
  expect(item.parentElement).toBe(destination.el);
  dragEndListener({ canceled: true, operation: { source: sourceDraggable, target: undefined } });
  await afterNextFrame();
});

it("does not temporarily move a drop when no transfer policy is configured", async () => {
  const { component: source } = await mountDragEnabled();
  const { component: destination } = await mountDragEnabled();
  await vi.waitFor(() => expect(createSortableSpy).toHaveBeenCalledTimes(4));

  const sourceSortable = getSortableFor(source, "one")!;
  const targetSortable = getSortableFor(destination, "one")!;
  Object.assign(sourceSortable, { refreshShape: vi.fn() });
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
  const targetCenter = {
    x: targetBounds.left + targetBounds.width / 2,
    y: targetBounds.top + targetBounds.height / 2,
  };
  Object.assign(targetSortable.droppable.shape, { center: targetCenter });
  dragOperation.position.current.x = targetCenter.x;
  dragOperation.position.current.y = targetCenter.y;
  const dragStartListener = monitorListeners.get("dragstart") as (event: unknown) => void;
  const dragOverListener = monitorListeners.get("dragover") as (event: unknown) => void;
  const dragEndListener = monitorListeners.get("dragend") as (event: unknown) => void;

  dragStartListener({ operation: { source: sourceDraggable } });
  dragOverListener({
    operation: { source: sourceDraggable, target: targetDraggable },
    preventDefault: vi.fn(),
  });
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
