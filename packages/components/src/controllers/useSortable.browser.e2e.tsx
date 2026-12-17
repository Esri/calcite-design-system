import { LitElement, property } from "@arcgis/lumina";
import { html } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { mount } from "@arcgis/lumina-compiler/testing";
import { expect, it, onTestFinished, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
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
  @property() slotName = "";
  @property() canPull?: (detail: DragDetail) => boolean | "clone";
  @property() canPut?: (detail: DragDetail) => boolean;

  render() {
    return html`<slot name=${this.slotName} ${ref(this.slotRef)}></slot>`;
  }
}

class SortableWrapper extends LitElement {
  static tagName = "sortable-wrapper";

  @property() canPut?: (detail: DragDetail) => boolean;
  @property() slotName?: string;

  render() {
    return html`<sortable-test
      drag-enabled
      group="test-group"
      .canPut=${this.canPut}
      style="display: block; width: 200px; min-height: 60px"
      ><slot name=${this.slotName ?? ""}></slot
    ></sortable-test>`;
  }
}

class SortableFrame extends LitElement {
  static tagName = "sortable-frame";

  @property() canPull?: (detail: DragDetail) => boolean | "clone";

  render() {
    return html`<sortable-test
      drag-enabled
      group="test-group"
      .canPull=${this.canPull}
      style="display: block; width: 200px; min-height: 60px"
    >
      <slot name="primary"></slot>
      <slot name="secondary"></slot>
    </sortable-test>`;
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
  expect(handle.element().getBoundingClientRect().width).toBeGreaterThan(0);
  expect(handle.element().getBoundingClientRect().height).toBeGreaterThan(0);
  expect(target.element().getBoundingClientRect().width).toBeGreaterThan(0);
  expect(target.element().getBoundingClientRect().height).toBeGreaterThan(0);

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

it("reports a completed reorder of forwarded slot items", async () => {
  const { el } = await mount(
    html`<sortable-wrapper>
      <div id="one" style="width: 200px; height: 48px">
        <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
      </div>
      <div id="two" style="width: 200px; height: 48px">
        <button class="handle" style="display: block; width: 100%; height: 100%">Two</button>
      </div>
    </sortable-wrapper>`,
    { dynamicComponents: [SortableTest, SortableWrapper] },
  );
  const sortable = page.getBySelector("sortable-test").element();
  const firstItem = page.getBySelector("#one").element();
  const target = page.getBySelector("#two").element();
  const onDragSort = vi.fn();
  const onDragEnd = vi.fn();
  sortable.addEventListener("test-drag-sort", onDragSort);
  sortable.addEventListener("test-drag-end", onDragEnd);

  await dragAndDrop(page.getBySelector("#one .handle").element(), target, "bottom");
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(Array.from(el.children)).toEqual([target, firstItem]);
  const detail = { dragEl: firstItem, fromEl: sortable, toEl: sortable, oldIndex: 0, newIndex: 1 };
  expect(onDragSort).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail }));
  expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail }));
});

it("restores a canceled reorder of forwarded slot items", async () => {
  const { el } = await mount(
    html`<sortable-wrapper>
      <div id="one" style="width: 200px; height: 48px">
        <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
      </div>
      <div id="two" style="width: 200px; height: 48px">
        <button class="handle" style="display: block; width: 100%; height: 100%">Two</button>
      </div>
    </sortable-wrapper>`,
    { dynamicComponents: [SortableTest, SortableWrapper] },
  );
  const sortable = page.getBySelector("sortable-test").element();
  const firstItem = page.getBySelector("#one").element();
  const target = page.getBySelector("#two").element();
  const onDragSort = vi.fn();
  const onDragEnd = vi.fn();
  sortable.addEventListener("test-drag-sort", onDragSort);
  sortable.addEventListener("test-drag-end", onDragEnd);
  onTestFinished(() => commands.mouseUp());

  await dragAndDrop(page.getBySelector("#one .handle").element(), target, "bottom", {
    skipPointerUp: true,
  });
  await vi.waitFor(() =>
    expect(
      Array.from(el.children).filter((item) => !item.hasAttribute("data-dnd-placeholder")),
    ).toEqual([target, firstItem]),
  );
  await userEvent.keyboard("{Escape}");
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(Array.from(el.children)).toEqual([firstItem, target]);
  expect(onDragSort).not.toHaveBeenCalled();
  expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ detail: expect.objectContaining({ oldIndex: 0, newIndex: 0 }) }),
  );
});

