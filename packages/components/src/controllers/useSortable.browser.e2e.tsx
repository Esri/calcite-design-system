import { h, LitElement, property } from "@arcgis/lumina";
import { html } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { mount } from "@arcgis/lumina-compiler/testing";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import type { List } from "../components/list/list";
import type { BlockGroup } from "../components/block-group/block-group";
import type { SortHandle } from "../components/sort-handle/sort-handle";
import { dragAndDrop } from "../tests/utils/interactions";
import { commands } from "../tests/utils/commands";
import { mockConsole } from "../tests/utils/logging";
import { useSortable, type DragDetail } from "./useSortable";

mockConsole();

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

describe("non-mouse drag activation", () => {
  async function setup(pointerType: "touch" | "pen") {
    const { el } = await mount(
      <calcite-list drag-enabled label="Sortable list">
        <calcite-list-item id="one" label="One" />
        <calcite-list-item id="two" label="Two" />
        <calcite-list-item id="three" label="Three" />
      </calcite-list>,
    );
    const items = Array.from(el.children);
    const handle = page.getBySelector("#one calcite-sort-handle");
    await expect.element(handle).toBeVisible();
    const bounds = handle.element().getBoundingClientRect();
    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    const started = vi.fn();
    const changed = vi.fn();
    const ended = vi.fn();
    el.addEventListener("calciteListDragStart", started);
    el.addEventListener("calciteListOrderChange", changed);
    el.addEventListener("calciteListDragEnd", ended);
    onTestFinished(async () => {
      vi.useRealTimers();
      await commands.pointerInput(pointerType, "up", x, y);
    });
    return { el, items, x, y, started, changed, ended };
  }

  async function drop(pointerType: "touch" | "pen", state: Awaited<ReturnType<typeof setup>>) {
    const target = state.items[2].getBoundingClientRect();
    const x = target.x + target.width / 2;
    const y = target.bottom - 2;
    await commands.pointerInput(pointerType, "move", x, y);
    await commands.pointerInput(pointerType, "move", x, y);
    await commands.pointerInput(pointerType, "up", x, y);
    await vi.waitFor(() => expect(state.ended).toHaveBeenCalledTimes(1));
    expect(state.changed).toHaveBeenCalledTimes(1);
    expect(Array.from(state.el.children)).toEqual([state.items[1], state.items[2], state.items[0]]);
  }

  it("does not activate touch below the drag distance threshold", async () => {
    const state = await setup("touch");
    await commands.pointerInput("touch", "down", state.x, state.y);
    await commands.pointerInput("touch", "move", state.x + 2, state.y);
    await commands.pointerInput("touch", "up", state.x + 2, state.y);
    expect(state.started).not.toHaveBeenCalled();
    expect(state.changed).not.toHaveBeenCalled();
    expect(Array.from(state.el.children)).toEqual(state.items);
  });

  it("activates pen after the hold delay and commits the drop", async () => {
    const state = await setup("pen");
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    await commands.pointerInput("pen", "down", state.x, state.y);
    await vi.advanceTimersByTimeAsync(199);
    expect(state.started).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    vi.useRealTimers();
    await vi.waitFor(() => expect(state.started).toHaveBeenCalledTimes(1));
    await drop("pen", state);
  });

  it("activates pen by distance beyond the delay tolerance before the delay expires", async () => {
    const state = await setup("pen");
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    await commands.pointerInput("pen", "down", state.x, state.y);
    expect(state.started).not.toHaveBeenCalled();
    await commands.pointerInput("pen", "move", state.x + 15, state.y);
    vi.useRealTimers();
    await vi.waitFor(() => expect(state.started).toHaveBeenCalledTimes(1));
    await drop("pen", state);
  });
});

