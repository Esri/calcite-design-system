import { LitElement, property } from "@arcgis/lumina";
import { html } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { mount } from "@arcgis/lumina-compiler/testing";
import { expect, it, onTestFinished, vi } from "vitest";
import { page } from "vitest/browser";
import { dragAndDrop } from "../tests/utils/interactions";
import { commands } from "../tests/utils/commands";
import { useSortable, type DragDetail } from "./useSortable";

class SortableTest extends LitElement {
  static tagName = "sortable-test";

  slotRef = createRef<HTMLSlotElement>();
  sortable: ReturnType<ReturnType<typeof useSortable>> = useSortable<this>({
    handleSelector: ".handle",
    slotRef: this.slotRef,
  })(this);

  onDragEnd = vi.fn<(detail: DragDetail) => void>((detail) => {
    this.el.dispatchEvent(new CustomEvent("test-drag-end", { detail }));
  });
  onDragStart = vi.fn<(detail: DragDetail) => void>();
  onDragSort = vi.fn<(detail: DragDetail) => void>((detail) => {
    this.el.dispatchEvent(new CustomEvent("test-drag-sort", { detail }));
  });

  @property({ type: Boolean }) dragEnabled = false;
  @property({ type: Boolean }) disabled = false;
  @property() group?: string;
  @property() canPull?: (detail: DragDetail) => boolean | "clone";
  @property() canPut?: (detail: DragDetail) => boolean;

  render() {
    return html`<slot ${ref(this.slotRef)}></slot>`;
  }
}

class BlockSortableTest extends LitElement {
  static tagName = "block-sortable-test";

  sortable = useSortable<this>({ dragSelector: ".block-item", handleSelector: ".handle" })(this);

  onDragEnd = vi.fn<(detail: DragDetail) => void>((detail) => {
    this.el.dispatchEvent(new CustomEvent("test-drag-end", { detail }));
  });
  onDragStart = vi.fn<(detail: DragDetail) => void>();
  onDragSort = vi.fn<(detail: DragDetail) => void>();

  @property({ type: Boolean }) dragEnabled = false;
  @property({ type: Boolean }) disabled = false;
  @property() group?: string;

  render() {
    return html`<slot></slot>`;
  }
}

class ListSortableTest extends LitElement {
  static tagName = "list-sortable-test";

  sortable = useSortable<this>({ dragSelector: ".list-item", handleSelector: ".handle" })(this);

  onDragEnd = vi.fn<(detail: DragDetail) => void>();
  onDragStart = vi.fn<(detail: DragDetail) => void>();
  onDragSort = vi.fn<(detail: DragDetail) => void>();

  @property({ type: Boolean }) dragEnabled = false;
  @property({ type: Boolean }) disabled = false;
  @property() group?: string;

  render() {
    return html`<slot></slot>`;
  }
}

it("uses the real dnd-kit pointer sensor to drag through the configured handle", async () => {
  const { component } = await mount(
    html`<sortable-test drag-enabled group="test-group" style="display: block; width: 200px">
      <div id="one" style="width: 200px; height: 48px">
        <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
      </div>
      <div id="two" style="width: 200px; height: 48px">
        <button class="handle" style="display: block; width: 100%; height: 100%">Two</button>
      </div>
    </sortable-test>`,
    { dynamicComponents: [SortableTest] },
  );

  const firstItem = page.getBySelector("#one");
  const handle = firstItem.getBySelector(".handle");
  const target = page.getBySelector("#two");

  await dragAndDrop(handle.element(), target.element(), "bottom");
  await vi.waitFor(() => expect(component.onDragEnd).toHaveBeenCalledOnce());

  expect(component.onDragStart).toHaveBeenCalledOnce();
  expect(component.onDragSort).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      dragEl: firstItem.element(),
      fromEl: component.el,
      newIndex: 1,
      oldIndex: 0,
      toEl: component.el,
    }),
  );
  expect(component.onDragEnd).toHaveBeenCalledWith(
    expect.objectContaining({
      dragEl: firstItem.element(),
      fromEl: component.el,
      oldIndex: 0,
      toEl: component.el,
    }),
  );
});