it("evaluates transfer policies with forwarded items in their source", async () => {
  const canPut = vi.fn(
    (detail: DragDetail) => detail.dragEl.parentElement === page.getBySelector("#source").element(),
  );
  await mount(
    html`<div>
      <sortable-wrapper id="source">
        <div id="one" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-wrapper>
      <sortable-wrapper id="destination" .canPut=${canPut}>
        <div id="two" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">Two</button>
        </div>
      </sortable-wrapper>
    </div>`,
    { dynamicComponents: [SortableTest, SortableWrapper] },
  );
  const destination = page.getBySelector("#destination").element();
  const firstItem = page.getBySelector("#one").element();
  const target = page.getBySelector("#two").element();
  const sortable = page.getBySelector("#source").getBySelector("sortable-test").element();
  const onDragEnd = vi.fn();
  sortable.addEventListener("test-drag-end", onDragEnd);

  await dragAndDrop(page.getBySelector("#one .handle").element(), target, "bottom");
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(canPut).toHaveBeenCalled();
  expect(Array.from(destination.children)).toEqual([target, firstItem]);
  expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ detail: expect.objectContaining({ oldIndex: 0, newIndex: 1 }) }),
  );
});

it.each([true, false])("preserves a policy move when canPut returns %s", async (accepted) => {
  let committing = false;
  const canPut = vi.fn(({ dragEl }: DragDetail) => {
    if (committing) {
      page.getBySelector("#alternate").element().append(dragEl);
      return accepted;
    }

    return true;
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
  const ended = vi.fn();
  source.addEventListener("test-drag-end", ended);

  await dragAndDrop(
    page.getBySelector("#one .handle").element(),
    page.getBySelector("#two").element(),
    "bottom",
    { skipPointerUp: true },
  );
  expect(item.parentElement).toBe(destination);
  committing = true;
  await commands.mouseUp();
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

  expect(canPut).toHaveBeenCalled();
  expect(item.parentElement).toBe(alternate);
});

it.each([true, false])(
  "preserves a policy move made during hover when canPut returns %s",
  async (accepted) => {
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
    const alternate = page.getBySelector("#alternate").element();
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
    expect(moved).toBe(true);
    expect(item.parentElement).toBe(alternate);
    await commands.mouseUp();
    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

    expect(sorted).not.toHaveBeenCalled();
    expect(item.parentElement).toBe(alternate);
  },
);

it("does not commit a drop when the policy removes the source", async () => {
  let committing = false;
  const canPut = ({ fromEl }: DragDetail): boolean => {
    if (committing) {
      fromEl.remove();
    }

    return true;
  };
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
  committing = true;
  await commands.mouseUp();
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

  expect(source.isConnected).toBe(false);
  expect(item.parentElement).toBe(source);
  expect(sorted).not.toHaveBeenCalled();
});

it("assigns copy feedback to an empty named slot", async () => {
  await mount(
    html`<div>
      <sortable-test
        id="source"
        drag-enabled
        group="test-group"
        slot-name="items"
        .canPull=${() => "clone" as const}
        style="display: block; width: 200px; min-height: 60px"
      >
        <div id="one" slot="items" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-test>
      <sortable-test
        id="destination"
        drag-enabled
        group="test-group"
        slot-name="items"
        style="display: block; width: 200px; min-height: 60px"
      />
    </div>`,
    { dynamicComponents: [SortableTest] },
  );
  const destination = page.getBySelector("#destination");
  onTestFinished(() => commands.mouseUp());

  await dragAndDrop(page.getBySelector("#one .handle").element(), destination.element(), "center", {
    skipPointerUp: true,
  });

  const placeholder = destination.getBySelector('[data-dnd-placeholder="copy"]');
  await expect.element(placeholder).toBeInTheDocument();
  expect(placeholder.element().slot).toBe("items");
  expect(placeholder.element().assignedSlot?.name).toBe("items");
});

it("transfers through the matching second forwarded slot", async () => {
  await mount(
    html`<div>
      <sortable-frame id="source">
        <div id="one" slot="secondary" style="height: 48px">
          <button class="handle">One</button>
        </div>
      </sortable-frame>
      <sortable-frame id="destination">
        <div id="two" slot="secondary" style="height: 48px">
          <button class="handle">Two</button>
        </div>
      </sortable-frame>
    </div>`,
    { dynamicComponents: [SortableTest, SortableFrame] },
  );
  const source = page.getBySelector("#source").getBySelector("sortable-test").element();
  const destination = page.getBySelector("#destination").element();
  const item = page.getBySelector("#one").element();
  const ended = vi.fn();
  source.addEventListener("test-drag-end", ended);

  await dragAndDrop(
    page.getBySelector("#one .handle").element(),
    page.getBySelector("#two").element(),
  );
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

  expect(item.parentElement).toBe(destination);
  expect(item.slot).toBe("secondary");
});

it("shows copy feedback in the matching second forwarded slot", async () => {
  await mount(
    html`<div>
      <sortable-frame id="source" .canPull=${() => "clone" as const}>
        <div id="one" slot="secondary" style="height: 48px">
          <button class="handle">One</button>
        </div>
      </sortable-frame>
      <sortable-frame id="destination"></sortable-frame>
    </div>`,
    { dynamicComponents: [SortableTest, SortableFrame] },
  );
  const destination = page.getBySelector("#destination");
  onTestFinished(() => commands.mouseUp());

  await dragAndDrop(
    page.getBySelector("#one .handle").element(),
    destination.getBySelector("sortable-test").element(),
    "center",
    { skipPointerUp: true },
  );

  const placeholder = destination.getBySelector('[data-dnd-placeholder="copy"]');
  await expect.element(placeholder).toBeInTheDocument();
  expect(placeholder.element().slot).toBe("secondary");
  expect(placeholder.element().assignedSlot?.name).toBe("secondary");
});

it("transfers into an empty forwarded slot", async () => {
  await mount(
    html`<div>
      <sortable-wrapper id="source">
        <div id="one" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-wrapper>
      <sortable-wrapper id="destination"></sortable-wrapper>
    </div>`,
    { dynamicComponents: [SortableTest, SortableWrapper] },
  );
  const source = page.getBySelector("#source").getBySelector("sortable-test").element();
  const destination = page.getBySelector("#destination").element();
  const target = page.getBySelector("#destination").getBySelector("sortable-test").element();
  const item = page.getBySelector("#one").element();
  const onDragEnd = vi.fn();
  source.addEventListener("test-drag-end", onDragEnd);

  await dragAndDrop(page.getBySelector("#one .handle").element(), target);
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(item.parentElement).toBe(destination);
});

it("restores an item when its forwarded destination is removed during a drag", async () => {
  await mount(
    html`<div>
      <sortable-wrapper id="source">
        <div id="one" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-wrapper>
      <sortable-wrapper id="destination"></sortable-wrapper>
    </div>`,
    { dynamicComponents: [SortableTest, SortableWrapper] },
  );
  const source = page.getBySelector("#source").element();
  const destination = page.getBySelector("#destination").element();
  const sourceSortable = page.getBySelector("#source").getBySelector("sortable-test").element();
  const target = page.getBySelector("#destination").getBySelector("sortable-test").element();
  const item = page.getBySelector("#one").element();
  const onDragEnd = vi.fn();
  sourceSortable.addEventListener("test-drag-end", onDragEnd);
  onTestFinished(() => commands.mouseUp());

  await dragAndDrop(page.getBySelector("#one .handle").element(), target, "center", {
    skipPointerUp: true,
  });
  await vi.waitFor(() => expect(item.parentElement).toBe(destination));
  destination.remove();
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(item.parentElement).toBe(source);
});

it("rejects a transfer when a forwarded destination only accepts a named slot", async () => {
  await mount(
    html`<div>
      <sortable-wrapper id="source">
        <div id="one" style="width: 200px; height: 48px">
          <button class="handle" style="display: block; width: 100%; height: 100%">One</button>
        </div>
      </sortable-wrapper>
      <sortable-wrapper id="destination" slot-name="items"></sortable-wrapper>
    </div>`,
    { dynamicComponents: [SortableTest, SortableWrapper] },
  );
  const source = page.getBySelector("#source").element();
  const sourceSortable = page.getBySelector("#source").getBySelector("sortable-test").element();
  const target = page.getBySelector("#destination").getBySelector("sortable-test").element();
  const item = page.getBySelector("#one").element();
  const onDragEnd = vi.fn();
  sourceSortable.addEventListener("test-drag-end", onDragEnd);

  await dragAndDrop(page.getBySelector("#one .handle").element(), target);
  await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());

  expect(item.parentElement).toBe(source);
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