describe.each(["list", "block-group"] as const)(
  "%s automatic sorting cancellation",
  (component) => {
    const beforeEvent =
      component === "list" ? "calciteListBeforeOrderChange" : "calciteBlockGroupBeforeOrderChange";
    const changeEvent =
      component === "list" ? "calciteListOrderChange" : "calciteBlockGroupOrderChange";

    async function setupNested() {
      await mount(
        component === "list" ? (
          <div>
            <calcite-list display-mode="nested" drag-enabled id="ancestor" label="Ancestor">
              <calcite-list-item expanded label="Parent">
                <calcite-list drag-enabled group="nested" id="source" label="Source">
                  <calcite-list-item id="one" label="One" />
                  <calcite-list-item id="two" label="Two" />
                </calcite-list>
              </calcite-list-item>
            </calcite-list>
            <calcite-list drag-enabled group="nested" id="destination" label="Destination" />
          </div>
        ) : (
          <div>
            <calcite-block-group drag-enabled id="ancestor" label="Ancestor">
              <calcite-block-group drag-enabled group="nested" id="source" label="Source">
                <calcite-block heading="One" id="one" />
                <calcite-block heading="Two" id="two" />
              </calcite-block-group>
            </calcite-block-group>
            <calcite-block-group drag-enabled group="nested" id="destination" label="Destination" />
          </div>
        ),
      );
      const source = page.getBySelector("#source").element() as List["el"] | BlockGroup["el"];
      const destination = page.getBySelector("#destination").element();
      const originalItems = Array.from(source.children);
      const before = vi.fn((event: Event) => event.preventDefault());
      const changed = vi.fn();
      const ancestorBefore = vi.fn();
      source.addEventListener(beforeEvent, before);
      page.getBySelector("#ancestor").element().addEventListener(beforeEvent, ancestorBefore);
      source.addEventListener(changeEvent, changed);
      destination.addEventListener(changeEvent, changed);
      const handleLocator = page.getBySelector("#one calcite-sort-handle");
      await expect.element(handleLocator).toBeVisible();
      const handle = handleLocator.element() as SortHandle["el"];
      return { source, destination, originalItems, before, ancestorBefore, changed, handle };
    }

    async function openMenu(handle: SortHandle["el"]) {
      await handle.setFocus();
      await userEvent.keyboard("{Enter}");
      await expect
        .element(page.getBySelector("#one calcite-sort-handle"))
        .toHaveProperty("open", true);
    }

    it("cancels and restores an automatic drag when the source switches to manual", async () => {
      const { source, originalItems, before, changed, handle } = await setupNested();
      source.removeEventListener(beforeEvent, before);
      const ended = vi.fn();
      const requested = vi.fn();
      source.addEventListener(
        component === "list" ? "calciteListDragEnd" : "calciteBlockGroupDragEnd",
        ended,
      );
      source.addEventListener(
        component === "list" ? "calciteListOrderRequest" : "calciteBlockGroupOrderRequest",
        requested,
      );
      onTestFinished(() => commands.mouseUp());
      await dragAndDrop(handle, originalItems[1], "bottom", { skipPointerUp: true });
      await expect.poll(() => source.firstElementChild).toBe(originalItems[1]);

      source.sortMode = "manual";
      await vi.waitFor(() => expect(ended).toHaveBeenCalledTimes(1));
      expect(Array.from(source.children)).toEqual(originalItems);
      expect(changed).not.toHaveBeenCalled();
      expect(requested).not.toHaveBeenCalled();
      expect(ended.mock.calls[0][0].detail).toMatchObject({ oldIndex: 0, newIndex: 0 });
      await commands.mouseUp();
      expect(ended).toHaveBeenCalledTimes(1);
    });

    it("cancels a manual drag when the source switches to automatic", async () => {
      const { source, originalItems, changed, handle } = await setupNested();
      source.sortMode = "manual";
      await expect.element(page.getBySelector("#source")).toHaveAttribute("sort-mode", "manual");
      const ended = vi.fn();
      const requested = vi.fn();
      source.addEventListener(
        component === "list" ? "calciteListDragEnd" : "calciteBlockGroupDragEnd",
        ended,
      );
      source.addEventListener(
        component === "list" ? "calciteListOrderRequest" : "calciteBlockGroupOrderRequest",
        requested,
      );
      onTestFinished(() => commands.mouseUp());
      await dragAndDrop(handle, originalItems[1], "bottom", { skipPointerUp: true });
      await expect
        .element(page.getBySelector("#two[data-calcite-sort-position]"))
        .toBeInTheDocument();

      source.sortMode = "automatic";
      await vi.waitFor(() => expect(ended).toHaveBeenCalledTimes(1));
      expect(Array.from(source.children)).toEqual(originalItems);
      await expect
        .element(page.getBySelector("[data-calcite-sort-position]"))
        .not.toBeInTheDocument();
      expect(page.getBySelector("#one").elements()).toHaveLength(1);
      expect(changed).not.toHaveBeenCalled();
      expect(requested).not.toHaveBeenCalled();
      await commands.mouseUp();
      expect(ended).toHaveBeenCalledTimes(1);
    });

    it("emits a menu reorder from the nested component that owns the items", async () => {
      const { source, originalItems, before, handle } = await setupNested();
      source.removeEventListener(beforeEvent, before);
      const changed = vi.fn();
      source.addEventListener(changeEvent, changed);

      await openMenu(handle);
      await page.getByRole("menuitem", { name: "Move down", exact: true }).click();

      expect(Array.from(source.children)).toEqual([originalItems[1], originalItems[0]]);
      expect(changed).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          target: source,
          detail: expect.objectContaining({ fromEl: source, toEl: source }),
        }),
      );
    });

    it("lets the nested source veto a menu reorder", async () => {
      const { source, originalItems, before, ancestorBefore, changed, handle } =
        await setupNested();
      await openMenu(handle);
      await page.getByRole("menuitem", { name: "Move down", exact: true }).click();
      expect(before).toHaveBeenCalledTimes(1);
      expect(ancestorBefore).toHaveBeenCalledTimes(1);
      expect(Array.from(source.children)).toEqual(originalItems);
      expect(changed).not.toHaveBeenCalled();
    });

    it("lets the nested source veto a menu move", async () => {
      const { source, destination, originalItems, before, changed, handle } = await setupNested();
      await openMenu(handle);
      await page.getByRole("menuitem", { name: "Destination", exact: true }).click();
      expect(before).toHaveBeenCalledTimes(1);
      expect(Array.from(source.children)).toEqual(originalItems);
      expect(destination.children).toHaveLength(0);
      expect(changed).not.toHaveBeenCalled();
    });

    it("lets the nested source veto a menu clone", async () => {
      const { source, destination, originalItems, before, changed, handle } = await setupNested();
      source.canPull = (): "clone" => "clone";
      await openMenu(handle);
      await page.getByRole("menuitem", { name: "Destination", exact: true }).click();
      expect(before).toHaveBeenCalledTimes(1);
      expect(Array.from(source.children)).toEqual(originalItems);
      expect(destination.children).toHaveLength(0);
      expect(changed).not.toHaveBeenCalled();
    });

    async function setupTransfer() {
      await mount(
        component === "list" ? (
          <div style="display: flex; gap: 40px;">
            <calcite-list drag-enabled group="transfer" id="source" label="Source">
              <calcite-list-item id="one" label="One" />
            </calcite-list>
            <calcite-list drag-enabled group="transfer" id="accepted" label="Accepted">
              <calcite-list-item id="accepted-item" label="Accepted item" />
            </calcite-list>
            <calcite-list drag-enabled group="transfer" id="rejected" label="Rejected">
              <calcite-list-item id="rejected-item" label="Rejected item" />
            </calcite-list>
          </div>
        ) : (
          <div style="display: flex; gap: 40px;">
            <calcite-block-group drag-enabled group="transfer" id="source" label="Source">
              <calcite-block heading="One" id="one" />
            </calcite-block-group>
            <calcite-block-group drag-enabled group="transfer" id="accepted" label="Accepted">
              <calcite-block heading="Accepted item" id="accepted-item" />
            </calcite-block-group>
            <calcite-block-group drag-enabled group="transfer" id="rejected" label="Rejected">
              <calcite-block heading="Rejected item" id="rejected-item" />
            </calcite-block-group>
          </div>
        ),
      );
      onTestFinished(() => commands.mouseUp());
      const source = page.getBySelector("#source").element() as List["el"] | BlockGroup["el"];
      const accepted = page.getBySelector("#accepted").element();
      const rejected = page.getBySelector("#rejected").element();
      const first = page.getBySelector("#one").element();
      const sourceChanged = vi.fn();
      const acceptedChanged = vi.fn();
      const rejectedChanged = vi.fn();
      const rejectedBefore = vi.fn((event: Event) => event.preventDefault());
      const ended = vi.fn();
      source.addEventListener(changeEvent, sourceChanged);
      accepted.addEventListener(changeEvent, acceptedChanged);
      rejected.addEventListener(changeEvent, rejectedChanged);
      rejected.addEventListener(beforeEvent, rejectedBefore);
      source.addEventListener(
        component === "list" ? "calciteListDragEnd" : "calciteBlockGroupDragEnd",
        ended,
      );
      await expect.element(page.getBySelector("#one calcite-sort-handle")).toBeVisible();
      return {
        source,
        accepted,
        first,
        sourceChanged,
        acceptedChanged,
        rejectedChanged,
        rejectedBefore,
        ended,
      };
    }

    async function hoverRejected() {
      const bounds = page.getBySelector("#rejected-item").element().getBoundingClientRect();
      await commands.mouseMove(bounds.x + bounds.width / 2, bounds.y + 5);
    }

    it("preserves radio names in permanent copies", async () => {
      const { source, accepted, first, ended } = await setupTransfer();
      source.canPull = (): "clone" => "clone";
      const form = document.createElement("form");
      form.id = "copy-form";
      source.before(form);
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "choice";
      radio.value = "chosen";
      radio.checked = true;
      radio.setAttribute("form", form.id);
      first.append(radio);

      await dragAndDrop(
        page.elementLocator(first).getBySelector("calcite-sort-handle").element(),
        page.getBySelector("#accepted-item").element(),
        "top",
      );
      await vi.waitFor(() => expect(ended).toHaveBeenCalledTimes(1));
      const copied = page.elementLocator(accepted).getBySelector("input");
      await expect.element(copied).toHaveAttribute("name", "choice");
      const data = new FormData(form);
      expect(data.get("choice")).toBe("chosen");
      expect(data.has("Cloned__choice")).toBe(false);
    });

    it("preserves an accepted transfer when a later destination vetoes the move", async () => {
      const {
        source,
        accepted,
        first,
        sourceChanged,
        acceptedChanged,
        rejectedChanged,
        rejectedBefore,
        ended,
      } = await setupTransfer();
      await dragAndDrop(
        page.getBySelector("#one calcite-sort-handle").element(),
        page.getBySelector("#accepted-item").element(),
        "top",
        { skipPointerUp: true },
      );
      await expect.poll(() => first.parentElement).toBe(accepted);
      await hoverRejected();
      await vi.waitFor(() => expect(rejectedBefore).toHaveBeenCalled());
      await commands.mouseUp();
      await vi.waitFor(() => expect(ended).toHaveBeenCalledTimes(1));
      expect(first.parentElement).toBe(accepted);
      expect(sourceChanged).toHaveBeenCalledTimes(1);
      expect(acceptedChanged).toHaveBeenCalledTimes(1);
      expect(sourceChanged.mock.calls[0][0].detail).toEqual({
        dragEl: first,
        fromEl: source,
        toEl: accepted,
        oldIndex: 0,
        newIndex: 0,
      });
      expect(rejectedChanged).not.toHaveBeenCalled();
    });

    it("does not commit an earlier pending clone when a later destination vetoes the drop", async () => {
      const {
        source,
        accepted,
        first,
        sourceChanged,
        acceptedChanged,
        rejectedChanged,
        rejectedBefore,
        ended,
      } = await setupTransfer();
      source.canPull = (): "clone" => "clone";
      await dragAndDrop(
        page.getBySelector("#one calcite-sort-handle").element(),
        page.getBySelector("#accepted-item").element(),
        "top",
        { skipPointerUp: true },
      );
      await expect
        .element(page.getBySelector("#accepted [data-dnd-placeholder='copy']"))
        .toBeInTheDocument();
      await hoverRejected();
      await vi.waitFor(() => expect(rejectedBefore).toHaveBeenCalled());
      await commands.mouseUp();
      await vi.waitFor(() => expect(ended).toHaveBeenCalledTimes(1));
      expect(first.parentElement).toBe(source);
      expect(accepted.children).toHaveLength(1);
      expect(sourceChanged).not.toHaveBeenCalled();
      expect(acceptedChanged).not.toHaveBeenCalled();
      expect(rejectedChanged).not.toHaveBeenCalled();
    });
  },
);