it.each(["move", "clone"] as const)(
  "commits an off-center %s at the previewed destination index",
  async (operation) => {
    await mount(
      html`<div style="display: flex; gap: 40px; padding: 20px">
        <sortable-test
          id="source"
          drag-enabled
          group="transfer"
          style="width: 200px"
          .canPull=${() => (operation === "clone" ? "clone" : true)}
        >
          <div id="tall" style="height: 160px"><button class="handle">Move</button></div>
        </sortable-test>
        <sortable-test id="destination" drag-enabled group="transfer" style="width: 200px">
          <div id="target" style="height: 48px">Target</div>
        </sortable-test>
      </div>`,
      { dynamicComponents: [SortableTest] },
    );
    const item = page.getBySelector("#tall").element();
    const target = page.getBySelector("#target").element();
    const destination = page.getBySelector("#destination");
    const destinationItems = destination.getBySelector(":scope > div:not([data-dnd-placeholder])");
    const ended = vi.fn();
    page.getBySelector("#source").element().addEventListener("test-drag-end", ended);
    onTestFinished(() => commands.mouseUp());
    await dragAndDrop(page.getByRole("button", { name: "Move" }).element(), target, "top", {
      moveSteps: 3,
      skipPointerUp: true,
    });
    const previewOrder = destinationItems.elements();
    expect(previewOrder).toContain(item);
    await commands.mouseUp();
    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
    expect(destinationItems.elements()).toEqual(previewOrder);
    expect(ended).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({
          newIndex: previewOrder.indexOf(item),
          toEl: destination.element(),
        }),
      }),
    );
  },
);

it.each([true, false])("reports a policy DOM move when canPut returns %s", async (accepted) => {
  let moved = false;
  const canPut = vi.fn(({ dragEl }: DragDetail) => {
    if (!moved) {
      moved = true;
      page.getBySelector("#alternate").element().append(dragEl);
    }

    return accepted;
  });
  await mount(
    html`<div>
      <sortable-test
        id="source"
        drag-enabled
        group="test-group"
        style="display: block; width: 200px"
      >
        <div id="one" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-test>
      <sortable-test
        id="destination"
        drag-enabled
        group="test-group"
        .canPut=${canPut}
        style="display: block; width: 200px"
      >
        <div id="two" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">Two</button>
        </div>
      </sortable-test>
      <sortable-test
        id="alternate"
        drag-enabled
        group="alternate-group"
        style="display: block; width: 200px"
      >
        <div id="three" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">Three</button>
        </div>
      </sortable-test>
    </div>`,
    { dynamicComponents: [SortableTest] },
  );
  const source = page.getBySelector("#source").element();
  const destination = page.getBySelector("#destination").element();
  const alternate = page.getBySelector("#alternate").element();
  const item = page.getBySelector("#one").element();
  const sourceSorted = vi.fn();
  const destinationSorted = vi.fn();
  const alternateSorted = vi.fn();
  const ended = vi.fn();
  source.addEventListener("test-drag-sort", sourceSorted);
  destination.addEventListener("test-drag-sort", destinationSorted);
  alternate.addEventListener("test-drag-sort", alternateSorted);
  source.addEventListener("test-drag-end", ended);
  onTestFinished(() => commands.mouseUp());

  await dragAndDrop(
    page.getBySelector("#one .handle").element(),
    page.getBySelector("#two").element(),
    "bottom",
    { skipPointerUp: true },
  );
  expect(moved).toBe(true);
  await commands.mouseUp();
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

  const expectedDestination = accepted ? destination : alternate;
  expect(item.parentElement).toBe(expectedDestination);
  expect(sourceSorted).toHaveBeenCalledOnce();
  expect(destinationSorted).toHaveBeenCalledTimes(accepted ? 1 : 0);
  expect(alternateSorted).toHaveBeenCalledTimes(accepted ? 0 : 1);
  expect(ended).toHaveBeenCalledWith(
    expect.objectContaining({
      detail: expect.objectContaining({
        fromEl: source,
        toEl: expectedDestination,
        dragEl: item,
        oldIndex: 0,
        newIndex: 1,
      }),
    }),
  );
});

