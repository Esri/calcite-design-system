import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";
import { Fragment, h } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import type {} from "@vitest/browser-playwright";
import { cdp, page, server, userEvent } from "vitest/browser";
import {
  cancelable,
  defaults,
  disabled,
  focusable,
  hidden,
  reflects,
  renders,
  scalePropagates,
  t9n,
  accessible,
  themed,
} from "../../tests/common";
import { CSS as listItemGroupCSS } from "../list-item-group/resources";
import type { ListItem } from "../list-item/list-item";
import { afterNextFrame, afterNextTask } from "../../tests/utils/timing";
import { dragAndDrop } from "../../tests/utils/interactions";
import { commands } from "../../tests/utils/commands";
import { mockConsole } from "../../tests/utils/logging";
import { waitForEvent } from "../../tests/common/utils";
import { DEBOUNCE } from "../../utils/resources";
import type { List } from "./list";
import type { ListDragDetail } from "./types";
import { CSS } from "./resources";
import { placeholderImage } from "../../../.storybook/placeholder-image";

const scrollTopValue = 120;

const placeholder = placeholderImage({
  width: 350,
  height: 150,
});

describe("accessible", () => {
  describe("default", () => {
    accessible(() =>
      mount(
        <calcite-list>
          <calcite-list-item description="kingdom" label="candy">
            <calcite-action icon="banana" label="finn" slot="actions-start" />
            <calcite-icon icon="banana" slot="content-start" />
            <img alt="Test image" slot="content-start" src={placeholder} />
            <calcite-icon icon="banana" slot="content-end" />
            <calcite-action icon="banana" label="jake" slot="actions-end" />
          </calcite-list-item>
          <calcite-list-item description="hello world" label="test" non-interactive />
          <calcite-list-item description="hello world" label="test" />
        </calcite-list>,
      ),
    );
  });

  describe("with filter + selection", () => {
    accessible(() =>
      mount(
        <calcite-list
          filter-enabled
          filter-text="Bananas"
          selection-appearance="border"
          selection-mode="single"
        >
          <calcite-list-item label="Apples" value="apples" />
          <calcite-list-item label="Oranges" value="oranges" />
          <calcite-list-item label="Pears" value="pears" />
          <calcite-notice icon kind="warning" open scale="s" slot="filter-no-results">
            <div slot="title">No fruits found</div>
            <div slot="message">Try a different fruit?</div>
          </calcite-notice>
        </calcite-list>,
      ),
    );
  });
});