it.each([
  { component: "list", canceled: false },
  { component: "list", canceled: true },
  { component: "block-group", canceled: false },
  { component: "block-group", canceled: true },
])("preserves $component drag feedback (canceled=$canceled)", async ({ component, canceled }) => {
  const { component: sortable } = await mount(
    component === "list" ? (
      <calcite-list drag-enabled id="sortable" label="Items">
        <calcite-list-item id="one" label="One" />
        <calcite-list-item id="two" label="Two" />
      </calcite-list>
    ) : (
      <calcite-block-group drag-enabled id="sortable" label="Blocks">
        <calcite-block heading="One" id="one" />
        <calcite-block heading="Two" id="two" />
      </calcite-block-group>
    ),
  );
  const container = page.getBySelector(`#${sortable.el.id}`);
  const item = container.getBySelector("#one").element();
  const initialShadow = getComputedStyle(item).boxShadow;
  const initialOutline = getComputedStyle(item, "::before").content;
  const handle = container.getBySelector("#one calcite-sort-handle");
  await expect.element(handle).toBeInTheDocument();

  onTestFinished(() => commands.mouseUp());
  await dragAndDrop(handle.element(), container.getBySelector("#two").element(), "bottom", {
    skipPointerUp: true,
  });

  await expect.element(container.getBySelector("[data-dnd-dragging]")).toBeInTheDocument();
  expect(getComputedStyle(item).boxShadow).not.toBe("none");
  expect(getComputedStyle(item).boxShadow).not.toBe(initialShadow);

  const placeholder = container.getBySelector("[data-dnd-placeholder]").element();
  const outline = getComputedStyle(placeholder, "::before");
  expect(outline.content).toBe('""');
  expect(outline.visibility).toBe("visible");
  expect(outline.borderTopStyle).toBe("dashed");
  expect(outline.borderTopWidth).toBe("1px");
  expect(getComputedStyle(placeholder).visibility).toBe("hidden");

  await (canceled ? userEvent.keyboard("{Escape}") : commands.mouseUp());

  await expect.element(container.getBySelector("[data-dnd-dragging]")).not.toBeInTheDocument();
  await expect.element(container.getBySelector("[data-dnd-placeholder]")).not.toBeInTheDocument();
  expect(getComputedStyle(item).boxShadow).toBe(initialShadow);
  expect(getComputedStyle(item, "::before").content).toBe(initialOutline);
});