it("does not commit a drop when the source is removed during drag", async () => {
  await mount(
    html`<div>
      <sortable-test
        id="source"
        drag-enabled
        group="test-group"
        style="display: block; width: 200px"
      >
        <div id="one" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-test>
      <sortable-test
        id="destination"
        drag-enabled
        group="test-group"
        style="display: block; width: 200px"
      >
        <div id="two" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">Two</button>
        </div>
      </sortable-test>
    </div>`,
    { dynamicComponents: [SortableTest] },
  );
  const source = page.getBySelector("#source").element();
  const destination = page.getBySelector("#destination").element();
  const item = page.getBySelector("#one").element();
  const sorted = vi.fn();
  const ended = vi.fn();
  source.addEventListener("test-drag-sort", sorted);
  source.addEventListener("test-drag-end", ended);
  onTestFinished(() => commands.mouseUp());

  await dragAndDrop(
    page.getBySelector("#one .handle").element(),
    page.getBySelector("#two").element(),
    "bottom",
    { skipPointerUp: true },
  );
  expect(item.parentElement).toBe(destination);
  source.remove();
  await commands.mouseUp();
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

  expect(source.isConnected).toBe(false);
  expect(item.parentElement).toBe(source);
  expect(sorted).not.toHaveBeenCalled();
});

it("rejects transfers to a component that does not accept the dragged item type", async () => {
  await mount(
    html`<div>
      <block-sortable-test
        id="source"
        drag-enabled
        group="shared"
        style="display: block; width: 200px; height: 60px"
      >
        <div id="item" class="block-item" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">Block</button>
        </div>
      </block-sortable-test>
      <list-sortable-test
        id="destination"
        drag-enabled
        group="shared"
        style="display: block; width: 200px; height: 60px"
      >
        <div id="target" class="list-item" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">
            List item
          </button>
        </div>
      </list-sortable-test>
    </div>`,
    { dynamicComponents: [BlockSortableTest, ListSortableTest] },
  );
  const source = page.getBySelector("#source").element();
  const item = page.getBySelector("#item").element();
  const onDragEnd = vi.fn();
  source.addEventListener("test-drag-end", onDragEnd);

  await dragAndDrop(
    page.getBySelector("#item .handle").element(),
    page.getBySelector("#target").element(),
  );
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(item.parentElement).toBe(source);
});

it.each([
  { padding: "top", index: 0 },
  { padding: "bottom", index: 2 },
] as const)(
  "inserts at index $index when dropped in the $padding padding",
  async ({ padding, index }) => {
    const { el: source } = await mount<SortableTest>(
      html`<div style="display: flex; align-items: start; gap: 30px">
        <sortable-test drag-enabled group="test-group" style="display: block; width: 200px">
          <div id="dragged" style="height: 48px"><button class="handle">Dragged</button></div>
        </sortable-test>
        <sortable-test
          id="destination"
          drag-enabled
          group="test-group"
          style="display: block; width: 200px; padding-block: 96px"
        >
          <div style="height: 48px">First</div>
          <div style="height: 48px">Last</div>
        </sortable-test>
      </div>`,
      { dynamicComponents: [SortableTest] },
    );
    const destination = page.getBySelector("#destination");
    const dragged = page.getBySelector("#dragged");
    const ended = vi.fn();
    source.addEventListener("test-drag-end", ended);
    onTestFinished(() => commands.mouseUp());

    await dragAndDrop(dragged.getBySelector(".handle").element(), destination.element(), padding);
    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

    expect(destination.getBySelector(":scope > div").elements()[index]).toBe(dragged.element());
  },
);