describe("cancelable", () => {
  cancelable("calcite-list");
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-list"),
    [
      {
        propertyName: "disabled",
        defaultValue: false,
      },
      {
        propertyName: "label",
        defaultValue: undefined,
      },
      {
        propertyName: "loading",
        defaultValue: false,
      },
      {
        propertyName: "selectionMode",
        defaultValue: "none",
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "interactionMode",
        defaultValue: "interactive",
      },
      {
        propertyName: "selectedItems",
        defaultValue: [],
      },
      {
        propertyName: "selectionAppearance",
        defaultValue: "icon",
      },
      {
        propertyName: "filterEnabled",
        defaultValue: false,
      },
      {
        propertyName: "filterPredicate",
        defaultValue: undefined,
      },
      {
        propertyName: "filteredData",
        defaultValue: [],
      },
      {
        propertyName: "filteredItems",
        defaultValue: [],
      },
      {
        propertyName: "filterText",
        defaultValue: "",
      },
      {
        propertyName: "filterPlaceholder",
        defaultValue: undefined,
      },
      {
        propertyName: "dragEnabled",
        defaultValue: false,
      },
      {
        propertyName: "filterProps",
        defaultValue: undefined,
      },
      {
        propertyName: "displayMode",
        defaultValue: "flat",
      },
      {
        propertyName: "sortDisabled",
        defaultValue: false,
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-list"),
    [
      {
        propertyName: "displayMode",
        value: "nested",
      },
      {
        propertyName: "sortDisabled",
        value: true,
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-list"));
});

describe("renders", () => {
  renders(
    () =>
      mount(
        <calcite-list>
          <calcite-list-item label="test" value="test" />
        </calcite-list>,
      ),
    { display: "block" },
  );
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-list>
          <calcite-list-item label="One" />
          <calcite-list-item label="Two" />
          <calcite-list-item label="Three" />
        </calcite-list>,
        mountOptions,
      ),
    { targetSelector: "calcite-list > calcite-list-item, calcite-list-item-group" },
  );
});

describe("is focusable", () => {
  focusable(
    () =>
      mount(
        <calcite-list>
          <calcite-list-item active description="hello world" label="test" />
        </calcite-list>,
      ),
    {
      focusTargetSelector: "calcite-list-item",
    },
  );
});

describe("translation support", () => {
  t9n(() => mount("calcite-list"));
});

describe("disabled", () => {
  disabled(
    () =>
      mount(
        <calcite-list>
          <calcite-list-item description="hello world" label="test" />
        </calcite-list>,
      ),
    { focusTarget: "child" },
  );
});

describe("a11y attributes", () => {
  it("should omit aria-busy when not loading and set it when loading", async () => {
    const { reRender, el } = await mount<List>(<calcite-list label="Items" />);
    const table = page.getByRole(`treegrid`);

    await expect.element(table).not.toHaveAttribute("aria-busy");

    el.loading = true;
    await reRender();

    await expect.element(table).toHaveAttribute("aria-busy", "true");
  });
});

describe("sticky group heading", () => {
  it("keeps the first list-item-group heading fixed while the list scrolls", async () => {
    const { el } = await mount(
      <calcite-list style="height: 160px; overflow-y: auto;">
        <calcite-list-item-group heading="Group A">
          <calcite-list-item label="A1" value="a1" />
          <calcite-list-item label="A2" value="a2" />
          <calcite-list-item label="A3" value="a3" />
          <calcite-list-item label="A4" value="a4" />
          <calcite-list-item label="A5" value="a5" />
          <calcite-list-item label="A6" value="a6" />
        </calcite-list-item-group>
        <calcite-list-item-group heading="Group B">
          <calcite-list-item label="B1" value="b1" />
          <calcite-list-item label="B2" value="b2" />
          <calcite-list-item label="B3" value="b3" />
          <calcite-list-item label="B4" value="b4" />
          <calcite-list-item label="B5" value="b5" />
          <calcite-list-item label="B6" value="b6" />
        </calcite-list-item-group>
      </calcite-list>,
    );

    const stickyContainer = page
      .getBySelector(`calcite-list-item-group .${listItemGroupCSS.container}`)
      .first()
      .element();

    const initialTop = stickyContainer.getBoundingClientRect().top;

    el.scrollTop = scrollTopValue;
    await afterNextFrame();

    expect(el.scrollTop).toBeGreaterThan(0);

    const scrolledTop = stickyContainer.getBoundingClientRect().top;
    expect(Math.abs(scrolledTop - initialTop)).toBeLessThanOrEqual(2);
  });
});

describe("sticky group heading with filter", () => {
  it("positions the sticky group heading below the filter row when filter is enabled", async () => {
    const { el } = await mount(
      <calcite-list filter-enabled style="height: 160px; overflow-y: auto;">
        <calcite-list-item-group heading="Group A">
          <calcite-list-item label="A1" value="a1" />
          <calcite-list-item label="A2" value="a2" />
          <calcite-list-item label="A3" value="a3" />
          <calcite-list-item label="A4" value="a4" />
          <calcite-list-item label="A5" value="a5" />
          <calcite-list-item label="A6" value="a6" />
          <calcite-list-item label="A7" value="a7" />
          <calcite-list-item label="A8" value="a8" />
        </calcite-list-item-group>
        <calcite-list-item-group heading="Group B">
          <calcite-list-item label="B1" value="b1" />
          <calcite-list-item label="B2" value="b2" />
          <calcite-list-item label="B3" value="b3" />
          <calcite-list-item label="B4" value="b4" />
          <calcite-list-item label="B5" value="b5" />
          <calcite-list-item label="B6" value="b6" />
        </calcite-list-item-group>
      </calcite-list>,
    );

    const list = el as HTMLElement;

    const filterInput = page.getBySelector("calcite-list calcite-filter").element();

    const stickyContainer = page
      .getBySelector(`calcite-list-item-group .${listItemGroupCSS.container}`)
      .first()
      .element();

    // scroll enough so that the group heading is in its sticky position
    list.scrollTop = scrollTopValue;
    await afterNextFrame();

    expect(list.scrollTop).toBeGreaterThan(0);

    const filterRect = filterInput.getBoundingClientRect();
    const stickyRect = stickyContainer.getBoundingClientRect();

    // ensure the sticky group heading does not overlap the filter row
    // allow a small tolerance for sub-pixel differences
    const tolerance = 2;
    expect(stickyRect.top).toBeGreaterThanOrEqual(filterRect.bottom - tolerance);
  });

  it("keeps the filter container stacked above sticky list-item-group headings", async () => {
    await mount(
      <calcite-list filter-enabled style="height: 160px; overflow-y: auto;">
        <calcite-list-item-group heading="Group A">
          <calcite-list-item label="A1" value="a1" />
          <calcite-list-item label="A2" value="a2" />
          <calcite-list-item label="A3" value="a3" />
          <calcite-list-item label="A4" value="a4" />
          <calcite-list-item label="A5" value="a5" />
          <calcite-list-item label="A6" value="a6" />
          <calcite-list-item label="A7" value="a7" />
          <calcite-list-item label="A8" value="a8" />
        </calcite-list-item-group>
      </calcite-list>,
    );

    const filterContainer = page.getBySelector(`calcite-list .${CSS.sticky}`).element();

    const stickyGroupContainer = page
      .getBySelector(`calcite-list-item-group .${listItemGroupCSS.container}`)
      .first()
      .element();

    const filterZIndex = Number.parseInt(getComputedStyle(filterContainer).zIndex, 10);
    const stickyGroupZIndex = Number.parseInt(getComputedStyle(stickyGroupContainer).zIndex, 10);

    expect(filterZIndex).toBeGreaterThan(stickyGroupZIndex);
  });

  it("removes sticky heading offset when filter is disabled", async () => {
    const { el } = await mount<List>(
      <calcite-list filter-enabled style="height: 160px; overflow-y: auto;">
        <calcite-list-item-group heading="Group A">
          <calcite-list-item label="A1" value="a1" />
          <calcite-list-item label="A2" value="a2" />
          <calcite-list-item label="A3" value="a3" />
          <calcite-list-item label="A4" value="a4" />
          <calcite-list-item label="A5" value="a5" />
          <calcite-list-item label="A6" value="a6" />
          <calcite-list-item label="A7" value="a7" />
          <calcite-list-item label="A8" value="a8" />
        </calcite-list-item-group>
        <calcite-list-item-group heading="Group B">
          <calcite-list-item label="B1" value="b1" />
          <calcite-list-item label="B2" value="b2" />
          <calcite-list-item label="B3" value="b3" />
          <calcite-list-item label="B4" value="b4" />
        </calcite-list-item-group>
      </calcite-list>,
    );

    const list = el as HTMLElement;
    const stickyContainer = page
      .getBySelector(`calcite-list-item-group .${listItemGroupCSS.container}`)
      .first()
      .element();

    list.scrollTop = scrollTopValue;
    await afterNextFrame();
    expect(list.scrollTop).toBeGreaterThan(0);

    const filterInput = page.getBySelector("calcite-list calcite-filter").element();
    const filterHeight = filterInput.getBoundingClientRect().height;
    const topWithFilter = stickyContainer.getBoundingClientRect().top;

    el.filterEnabled = false;
    await afterNextTask();
    await afterNextFrame();

    const topWithoutFilter = stickyContainer.getBoundingClientRect().top;
    expect(topWithFilter - topWithoutFilter).toBeGreaterThanOrEqual(filterHeight - 2);
  });
});

describe("group filtering", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function assertDescendantItems(groupSelector: string, visibility: boolean): Promise<void> {
    const items = page.getBySelector(`calcite-list-item-group${groupSelector} > calcite-list-item`);

    for (const item of items.elements()) {
      await (visibility
        ? expect.element(item).toBeVisible()
        : expect.element(item).not.toBeVisible());
    }
  }

  it("should include groups while filtering", async () => {
    const { el } = await mount<List>(
      <calcite-list
        filter-enabled
        filter-placeholder="typing 'recreation' should show 1st group with all items"
      >
        <calcite-list-item-group heading="Outdoor recreation" id="recreation">
          <calcite-list-item
            description="Designated routes for hikers to use."
            label="Hiking trails"
            value="hiking-trails"
          />
          <calcite-list-item
            description="Vertical drops from a river."
            label="Waterfalls"
            value="waterfalls"
          />
          <calcite-list-item-group heading="Beaches" id="beaches">
            <calcite-list-item description="Surfing" label="Surfing" value="Surfing" />
            <calcite-list-item description="Paragliding" label="Paragliding" value="Paragliding" />
            <calcite-list-item-group heading="Underwater" id="underwater">
              <calcite-list-item description="Snorkeling" label="Snorkeling" value="Snorkeling" />
              <calcite-list-item
                description="Scuba diving"
                label="Scuba diving"
                value="Scuba diving"
              />
            </calcite-list-item-group>
          </calcite-list-item-group>
        </calcite-list-item-group>
        <calcite-list-item-group heading="Buildings" id="buildings">
          <calcite-list-item
            description="Home base for park staff to converse with visitors."
            label="Park offices"
            value="offices"
          />
          <calcite-list-item
            description="Small houses available for visitors to book for stays."
            label="Guest lodges"
            value="lodges"
          />
        </calcite-list-item-group>
      </calcite-list>,
    );

    await el.setFocus();
    vi.advanceTimersByTime(DEBOUNCE.filter + 1);

    const group1 = page.getBySelector("#recreation");
    const group2 = page.getBySelector("#buildings");
    const group3 = page.getBySelector("#beaches");
    const group4 = page.getBySelector("#underwater");

    await expect.element(el).toHaveProperty("filteredItems.length", 8);

    const filterEvent = waitForEvent(el, "calciteListFilter");
    await userEvent.keyboard("Bui");
    vi.advanceTimersByTime(DEBOUNCE.filter + 1);
    await filterEvent;

    await expect.element(el).toHaveProperty("filterText", "Bui");
    await expect.element(el).toHaveProperty("filteredItems.length", 2);

    await expect.element(group1).not.toBeVisible();
    await assertDescendantItems("#recreation", false);
    await expect.element(group2).toBeVisible();
    await assertDescendantItems(`#buildings`, true);
    await expect.element(group3).not.toBeVisible();
    await assertDescendantItems(`#beaches`, false);
    await expect.element(group4).not.toBeVisible();
    await assertDescendantItems("#underwater", false);

    await userEvent.keyboard("{Escape}");
    vi.advanceTimersByTime(DEBOUNCE.filter + 1);
    await expect.element(el).toHaveProperty("filterText", "");

    await expect.element(el).toHaveProperty("filteredItems.length", 8);

    await expect.element(group1).toBeVisible();
    await assertDescendantItems("#recreation", true);
    await expect.element(group2).toBeVisible();
    await assertDescendantItems("#buildings", true);
    await expect.element(group3).toBeVisible();
    await assertDescendantItems("#beaches", true);
    await expect.element(group4).toBeVisible();
    await assertDescendantItems("#underwater", true);

    await userEvent.keyboard("Bea");
    vi.advanceTimersByTime(DEBOUNCE.filter + 1);
    await expect.element(el).toHaveProperty("filterText", "Bea");
    await expect.element(el).toHaveProperty("filteredItems.length", 4);

    await expect.element(group1).toBeVisible();
    await assertDescendantItems("#recreation", false);
    await expect.element(group2).not.toBeVisible();
    await assertDescendantItems("#buildings", false);
    await expect.element(group3).toBeVisible();
    await assertDescendantItems("#beaches", true);
    await expect.element(group4).toBeVisible();
    await assertDescendantItems("#underwater", true);

    await userEvent.keyboard("{Backspace}");
    vi.advanceTimersByTime(DEBOUNCE.filter + 1);

    await expect.element(el).toHaveProperty("filterText", "Be");
    await expect.element(el).toHaveProperty("filteredItems.length", 4);
  });

  it("preserves filter input text through rerenders before debounced filterText updates", async () => {
    const typedValue = "Bui";
    const { el } = await mount<List>(
      <calcite-list filter-enabled>
        <calcite-list-item label="Buildings" value="buildings" />
        <calcite-list-item label="Trees" value="trees" />
      </calcite-list>,
    );

    const filterEl = page.getBySelector("calcite-list calcite-filter").element() as HTMLElement & {
      value: string;
    };

    await el.setFocus();
    await userEvent.keyboard(typedValue);

    await expect.element(filterEl).toHaveProperty("value", typedValue);
    await expect.element(el).toHaveProperty("filterText", "");

    // Trigger a rerender before the initial debounced filterText update settles.
    el.loading = true;
    await (el as List["el"] & { updateComplete: Promise<void> }).updateComplete;

    const rerenderedFilterEl = page
      .getBySelector("calcite-list calcite-filter")
      .element() as HTMLElement & {
      value: string;
    };

    await expect.element(rerenderedFilterEl).toHaveProperty("value", typedValue);
    await expect.element(el).toHaveProperty("filterText", "");
  });

  it("preserves filter input text while items are loading before debounced filterText updates", async () => {
    const typedValue = "Bui";
    const { el } = await mount<List>(
      <calcite-list filter-enabled>
        <calcite-list-item label="Buildings" value="buildings" />
      </calcite-list>,
    );

    await el.setFocus();
    await userEvent.keyboard(typedValue);

    expect(el.filterText).toBe("");

    for (let i = 0; i < 20; i++) {
      const item = document.createElement("calcite-list-item");
      item.label = `Loading item ${i}`;
      item.value = `loading-item-${i}`;
      el.append(item);

      vi.advanceTimersByTime(DEBOUNCE.nextTick + 1);

      const filterEl = page
        .getBySelector("calcite-list calcite-filter")
        .element() as HTMLElement & {
        value: string;
      };

      expect(filterEl.value).toBe(typedValue);
      expect(el.filterText).toBe("");
    }

    vi.advanceTimersByTime(DEBOUNCE.filter + 1);
    expect(el.filterText).toBe(typedValue);
  });
});

describe("filter item data updates", () => {
  async function waitForFilteredLength(el: List["el"], expectedLength: number): Promise<void> {
    await expect.element(el).toHaveProperty("filteredItems.length", expectedLength);
  }

  async function waitForFilterItemsMatch(
    filterEl: HTMLElement & { items?: { el?: Element; label?: string; heading?: string[] }[] },
    predicate: (item: { el?: Element; label?: string; heading?: string[] }) => boolean,
  ): Promise<void> {
    await vi.waitUntil(async () => {
      if (filterEl.items?.some(predicate)) {
        return true;
      }

      await afterNextTask();
      await afterNextFrame();
      return !!filterEl.items?.some(predicate);
    });

    expect(filterEl.items?.some(predicate)).toBe(true);
  }

  it("updates filtered items when label changes", async () => {
    const labelToken = "updated-label-token";
    const { el } = await mount<List>(
      <calcite-list filter-enabled>
        <calcite-list-item id="prop-watch-item-label" label="Old label" value="prop-watch-label" />
      </calcite-list>,
    );

    const listItem = page.getBySelector("#prop-watch-item-label").element() as ListItem["el"];
    const filterEl = page.getBySelector("calcite-list calcite-filter").element() as HTMLElement & {
      items?: { label?: string }[];
    };

    await expect.element(el).toHaveProperty("filteredItems.0", listItem);

    el.filterProps = ["label"];
    el.filterText = labelToken;
    await waitForFilteredLength(el, 0);

    listItem.label = labelToken;
    await waitForFilteredLength(el, 1);
    await waitForFilterItemsMatch(filterEl, (item) => item.label === labelToken);
  });

  it("updates filtered items when description changes", async () => {
    const descriptionToken = "updated-description-token";
    const { el } = await mount<List>(
      <calcite-list filter-enabled>
        <calcite-list-item
          description="Old description"
          id="prop-watch-item-description"
          label="Label"
          value="prop-watch-description"
        />
      </calcite-list>,
    );

    const listItem = page.getBySelector("#prop-watch-item-description").element() as ListItem["el"];

    await expect.element(el).toHaveProperty("filteredItems.0", listItem);

    el.filterProps = ["description"];
    el.filterText = descriptionToken;
    await waitForFilteredLength(el, 0);

    listItem.description = descriptionToken;
    await waitForFilteredLength(el, 1);
  });

  it("updates filtered items when metadata changes", async () => {
    const metadataToken = "updated-metadata-token";
    const { el } = await mount<List>(
      <calcite-list filter-enabled>
        <calcite-list-item
          id="prop-watch-item-metadata"
          label="Label"
          value="prop-watch-metadata"
        />
      </calcite-list>,
    );

    const listItem = page.getBySelector("#prop-watch-item-metadata").element() as ListItem["el"];

    await expect.element(el).toHaveProperty("filteredItems.0", listItem);

    el.filterProps = ["metadata"];
    el.filterText = metadataToken;
    await waitForFilteredLength(el, 0);

    listItem.metadata = { keyword: metadataToken };
    await waitForFilteredLength(el, 1);
  });

  it("updates filtered items when group heading changes", async () => {
    const headingToken = "updated-heading-token";
    const { el } = await mount<List>(
      <calcite-list filter-enabled>
        <calcite-list-item-group heading="Old heading" id="prop-watch-group-heading">
          <calcite-list-item
            id="prop-watch-item-heading"
            label="Label"
            value="prop-watch-heading"
          />
        </calcite-list-item-group>
      </calcite-list>,
    );

    const listItemGroup = page
      .getBySelector("#prop-watch-group-heading")
      .element() as HTMLElement & {
      heading: string;
    };
    const listItem = page.getBySelector("#prop-watch-item-heading").element() as ListItem["el"];
    const filterEl = page.getBySelector("calcite-list calcite-filter").element() as HTMLElement & {
      items?: { el?: Element; heading?: string[] }[];
    };

    await expect.element(el).toHaveProperty("filteredItems.0", listItem);

    el.filterProps = ["heading"];
    el.filterText = headingToken;
    await waitForFilteredLength(el, 0);

    listItemGroup.heading = headingToken;
    await waitForFilteredLength(el, 1);
    await waitForFilterItemsMatch(
      filterEl,
      (item) => item.el === listItem && !!item.heading?.includes(headingToken),
    );
  });
});

describe("nested selection modes", () => {
  it("preserves each nested list's direct-item properties", async () => {
    await mount(
      <>
        <calcite-list
          data-testid="root-list-one"
          display-mode="nested"
          drag-enabled
          id="root-list-one"
          label="Top-level label"
          scale="l"
          selection-appearance="icon"
          selection-mode="single-persist"
        >
          <calcite-list-item expanded label="Top-level list-item">
            <calcite-list
              data-testid="nested-list-none-drag-enabled"
              display-mode="flat"
              drag-enabled
              id="nested-list-none-drag-enabled"
              interaction-mode="static"
              label="Sub-level list"
              scale="s"
              selection-appearance="highlight"
              selection-mode="none"
            >
              <calcite-list-item
                data-testid="nested-none-item-drag-enabled"
                id="nested-none-item-drag-enabled"
                label="Sub-level item"
              />
            </calcite-list>
          </calcite-list-item>
        </calcite-list>
        <calcite-list
          data-testid="root-list-two"
          display-mode="nested"
          drag-enabled
          id="root-list-two"
          label="Top-level label"
          scale="l"
          selection-appearance="icon"
          selection-mode="single-persist"
        >
          <calcite-list-item expanded label="Top-level list-item">
            <calcite-list
              data-testid="nested-list-none"
              display-mode="flat"
              id="nested-list-none"
              interaction-mode="interactive"
              label="Sub-level list"
              scale="s"
              selection-appearance="highlight"
              selection-mode="none"
            >
              <calcite-list-item
                data-testid="nested-none-item"
                id="nested-none-item"
                label="Sub-level item"
              />
            </calcite-list>
          </calcite-list-item>
        </calcite-list>
        <calcite-list
          data-testid="root-list-three"
          display-mode="nested"
          drag-enabled
          id="root-list-three"
          label="Top-level label"
          scale="l"
          selection-appearance="icon"
          selection-mode="single-persist"
        >
          <calcite-list-item expanded label="Top-level list-item">
            <calcite-list
              data-testid="nested-list-multiple"
              display-mode="flat"
              id="nested-list-multiple"
              interaction-mode="interactive"
              label="Sub-level list"
              scale="s"
              selection-appearance="highlight"
              selection-mode="multiple"
            >
              <calcite-list-item
                data-testid="nested-multiple-item"
                id="nested-multiple-item"
                label="Sub-level item"
              />
            </calcite-list>
          </calcite-list-item>
        </calcite-list>
      </>,
    );

    await afterNextFrame();

    const nestedNoneDragEnabledItem = page
      .getByTestId("nested-none-item-drag-enabled")
      .element() as ListItem["el"];
    const nestedNoneItem = page.getByTestId("nested-none-item").element() as ListItem["el"];
    const nestedMultipleItem = page.getByTestId("nested-multiple-item").element() as ListItem["el"];

    const rootListOne = page.getByTestId("root-list-one").element() as List["el"];
    const rootListTwo = page.getByTestId("root-list-two").element() as List["el"];
    const rootListThree = page.getByTestId("root-list-three").element() as List["el"];
    const nestedListNoneDragEnabled = page
      .getByTestId("nested-list-none-drag-enabled")
      .element() as List["el"];
    const nestedListNone = page.getByTestId("nested-list-none").element() as List["el"];
    const nestedListMultiple = page.getByTestId("nested-list-multiple").element() as List["el"];

    const assertSelectionModes = async (): Promise<void> => {
      await expect.element(nestedNoneDragEnabledItem).toHaveProperty("selectionMode", "none");
      await expect.element(nestedNoneItem).toHaveProperty("selectionMode", "none");
      await expect.element(nestedMultipleItem).toHaveProperty("selectionMode", "multiple");
    };

    const assertAllNestedProperties = async (): Promise<void> => {
      await assertSelectionModes();

      await expect.element(nestedNoneDragEnabledItem).toHaveProperty("scale", "s");
      await expect
        .element(nestedNoneDragEnabledItem)
        .toHaveProperty("selectionAppearance", "highlight");
      await expect.element(nestedNoneDragEnabledItem).toHaveProperty("interactionMode", "static");

      await expect.element(nestedNoneItem).toHaveProperty("scale", "s");
      await expect.element(nestedNoneItem).toHaveProperty("selectionAppearance", "highlight");
      await expect.element(nestedNoneItem).toHaveProperty("interactionMode", "interactive");

      await expect.element(nestedMultipleItem).toHaveProperty("scale", "s");
      await expect.element(nestedMultipleItem).toHaveProperty("selectionAppearance", "highlight");
      await expect.element(nestedMultipleItem).toHaveProperty("interactionMode", "interactive");
    };

    const nestedPropertiesSettled = (): boolean => {
      return (
        nestedNoneDragEnabledItem.selectionMode === "none" &&
        nestedNoneDragEnabledItem.scale === "s" &&
        nestedNoneDragEnabledItem.selectionAppearance === "highlight" &&
        nestedNoneDragEnabledItem.interactionMode === "static" &&
        nestedNoneItem.selectionMode === "none" &&
        nestedNoneItem.scale === "s" &&
        nestedNoneItem.selectionAppearance === "highlight" &&
        nestedNoneItem.interactionMode === "interactive" &&
        nestedMultipleItem.selectionMode === "multiple" &&
        nestedMultipleItem.scale === "s" &&
        nestedMultipleItem.selectionAppearance === "highlight" &&
        nestedMultipleItem.interactionMode === "interactive"
      );
    };

    const waitForNestedPropertiesToSettle = async (): Promise<void> => {
      await vi.waitUntil(async () => {
        if (nestedPropertiesSettled()) {
          return true;
        }

        await afterNextTask();
        await afterNextFrame();
        return nestedPropertiesSettled();
      });
    };

    await assertSelectionModes();

    // Establish nested list-item baselines from nested list updates.
    nestedListNoneDragEnabled.scale = "l";
    nestedListNoneDragEnabled.selectionAppearance = "icon";
    nestedListNoneDragEnabled.interactionMode = "interactive";

    nestedListNoneDragEnabled.scale = "s";
    nestedListNoneDragEnabled.selectionAppearance = "highlight";
    nestedListNoneDragEnabled.interactionMode = "static";

    nestedListNone.scale = "l";
    nestedListNone.selectionAppearance = "icon";
    nestedListNone.interactionMode = "static";

    nestedListNone.scale = "s";
    nestedListNone.selectionAppearance = "highlight";
    nestedListNone.interactionMode = "interactive";

    nestedListMultiple.scale = "l";
    nestedListMultiple.selectionAppearance = "icon";
    nestedListMultiple.interactionMode = "static";

    nestedListMultiple.scale = "s";
    nestedListMultiple.selectionAppearance = "highlight";
    nestedListMultiple.interactionMode = "interactive";

    await waitForNestedPropertiesToSettle();
    await assertAllNestedProperties();

    // Trigger parent-list updates that should not overwrite nested-list item props.
    rootListOne.selectionMode = "single";
    rootListOne.scale = "m";
    rootListOne.selectionAppearance = "icon";
    rootListOne.interactionMode = "static";

    rootListTwo.selectionMode = "single";
    rootListTwo.scale = "m";
    rootListTwo.selectionAppearance = "icon";
    rootListTwo.interactionMode = "static";

    rootListThree.selectionMode = "single";
    rootListThree.scale = "m";
    rootListThree.selectionAppearance = "icon";
    rootListThree.interactionMode = "static";

    await afterNextFrame();
    await waitForNestedPropertiesToSettle();
    await assertAllNestedProperties();
  });
});

describe("themed", () => {
  describe("default", () => {
    themed(() => mount("calcite-list"), {
      "--calcite-list-background-color": {
        shadowSelector: `.${CSS.container}`,
        targetProp: "backgroundColor",
      },
    });
  });
});

describe("drag and drop", () => {
  mockConsole();

  afterEach(async () => {
    await commands.mouseUp();
  });

  it.each(["clone", "move"] as const)(
    "does not %s when returning over another item in a sort-disabled source",
    async (operation) => {
      const changed = vi.fn();
      const { el: source } = await mount<List>(
        <div style="display: flex; gap: 40px">
          <calcite-list
            canPull={() => (operation === "clone" ? "clone" : true)}
            drag-enabled
            group="copies"
            id="source"
            label="Source"
            sort-disabled
            style="width: 240px"
          >
            <calcite-list-item id="source-item" label="Source item" />
            <calcite-list-item id="source-sibling" label="Source sibling" />
          </calcite-list>
          <calcite-list
            drag-enabled
            group="copies"
            id="destination"
            label="Destination"
            oncalciteListOrderChange={changed}
            style="width: 240px"
          >
            <calcite-list-item id="destination-item" label="Destination item" />
          </calcite-list>
        </div>,
      );
      const handle = page.getBySelector("#source-item calcite-sort-handle");
      await expect.element(handle).toBeVisible();
      const item = page.getBySelector("#source-item").element();
      const sibling = page.getBySelector("#source-sibling").element();
      const destination = page.getBySelector("#destination");
      const target = page.getBySelector("#destination-item");
      const started = waitForEvent(source, "calciteListDragStart");
      const ended = waitForEvent(source, "calciteListDragEnd");

      await dragAndDrop(handle.element(), target.element(), "center", {
        afterFirstMove: () => started,
        skipPointerUp: true,
      });
      await expect.poll(() => item.parentElement).toBe(destination.element());
      const bounds = sibling.getBoundingClientRect();
      await commands.mouseMove(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
      await expect.poll(() => item.parentElement).toBe(source);
      await commands.mouseUp();
      await ended;

      expect(Array.from(source.children)).toEqual([item, sibling]);
      expect(destination.getBySelector("calcite-list-item").elements()).toEqual([target.element()]);
      expect(changed).not.toHaveBeenCalled();
    },
  );

  it("does not restore an item removed while its drag is canceled", async () => {
    await mount<List>(
      <div>
        <calcite-list drag-enabled group="removed-item" id="removed-source" label="Source">
          <calcite-list-item id="removed-source-item" label="Source item" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="removed-item"
          id="removed-destination"
          label="Destination"
        >
          <calcite-list-item id="removed-target-item" label="Target item" />
        </calcite-list>
      </div>,
    );
    const sourceItem = page.getBySelector("#removed-source-item").element();
    const handle = page.getBySelector("#removed-source-item calcite-sort-handle");
    const target = page.getBySelector("#removed-target-item").element();
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
    await expect.poll(() => sourceItem.parentElement?.id).toBe("removed-destination");
    sourceItem.remove();
    const targetBounds = target.getBoundingClientRect();
    await commands.mouseMove(
      targetBounds.left + targetBounds.width / 2,
      targetBounds.top + targetBounds.height / 2,
    );
    await afterNextFrame();
    await userEvent.keyboard("{Escape}");
    await commands.mouseUp();

    await expect.poll(() => sourceItem.isConnected).toBe(false);
    expect(page.getBySelector("#removed-source calcite-list-item").elements()).toHaveLength(0);
    expect(page.getBySelector("#removed-destination calcite-list-item").elements()).toEqual([
      target,
    ]);
  });

  it.each(["retained", "removed"] as const)(
    "restores an item when its destination is removed and its original sibling is %s",
    async (siblingState) => {
      const { el: source } = await mount<List>(
        <div>
          <calcite-list drag-enabled group="removed-destination" id="source" label="Source">
            <calcite-list-item id="source-item" label="Source item" />
            <calcite-list-item id="source-sibling" label="Original next sibling" />
            <calcite-list-item id="source-last" label="Last item" />
          </calcite-list>
          <calcite-list
            drag-enabled
            group="removed-destination"
            id="destination"
            label="Destination"
          >
            <calcite-list-item id="destination-item" label="Destination item" />
          </calcite-list>
        </div>,
      );
      const destination = page.getBySelector("#destination").element();
      const sourceItem = page.getBySelector("#source-item").element();
      const originalSibling = page.getBySelector("#source-sibling").element();
      const lastItem = page.getBySelector("#source-last").element();
      const handle = page.getBySelector("#source-item calcite-sort-handle");
      const target = page.getBySelector("#destination-item").element();
      const ended = vi.fn();
      source.addEventListener("calciteListDragEnd", ended);
      onTestFinished(() => commands.mouseUp());
      await expect.element(handle).toBeVisible();

      await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
      expect(sourceItem.parentElement).toBe(destination);
      if (siblingState === "removed") {
        originalSibling.remove();
      }
      destination.remove();
      await commands.mouseUp();
      await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

      expect(page.getBySelector("#source > calcite-list-item").elements()).toEqual(
        siblingState === "retained"
          ? [sourceItem, originalSibling, lastItem]
          : [lastItem, sourceItem],
      );
      expect(ended).toHaveBeenCalledWith(
        expect.objectContaining({
          detail: expect.objectContaining({
            fromEl: source,
            toEl: source,
            dragEl: sourceItem,
            oldIndex: 0,
            newIndex: siblingState === "retained" ? 0 : 1,
          }),
        }),
      );
    },
  );

  it("does not restore an item removed during a canceled same-list reorder", async () => {
    const { el: source } = await mount<List>(
      <calcite-list drag-enabled id="removed-reorder-source" label="Source">
        <calcite-list-item id="removed-reorder-item" label="A" />
        <calcite-list-item id="remaining-reorder-item" label="B" />
      </calcite-list>,
    );
    const sourceItem = page.getBySelector("#removed-reorder-item").element();
    const remainingItem = page.getBySelector("#remaining-reorder-item").element();
    const handle = page.getBySelector("#removed-reorder-item calcite-sort-handle");
    const target = page.getBySelector("#remaining-reorder-item").element();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
    sourceItem.remove();
    await userEvent.keyboard("{Escape}");
    await commands.mouseUp();
    await ended;

    expect(sourceItem.isConnected).toBe(false);
    expect(page.getBySelector("#removed-reorder-source calcite-list-item").elements()).toEqual([
      remainingItem,
    ]);
  });

  it.each([
    { action: "leave", outcome: "keeps the move when the pointer leaves the destination" },
    { action: "relocate", outcome: "keeps the move when the destination moves away" },
    {
      action: "clone",
      outcome: "keeps the accepted move when canPull changes outside destination",
    },
  ])("$outcome before release", async ({ action }) => {
    const { el: source } = await mount<List>(
      <div style="display: grid; grid-template-columns: 200px 200px; gap: 40px">
        <calcite-list drag-enabled group="moving-destination" id="moving-source" label="Source">
          <calcite-list-item id="moving-source-item" label="Source item" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="moving-destination"
          id="moving-destination"
          label="Destination"
        >
          <calcite-list-item id="moving-target-item" label="Target item" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#moving-destination");
    const sourceItem = page.getBySelector("#moving-source-item").element();
    const handle = page.getBySelector("#moving-source-item calcite-sort-handle");
    const target = page.getBySelector("#moving-target-item").element();
    const dragEnd = vi.fn();
    source.addEventListener("calciteListDragEnd", dragEnd);
    onTestFinished(() => commands.mouseUp());

    await expect.element(handle).toBeVisible();
    await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
    await expect.poll(() => sourceItem.parentElement).toBe(destination.element());
    const destinationItems = destination.getBySelector(
      "calcite-list-item:not([data-dnd-placeholder])",
    );
    const previewOrder = destinationItems.elements();
    expect(previewOrder).toHaveLength(2);
    if (action === "relocate") {
      destination.element().style.transform = "translateX(1000px)";
    } else {
      const bounds = destination.element().getBoundingClientRect();
      await commands.mouseMove(bounds.left + bounds.width / 2, bounds.bottom + 100);
      if (action === "clone") {
        await afterNextFrame();
        source.canPull = () => "clone";
      }
    }
    await commands.mouseUp();

    await vi.waitFor(() => expect(dragEnd).toHaveBeenCalledOnce());
    expect(sourceItem.parentElement).toBe(destination.element());
    expect(destinationItems.elements()).toEqual(previewOrder);
  });

  async function dragThroughPopulatedDestinationToEmptyList() {
    await mount(
      <div>
        <calcite-list drag-enabled group="feedback" id="source" label="Source">
          <calcite-list-item id="source-item" label="Source item" />
        </calcite-list>
        <calcite-list drag-enabled group="feedback" id="populated" label="Populated">
          <calcite-list-item id="existing-item" label="Existing item" />
        </calcite-list>
        <calcite-list drag-enabled group="feedback" id="empty" label="Empty">
          <div slot="empty-content">No items</div>
        </calcite-list>
      </div>,
    );
    const item = page.getBySelector("#source-item").element();
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    const empty = page.getBySelector("#empty").element();
    empty.style.blockSize = "100px";
    const emptyContent = page.getBySelector('#empty [slot="empty-content"]');
    await expect.element(emptyContent).toBeVisible();
    await expect.element(handle).toBeVisible();
    await dragAndDrop(handle.element(), page.getBySelector("#existing-item").element(), "bottom", {
      skipPointerUp: true,
    });
    await vi.waitFor(() => expect(item.parentElement?.id).toBe("populated"));

    const bounds = empty.getBoundingClientRect();
    await commands.mouseMove(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);

    await expect.element(emptyContent).not.toBeVisible();
    return { item, empty, emptyContent };
  }

  it("moves an item into an empty destination after dragging through a populated destination", async () => {
    const { item, empty } = await dragThroughPopulatedDestinationToEmptyList();
    await vi.waitFor(() => expect(item.parentElement).toBe(empty));
    await expect.element(page.getBySelector('#empty [slot="empty-content"]')).not.toBeVisible();
    const preview = page.getBySelector("#empty [data-dnd-placeholder]").element();
    expect(preview.getBoundingClientRect().top).toBe(empty.getBoundingClientRect().top);
    await commands.mouseUp();
    expect(item.parentElement).toBe(empty);
  });

  it("restores the source when a move through populated and empty destinations is canceled", async () => {
    const { item, empty, emptyContent } = await dragThroughPopulatedDestinationToEmptyList();
    await vi.waitFor(() => expect(item.parentElement).toBe(empty));

    await userEvent.keyboard("{Escape}");

    await vi.waitFor(() => expect(item.parentElement?.id).toBe("source"));
    await expect.element(emptyContent).toBeVisible();
  });

  it("restores the provisional source when that destination is removed after hovering a rejected list", async () => {
    await mount<List>(
      <div style="display: flex; gap: 40px">
        <calcite-list
          drag-enabled
          group="provisional-removal"
          id="source"
          label="Source"
          style="width: 240px"
        >
          <calcite-list-item id="provisional-source-item" label="Source item" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="provisional-removal"
          id="provisional"
          label="Provisional"
          style="width: 240px"
        >
          <calcite-list-item id="provisional-target" label="Provisional target" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="provisional-removal"
          id="rejected"
          label="Rejected"
          style="width: 240px"
        >
          <calcite-list-item id="rejected-target" label="Rejected target" />
        </calcite-list>
      </div>,
    );
    const sourceList = page.getBySelector("#source").element();
    const provisional = page.getBySelector("#provisional").element() as List["el"];
    const rejected = page.getBySelector("#rejected").element() as List["el"];
    const item = page.getBySelector("#provisional-source-item").element();
    const handle = page.getBySelector("#provisional-source-item calcite-sort-handle");
    let dragging = false;
    let rejectDrop!: () => void;
    const rejectedDrop = new Promise<void>((resolve) => (rejectDrop = resolve));
    rejected.canPut = () => {
      if (dragging) {
        rejectDrop();
        return false;
      }
      return true;
    };
    const ended = new Promise<void>((resolve) =>
      sourceList.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    onTestFinished(() => commands.mouseUp());
    await expect.element(handle).toBeVisible();

    await dragAndDrop(
      handle.element(),
      page.getBySelector("#provisional-target").element(),
      "bottom",
      { skipPointerUp: true },
    );
    await vi.waitFor(() => expect(item.parentElement).toBe(provisional));

    dragging = true;
    const rejectedTargetBounds = page
      .getBySelector("#rejected-target")
      .element()
      .getBoundingClientRect();
    await commands.mouseMove(
      rejectedTargetBounds.left + rejectedTargetBounds.width / 2,
      rejectedTargetBounds.top + rejectedTargetBounds.height / 2,
    );
    await rejectedDrop;
    await vi.waitFor(() => expect(item.parentElement).toBe(provisional));

    provisional.remove();
    await commands.mouseUp();
    await ended;

    expect(item.parentElement).toBe(sourceList);
  });

  async function setUpEmptyContentHover() {
    const { el } = await mount<List>(
      <div style="display: flex; gap: 40px">
        <calcite-list drag-enabled group="empty-hover" label="Source">
          <calcite-list-item id="hover-source-item" label="Source item" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="empty-hover"
          id="hover-destination"
          label="Destination"
          style="inline-size: 240px"
        >
          <div slot="empty-content">No items</div>
        </calcite-list>
      </div>,
    );
    const handle = page.getBySelector("#hover-source-item calcite-sort-handle");
    const destination = page.getBySelector("#hover-destination");
    const emptyContent = destination.getBySelector('[slot="empty-content"]');
    await expect.element(handle).toBeVisible();
    await expect.element(emptyContent).toBeVisible();
    return { el, handle, destination, emptyContent };
  }

  it("hides empty content during a copy hover and restores it when leaving", async () => {
    const { el, handle, destination, emptyContent } = await setUpEmptyContentHover();
    el.canPull = () => "clone";
    await dragAndDrop(handle.element(), destination.element(), "center", { skipPointerUp: true });
    await expect.element(emptyContent).not.toBeVisible();
    expect(emptyContent.element().getBoundingClientRect().height).toBe(0);

    const sourceBounds = el.getBoundingClientRect();
    await commands.mouseMove(
      sourceBounds.left + sourceBounds.width / 2,
      sourceBounds.top + sourceBounds.height / 2,
    );
    await expect.element(emptyContent).toBeVisible();

    const bounds = destination.element().getBoundingClientRect();
    await commands.mouseMove(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    await expect.element(emptyContent).not.toBeVisible();
    await commands.mouseUp();
    await expect.element(destination.getBySelector("calcite-list-item")).toBeInTheDocument();
    await expect.element(emptyContent).not.toBeVisible();
  });

  it("updates empty content after a peer disconnects during a drag and reconnects", async () => {
    const { container } = await mount<List>(
      <>
        <calcite-list drag-enabled group="feedback" id="source" label="Source">
          <calcite-list-item id="source-item" label="Source item" />
        </calcite-list>
        <calcite-list drag-enabled group="feedback" id="peer" label="Peer">
          <calcite-list-item id="peer-item" label="Peer item" />
          <div id="peer-empty-content" slot="empty-content">
            No items
          </div>
        </calcite-list>
        <calcite-list
          drag-enabled
          group="feedback"
          id="destination"
          label="Destination"
          style="min-block-size: 100px"
        />
      </>,
    );
    const peer = page.getBySelector("#peer").element();
    const peerItem = page.getBySelector("#peer-item").element();
    const emptyContent = page.getBySelector("#peer-empty-content");
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    await expect.element(handle).toBeVisible();
    await dragAndDrop(handle.element(), page.getBySelector("#destination").element(), "center", {
      skipPointerUp: true,
    });
    peer.remove();
    await commands.mouseUp();

    container.append(peer);
    peerItem.remove();

    await expect.element(emptyContent).toBeVisible();
  });

  it.each(["drop", "cancel", "return"] as const)(
    "keeps a copied item in its source (%s)",
    async (action) => {
      const { el: source } = await mount<List>(
        <div>
          <calcite-list drag-enabled group="copies" id="source" label="Source">
            <calcite-list-item id="source-item" label="Source item" />
          </calcite-list>
          <calcite-list drag-enabled group="copies" id="destination" label="Destination">
            <calcite-list-item id="destination-item" label="Destination item" />
          </calcite-list>
        </div>,
      );
      source.canPull = () => "clone";
      const item = page.getBySelector("#source-item").element();
      item.setAttribute("label", "Source item");
      const handle = page.getBySelector("#source-item calcite-sort-handle");
      await expect.element(handle).toBeVisible();
      const destination = page.getBySelector("#destination");
      const target = page.getBySelector("#destination-item").element();
      const sourceItem = page.getBySelector("#source").getBySelector("calcite-list-item");
      const sourceLabel = sourceItem.getBySelector(".label");
      const ended = waitForEvent(source, "calciteListDragEnd");

      await dragAndDrop(handle.element(), target, "center", { skipPointerUp: true });
      await expect.poll(() => item.parentElement).toBe(destination.element());
      await expect.element(sourceLabel).toBeVisible();
      await expect.element(sourceLabel).toHaveTextContent("Source item");

      if (action === "cancel") {
        await userEvent.keyboard("{Escape}");
      } else if (action === "return") {
        const bounds = sourceItem.element().getBoundingClientRect();
        await commands.mouseMove(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
        await afterNextFrame();
      }
      await commands.mouseUp();
      await ended;
      expect(item.parentElement).toBe(action === "drop" ? destination.element() : source);
      expect(destination.getBySelector("calcite-list-item").elements()).toHaveLength(
        action === "drop" ? 2 : 1,
      );
      await expect.element(sourceLabel).toBeVisible();
    },
  );

  async function renderNestedList() {
    return mount<List>(
      <calcite-list display-mode="nested" drag-enabled group="tree" id="root" label="Root">
        <calcite-list-item expanded id="parent" label="Parent">
          <calcite-list
            display-mode="nested"
            drag-enabled
            group="tree"
            id="children"
            label="Children"
          >
            <calcite-list-item expanded id="child" label="Child">
              <calcite-list drag-enabled group="tree" id="grandchildren" label="Grandchildren">
                <calcite-list-item id="grandchild-one" label="Grandchild one" />
                <calcite-list-item id="grandchild-two" label="Grandchild two" />
                <calcite-list-item id="grandchild-three" label="Grandchild three" />
              </calcite-list>
            </calcite-list-item>
          </calcite-list>
        </calcite-list-item>
        <calcite-list-item id="root-sibling" label="Root sibling" />
      </calcite-list>,
    );
  }

  it("keeps grandchild reordering inside the nested list", async () => {
    const { el } = await renderNestedList();
    const list = page.getBySelector("#grandchildren").element() as List["el"];
    const firstItem = page.getBySelector("#grandchild-one");
    const handle = firstItem.getBySelector("calcite-sort-handle");
    const target = page.getBySelector("#grandchild-three");
    await expect.element(handle).toBeVisible();
    await expect.element(target).toBeVisible();
    const onDragStart = vi.fn();
    const onOrderChange = vi.fn();
    const onDragEnd = vi.fn();
    const onAncestorOrderChange = vi.fn();
    list.addEventListener("calciteListDragStart", onDragStart);
    list.addEventListener("calciteListOrderChange", onOrderChange);
    list.addEventListener("calciteListDragEnd", onDragEnd);
    el.addEventListener("calciteListOrderChange", onAncestorOrderChange);

    await dragAndDrop(handle.element(), target.element(), "center", { moveSteps: 20 });

    await vi.waitFor(() => expect(onDragEnd).toHaveBeenCalledOnce());
    expect(Array.from(list.children, (item) => item.id)).toEqual([
      "grandchild-two",
      "grandchild-three",
      "grandchild-one",
    ]);
    const expectedDetail = {
      dragEl: firstItem.element(),
      fromEl: list,
      toEl: list,
      oldIndex: 0,
      newIndex: 2,
    };
    expect(onDragStart).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        target: list,
        detail: expect.objectContaining({ ...expectedDetail, newIndex: null }),
      }),
    );
    expect(onOrderChange).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ target: list, detail: expect.objectContaining(expectedDetail) }),
    );
    expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ target: list, detail: expect.objectContaining(expectedDetail) }),
    );
    expect(onAncestorOrderChange).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ target: list, detail: expect.objectContaining(expectedDetail) }),
    );
  });

  it("copies into a nested list within the source's bounds", async () => {
    const { el } = await renderNestedList();
    el.canPull = () => "clone";
    const item = page.getBySelector("#root-sibling");
    const handle = item.getBySelector("calcite-sort-handle").getByRole("button");
    const destination = page.getBySelector("#grandchildren");
    const target = page.getBySelector("#grandchild-two");
    const original = item.element();
    original.setAttribute("label", "Root sibling");
    const started = vi.fn();
    const ended = vi.fn();
    el.addEventListener("calciteListDragStart", started);
    el.addEventListener("calciteListDragEnd", ended);
    onTestFinished(() => commands.mouseUp());

    // Start on the actionable button and cross the activation threshold without leaving the source row.
    await userEvent.hover(handle);
    await commands.mouseDown();
    const sourceBounds = original.getBoundingClientRect();
    await commands.mouseMove(
      sourceBounds.left + sourceBounds.width / 2,
      sourceBounds.top + sourceBounds.height / 2,
    );
    await vi.waitFor(() => expect(started).toHaveBeenCalledOnce());
    const { left, width, bottom } = target.element().getBoundingClientRect();
    await commands.mouseMove(left + width / 2, bottom - 1);
    await expect.poll(() => original.parentElement).toBe(destination.element());
    await commands.mouseUp();

    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
    expect(original.parentElement).toBe(destination.element());
    await expect
      .element(page.getBySelector("#root > calcite-list-item").last())
      .toHaveProperty("label", "Root sibling");
  });

  it.each(["clone", "move"] as const)(
    "cancels a %s to an ancestor when returning to the sort-disabled source",
    async (operation) => {
      const { el: ancestor } = await renderNestedList();
      const source = page.getBySelector("#grandchildren").element() as List["el"];
      source.sortDisabled = true;
      source.canPull = () => (operation === "clone" ? "clone" : true);
      const item = page.getBySelector("#grandchild-one").element();
      item.setAttribute("label", "Grandchild one");
      const returnTarget = page.getBySelector("#grandchildren > calcite-list-item").first();
      const handle = page.getBySelector("#grandchild-one calcite-sort-handle");
      const changed = vi.fn();
      ancestor.addEventListener("calciteListOrderChange", changed);
      const started = waitForEvent(source, "calciteListDragStart");
      const ended = waitForEvent(source, "calciteListDragEnd");
      await expect.element(handle).toBeVisible();

      await dragAndDrop(handle.element(), page.getBySelector("#root-sibling").element(), "bottom", {
        afterFirstMove: () => started,
        moveSteps: 10,
        skipPointerUp: true,
      });
      await expect.poll(() => item.parentElement).toBe(ancestor);
      await expect
        .element(returnTarget)
        .toHaveProperty("label", operation === "clone" ? "Grandchild one" : "Grandchild two");
      const { left, top, width, height } = returnTarget.element().getBoundingClientRect();
      await commands.mouseMove(left + width / 2, top + height / 2);
      await expect.poll(() => item.parentElement).toBe(source);
      await commands.mouseUp();
      await ended;

      expect(Array.from(source.children, ({ id }) => id)).toEqual([
        "grandchild-one",
        "grandchild-two",
        "grandchild-three",
      ]);
      expect(Array.from(ancestor.children, ({ id }) => id)).toEqual(["parent", "root-sibling"]);
      expect(changed).not.toHaveBeenCalled();
    },
  );

  it("allows moving a grandchild into an ancestor list", async () => {
    const { el } = await renderNestedList();
    const source = page.getBySelector("#grandchildren").element() as List["el"];
    const firstItem = page.getBySelector("#grandchild-one");
    const handle = firstItem.getBySelector("calcite-sort-handle");
    const target = page.getBySelector("#root-sibling");
    const onSourceDragStart = vi.fn();
    const onSourceOrderChange = vi.fn();
    const onSourceDragEnd = vi.fn();
    const onDestinationDragStart = vi.fn();
    const onDestinationOrderChange = vi.fn();
    const onDestinationDragEnd = vi.fn();
    source.addEventListener("calciteListDragStart", onSourceDragStart);
    source.addEventListener("calciteListOrderChange", onSourceOrderChange);
    source.addEventListener("calciteListDragEnd", onSourceDragEnd);
    el.addEventListener("calciteListDragStart", onDestinationDragStart);
    el.addEventListener("calciteListOrderChange", onDestinationOrderChange);
    el.addEventListener("calciteListDragEnd", onDestinationDragEnd);
    await expect.element(handle).toBeVisible();
    await expect.element(target).toBeVisible();

    await dragAndDrop(handle.element(), target.element(), "bottom");

    await vi.waitFor(() => {
      expect(firstItem.element().parentElement).toBe(el);
      expect(Array.from(el.children, (item) => item.id)).toEqual([
        "parent",
        "root-sibling",
        "grandchild-one",
      ]);
    });
    const expectedDetail = {
      dragEl: firstItem.element(),
      fromEl: source,
      toEl: el,
      oldIndex: 0,
      newIndex: 2,
    };
    const startEvent = expect.objectContaining({
      target: source,
      detail: expect.objectContaining({ ...expectedDetail, toEl: source, newIndex: null }),
    });
    const sourceEvent = expect.objectContaining({
      target: source,
      detail: expect.objectContaining(expectedDetail),
    });
    const destinationEvent = expect.objectContaining({
      target: el,
      detail: expect.objectContaining(expectedDetail),
    });
    expect(onSourceDragStart).toHaveBeenCalledExactlyOnceWith(startEvent);
    expect(onSourceOrderChange).toHaveBeenCalledExactlyOnceWith(sourceEvent);
    expect(onSourceDragEnd).toHaveBeenCalledExactlyOnceWith(sourceEvent);
    expect(onDestinationDragStart).toHaveBeenCalledExactlyOnceWith(startEvent);
    expect(onDestinationOrderChange).toHaveBeenCalledTimes(2);
    expect(onDestinationOrderChange).toHaveBeenCalledWith(sourceEvent);
    expect(onDestinationOrderChange).toHaveBeenCalledWith(destinationEvent);
    expect(onDestinationDragEnd).toHaveBeenCalledExactlyOnceWith(sourceEvent);
  });

  it.skipIf(server.browser !== "chromium")(
    "reorders items by dragging the sort handle with touch",
    async () => {
      const { el } = await mount<List>(
        <div style="max-block-size: 160px; overflow: auto">
          <calcite-list drag-enabled id="touch-sort-list" label="Touch sorting">
            <calcite-list-item id="first" label="First" />
            <calcite-list-item id="second" label="Second" />
          </calcite-list>
          <div style="block-size: 240px" />
        </div>,
      );
      const list = page.getBySelector("#touch-sort-list");
      const handle = list.getBySelector("#second calcite-sort-handle");
      const target = list.getBySelector("#first");
      await expect.element(handle).toBeVisible();

      const session = cdp();
      await session.send("Emulation.setTouchEmulationEnabled", { enabled: true });
      onTestFinished(async () => {
        await session.send("Emulation.setTouchEmulationEnabled", { enabled: false });
      });

      const handleRect = handle.element().getBoundingClientRect();
      const targetRect = target.element().getBoundingClientRect();
      const frameRect = window.frameElement!.getBoundingClientRect();
      const scale = frameRect.width / window.innerWidth;
      const x = frameRect.left + (handleRect.left + handleRect.width / 2) * scale;
      const startY = frameRect.top + (handleRect.top + handleRect.height / 2) * scale;
      const endY = frameRect.top + (targetRect.top + targetRect.height / 4) * scale;
      const orderChange = vi.fn();
      el.addEventListener("calciteListOrderChange", orderChange);

      await session.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y: startY }],
      });
      for (let step = 1; step <= 4; step++) {
        await session.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x, y: startY + ((endY - startY) * step) / 4 }],
        });
        await afterNextFrame();
      }
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });

      await vi.waitFor(() => expect(orderChange).toHaveBeenCalledOnce());
      expect(el.firstElementChild?.id).toBe("second");
    },
  );

  it("moves items between lists with the same group", async () => {
    await mount(
      <div>
        <calcite-list drag-enabled group="letters" id="first" label="First">
          <calcite-list-item id="a" label="A" value="a" />
          <calcite-list-item id="b" label="B" value="b" />
        </calcite-list>
        <calcite-list drag-enabled group="letters" id="second" label="Second">
          <calcite-list-item id="c" label="C" value="c" />
          <calcite-list-item id="d" label="D" value="d" />
        </calcite-list>
      </div>,
    );

    const draggedItem = page.getBySelector("#d").element() as ListItem["el"];
    const sourceList = page.getBySelector("#second").element() as List["el"];
    const destinationList = page.getBySelector("#first").element() as List["el"];
    const targetItemLocator = page.getBySelector("#b");
    const handle = page.getBySelector("#d calcite-sort-handle");
    await expect.element(targetItemLocator).toBeVisible();
    await expect.element(handle).toBeVisible();
    const targetItem = targetItemLocator.element();
    const onSourceDragStart = vi.fn();
    const onSourceOrderChange = vi.fn();
    const onSourceDragEnd = vi.fn();
    const onDestinationDragStart = vi.fn();
    const onDestinationOrderChange = vi.fn();
    const onDestinationDragEnd = vi.fn();
    sourceList.addEventListener("calciteListDragStart", onSourceDragStart);
    sourceList.addEventListener("calciteListOrderChange", onSourceOrderChange);
    sourceList.addEventListener("calciteListDragEnd", onSourceDragEnd);
    destinationList.addEventListener("calciteListDragStart", onDestinationDragStart);
    destinationList.addEventListener("calciteListOrderChange", onDestinationOrderChange);
    destinationList.addEventListener("calciteListDragEnd", onDestinationDragEnd);

    await dragAndDrop(handle.element(), targetItem, "bottom");
    await vi.waitFor(() => expect(onSourceDragEnd).toHaveBeenCalledOnce());

    expect(Array.from(destinationList.children, (item) => item.id)).toEqual(["a", "b", "d"]);
    expect(Array.from(sourceList.children, (item) => item.id)).toEqual(["c"]);
    const expectedDetail = {
      dragEl: draggedItem,
      fromEl: sourceList,
      toEl: destinationList,
      oldIndex: 1,
      newIndex: 2,
    };
    expect(onSourceDragStart).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        target: sourceList,
        detail: expect.objectContaining({
          ...expectedDetail,
          toEl: sourceList,
          newIndex: null,
        }),
      }),
    );
    expect(onSourceOrderChange).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        target: sourceList,
        detail: expect.objectContaining(expectedDetail),
      }),
    );
    expect(onDestinationOrderChange).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        target: destinationList,
        detail: expect.objectContaining(expectedDetail),
      }),
    );
    expect(onDestinationOrderChange).toHaveBeenCalledBefore(onSourceOrderChange);
    expect(onSourceOrderChange).toHaveBeenCalledBefore(onSourceDragEnd);
    expect(onSourceDragEnd).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        target: sourceList,
        detail: expect.objectContaining(expectedDetail),
      }),
    );
    expect(onDestinationDragStart).not.toHaveBeenCalled();
    expect(onDestinationDragEnd).not.toHaveBeenCalled();
  });

  it("does not move items between lists with different groups", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="source-item" label="A" value="a" />
          <calcite-list-item label="Source sibling" value="source-sibling" />
        </calcite-list>
        <calcite-list drag-enabled group="numbers" id="destination" label="Destination">
          <calcite-list-item id="destination-item" label="1" value="1" />
        </calcite-list>
      </div>,
    );

    const sourceItem = page.getBySelector("#source-item");
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    const destinationItem = page.getBySelector("#destination-item").element() as ListItem["el"];
    const canPull = vi.fn<NonNullable<List["canPull"]>>(() => true);
    source.canPull = canPull;
    await expect.element(handle).toBeInTheDocument();
    const dragEnd = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );

    await dragAndDrop(handle.element(), destinationItem, "bottom");
    await dragEnd;

    expect(sourceItem.element().parentElement).toBe(source);
    expect(canPull).toHaveBeenCalledWith(
      expect.objectContaining({
        fromEl: source,
        toEl: destinationItem.parentElement,
        dragEl: sourceItem.element(),
        oldIndex: undefined,
        newIndex: undefined,
      }),
    );
  });

  it("keeps an accepted transfer when the destination group changes during the drag", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="source-item" label="A" />
        </calcite-list>
        <calcite-list drag-enabled group="letters" id="destination" label="Destination">
          <calcite-list-item id="destination-item" label="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#source-item").element();
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    const target = page.getBySelector("#destination-item").element();
    await expect.element(handle).toBeVisible();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );

    await dragAndDrop(handle.element(), target, "bottom", {
      moveSteps: 1,
      afterFirstMove: async () => {
        await vi.waitFor(() => expect(sourceItem.parentElement).toBe(destination));
        destination.group = "numbers";
      },
    });
    await ended;

    expect(sourceItem.parentElement).toBe(destination);
  });

  it("allows canPut to override a group mismatch without canPull", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="source-item" label="A" value="a" />
        </calcite-list>
        <calcite-list drag-enabled group="numbers" id="destination" label="Destination">
          <calcite-list-item id="destination-item" label="1" value="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#source-item").element();
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    const target = page.getBySelector("#destination-item").element();
    destination.canPut = () => true;
    await expect.element(handle).toBeVisible();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );

    await dragAndDrop(handle.element(), target, "bottom");
    await ended;

    expect(sourceItem.parentElement?.id).toBe("destination");
  });

  async function renderSourceAndDestination(sourceGroup?: string) {
    await mount<List>(
      <div>
        <calcite-list drag-enabled group={sourceGroup} id="source" label="Source">
          <calcite-list-item id="source-item" label="A" value="a" />
        </calcite-list>
        <calcite-list drag-enabled group="numbers" id="destination" label="Destination">
          <calcite-list-item id="destination-item" label="1" value="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#source-item").element();
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    await expect.element(handle).toBeVisible();
    return { destination, handle, sourceItem };
  }

  it("allows canPut to accept an ungrouped source by pointer", async () => {
    const { destination, handle, sourceItem } = await renderSourceAndDestination();
    const source = page.getBySelector("#source").element() as List["el"];
    source.canPull = () => false;
    destination.canPut = () => true;

    await dragAndDrop(
      handle.element(),
      page.getBySelector("#destination-item").element(),
      "bottom",
    );

    await vi.waitFor(() => expect(sourceItem.parentElement).toBe(destination));
  });

  it.each([true, false])(
    "honors canPull=%s when canPut accepts a different group",
    async (pullAllowed) => {
      const { el: source } = await mount<List>(
        <div>
          <calcite-list drag-enabled group="letters" id="source" label="Source">
            <calcite-list-item id="source-item" label="A" value="a" />
            <calcite-list-item label="Source sibling" value="source-sibling" />
          </calcite-list>
          <calcite-list drag-enabled group="numbers" id="destination" label="Destination">
            <calcite-list-item id="destination-item" label="1" value="1" />
            <calcite-list-item id="destination-sibling" label="2" value="2" />
          </calcite-list>
        </div>,
      );
      const destination = page.getBySelector("#destination").element() as List["el"];
      const sourceItem = page.getBySelector("#source-item").element();
      const handle = page.getBySelector("#source-item calcite-sort-handle");
      const target = page.getBySelector("#destination-item").element();
      const canPull = vi.fn<NonNullable<List["canPull"]>>(() => pullAllowed);
      const canPut = vi.fn<NonNullable<List["canPut"]>>(() => true);
      source.canPull = canPull;
      destination.canPut = canPut;
      await expect.element(handle).toBeVisible();
      const ended = vi.fn();
      source.addEventListener("calciteListDragEnd", ended);

      await dragAndDrop(handle.element(), target, "bottom");
      await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
      expect(canPull).toHaveBeenCalledWith(
        expect.objectContaining({
          fromEl: source,
          toEl: destination,
          dragEl: sourceItem,
          oldIndex: undefined,
          newIndex: undefined,
        }),
      );
      const putCalls = canPut.mock.calls.filter(
        ([detail]) => detail.fromEl === source && detail.toEl === destination,
      );
      expect(putCalls.length > 0).toBe(pullAllowed);
      expect(
        putCalls.every(
          ([detail]) =>
            detail.fromEl === source &&
            detail.toEl === destination &&
            detail.dragEl === sourceItem &&
            detail.oldIndex === undefined &&
            detail.newIndex === undefined,
        ),
      ).toBe(true);
      expect(sourceItem.parentElement).toBe(pullAllowed ? destination : source);
      expect(Array.from(destination.children, (item) => item.id)).toEqual(
        pullAllowed
          ? ["destination-item", "source-item", "destination-sibling"]
          : ["destination-item", "destination-sibling"],
      );
    },
  );

  it("rejects the transfer when canPull returns false", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="source-item" label="A" value="a" />
        </calcite-list>
        <calcite-list drag-enabled group="letters" id="destination" label="Destination">
          <calcite-list-item id="destination-item" label="B" value="b" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const item = page.getBySelector("#source-item").element();
    const handle = page.getBySelector("#source-item calcite-sort-handle");
    const target = page.getBySelector("#destination-item").element();
    await expect.element(handle).toBeVisible();
    const canPull = vi.fn<NonNullable<List["canPull"]>>(() => false);
    source.canPull = canPull;
    await afterNextTask();
    canPull.mockClear();
    const ended = vi.fn();
    source.addEventListener("calciteListDragEnd", ended);

    await dragAndDrop(handle.element(), target, "bottom");
    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

    const transferCalls = canPull.mock.calls.filter(([detail]) => detail.toEl === destination);
    expect(transferCalls.length).toBeGreaterThan(0);
    expect(transferCalls).toEqual(
      expect.arrayContaining([
        [
          expect.objectContaining({
            fromEl: source,
            toEl: destination,
            dragEl: item,
            oldIndex: undefined,
            newIndex: undefined,
          }),
        ],
      ]),
    );
    expect(canPull.mock.calls.every(([detail]) => detail.toEl !== source)).toBe(true);
    expect(item.parentElement).toBe(source);
  });

  it("keeps an accepted transfer when canPut changes after hover", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="mutable-policy" id="source" label="Source">
          <calcite-list-item id="mutable-policy-source-item" label="A" />
        </calcite-list>
        <calcite-list drag-enabled group="mutable-policy" id="destination" label="Destination">
          <calcite-list-item id="mutable-policy-target-item" label="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#mutable-policy-source-item").element();
    const handle = page.getBySelector("#mutable-policy-source-item calcite-sort-handle");
    const target = page.getBySelector("#mutable-policy-target-item").element();
    const policyResults: boolean[] = [];
    let canAccept = true;
    destination.canPut = () => {
      policyResults.push(canAccept);
      return canAccept;
    };
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "top", { skipPointerUp: true });
    expect(sourceItem.parentElement).toBe(destination);
    canAccept = false;
    await commands.mouseUp();
    await ended;

    expect(policyResults).toContain(true);
    expect(policyResults).not.toContain(false);
    expect(sourceItem.parentElement).toBe(destination);
    expect(Array.from(destination.children)).toEqual([sourceItem, target]);
  });

  it("cancels the drop when the destination is disabled", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="disabled-during-policy" id="source" label="Source">
          <calcite-list-item id="disabled-during-policy-source-item" label="A" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="disabled-during-policy"
          id="destination"
          label="Destination"
        >
          <calcite-list-item id="disabled-during-policy-target-item" label="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#disabled-during-policy-source-item").element();
    const handle = page.getBySelector("#disabled-during-policy-source-item calcite-sort-handle");
    const target = page.getBySelector("#disabled-during-policy-target-item").element();
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
    expect(sourceItem.parentElement).toBe(destination);
    destination.disabled = true;
    await commands.mouseUp();
    await ended;

    expect(destination.disabled).toBe(true);
    expect(sourceItem.parentElement).toBe(source);
  });

  it("keeps an item removed during an accepted transfer deleted", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="policy-removal" id="source" label="Source">
          <calcite-list-item id="policy-removal-source-item" label="A" />
        </calcite-list>
        <calcite-list drag-enabled group="policy-removal" id="destination" label="Destination">
          <calcite-list-item id="policy-removal-target-item" label="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#policy-removal-source-item").element();
    const handle = page.getBySelector("#policy-removal-source-item calcite-sort-handle");
    const target = page.getBySelector("#policy-removal-target-item").element();
    destination.canPut = () => true;
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
    expect(sourceItem.parentElement).toBe(destination);
    sourceItem.remove();
    await commands.mouseUp();
    await ended;

    expect(sourceItem.isConnected).toBe(false);
  });

  it("does not move an item into an empty destination that canPut rejects", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="empty-rejected" id="source" label="Source">
          <calcite-list-item id="empty-rejected-source-item" label="A" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="empty-rejected"
          id="destination"
          label="Destination"
          style="block-size: 100px; inline-size: 400px"
        />
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#empty-rejected-source-item").element();
    const handle = page.getBySelector("#empty-rejected-source-item calcite-sort-handle");
    const canPut = vi.fn(() => false);
    destination.canPut = canPut;
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), destination, "center", { skipPointerUp: true });

    expect(canPut).toHaveBeenCalled();
    expect(sourceItem.parentElement).toBe(source);
    await commands.mouseUp();
    await ended;
    expect(sourceItem.parentElement).toBe(source);
  });

  it("does not append after a row drop is rejected", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="reject-row" id="source" label="Source">
          <calcite-list-item id="reject-row-source-item" label="A" />
        </calcite-list>
        <calcite-list drag-enabled group="reject-row" id="destination" label="Destination">
          <calcite-list-item id="reject-row-first-item" label="1" />
          <calcite-list-item id="reject-row-last-item" label="2" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#reject-row-source-item").element();
    const handle = page.getBySelector("#reject-row-source-item calcite-sort-handle");
    const target = page.getBySelector("#reject-row-first-item").element();
    const canPut = vi.fn(() => false);
    destination.canPut = canPut;
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "top", { skipPointerUp: true });

    expect(canPut).toHaveBeenCalled();
    expect(sourceItem.parentElement).toBe(source);
    await commands.mouseUp();
    await ended;
    expect(sourceItem.parentElement).toBe(source);
  });

  it.each(["move", "clone"] as const)(
    "keeps an accepted %s when its insertion target is removed",
    async (operation) => {
      const { el: source } = await mount<List>(
        <div>
          <calcite-list drag-enabled group="removed-target" id="source" label="Source">
            <calcite-list-item id="removed-target-source-item" label="A" />
          </calcite-list>
          <calcite-list
            drag-enabled
            group="removed-target"
            id="destination"
            label="Destination"
            style="block-size: 100px"
          >
            <calcite-list-item id="removed-target-row" label="1" />
            <calcite-list-item id="removed-target-second" label="2" />
            <calcite-list-item id="removed-target-third" label="3" />
          </calcite-list>
        </div>,
      );
      const destination = page.getBySelector("#destination").element() as List["el"];
      const sourceItem = page.getBySelector("#removed-target-source-item").element();
      const handle = page.getBySelector("#removed-target-source-item calcite-sort-handle");
      const target = page.getBySelector("#removed-target-row").element();
      source.canPull = operation === "clone" ? () => "clone" : undefined;
      await afterNextTask();
      const ended = vi.fn();
      const sourceOrderChange = vi.fn();
      const destinationOrderChange = vi.fn();
      source.addEventListener("calciteListDragEnd", ended);
      source.addEventListener("calciteListOrderChange", sourceOrderChange);
      destination.addEventListener("calciteListOrderChange", destinationOrderChange);
      await expect.element(handle).toBeVisible();

      await dragAndDrop(handle.element(), target, "top", { skipPointerUp: true });
      await expect.poll(() => sourceItem.parentElement).toBe(destination);
      target.remove();
      await commands.mouseUp();
      await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

      expect(target.isConnected).toBe(false);
      expect(sourceItem.parentElement).toBe(destination);
      const expectedDetail = {
        dragEl: sourceItem,
        fromEl: source,
        toEl: destination,
        oldIndex: 0,
        newIndex: 0,
      };
      expect(sourceOrderChange).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ detail: expect.objectContaining(expectedDetail) }),
      );
      expect(destinationOrderChange).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ detail: expect.objectContaining(expectedDetail) }),
      );
      expect(ended).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ detail: expect.objectContaining(expectedDetail) }),
      );
      expect(Array.from(destination.children, (item) => item.id)).toEqual([
        sourceItem.id,
        "removed-target-second",
        "removed-target-third",
      ]);
    },
  );

  it("keeps the item in its source when the destination is removed", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="removed-destination" id="source" label="Source">
          <calcite-list-item id="removed-destination-source-item" label="A" />
        </calcite-list>
        <calcite-list drag-enabled group="removed-destination" id="destination" label="Destination">
          <calcite-list-item id="removed-destination-row" label="1" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#removed-destination-source-item").element();
    const handle = page.getBySelector("#removed-destination-source-item calcite-sort-handle");
    const target = page.getBySelector("#removed-destination-row").element();
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "top", { skipPointerUp: true });
    expect(sourceItem.parentElement).toBe(destination);
    destination.remove();
    await commands.mouseUp();
    await ended;

    expect(destination.isConnected).toBe(false);
    expect(sourceItem.parentElement).toBe(source);
  });

  it("keeps the insertion point movable when the destination is at capacity", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list
          drag-enabled
          group="capacity-reorder"
          id="capacity-reorder-source"
          label="Source"
        >
          <calcite-list-item id="capacity-reorder-source-item" label="A" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="capacity-reorder"
          id="capacity-reorder-destination"
          label="Destination"
        >
          <calcite-list-item id="capacity-reorder-first" label="1" />
          <calcite-list-item id="capacity-reorder-last" label="2" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#capacity-reorder-destination").element() as List["el"];
    const sourceItem = page.getBySelector("#capacity-reorder-source-item").element();
    const handle = page.getBySelector("#capacity-reorder-source-item calcite-sort-handle");
    const firstItem = page.getBySelector("#capacity-reorder-first").element();
    const lastItem = page.getBySelector("#capacity-reorder-last").element();
    const policyCalls: Array<{ childCount: number; newIndex: number | undefined }> = [];
    destination.canPut = ({ newIndex, toEl }) => {
      policyCalls.push({ childCount: toEl.children.length, newIndex });
      return toEl.children.length < 3;
    };
    await afterNextTask();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), firstItem, "top", { skipPointerUp: true });
    expect(sourceItem.parentElement).toBe(destination);
    const lastBounds = lastItem.getBoundingClientRect();
    await commands.mouseMove(lastBounds.left + lastBounds.width / 2, lastBounds.bottom - 1);
    await afterNextFrame();
    const destinationItems = () =>
      Array.from(destination.children).filter(
        (child) =>
          child.localName === "calcite-list-item" && !child.hasAttribute("data-dnd-placeholder"),
      );
    expect(destinationItems()).toEqual([firstItem, lastItem, sourceItem]);
    await commands.mouseUp();
    await ended;

    expect(policyCalls).toContainEqual({ childCount: 2, newIndex: undefined });
    expect(sourceItem.parentElement).toBe(destination);
    expect(destinationItems()).toEqual([firstItem, lastItem, sourceItem]);
  });

  it.each(["top", "bottom"] as const)(
    "uses the accepted canPut decision when a move fills the destination at the %s",
    async (position) => {
      const { el: source } = await mount<List>(
        <div>
          <calcite-list drag-enabled group="capacity" id="source" label="Source">
            <calcite-list-item id="capacity-source-item" label="A" />
          </calcite-list>
          <calcite-list drag-enabled group="capacity" id="capacity-destination" label="Destination">
            <calcite-list-item id="capacity-target-item" label="1" />
          </calcite-list>
        </div>,
      );
      const destination = page.getBySelector("#capacity-destination").element() as List["el"];
      const sourceItem = page.getBySelector("#capacity-source-item").element();
      const handle = page.getBySelector("#capacity-source-item calcite-sort-handle");
      const target = page.getBySelector("#capacity-target-item").element();
      const policyCalls: Array<{
        accepted: boolean;
        childCount: number;
        newIndex: number | undefined;
      }> = [];
      destination.canPut = ({ newIndex, toEl }) => {
        const accepted = toEl.children.length < 2;
        policyCalls.push({ accepted, childCount: toEl.children.length, newIndex });
        return accepted;
      };
      await expect.element(handle).toBeVisible();
      const ended = new Promise<void>((resolve) =>
        source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
      );

      await dragAndDrop(handle.element(), target, position);
      await ended;

      expect(policyCalls).toContainEqual({
        accepted: true,
        childCount: 1,
        newIndex: undefined,
      });
      expect(sourceItem.parentElement).toBe(destination);
      expect(destination.children).toContain(sourceItem);
    },
  );

  it("reorders within a list when cross-list policies are configured", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="first" label="A" />
          <calcite-list-item id="second" label="B" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="letters"
          id="destination"
          label="Destination"
          style="margin-block-start: 160px"
        >
          <calcite-list-item label="C" />
        </calcite-list>
      </div>,
    );
    const handle = page.getBySelector("#first calcite-sort-handle");
    await expect.element(handle).toBeVisible();
    const canPull = vi.fn<NonNullable<List["canPull"]>>(() => true);
    source.canPull = canPull;
    await afterNextTask();
    canPull.mockClear();
    const started = vi.fn();
    const changed = vi.fn();
    const ended = vi.fn();
    source.addEventListener("calciteListDragStart", started);
    source.addEventListener("calciteListOrderChange", changed);
    source.addEventListener("calciteListDragEnd", ended);

    const detail = {
      dragEl: page.getBySelector("#first").element(),
      fromEl: source,
      toEl: source,
      oldIndex: 0,
      newIndex: 1,
    };
    await dragAndDrop(handle.element(), page.getBySelector("#second").element(), "bottom");
    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
    expect(Array.from(source.children, (item) => item.id)).toEqual(["second", "first"]);
    expect(started).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ detail: { ...detail, newIndex: null } }),
    );
    expect(changed).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail }));
    expect(ended).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ detail }));
  });

  it("accepts a pointer drop after the list's final item is transferred out", async () => {
    const { el: source } = await mount(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="source-item" label="Source item" value="source-item" />
        </calcite-list>
        <calcite-list drag-enabled group="letters" id="destination" label="Destination">
          <div
            id="destination-empty-content"
            slot="empty-content"
            style="min-block-size: 160px; inline-size: 200px; display: grid; place-items: center"
          >
            Drop an item here
          </div>
          <calcite-list-item id="last-item" label="Last item" value="last-item" />
        </calcite-list>
      </div>,
    );
    const sourceLocator = page.getBySelector("#source");
    const destination = page.getBySelector("#destination").element() as List["el"];
    const emptyContent = page.getBySelector("#destination-empty-content");
    const sourceDragHandle = sourceLocator.getBySelector("#source-item calcite-sort-handle");
    const lastItemDragHandle = page.getBySelector("#last-item calcite-sort-handle");
    const sourceItem = sourceLocator.getBySelector("#source-item").element() as ListItem["el"];
    const lastItem = page.getBySelector("#last-item").element() as ListItem["el"];

    await expect.element(sourceDragHandle).toBeInTheDocument();
    await expect.element(lastItemDragHandle).toBeInTheDocument();
    const emptied = new Promise<void>((resolve) =>
      destination.addEventListener("calciteListOrderChange", () => resolve(), { once: true }),
    );

    await dragAndDrop(lastItemDragHandle.element(), sourceItem, "bottom");
    await emptied;
    expect(lastItem.parentElement).toBe(source);
    await expect.element(emptyContent).toBeVisible();

    const refilled = vi.fn();
    destination.addEventListener("calciteListOrderChange", refilled, { once: true });
    await dragAndDrop(sourceDragHandle.element(), emptyContent.element(), "center", {
      skipPointerUp: true,
    });
    await expect.element(emptyContent).not.toBeVisible();
    const bounds = destination.getBoundingClientRect();
    await commands.mouseMove(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    await commands.mouseUp();
    await vi.waitFor(() => expect(refilled).toHaveBeenCalled());

    expect(sourceItem.parentElement).toBe(destination);
    await expect.element(emptyContent).not.toBeVisible();
  });

  it("honors canPut and supports canPull cloning between grouped lists", async () => {
    await mount(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="source-one" label="One" value="one" />
          <calcite-list-item id="source-two" label="Two" value="two" />
        </calcite-list>
        <calcite-list drag-enabled group="letters" id="destination" label="Destination">
          <calcite-list-item id="destination-one" label="Three" value="three" />
        </calcite-list>
      </div>,
    );
    const source = page.getBySelector("#source").element() as List["el"];
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#source-one").element() as ListItem["el"];
    const metadata = { key: "value" };
    sourceItem.metadata = metadata;
    const click = vi.fn();
    sourceItem.addEventListener("click", click);
    const sourceHandle = page.getBySelector("#source-one calcite-sort-handle");
    sourceItem.setAttribute("value", "one");
    const destinationItemLocator = page.getBySelector("#destination-one");
    await expect.element(destinationItemLocator).toBeVisible();
    await expect.element(sourceHandle).toBeInTheDocument();
    const destinationItem = destinationItemLocator.element();
    const sourceItems = page.getBySelector("#source > calcite-list-item");
    const destinationItems = page.getBySelector("#destination > calcite-list-item");
    const dragEnd = vi.fn();
    source.addEventListener("calciteListDragEnd", dragEnd);
    let updateOnDragStart = false;
    source.addEventListener("calciteListDragStart", () => {
      if (updateOnDragStart) {
        sourceItem.setAttribute("data-drag-state", "updated");
      }
    });

    source.canPull = () => "clone";
    destination.canPut = () => false;

    const waitForListDragEnd = (list: List["el"]): Promise<void> =>
      new Promise((resolve) => {
        list.addEventListener("calciteListDragEnd", () => resolve(), { once: true });
      });

    const rejectedDragEnd = waitForListDragEnd(source);
    await dragAndDrop(sourceHandle.element(), destinationItem);
    await rejectedDragEnd;
    await afterNextFrame();

    const sourceValues = () => [
      (sourceItems.nth(0).element() as ListItem["el"]).value,
      (sourceItems.nth(1).element() as ListItem["el"]).value,
    ];
    expect(sourceValues().sort()).toEqual(["one", "two"]);
    expect((destinationItems.nth(0).element() as ListItem["el"]).value).toBe("three");

    destination.canPut = () => true;
    updateOnDragStart = true;
    const cloneDragEnd = waitForListDragEnd(source);
    await dragAndDrop(sourceHandle.element(), destinationItem);
    await cloneDragEnd;

    await vi.waitFor(() =>
      expect(
        [
          (destinationItems.nth(0).element() as ListItem["el"]).value,
          (destinationItems.nth(1).element() as ListItem["el"]).value,
        ].sort(),
      ).toEqual(["one", "three"]),
    );
    await vi.waitFor(() => expect(sourceValues().sort()).toEqual(["one", "two"]));
    const sourceClone = page.getBySelector('#source > calcite-list-item[value="one"]');
    expect(sourceItem.parentElement).toBe(destination);
    expect(sourceClone.element()).not.toBe(sourceItem);
    expect(sourceClone.element().id).toBe("");
    expect(sourceClone.element().getAttribute("data-drag-state")).toBeNull();
    expect(sourceItem.getAttribute("data-drag-state")).toBe("updated");
    expect((sourceClone.element() as ListItem["el"]).metadata).toBeUndefined();
    expect(sourceItem.metadata).toBe(metadata);
    expect(dragEnd).toHaveBeenLastCalledWith(
      expect.objectContaining({ detail: expect.objectContaining({ dragEl: sourceItem }) }),
    );
    sourceItem.click();
    expect(click).toHaveBeenCalledOnce();
  });

  it.each(["stays connected", "disconnects"])(
    "keeps a move in the last accepted list when the rejecting list %s",
    async (rejectedState) => {
      await mount(
        <div>
          <calcite-list drag-enabled group="reject-after-move" id="source" label="Source">
            <calcite-list-item id="reject-after-move-source" label="A" />
          </calcite-list>
          <calcite-list drag-enabled group="reject-after-move" id="accepted" label="Accepted">
            <calcite-list-item id="reject-after-move-accepted" label="B" />
          </calcite-list>
          <calcite-list drag-enabled group="reject-after-move" id="rejected" label="Rejected">
            <calcite-list-item id="reject-after-move-rejected" label="C" />
          </calcite-list>
        </div>,
      );
      const source = page.getBySelector("#source").element();
      const accepted = page.getBySelector("#accepted").element() as List["el"];
      const rejected = page.getBySelector("#rejected").element() as List["el"];
      const sourceItem = page.getBySelector("#reject-after-move-source").element();
      const acceptedTarget = page.getBySelector("#reject-after-move-accepted").element();
      const rejectedTarget = page.getBySelector("#reject-after-move-rejected").element();
      const handle = page.getBySelector("#reject-after-move-source calcite-sort-handle");
      const canPut = vi.fn(() => false);
      accepted.canPut = () => true;
      rejected.canPut = canPut;
      await afterNextTask();
      const ended = new Promise<void>((resolve) =>
        source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
      );
      await expect.element(handle).toBeVisible();

      await dragAndDrop(handle.element(), acceptedTarget, "bottom", { skipPointerUp: true });
      expect(sourceItem.parentElement).toBe(accepted);
      const acceptedOrder = Array.from(accepted.children).filter(
        (item) => !item.hasAttribute("data-dnd-placeholder"),
      );

      await commands.mouseMove(
        rejectedTarget.getBoundingClientRect().left +
          rejectedTarget.getBoundingClientRect().width / 2,
        rejectedTarget.getBoundingClientRect().top +
          rejectedTarget.getBoundingClientRect().height / 2,
      );
      await vi.waitFor(() => expect(canPut).toHaveBeenCalled());
      expect(sourceItem.parentElement).toBe(accepted);
      expect(
        Array.from(accepted.children).filter((item) => !item.hasAttribute("data-dnd-placeholder")),
      ).toEqual(acceptedOrder);

      if (rejectedState === "disconnects") {
        rejected.remove();
      }

      await commands.mouseUp();
      await ended;

      expect(sourceItem.parentElement).toBe(accepted);
      expect(
        Array.from(accepted.children).filter((item) => !item.hasAttribute("data-dnd-placeholder")),
      ).toEqual(acceptedOrder);
    },
  );

  it.each([
    ["group mismatch", false, false],
    ["canPut", true, false],
    ["canPut after a source insertion", true, true],
  ] as const)(
    "keeps a same-list reorder when %s rejects the drop",
    async (_rejection, rejectsWithCanPut, insertSourceItem) => {
      const { el: source } = await mount<List>(
        <div>
          <calcite-list drag-enabled group="same-list-reorder" id="source" label="Source">
            <calcite-list-item id="same-list-reorder-source" label="A" />
            <calcite-list-item id="same-list-reorder-target" label="B" />
          </calcite-list>
          <calcite-list
            drag-enabled
            group={rejectsWithCanPut ? "same-list-reorder" : "other-group"}
            id="destination"
            label="Destination"
          >
            <calcite-list-item id="same-list-reorder-destination" label="C" />
          </calcite-list>
        </div>,
      );
      const destination = page.getBySelector("#destination").element() as List["el"];
      const handle = page.getBySelector("#same-list-reorder-source calcite-sort-handle");
      const sourceItem = page
        .getBySelector("#same-list-reorder-source")
        .element() as ListItem["el"];
      const target = page.getBySelector("#same-list-reorder-target").element();
      const destinationTarget = page.getBySelector("#same-list-reorder-destination").element();
      let alreadyRejected = false;
      const canPut = vi.fn(() => {
        // A second check in the same collision pass would turn a rejection into a transfer.
        if (alreadyRejected) {
          return true;
        }
        alreadyRejected = true;
        queueMicrotask(() => {
          alreadyRejected = false;
        });
        return false;
      });
      if (rejectsWithCanPut) {
        destination.canPut = canPut;
      }
      const ended = new Promise<void>((resolve) =>
        source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
      );
      const onDragEnd = vi.fn();
      source.addEventListener("calciteListDragEnd", onDragEnd, { once: true });
      await afterNextTask();
      await expect.element(handle).toBeVisible();

      await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
      const destinationBounds = destinationTarget.getBoundingClientRect();
      await commands.mouseMove(
        destinationBounds.left + destinationBounds.width / 2,
        destinationBounds.top + destinationBounds.height / 2,
      );
      await afterNextFrame();
      if (rejectsWithCanPut) {
        await vi.waitUntil(() => canPut.mock.calls.length > 0);
      }
      if (insertSourceItem) {
        const insertedItem = document.createElement("calcite-list-item");
        insertedItem.id = "same-list-reorder-inserted";
        insertedItem.label = "X";
        source.prepend(insertedItem);
        await afterNextTask();
      }
      const expectedOrder = insertSourceItem ? ["X", "B", "A"] : ["B", "A"];
      expect(
        page
          .getBySelector("#source > calcite-list-item")
          .elements()
          .filter((item) => !item.hasAttribute("data-dnd-placeholder"))
          .map((item) => (item as ListItem["el"]).label),
      ).toEqual(expectedOrder);
      await commands.mouseUp();
      await ended;

      expect(
        page
          .getBySelector("#source > calcite-list-item")
          .elements()
          .filter((item) => !item.hasAttribute("data-dnd-placeholder"))
          .map((item) => (item as ListItem["el"]).label),
      ).toEqual(expectedOrder);
      expect(sourceItem.parentElement).toBe(source);
      expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          detail: expect.objectContaining({ newIndex: expectedOrder.length - 1 }),
        }),
      );
    },
  );

  it("moves into a nested list within the bounds of a sort-disabled source", async () => {
    const { el: root } = await renderNestedList();
    root.sortDisabled = true;
    await afterNextTask();

    const item = page.getBySelector("#root-sibling");
    const handle = item.getBySelector("calcite-sort-handle");
    const destination = page.getBySelector("#grandchildren");
    const target = page.getBySelector("#grandchild-two");
    await expect.element(handle).toBeVisible();
    await expect.element(target).toBeVisible();

    await dragAndDrop(handle.element(), target.element(), "bottom", { moveSteps: 20 });

    await expect.poll(() => item.element().parentElement).toBe(destination.element());
  });

  it("isolates transfer policy details between canPull and canPut", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="letters" id="source" label="Source">
          <calcite-list-item id="policy-source-item" label="A" />
        </calcite-list>
        <calcite-list drag-enabled group="numbers" id="destination" label="Destination">
          <calcite-list-item id="policy-target-item" label="1" />
          <calcite-list-item id="policy-sibling" label="2" />
        </calcite-list>
      </div>,
    );
    const destination = page.getBySelector("#destination").element() as List["el"];
    const sourceItem = page.getBySelector("#policy-source-item").element();
    const handle = page.getBySelector("#policy-source-item calcite-sort-handle");
    const target = page.getBySelector("#policy-target-item").element();
    const canPull = vi.fn<NonNullable<List["canPull"]>>((detail) => {
      detail.toEl = source;
      detail.newIndex = 99;
      return true;
    });
    const canPut = vi.fn<NonNullable<List["canPut"]>>(() => true);
    source.canPull = canPull;
    destination.canPut = canPut;
    await expect.element(handle).toBeVisible();

    await dragAndDrop(handle.element(), target, "bottom");
    await vi.waitFor(() => expect(sourceItem.parentElement).toBe(destination));

    const transferCalls = canPut.mock.calls.filter(
      ([detail]) => detail.fromEl === source && detail.toEl === destination,
    );
    expect(transferCalls.length).toBeGreaterThan(0);
    expect(
      transferCalls.every(
        ([detail]) =>
          detail.fromEl === source &&
          detail.toEl === destination &&
          detail.dragEl === sourceItem &&
          detail.oldIndex === undefined &&
          detail.newIndex === undefined,
      ),
    ).toBe(true);
    expect(Array.from(destination.children, (item) => item.id)).toEqual([
      "policy-target-item",
      "policy-source-item",
      "policy-sibling",
    ]);
  });

  it("uses the destination row height when placing a copied item", async () => {
    const { el: source } = await mount<List>(
      <div style="display: flex; align-items: start; gap: 20px">
        <calcite-list
          drag-enabled
          group="copy-sizing"
          id="copy-sizing-source"
          label="Source"
          style="flex: none; width: 120px"
        >
          <calcite-list-item
            description="Some text that wraps quite differently in a narrow source than in the wider destination."
            id="copy-sizing-item"
            label="Copied"
          />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="copy-sizing"
          id="copy-sizing-destination"
          label="Destination"
          style="flex: none; width: 240px"
        >
          <calcite-list-item id="copy-sizing-first" label="First" />
          <calcite-list-item id="copy-sizing-target" label="Middle" />
          <calcite-list-item id="copy-sizing-last" label="Last" />
        </calcite-list>
      </div>,
    );
    source.canPull = () => "clone";
    await afterNextTask();

    const sourceItem = page.getBySelector("#copy-sizing-item").element();
    const sourceHeight = sourceItem.getBoundingClientRect().height;
    const handle = page.getBySelector("#copy-sizing-item calcite-sort-handle");
    const first = page.getBySelector("#copy-sizing-first").element();
    const target = page.getBySelector("#copy-sizing-target").element();
    const last = page.getBySelector("#copy-sizing-last").element();
    const destination = page.getBySelector("#copy-sizing-destination").element();
    const ended = new Promise<void>((resolve) =>
      source.addEventListener("calciteListDragEnd", () => resolve(), { once: true }),
    );
    await expect.element(handle).toBeVisible();
    onTestFinished(() => commands.mouseUp());

    await dragAndDrop(handle.element(), target, "top", { skipPointerUp: true });

    const placeholder = page.getBySelector(
      '#copy-sizing-destination [data-dnd-placeholder="hidden"]',
    );
    expect(placeholder.element().getBoundingClientRect().height).toBeLessThan(sourceHeight);

    await commands.mouseUp();
    await ended;

    expect(Array.from(destination.children)).toEqual([first, sourceItem, target, last]);
    expect(source.children).toHaveLength(1);
    expect(source.children[0]).not.toBe(sourceItem);
  });

  it("holds the insertion point between rows when copying from a sort-disabled catalog", async () => {
    const { el: source } = await mount<List>(
      <div style="display: flex; align-items: start; gap: 20px">
        <calcite-list
          drag-enabled
          group="catalog"
          label="Catalog"
          sort-disabled
          style="width: 160px"
        >
          <calcite-list-item id="catalog-map" label="Map" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="catalog"
          id="collection"
          label="Collection"
          style="width: 160px"
        >
          <calcite-list-item id="collection-camera" label="Camera" />
          <calcite-list-item id="collection-compass" label="Compass" />
        </calcite-list>
      </div>,
    );
    source.canPull = () => "clone";
    const handle = page.getBySelector("#catalog-map calcite-sort-handle");
    const compass = page.getBySelector("#collection-compass").element();
    const collection = page.getBySelector("#collection").element();
    const ended = waitForEvent(source, "calciteListDragEnd");
    await expect.element(handle).toBeVisible();
    const { left, top, width, height } = compass.getBoundingClientRect();

    await dragAndDrop(handle.element(), compass, "top", { skipPointerUp: true });
    await commands.mouseMove(left + width / 2, top + height * 0.75);
    await afterNextFrame();
    await commands.mouseMove(left + width / 2, top + height * 0.25);
    await afterNextFrame();
    await commands.mouseUp();
    await ended;

    expect(Array.from(collection.children, (row) => row.id)).toEqual([
      "collection-camera",
      "catalog-map",
      "collection-compass",
    ]);
  });

  it("keeps an item in its accepted list when the hovered row moves outside sorting", async () => {
    const { el: source } = await mount<List>(
      <div style="display: flex; gap: 40px">
        <calcite-list drag-enabled group="stale-target" id="source" label="Source">
          <calcite-list-item id="dragged" label="Dragged item" />
        </calcite-list>
        <calcite-list drag-enabled group="stale-target" id="destination" label="Destination">
          <calcite-list-item id="target" label="Target row" />
        </calcite-list>
        <div id="unregistered" style="width: 240px" />
      </div>,
    );
    const dragged = page.getBySelector("#dragged").element();
    const target = page.getBySelector("#target").element();
    const destination = page.getBySelector("#destination").element();
    const unregistered = page.getBySelector("#unregistered").element();
    const handle = page.getBySelector("#dragged calcite-sort-handle");
    const ended = new Promise<ListDragDetail>((resolve) =>
      source.addEventListener(
        "calciteListDragEnd",
        (event) => resolve((event as CustomEvent<ListDragDetail>).detail),
        { once: true },
      ),
    );
    onTestFinished(() => commands.mouseUp());

    await expect.element(handle).toBeVisible();
    await dragAndDrop(handle.element(), target, "bottom", { skipPointerUp: true });
    await expect.poll(() => dragged.parentElement).toBe(destination);

    unregistered.append(target);
    const { left, top, width, height } = target.getBoundingClientRect();
    await commands.mouseMove(left + width / 2, top + height / 2);
    await afterNextFrame();
    await afterNextFrame();

    expect(dragged.parentElement).toBe(destination);
    await commands.mouseUp();
    expect((await ended).toEl).toBe(destination);
    expect(dragged.parentElement).toBe(destination);
  });

  // Vitest's iframe scaling can shift a pointer placed exactly on the 5 px boundary.
  it.each([
    { offset: 4.99, accepts: true },
    { offset: 5.01, accepts: false },
  ])("handles a drop $offset px below a zero-height list", async ({ offset, accepts }) => {
    const { el: source } = await mount<List>(
      <div style="display: flex; align-items: flex-start; gap: 40px; padding: 20px">
        <calcite-list drag-enabled group="letters" id="source" label="Source" style="width: 240px">
          <calcite-list-item id="dragged" label="A" />
        </calcite-list>
        <calcite-list
          drag-enabled
          group="letters"
          id="destination"
          label="Destination"
          style="width: 240px"
        />
      </div>,
    );
    const destination = page.getBySelector("#destination").element();
    const dragged = page.getBySelector("#dragged").element();
    const handle = page.getBySelector("#dragged calcite-sort-handle");
    const ended = vi.fn();
    source.addEventListener("calciteListDragEnd", ended);
    onTestFinished(() => commands.mouseUp());

    await expect.element(handle).toBeVisible();
    await dragAndDrop(handle.element(), dragged, "center", { skipPointerUp: true });

    const { left, top, width, height } = destination.getBoundingClientRect();
    expect(height).toBe(0);
    await commands.mouseMove(left + width / 2, top + offset);
    await afterNextFrame();
    const expectedParent = accepts ? destination : source;
    await expect.poll(() => dragged.parentElement).toBe(expectedParent);
    await commands.mouseUp();

    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
    expect(dragged.parentElement).toBe(expectedParent);
  });

  it.each(["source group", "destination group", "canPut", "canPull"] as const)(
    "honors %s changes before the pointer enters the destination",
    async (change) => {
      const { el: source } = await mount<List>(
        <div style="display: flex; gap: 40px">
          <calcite-list
            drag-enabled
            group="letters"
            id="source"
            label="Source"
            style="width: 240px"
          >
            <calcite-list-item id="dragged" label="A" />
          </calcite-list>
          <calcite-list
            drag-enabled
            group="numbers"
            id="destination"
            label="Destination"
            style="width: 240px"
          >
            <calcite-list-item id="target" label="1" />
          </calcite-list>
        </div>,
      );
      const destination = page.getBySelector("#destination").element() as List["el"];
      const dragged = page.getBySelector("#dragged").element();
      const handle = page.getBySelector("#dragged calcite-sort-handle");
      const target = page.getBySelector("#target").element();
      const canPull = vi.fn(() => true);
      const ended = vi.fn();
      source.addEventListener("calciteListDragEnd", ended);
      onTestFinished(() => commands.mouseUp());

      await expect.element(handle).toBeVisible();
      await dragAndDrop(handle.element(), dragged, "center", { skipPointerUp: true });
      if (change === "source group") {
        source.group = "numbers";
      } else if (change === "destination group") {
        destination.group = "letters";
      } else if (change === "canPut") {
        destination.canPut = () => true;
      } else {
        source.canPull = canPull;
      }
      await afterNextFrame();

      const { left, top, width, height } = target.getBoundingClientRect();
      await commands.mouseMove(left + width / 2, top + height / 2);
      const pullOnly = change === "canPull";
      await vi.waitUntil(() =>
        pullOnly ? canPull.mock.calls.length > 0 : dragged.parentElement === destination,
      );
      await commands.mouseUp();

      await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
      expect(dragged.parentElement).toBe(pullOnly ? source : destination);
    },
  );

  it("copies the original content when cloning is enabled by a drag-start listener", async () => {
    const { el: source } = await mount<List>(
      <div>
        <calcite-list drag-enabled group="snapshot" id="source" label="Source">
          <calcite-list-item id="dragged" label="Dragged item">
            <span slot="content-bottom">Before drag</span>
          </calcite-list-item>
        </calcite-list>
        <calcite-list drag-enabled group="snapshot" id="destination" label="Destination">
          <calcite-list-item id="target" label="Target" />
        </calcite-list>
      </div>,
    );
    const handle = page.getBySelector("#dragged calcite-sort-handle");
    const dragged = page.getBySelector("#dragged").element();
    const target = page.getBySelector("#target").element();
    const ended = vi.fn();
    const started = vi.fn(() => {
      source.canPull = () => "clone";
      dragged.setAttribute("data-snapshot", "during");
      dragged.querySelector("span")!.textContent = "During drag";
    });
    dragged.setAttribute("data-snapshot", "before");
    source.addEventListener("calciteListDragStart", started);
    source.addEventListener("calciteListDragEnd", ended);
    onTestFinished(() => commands.mouseUp());

    await expect.element(handle).toBeVisible();
    await dragAndDrop(handle.element(), target, "bottom", {
      afterFirstMove: () => vi.waitFor(() => expect(started).toHaveBeenCalledOnce()),
    });
    await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());

    const copy = page.getBySelector("#source > calcite-list-item");
    await expect.element(copy).toHaveAttribute("data-snapshot", "before");
    await expect.element(copy.getByText("Before drag")).toBeVisible();
    await expect
      .element(page.getBySelector("#destination > #dragged"))
      .toHaveAttribute("data-snapshot", "during");
  });

  it.each(["outside the handle", "initially disabled", "disabled after setup"] as const)(
    "does not start a pointer drag when %s",
    async (scenario) => {
      const { el } = await mount<List>(
        <calcite-list drag-enabled>
          <calcite-list-item dragDisabled={scenario === "initially disabled"} label="First">
            <span slot="content-bottom">Outside the handle</span>
          </calcite-list-item>
          <calcite-list-item label="Second" />
        </calcite-list>,
      );
      const items = page.getBySelector("calcite-list > calcite-list-item");
      const first = items.nth(0);
      const handle = first.getBySelector("calcite-sort-handle");
      await expect.element(handle).toBeVisible();
      const firstItem = first.element() as ListItem["el"];
      const secondItem = items.nth(1).element();
      if (scenario === "disabled after setup") {
        await afterNextFrame();
        firstItem.dragDisabled = true;
      }
      await expect.element(handle).toHaveProperty("disabled", scenario !== "outside the handle");
      const started = vi.fn();
      const sorted = vi.fn();
      const ended = vi.fn();
      el.addEventListener("calciteListDragStart", started);
      el.addEventListener("calciteListOrderChange", sorted);
      el.addEventListener("calciteListDragEnd", ended);
      onTestFinished(() => commands.mouseUp());

      const activator =
        scenario === "outside the handle" ? first.getByText("Outside the handle") : handle;
      await dragAndDrop(activator.element(), secondItem, "bottom");
      await afterNextFrame();

      expect(started).not.toHaveBeenCalled();
      expect(sorted).not.toHaveBeenCalled();
      expect(items.elements()).toEqual([firstItem, secondItem]);

      firstItem.dragDisabled = false;
      await expect.element(handle).toHaveProperty("disabled", false);
      await dragAndDrop(handle.element(), secondItem, "bottom");

      await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce());
      expect(started).toHaveBeenCalledOnce();
      expect(sorted).toHaveBeenCalledOnce();
      expect(items.elements()).toEqual([secondItem, firstItem]);
    },
  );
});