it("does not restore an item removed by a before-order listener", async () => {
  await mount(
    <div style="display: flex; gap: 30px">
      <calcite-list drag-enabled group="removed" id="source" label="Source">
        <calcite-list-item id="removed-item" label="Item" />
      </calcite-list>
      <calcite-list drag-enabled group="removed" id="destination" label="Destination">
        <calcite-list-item id="destination-item" label="Destination item" />
      </calcite-list>
    </div>,
  );
  const source = page.getBySelector("#source").element() as List["el"];
  const destination = page.getBySelector("#destination").element();
  const item = page.getBySelector("#removed-item").element();
  const target = page.getBySelector("#destination-item").element();
  const handle = page.getBySelector("#removed-item calcite-sort-handle");
  const changed = vi.fn();
  const ended = vi.fn();
  const before = vi.fn((event: Event) => {
    if ((event as CustomEvent<{ toEl: HTMLElement }>).detail.toEl === destination) {
      item.remove();
    }
  });
  source.addEventListener("calciteListBeforeOrderChange", before);
  source.addEventListener("calciteListOrderChange", changed);
  destination.addEventListener("calciteListOrderChange", changed);
  source.addEventListener("calciteListDragEnd", ended);
  onTestFinished(() => commands.mouseUp());
  await expect.element(handle).toBeVisible();
  await dragAndDrop(handle.element(), target, "top");
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

  expect(before).toHaveBeenCalledWith(
    expect.objectContaining({ detail: expect.objectContaining({ toEl: destination }) }),
  );
  expect(item.isConnected).toBe(false);
  expect(changed).not.toHaveBeenCalled();
});
