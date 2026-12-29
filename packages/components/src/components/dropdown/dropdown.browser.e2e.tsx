import { Fragment, h, JsxNode } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { Locator, page, userEvent } from "vitest/browser";
import { isDropdownGroup } from "../dropdown-group/resources";
import {
  accessible,
  defaults,
  disabled,
  floatingUIOwner,
  focusable,
  hidden,
  openClose,
  reflects,
  renders,
  scalePropagates,
  themed,
  topLayer,
} from "../../tests/common";
import { mockConsole } from "../../tests/utils/logging";
import { CSS } from "./resources";
import type { Dropdown } from "./dropdown";
import type { DropdownItem } from "../dropdown-item/dropdown-item";
import type { List } from "../list/list";

mockConsole(["warn", "error"]);

function trackFocusUpdates(component: Dropdown): () => Promise<void> {
  const pending: Promise<void>[] = [];
  const initialFocus = component["setInitialActiveItem"];
  const itemFocus = component["scrollActiveItemIntoView"];
  const hoverClose = component["closeHoverDropdown"];
  let openingStarted = false;

  // There is no public completion signal for focus requests that bail without moving focus.
  component["setInitialActiveItem"] = () => {
    openingStarted = true;
    const update = initialFocus.call(component);
    pending.push(update);
    return update;
  };
  component["scrollActiveItemIntoView"] = (...args) => {
    const update = itemFocus.apply(component, args);
    pending.push(update);
    return update;
  };
  component["closeHoverDropdown"] = (event) => {
    const update = hoverClose.call(component, event);
    pending.push(update);
    return update;
  };

  onTestFinished(() => {
    component["setInitialActiveItem"] = initialFocus;
    component["scrollActiveItemIntoView"] = itemFocus;
    component["closeHoverDropdown"] = hoverClose;
  });

  return async () => {
    await expect.poll(() => openingStarted).toBe(true);
    await component.updateComplete;
    while (pending.length) {
      await Promise.all(pending.splice(0));
      await component.updateComplete;
    }
  };
}

describe("defaults", () => {
  defaults(() => mount("calcite-dropdown"), {
    offsetDistance: 0,
    offsetSkidding: 0,
    open: false,
    scale: "m",
    placement: "bottom-start",
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-dropdown"),
    [
      {
        propertyName: "offsetDistance",
        value: 10,
      },
      {
        propertyName: "offsetSkidding",
        value: 10,
      },
      {
        propertyName: "scale",
        value: "m",
      },
      {
        propertyName: "width",
        value: "m",
      },
      {
        propertyName: "placement",
        value: "bottom-start",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-dropdown"));
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-dropdown>
          <calcite-dropdown-group>
            <calcite-dropdown-item />
          </calcite-dropdown-group>
        </calcite-dropdown>,
        mountOptions,
      ),
    { targetSelector: "calcite-dropdown-group, calcite-dropdown-item" },
  );
});

function renderDropdown(): JsxNode {
  return <calcite-dropdown>{renderDropdownContent()}</calcite-dropdown>;
}

function renderDropdownContent(): JsxNode {
  return (
    <>
      <calcite-button slot="trigger">Open dropdown</calcite-button>
      <calcite-dropdown-group id="group-1">
        <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
        <calcite-dropdown-item id="item-2" selected>
          Dropdown Item Content
        </calcite-dropdown-item>
        <calcite-dropdown-item id="item-3">Dropdown Item Content</calcite-dropdown-item>
      </calcite-dropdown-group>
    </>
  );
}

describe("panel + empty filterable list", () => {
  async function mountPanelWithFilterableList() {
    await mount(
      <calcite-panel heading="Issue #3048" style="height: 200px; width: 320px;">
        <calcite-list filter-enabled>
          <calcite-dropdown placement="bottom-end" slot="filter-actions-end" type="click">
            <calcite-action icon="sort-descending" slot="trigger" title="Sort" />
            <calcite-dropdown-group selection-mode="single">
              <calcite-dropdown-item>Display name</calcite-dropdown-item>
              <calcite-dropdown-item>Type</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
          <calcite-list-item description="calcite!" label="calcite" />
          <calcite-list-item description="calcite" label="calcite" />
        </calcite-list>
      </calcite-panel>,
    );

    const dropdown = page.getBySelector("calcite-dropdown");
    const list = page.getBySelector("calcite-list").element() as List["el"];
    await expect.element(list).toHaveProperty("filteredItems.length", 2);
    return { dropdown, list };
  }

  it("does not give the closed dropdown wrapper height when filtering a List to no results #3048", async () => {
    const { dropdown, list } = await mountPanelWithFilterableList();

    await expect.element(dropdown.getBySelector('calcite-action[title="Sort"]')).toBeVisible();
    await userEvent.fill(page.getBySelector("calcite-list calcite-filter input"), "numbers");
    await expect.element(list).toHaveProperty("filteredItems.length", 0);
    await expect.element(dropdown).toHaveProperty("open", false);

    const wrapper = dropdown.getBySelector(`.${CSS.wrapper}`);
    expect(wrapper.element().getBoundingClientRect().height).toBe(0);
  });

  it("keeps the filter-action dropdown open when filtering a List returns no results", async () => {
    const { dropdown, list } = await mountPanelWithFilterableList();

    await userEvent.click(dropdown.getBySelector('calcite-action[title="Sort"]'));
    await expect.element(dropdown).toHaveProperty("open", true);

    list.filterText = "numbers";
    await expect.element(list).toHaveProperty("filteredItems.length", 0);
    await expect.element(dropdown).toHaveProperty("open", true);
  });
});

function renderReferenceElementDropdown(): JsxNode {
  return (
    <>
      <calcite-dropdown reference-element="trigger">
        <calcite-dropdown-group id="group-1">
          <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
          <calcite-dropdown-item id="item-2" selected>
            Dropdown Item Content
          </calcite-dropdown-item>
          <calcite-dropdown-item id="item-3">Dropdown Item Content</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
      <calcite-button id="trigger">Open dropdown</calcite-button>
    </>
  );
}

function renderDropdownWithGroupTitle(): JsxNode {
  return (
    <calcite-dropdown>
      <calcite-button slot="trigger">Open dropdown</calcite-button>
      <calcite-dropdown-group group-title="Group one" id="group-1">
        <calcite-dropdown-item id="grouped-item-1">Dropdown Item Content</calcite-dropdown-item>
        <calcite-dropdown-item id="grouped-item-2">Dropdown Item Content</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  );
}

function renderReferenceElementDropdownWithGroupTitle(): JsxNode {
  return (
    <>
      <calcite-dropdown reference-element="trigger">
        <calcite-dropdown-group group-title="Group one" id="group-1">
          <calcite-dropdown-item id="grouped-item-1">Dropdown Item Content</calcite-dropdown-item>
          <calcite-dropdown-item id="grouped-item-2">Dropdown Item Content</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
      <calcite-button id="trigger">Open dropdown</calcite-button>
    </>
  );
}

function renderDropdownSelectionModeContent(): JsxNode {
  return (
    <calcite-dropdown>
      <calcite-button id="trigger" slot="trigger">
        Open dropdown
      </calcite-button>
      <calcite-dropdown-group id="group-1" selection-mode="multiple">
        <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
        <calcite-dropdown-item id="item-2" selected>
          Dropdown Item Content
        </calcite-dropdown-item>
        <calcite-dropdown-item id="item-3" selected>
          Dropdown Item Content
        </calcite-dropdown-item>
      </calcite-dropdown-group>
      <calcite-dropdown-group id="group-2" selection-mode="single">
        <calcite-dropdown-item id="item-4">Dropdown Item Content</calcite-dropdown-item>
        <calcite-dropdown-item id="item-5" selected>
          Dropdown Item Content
        </calcite-dropdown-item>
      </calcite-dropdown-group>
      <calcite-dropdown-group id="group-3" selection-mode="none">
        <calcite-dropdown-item id="item-6">Dropdown Item Content</calcite-dropdown-item>
        <calcite-dropdown-item href="google.com" id="item-7">
          Dropdown Item Content
        </calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  );
}

describe("renders", () => {
  renders(() => mount(renderDropdown), { display: "inline-block" });
});

describe("accessible", () => {
  const setUpOpenDropdown = async () => {
    const result = await mount<Dropdown>(renderDropdownSelectionModeContent);
    result.el.open = true;
    await expect
      .element(page.getBySelector("calcite-dropdown [popover]:popover-open"))
      .toBeInTheDocument();
    return result;
  };

  accessible(setUpOpenDropdown);
});

describe("accessible reference element", () => {
  accessible(() => mount(renderReferenceElementDropdown));
});

describe("focusable", () => {
  focusable(() => mount(renderDropdown), {
    focusTargetSelector: '[slot="trigger"]',
  });
});

describe("owns a floating-ui", () => {
  floatingUIOwner(
    () =>
      mount<Dropdown>(
        <calcite-dropdown>
          <calcite-button slot="trigger">Open</calcite-button>
          <calcite-dropdown-group selection-mode="single">
            <calcite-dropdown-item id="item-1" selected>
              1
            </calcite-dropdown-item>
            <calcite-dropdown-item id="item-2">2</calcite-dropdown-item>
            <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>,
      ),
    "open",
    {
      shadowSelector: `.${CSS.wrapper}`,
    },
  );
});

describe("disabled", () => {
  disabled(
    () =>
      mount(
        <calcite-dropdown>
          <calcite-button slot="trigger">Open</calcite-button>
          <calcite-dropdown-group selection-mode="single">
            <calcite-dropdown-item id="item-1" selected>
              1
            </calcite-dropdown-item>
            <calcite-dropdown-item id="item-2">2</calcite-dropdown-item>
            <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>,
      ),
    {
      focusTarget: {
        tab: "calcite-button",
        click: {
          pointer: "calcite-dropdown-item",
          method: "body",
        },
      },
    },
  );
});

describe("openClose", () => {
  openClose((mountOptions) => mount(renderDropdown, mountOptions));

  describe("with reference element", () => {
    openClose((mountOptions) => mount(renderReferenceElementDropdown, mountOptions));
  });
});

describe("top layer placement", () => {
  topLayer(() => mount("calcite-dropdown"));
});

describe("hover type", () => {
  function renderHoverDropdownHTML(): JsxNode {
    return (
      <calcite-dropdown type="hover">
        <calcite-action id="trigger" slot="trigger">
          Open dropdown
        </calcite-action>
        <calcite-dropdown-group selection-mode="single">
          <calcite-dropdown-item id="item-1"> Dropdown Item Content</calcite-dropdown-item>
          <calcite-dropdown-item id="item-2" selected>
            Dropdown Item Content
          </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
    );
  }

  it("opens on focusin", async () => {
    const { el } = await mount<Dropdown>(renderHoverDropdownHTML);

    await expect.element(el).toHaveProperty("open", false);

    page.getByRole("button").element().focus();
    await expect.element(page.getBySelector("#item-1")).toHaveFocus();

    await expect.element(el).toHaveProperty("open", true);
  });

  it("does not move focus when opened or closed by pointer hover", async () => {
    const { el, component } = await mount<Dropdown>(
      <div>
        {renderHoverDropdownHTML()}
        <button id="outside-focus-target" type="button">
          Outside
        </button>
      </div>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    const dropdown = page.getBySelector("calcite-dropdown");

    await userEvent.click(outside);
    await userEvent.hover(dropdown);

    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();

    await userEvent.hover(outside);

    await expect.element(el).toHaveProperty("open", false);
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();
  });

  it("starts keyboard navigation from an item focused directly in a hover-opened menu", async () => {
    const { el } = await mount<Dropdown>(renderHoverDropdownHTML);
    const first = page.getBySelector("#item-1");

    await userEvent.hover(el);
    await expect.element(first).toBeVisible();
    await (first.element() as DropdownItem["el"]).setFocus();
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  describe.each(["slotted", "reference"])("%s trigger", (mode) => {
    it.each([
      ["ArrowDown", "First"],
      ["ArrowUp", "Last"],
      ["Home", "First"],
      ["End", "Last"],
    ])("enters a pointer-reopened menu with %s after Escape", async (key, itemName) => {
      const { el, component } = await mount<Dropdown>(
        <>
          {mode === "reference" ? (
            <button id="trigger" type="button">
              Open dropdown
            </button>
          ) : null}
          <calcite-dropdown
            referenceElement={mode === "reference" ? "trigger" : undefined}
            type="hover"
          >
            {mode === "slotted" ? (
              <button slot="trigger" type="button">
                Open dropdown
              </button>
            ) : null}
            <calcite-dropdown-group>
              <calcite-dropdown-item>First</calcite-dropdown-item>
              <calcite-dropdown-item>Last</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
          <button type="button">Outside</button>
        </>,
      );
      const waitForFocusUpdates = trackFocusUpdates(component);
      const trigger = page.getByRole("button", { name: "Open dropdown" });

      await userEvent.click(trigger);
      await expect.element(page.getByRole("menuitemradio", { name: "First" })).toHaveFocus();
      await userEvent.keyboard("{Escape}");
      await waitForFocusUpdates();
      await expect.element(el).toHaveProperty("open", false);
      await expect.element(trigger).toHaveFocus();

      await userEvent.hover(page.getByRole("button", { name: "Outside" }));
      await userEvent.hover(trigger);
      await expect.element(el).toHaveProperty("open", true);
      await waitForFocusUpdates();
      await expect.element(trigger).toHaveFocus();
      await userEvent.keyboard(`{${key}}`);

      await expect.element(page.getByRole("menuitemradio", { name: itemName })).toHaveFocus();
    });
  });

  it("does not toggle closed on click when type is hover", async () => {
    const { el } = await mount<Dropdown>(renderHoverDropdownHTML);
    const trigger = page.getByText("Open dropdown");

    await expect.element(el).toHaveProperty("open", false);

    await userEvent.click(trigger);

    await expect.element(el).toHaveProperty("open", true);

    await userEvent.click(trigger);

    await expect.element(el).toHaveProperty("open", true);
  });

  async function mountShadowRootHoverReference() {
    const { el, component } = await mount<Dropdown>(
      <>
        <button type="button">Open dropdown</button>
        <button type="button">Outside</button>
        <calcite-dropdown type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const outside = page.getByRole("button", { name: "Outside" });
    const host = document.createElement("div");
    el.after(host);
    onTestFinished(() => host.remove());
    host.attachShadow({ mode: "open" }).append(trigger.element(), outside.element());
    el.referenceElement = trigger.element();
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
    trigger.element().focus();
    await expect.element(page.getByRole("menuitemradio", { name: "First" })).toHaveFocus();

    return { el, host, outside, trigger, waitForFocusUpdates };
  }

  async function mountShadowRootHoverDropdown() {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <button type="button">Outside</button>
        <calcite-dropdown referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const outside = page.getByRole("button", { name: "Outside" });
    const item = page.getByRole("menuitemradio", { name: "First" });
    const host = document.createElement("div");
    el.after(host);
    onTestFinished(() => host.remove());
    host.attachShadow({ mode: "open" }).append(el, outside.element());
    el.referenceElement = trigger.element();
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");

    return { el, host, item, outside, trigger, waitForFocusUpdates };
  }

  it("keeps focus on the external reference when returning from a shadow-root menu", async () => {
    const { el, item, trigger, waitForFocusUpdates } = await mountShadowRootHoverDropdown();
    trigger.element().focus();
    await expect.element(el).toHaveProperty("open", true);
    await expect.element(item).toHaveFocus();

    trigger.element().focus();
    await waitForFocusUpdates();

    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("enters a hover-opened menu from an unrelated control in the menu's shadow root", async () => {
    const { el, item, outside, trigger, waitForFocusUpdates } =
      await mountShadowRootHoverDropdown();
    outside.element().focus();
    await userEvent.hover(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();

    trigger.element().focus();

    await expect.element(item).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("stays open when focus returns to a hover reference in another shadow root", async () => {
    const { el, trigger, waitForFocusUpdates } = await mountShadowRootHoverReference();

    trigger.element().focus();
    await waitForFocusUpdates();

    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("closes when focus moves to another control in the hover reference's shadow root", async () => {
    const { el, outside } = await mountShadowRootHoverReference();

    outside.element().focus();

    await expect.element(el).toHaveProperty("open", false);
    await expect.element(outside).toHaveFocus();
  });

  it("stays open when focus returns to an SVG hover reference", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <svg height="40" id="svg-trigger" tabIndex={0} width="40">
          <rect height="40" width="40" />
        </svg>
        <calcite-dropdown referenceElement="svg-trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const trigger = page.getBySelector("#svg-trigger");
    const item = page.getByRole("menuitemradio", { name: "First" });

    await userEvent.tab();
    await expect.element(item).toHaveFocus();
    trigger.element().focus();

    await waitForFocusUpdates();
    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("does not reopen when programmatic close restores focus to an external hover reference", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const item = page.getByRole("menuitemradio", { name: "First" });

    await userEvent.tab();
    await expect.element(item).toHaveFocus();
    el.open = false;
    await waitForFocusUpdates();
    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });

  it.each(["Escape", "selection", "programmatic"])(
    "keeps a shadow-root dropdown closed after %s restores focus to an external hover reference",
    async (closingAction) => {
      const { el, component } = await mount<Dropdown>(
        <>
          <button id="external-trigger" type="button">
            Open dropdown
          </button>
          <calcite-dropdown referenceElement="external-trigger" type="hover">
            <calcite-dropdown-group>
              <calcite-dropdown-item>First</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
        </>,
      );
      const host = document.createElement("div");
      document.body.append(host);
      onTestFinished(() => host.remove());
      const shadowRoot = host.attachShadow({ mode: "open" });
      shadowRoot.append(el);
      const waitForFocusUpdates = trackFocusUpdates(component);
      const trigger = page.getByRole("button", { name: "Open dropdown" });
      const item = page.getByRole("menuitemradio", { name: "First" });
      await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
      await userEvent.click(trigger);
      await expect.element(item).toHaveFocus();

      if (closingAction === "programmatic") {
        el.open = false;
      } else {
        await userEvent.keyboard(closingAction === "selection" ? "{Enter}" : "{Escape}");
      }

      await expect.element(trigger).toHaveFocus();
      await waitForFocusUpdates();
      await expect.element(el).toHaveProperty("open", false);
    },
  );

  it("does not move focus when an external hover reference opens by pointer", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="outside-focus-target" type="button">
          Outside
        </button>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group selectionMode="single">
            <calcite-dropdown-item>Dropdown Item</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    const trigger = page.getByRole("button", { name: "Open dropdown" });

    await userEvent.click(outside);
    await userEvent.hover(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();

    await userEvent.hover(outside);
    await expect.element(el).toHaveProperty("open", false);
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
  });

  it("tabs into a hover-opened menu through an external reference after the focused control", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <calcite-dropdown referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <button type="button">Next</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const first = page.getByRole("menuitemradio", { name: "First" });

    await userEvent.click(outside);
    await userEvent.hover(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();
    await userEvent.tab();

    await expect.element(first).toHaveFocus();
    await expect.element(first).toHaveAttribute("tabindex", "0");
    await expect.element(trigger).toHaveAttribute("tabindex", "-1");
  });

  it("preserves keyboard navigation when an open menu's external hover reference is hovered", async () => {
    const { component } = await mount<Dropdown>(
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
            <calcite-dropdown-item>Second</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const first = page.getByRole("menuitemradio", { name: "First" });
    const second = page.getByRole("menuitemradio", { name: "Second" });
    const pointerOpenSpy = vi.spyOn(component, "onReferenceElementPointerOpen");
    onTestFinished(() => pointerOpenSpy.mockRestore());

    await userEvent.hover(page.getByRole("button", { name: "Outside" }));
    await userEvent.tab();
    await expect.element(first).toHaveFocus();
    await userEvent.hover(trigger);
    await vi.waitFor(() => expect(pointerOpenSpy).toHaveBeenCalled());
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(second).toHaveFocus();
    await expect.element(second).toHaveAttribute("tabindex", "0");
    await expect.element(first).toHaveAttribute("tabindex", "-1");
  });

  it("restores keyboard focus after a disabled external hover open is rejected", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown disabled referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
            <calcite-dropdown-item>Second</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const first = page.getByRole("menuitemradio", { name: "First" });
    const second = page.getByRole("menuitemradio", { name: "Second" });
    const pointerOpenSpy = vi.spyOn(component, "onReferenceElementPointerOpen");
    onTestFinished(() => pointerOpenSpy.mockRestore());

    await userEvent.hover(trigger);
    await vi.waitFor(() => expect(pointerOpenSpy).toHaveBeenCalled());
    await expect.element(el).toHaveProperty("open", false);

    el.disabled = false;
    await component.updateComplete;
    trigger.element().focus();

    await expect.element(first).toHaveFocus();
    await expect.element(first).toHaveAttribute("tabindex", "0");
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(second).toHaveFocus();
    await expect.element(second).toHaveAttribute("tabindex", "0");
    await expect.element(first).toHaveAttribute("tabindex", "-1");
  });

  it("enters a hover-opened menu when its external hover reference receives focus", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button type="button">Outside</button>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    await userEvent.click(outside);
    await userEvent.hover(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();

    trigger.element().focus();

    await expect.element(page.getByRole("menuitemradio", { name: "First" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect.element(trigger).toHaveFocus();
    await waitForFocusUpdates();
    await expect.element(el).toHaveProperty("open", false);
  });

  it("keeps outside focus when a hover-opened menu item becomes hidden", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="outside-focus-target" type="button">
          Outside
        </button>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="external-trigger" type="hover">
          <calcite-dropdown-group selectionMode="single">
            <calcite-dropdown-item>Only item</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const item = page.getByRole("menuitemradio", { name: "Only item" });

    await userEvent.click(outside);
    await userEvent.hover(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();

    (item.element() as DropdownItem["el"]).hidden = true;

    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();
  });

  it("does not restore focus after focus leaves the menu before its item is removed", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <button id="outside-focus-target" type="button">
          Outside
        </button>
        <calcite-dropdown referenceElement="external-trigger">
          <calcite-dropdown-group selectionMode="single">
            <calcite-dropdown-item>Only item</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const item = page.getByRole("menuitemradio", { name: "Only item" });

    await userEvent.click(trigger);
    await expect.element(item).toHaveFocus();
    outside.element().focus();
    await expect.element(outside).toHaveFocus();

    item.element().remove();

    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it.each([
    { hasRemainingItem: false, inShadowRoot: false },
    { hasRemainingItem: false, inShadowRoot: true },
    { hasRemainingItem: true, inShadowRoot: false },
    { hasRemainingItem: true, inShadowRoot: true },
  ])(
    "preserves outside focus moved in the same task after item removal (remaining item: $hasRemainingItem, shadow root: $inShadowRoot)",
    async ({ hasRemainingItem, inShadowRoot }) => {
      const { el, component } = await mount<Dropdown>(
        <>
          <calcite-dropdown>
            <calcite-button slot="trigger">Open dropdown</calcite-button>
            <calcite-dropdown-group>
              <calcite-dropdown-item>First</calcite-dropdown-item>
              {hasRemainingItem && <calcite-dropdown-item>Second</calcite-dropdown-item>}
            </calcite-dropdown-group>
          </calcite-dropdown>
          <button type="button">Outside</button>
        </>,
      );
      const waitForFocusUpdates = trackFocusUpdates(component);
      if (inShadowRoot) {
        const host = document.createElement("div");
        el.after(host);
        onTestFinished(() => host.remove());
        host.attachShadow({ mode: "open" }).append(el);
      }
      const first = page.getByRole("menuitemradio", { name: "First" });
      const outside = page.getByRole("button", { name: "Outside" });
      await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
      await expect.element(first).toHaveFocus();

      first.element().remove();
      outside.element().focus();
      await waitForFocusUpdates();

      await expect.element(outside).toHaveFocus();
      await expect.element(el).toHaveProperty("open", true);
    },
  );

  describe("focus moved to an enclosing shadow host", () => {
    async function mountDropdownInFocusableShadowHost(hasRemainingItem: boolean) {
      const { el, component } = await mount<Dropdown>(
        <calcite-dropdown>
          <calcite-button slot="trigger">Open dropdown</calcite-button>
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
            {hasRemainingItem && <calcite-dropdown-item>Second</calcite-dropdown-item>}
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );
      const waitForFocusUpdates = trackFocusUpdates(component);
      const host = document.createElement("div");
      host.tabIndex = 0;
      el.after(host);
      onTestFinished(() => host.remove());
      host.attachShadow({ mode: "open" }).append(el);
      const first = page.getByRole("menuitemradio", { name: "First" });

      await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
      await expect.element(first).toHaveFocus();

      return { el, first, host, waitForFocusUpdates };
    }

    it("does not move focus to a remaining item", async () => {
      const { el, first, host, waitForFocusUpdates } =
        await mountDropdownInFocusableShadowHost(true);

      first.element().remove();
      host.focus();
      await waitForFocusUpdates();

      await expect.element(host).toHaveFocus();
      await expect.element(host).toHaveProperty("shadowRoot.activeElement", null);
      await expect.element(el).toHaveProperty("open", true);
    });

    it("does not restore focus to the trigger when the last item is removed", async () => {
      const { el, first, host, waitForFocusUpdates } =
        await mountDropdownInFocusableShadowHost(false);

      first.element().remove();
      host.focus();
      await waitForFocusUpdates();

      await expect.element(host).toHaveFocus();
      await expect.element(host).toHaveProperty("shadowRoot.activeElement", null);
      await expect.element(el).toHaveProperty("open", true);
    });
  });

  it.each([false, true])(
    "recovers focus when a hovered dropdown item is disabled (remaining item: %s)",
    async (hasRemainingItem) => {
      const { el } = await mount<Dropdown>(
        <calcite-dropdown type="hover">
          <calcite-button slot="trigger">Open dropdown</calcite-button>
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
            {hasRemainingItem && <calcite-dropdown-item>Second</calcite-dropdown-item>}
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );
      const trigger = page.getByRole("button", { name: "Open dropdown" });
      const first = page.getByRole("menuitemradio", { name: "First" });

      trigger.element().focus();
      await expect.element(first).toHaveFocus();
      (first.element() as DropdownItem["el"]).disabled = true;

      await expect
        .element(
          hasRemainingItem
            ? page.getByRole("menuitemradio", { name: "Second" })
            : page.getBySelector('calcite-button[slot="trigger"]'),
        )
        .toHaveFocus();
      await expect.element(el).toHaveProperty("open", true);
    },
  );

  it.each(["outside", "blur"])(
    "closes when an available item loses focus via %s",
    async (focusMove) => {
      const { el } = await mount<Dropdown>(
        <>
          {renderHoverDropdownHTML()}
          <button type="button">Outside</button>
        </>,
      );
      const first = page.getBySelector("#item-1");

      await userEvent.click(page.getByText("Open dropdown"));
      await expect.element(first).toHaveFocus();

      if (focusMove === "outside") {
        page.getByRole("button", { name: "Outside" }).element().focus();
      } else {
        first.element().blur();
      }

      await expect.element(el).toHaveProperty("open", false);
    },
  );

  it("closes when focus leaves trigger with Tab", async () => {
    const { el } = await mount<Dropdown>(
      <div>
        {renderHoverDropdownHTML()}
        <button id="next-focus-target" type="button">
          Next
        </button>
      </div>,
    );

    const trigger = page.getByText("Open dropdown");
    const nextFocusTarget = page.getByRole("button", { name: "Next" });

    await userEvent.click(trigger);
    await expect.element(el).toHaveProperty("open", true);

    await userEvent.tab();

    await expect.element(nextFocusTarget).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });
});

describe("roving tabindex", () => {
  it("focuses the first eligible item when initially open", async () => {
    await mount(
      <calcite-dropdown open>
        <calcite-button slot="trigger">Open dropdown</calcite-button>
        <calcite-dropdown-group>
          <calcite-dropdown-item disabled>Disabled</calcite-dropdown-item>
          <calcite-dropdown-item hidden>Hidden</calcite-dropdown-item>
          <calcite-dropdown-item>First eligible</calcite-dropdown-item>
          <calcite-dropdown-item selected>Selected</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );

    await expect.element(page.getByText("First eligible")).toHaveFocus();
  });

  it("focuses the only item when a before-open listener reveals it", async () => {
    const { el } = await mount<Dropdown>(
      <calcite-dropdown>
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group>
          <calcite-dropdown-item hidden id="item-1">
            First
          </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const first = page.getBySelector("#item-1");
    el.addEventListener(
      "calciteDropdownBeforeOpen",
      () => {
        (first.element() as DropdownItem["el"]).hidden = false;
      },
      { once: true },
    );

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));

    await expect.element(first).toHaveFocus();
    await expect.element(first).toHaveAttribute("tabindex", "0");
  });

  it("focuses the last item when ArrowUp opens a dropdown whose before-open listener reveals its items", async () => {
    const { el } = await mount<Dropdown>(
      <calcite-dropdown>
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group>
          <calcite-dropdown-item hidden id="item-1">
            First
          </calcite-dropdown-item>
          <calcite-dropdown-item hidden id="item-2">
            Second
          </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const first = page.getBySelector("#item-1");
    const last = page.getBySelector("#item-2");
    el.addEventListener(
      "calciteDropdownBeforeOpen",
      () => {
        (first.element() as DropdownItem["el"]).hidden = false;
        (last.element() as DropdownItem["el"]).hidden = false;
      },
      { once: true },
    );

    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");

    await expect.element(last).toHaveFocus();
    await expect.element(last).toHaveAttribute("tabindex", "0");
    await expect.element(first).toHaveAttribute("tabindex", "-1");
  });

  it("preserves outside focus when an ArrowUp before-open listener reveals items and moves focus outside", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const items = page
      .getBySelector("calcite-dropdown-item")
      .all()
      .map((item) => item.element() as DropdownItem["el"]);
    const outside = page.getByRole("button", { name: "Outside" });
    items.forEach((item) => (item.hidden = true));
    el.addEventListener(
      "calciteDropdownBeforeOpen",
      () => {
        items.forEach((item) => (item.hidden = false));
        outside.element().focus();
      },
      { once: true },
    );

    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");
    await expect.element(page.getBySelector("#item-1")).toHaveAttribute("tabindex", "0");
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("focuses a replacement when a before-open listener removes the initial item", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const first = page.getBySelector("#item-1");
    el.addEventListener("calciteDropdownBeforeOpen", () => first.element().remove(), {
      once: true,
    });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  it("focuses a replacement when a before-open listener disables the initial item", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const first = page.getBySelector("#item-1").element() as DropdownItem["el"];
    el.addEventListener(
      "calciteDropdownBeforeOpen",
      () => {
        first.disabled = true;
      },
      { once: true },
    );

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  it("focuses a replacement when a before-open listener hides the initial item", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const first = page.getBySelector("#item-1");
    el.addEventListener(
      "calciteDropdownBeforeOpen",
      () => {
        (first.element() as DropdownItem["el"]).hidden = true;
      },
      { once: true },
    );

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  it("preserves outside focus when a before-open listener removes the initial item", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getBySelector("#item-1");
    const outside = page.getByRole("button", { name: "Outside" });
    el.addEventListener(
      "calciteDropdownBeforeOpen",
      () => {
        first.element().remove();
        outside.element().focus();
      },
      { once: true },
    );

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(page.getBySelector("#item-2")).toHaveAttribute("tabindex", "0");
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("preserves focus moved outside by a bubbling opening click listener", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    el.addEventListener("click", () => outside.element().focus(), { once: true });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(el).toHaveAttribute("open");
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("preserves focus moved outside by a bubbling opening keydown listener", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const outside = page.getByRole("button", { name: "Outside" });
    await userEvent.tab();
    await expect.element(page.getBySelector("calcite-button")).toHaveFocus();
    el.addEventListener("keydown", () => outside.element().focus(), { once: true });

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(el).toHaveAttribute("open");
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("opens with the first trigger click after an open request while disabled", async () => {
    const { el } = await mount<Dropdown>(
      <calcite-dropdown disabled>
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group>
          <calcite-dropdown-item>First</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    el.open = true;
    await expect.element(el).toHaveProperty("open", false);

    el.disabled = false;
    await expect.element(el).not.toHaveAttribute("disabled");
    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));

    await expect.element(page.getByRole("menuitemradio", { name: "First" })).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("sets focus on a slotted trigger while open", async () => {
    const { el } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const trigger = page.getByRole("button", { name: "Open dropdown" });

    await userEvent.click(trigger);
    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    page.getByRole("button", { name: "Outside" }).element().focus();
    await el.setFocus();

    await expect.element(page.getBySelector('calcite-button[slot="trigger"]')).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("sets focus on a container reference's control while open", async () => {
    const { el } = await mount<Dropdown>(
      <>
        <div id="container-trigger">
          <button type="button">Open dropdown</button>
        </div>
        <calcite-dropdown referenceElement="container-trigger">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const trigger = page.getByRole("button", { name: "Open dropdown" });

    await userEvent.click(trigger);
    await expect.element(page.getByRole("menuitemradio", { name: "First" })).toHaveFocus();
    page.getByRole("button", { name: "Outside" }).element().focus();
    await el.setFocus();

    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  describe.each(["slotted", "reference"])("non-tabbable %s trigger", (mode) => {
    it.each(["Escape", "selection", "programmatic"])(
      "restores focus after %s closure",
      async (closingAction) => {
        const { el } = await mount<Dropdown>(
          <>
            {mode === "reference" ? (
              <button id="non-tabbable-trigger" tabIndex={-1} type="button">
                Open dropdown
              </button>
            ) : null}
            <calcite-dropdown
              referenceElement={mode === "reference" ? "non-tabbable-trigger" : undefined}
            >
              {mode === "slotted" ? (
                <button slot="trigger" tabIndex={-1} type="button">
                  Open dropdown
                </button>
              ) : null}
              <calcite-dropdown-group>
                <calcite-dropdown-item>First</calcite-dropdown-item>
              </calcite-dropdown-group>
            </calcite-dropdown>
          </>,
        );
        const trigger = page.getByRole("button", { name: "Open dropdown" });
        const item = page.getByRole("menuitemradio", { name: "First", includeHidden: true });

        trigger.element().focus();
        await userEvent.keyboard("{ArrowDown}");
        await expect.element(item).toHaveFocus();

        if (closingAction === "programmatic") {
          el.open = false;
        } else {
          await userEvent.keyboard(closingAction === "Escape" ? "{Escape}" : "{Enter}");
        }

        await expect.element(trigger).toHaveFocus();
        await expect.element(el).toHaveProperty("open", false);
        await expect.element(trigger).toHaveAttribute("tabindex", "-1");
        await expect.element(item).toHaveAttribute("tabindex", "-1");
      },
    );
  });

  it("completes the close lifecycle when a fully opened dropdown is disabled", async () => {
    const openSpy = vi.fn();
    const beforeCloseSpy = vi.fn();
    const closeSpy = vi.fn();
    const { el } = await mount<Dropdown>(
      <calcite-dropdown
        oncalciteDropdownBeforeClose={beforeCloseSpy}
        oncalciteDropdownClose={closeSpy}
        oncalciteDropdownOpen={openSpy}
      >
        {renderDropdownContent()}
      </calcite-dropdown>,
    );
    const wrapper = page.getBySelector("calcite-dropdown [popover]");

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await vi.waitFor(() => expect(openSpy).toHaveBeenCalledTimes(1));
    expect(wrapper.element().matches(":popover-open")).toBe(true);

    el.disabled = true;

    await vi.waitFor(() => expect(closeSpy).toHaveBeenCalledTimes(1));
    expect(beforeCloseSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("open", false);
    await vi.waitFor(() => expect(wrapper.element().matches(":popover-open")).toBe(false));
  });

  it.each(["hidden", "inert"] as const)(
    "skips %s groups and recovers when the active group becomes unavailable",
    async (property) => {
      await mount<Dropdown>(
        <calcite-dropdown>
          <button slot="trigger" type="button">
            Open dropdown
          </button>
          <calcite-dropdown-group data-testid="unavailable-group">
            <calcite-dropdown-item>Unavailable item</calcite-dropdown-item>
          </calcite-dropdown-group>
          <calcite-dropdown-group data-testid="available-group">
            <calcite-dropdown-item>Available item</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );
      const unavailableGroup = page.getByTestId("unavailable-group").element() as HTMLElement;
      const availableGroup = page.getByTestId("available-group").element() as HTMLElement;
      const unavailableItem = page.getByText("Unavailable item", { exact: true });
      const availableItem = page.getByRole("menuitemradio", {
        name: "Available item",
        exact: true,
      });
      const trigger = page.getByRole("button", { name: "Open dropdown" });
      unavailableGroup[property] = true;

      await userEvent.click(trigger);
      await expect.element(availableItem).toHaveFocus();
      await expect.element(availableItem).toHaveAttribute("tabindex", "0");
      await expect.element(unavailableItem).toHaveAttribute("tabindex", "-1");

      unavailableGroup[property] = false;
      await userEvent.keyboard("{Home}");
      await expect.element(unavailableItem).toHaveFocus();
      unavailableGroup[property] = true;
      await expect.element(availableItem).toHaveFocus();
      await expect.element(unavailableItem).toHaveAttribute("tabindex", "-1");

      availableGroup[property] = true;
      await expect.element(trigger).toHaveFocus();
      await expect.element(trigger).toHaveProperty("tabIndex", 0);
    },
  );

  it("keeps a hover dropdown closed after Escape restores trigger focus", async () => {
    const { el, component } = await mount<Dropdown>(
      <calcite-dropdown type="hover">
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group>
          <calcite-dropdown-item>First</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    await userEvent.click(trigger);
    await expect.element(page.getByRole("menuitemradio")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitForFocusUpdates();
    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });

  it("restores trigger focus when a focused dropdown is closed programmatically", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    el.open = false;
    await expect.element(page.getBySelector('calcite-button[slot="trigger"]')).toHaveFocus();
    expect(page.getBySelector('calcite-dropdown-item[tabindex="0"]').all()).toHaveLength(0);
  });

  it("restores trigger focus when the focused item is removed in the same task as programmatic close", async () => {
    const closeSpy = vi.fn();
    const { el } = await mount<Dropdown>(
      <calcite-dropdown oncalciteDropdownClose={closeSpy}>
        {renderDropdownContent()}
      </calcite-dropdown>,
    );
    const first = page.getBySelector("#item-1");

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    first.element().remove();
    el.open = false;

    await vi.waitFor(() => expect(closeSpy).toHaveBeenCalledTimes(1));
    await expect.element(page.getBySelector('calcite-button[slot="trigger"]')).toHaveFocus();
  });

  it("preserves outside focus when the focused item is removed in the same task as programmatic close", async () => {
    const closeSpy = vi.fn();
    const { el, component } = await mount<Dropdown>(
      <>
        <calcite-dropdown oncalciteDropdownClose={closeSpy}>
          {renderDropdownContent()}
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getBySelector("#item-1");
    const outside = page.getByRole("button", { name: "Outside" });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    first.element().remove();
    el.open = false;
    outside.element().focus();

    await vi.waitFor(() => expect(closeSpy).toHaveBeenCalledTimes(1));
    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();
  });

  it("exposes and activates a focused link as a menu item", async () => {
    const { el } = await mount<Dropdown>(
      <calcite-dropdown>
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group selectionMode="none">
          <calcite-dropdown-item href="#destination" label="Destination">
            Go
          </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const item = page.getByRole("menuitem", { name: "Destination" });
    const anchor = item.getBySelector("a");
    const clickSpy = vi.fn((event: MouseEvent) => event.preventDefault());

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(item).toHaveFocus();
    (anchor.element() as HTMLAnchorElement).addEventListener("click", clickSpy);
    await expect.element(anchor).toHaveAttribute("tabindex", "-1");
    await userEvent.keyboard("{Enter}");
    expect(clickSpy).toHaveBeenCalledTimes(1);
    await expect.element(page.getByRole("button", { name: "Open dropdown" })).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });

  it("selects the menu item without activating its link when the host is clicked directly", async () => {
    const itemClickSpy = vi.fn();
    const selectSpy = vi.fn();
    const dropdownClickSpy = vi.fn((event: MouseEvent) => event.preventDefault());
    const { el } = await mount<Dropdown>(
      <calcite-dropdown oncalciteDropdownSelect={selectSpy} onClick={dropdownClickSpy}>
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group selectionMode="none">
          <calcite-dropdown-item href="#destination" label="Destination" onClick={itemClickSpy}>
            Go
          </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const item = page.getByRole("menuitem", { name: "Destination" });
    const clickSpy = vi.fn<(event: MouseEvent) => void>();

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(item).toHaveFocus();
    dropdownClickSpy.mockClear();
    (item.getBySelector("a").element() as HTMLAnchorElement).addEventListener("click", clickSpy);

    (item.element() as DropdownItem["el"]).click();

    expect(clickSpy).not.toHaveBeenCalled();
    expect(itemClickSpy).toHaveBeenCalledTimes(1);
    expect(dropdownClickSpy).toHaveBeenCalledTimes(1);
    expect(selectSpy).toHaveBeenCalledTimes(1);
    await expect.element(page.getByRole("button", { name: "Open dropdown" })).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });

  it.each(["slotted", "reference"])(
    "supports Tab and Shift+Tab with a %s trigger",
    async (mode) => {
      const { el } = await mount<Dropdown>(
        <>
          <button id="before" type="button">
            Before
          </button>
          {mode === "reference" ? (
            <button id="trigger" type="button">
              Open dropdown
            </button>
          ) : null}
          <calcite-dropdown referenceElement={mode === "reference" ? "trigger" : undefined}>
            {mode === "slotted" ? (
              <button id="trigger" slot="trigger" type="button">
                Open dropdown
              </button>
            ) : null}
            <calcite-dropdown-group>
              <calcite-dropdown-item id="item-1">First</calcite-dropdown-item>
              <calcite-dropdown-item id="item-2">Second</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
          <button id="after" type="button">
            After
          </button>
        </>,
      );
      const trigger = page.getByRole("button", { name: "Open dropdown" });

      await userEvent.click(trigger);
      await expect.element(page.getBySelector("#item-1")).toHaveFocus();
      await userEvent.tab();
      await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
      await expect.element(el).toHaveProperty("open", false);

      await userEvent.click(trigger);
      await expect.element(page.getBySelector("#item-1")).toHaveFocus();
      await userEvent.tab({ shift: true });
      await expect.element(page.getByRole("button", { name: "Before" })).toHaveFocus();
      await expect.element(el).toHaveProperty("open", false);
    },
  );

  it("keeps focus and the tab stop on the selected item when remaining open", async () => {
    const { el, component } = await mount<Dropdown>(renderDropdownSelectionModeContent);
    const waitForFocusUpdates = trackFocusUpdates(component);
    el.closeOnSelectDisabled = true;
    const item = page.getBySelector("#item-3");

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await userEvent.click(item);
    await expect.element(item).toHaveFocus();
    await expect.element(item).toHaveAttribute("tabindex", "0");

    await userEvent.keyboard("{Space}");
    await waitForFocusUpdates();
    await expect.element(item).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
    expect(page.getBySelector('calcite-dropdown-item[tabindex="0"]').all()).toHaveLength(1);
  });

  it("keeps the active item aligned with focus moved by a selection listener", async () => {
    const selectSpy = vi.fn();
    const { el, component } = await mount<Dropdown>(
      <calcite-dropdown>
        <calcite-button slot="trigger">Open dropdown</calcite-button>
        <calcite-dropdown-group id="group-1">
          <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
          <calcite-dropdown-item id="item-2" oncalciteDropdownItemSelect={selectSpy} selected>
            Dropdown Item Content
          </calcite-dropdown-item>
          <calcite-dropdown-item id="item-3">Dropdown Item Content</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    el.closeOnSelectDisabled = true;
    const first = page.getBySelector("#item-1");
    const second = page.getBySelector("#item-2");
    el.addEventListener("calciteDropdownSelect", () => second.element().focus(), {
      once: true,
    });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await waitForFocusUpdates();
    await expect.element(second).toHaveFocus();
    await expect.element(second).toHaveAttribute("tabindex", "0");
    await expect.element(first).toHaveAttribute("tabindex", "-1");
    await userEvent.keyboard("{Enter}");
    expect(selectSpy).toHaveBeenCalledTimes(1);
  });

  it.each(["#outside-focus-target", "#item-2"])(
    "preserves focus moved to %s by an item-level selection listener while staying open",
    async (targetSelector) => {
      const { el, component } = await mount<Dropdown>(
        <>
          {renderDropdown()}
          <button id="outside-focus-target" type="button">
            Outside
          </button>
        </>,
      );
      const waitForFocusUpdates = trackFocusUpdates(component);
      el.closeOnSelectDisabled = true;
      const first = page.getBySelector("#item-1");
      const target = page.getBySelector(targetSelector);
      first
        .element()
        .addEventListener("calciteDropdownItemSelect", () => target.element().focus(), {
          once: true,
        });

      await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
      await expect.element(first).toHaveFocus();
      await userEvent.click(first);
      await waitForFocusUpdates();

      await expect.element(el).toHaveProperty("open", true);
      await expect.element(target).toHaveFocus();
    },
  );

  it("restores trigger focus when a selection listener removes the focused item", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const first = page.getBySelector("#item-1");
    el.addEventListener("calciteDropdownSelect", () => first.element().remove(), {
      once: true,
    });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await expect.element(page.getBySelector('calcite-button[slot="trigger"]')).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });

  it("preserves outside focus when a selection listener removes the focused item", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getBySelector("#item-1");
    const outside = page.getByRole("button", { name: "Outside" });
    el.addEventListener(
      "calciteDropdownSelect",
      () => {
        first.element().remove();
        outside.element().focus();
      },
      { once: true },
    );

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await waitForFocusUpdates();
    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", false);
  });

  it("recovers focus when a selection listener disables the selected item while staying open", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const first = page.getBySelector("#item-1");
    el.closeOnSelectDisabled = true;
    el.addEventListener(
      "calciteDropdownSelect",
      () => {
        (first.element() as DropdownItem["el"]).disabled = true;
      },
      { once: true },
    );

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("recovers focus when a selection listener removes the selected item while staying open", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const first = page.getBySelector("#item-1");
    el.closeOnSelectDisabled = true;
    el.addEventListener("calciteDropdownSelect", () => first.element().remove(), {
      once: true,
    });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("restores trigger focus when a selection listener hides the only item while staying open", async () => {
    const { el } = await mount<Dropdown>(
      <calcite-dropdown closeOnSelectDisabled>
        <button slot="trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown-group>
          <calcite-dropdown-item>First</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const first = page.getByRole("menuitemradio", { name: "First" });
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    el.addEventListener(
      "calciteDropdownSelect",
      () => {
        (first.element() as DropdownItem["el"]).hidden = true;
      },
      { once: true },
    );

    await userEvent.click(trigger);
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    await expect.element(trigger).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("does not reclaim focus after a selection listener moves focus elsewhere", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <calcite-dropdown>
          <calcite-button slot="trigger">Open dropdown</calcite-button>
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const item = page.getByRole("menuitemradio", { name: "First" });
    const outside = page.getByRole("button", { name: "Outside" });
    el.closeOnSelectDisabled = true;
    el.addEventListener("calciteDropdownSelect", () => outside.element().focus(), {
      once: true,
    });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(item).toHaveFocus();
    await userEvent.click(item);
    await waitForFocusUpdates();

    await expect.element(el).toHaveProperty("open", true);
    await expect.element(outside).toHaveFocus();
  });

  it("does not move focus back into the menu after focus leaves during deferred navigation", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="external-trigger">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
            <calcite-dropdown-item>Second</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getByRole("menuitemradio", { name: "First" });
    const outside = page.getByRole("button", { name: "Outside" });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    el.addEventListener("keydown", () => outside.element().focus(), { once: true });
    await userEvent.keyboard("{ArrowDown}");
    await waitForFocusUpdates();

    await expect.element(el).toHaveProperty("open", true);
    await expect.element(outside).toHaveFocus();
  });

  it("preserves the focused item when the pending navigation target is removed", async () => {
    const { el, component } = await mount<Dropdown>(renderDropdown);
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getBySelector("#item-1");
    const second = page.getBySelector("#item-2");

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    el.addEventListener("keydown", () => second.element().remove(), { once: true });
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(first).toHaveAttribute("tabindex", "0");
    await waitForFocusUpdates();
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect.element(first).toHaveProperty("selected", true);
  });

  it("preserves the focused item when the pending navigation target is disabled", async () => {
    const { el, component } = await mount<Dropdown>(renderDropdown);
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getBySelector("#item-1");
    const second = page.getBySelector("#item-2");

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    el.addEventListener(
      "keydown",
      () => {
        (second.element() as DropdownItem["el"]).disabled = true;
      },
      { once: true },
    );
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(first).toHaveAttribute("tabindex", "0");
    await waitForFocusUpdates();
    await expect.element(first).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect.element(first).toHaveProperty("selected", true);
  });

  it("preserves outside focus when the pending navigation target is removed", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        {renderDropdown()}
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const first = page.getBySelector("#item-1");
    const second = page.getBySelector("#item-2");
    const outside = page.getByRole("button", { name: "Outside" });

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(first).toHaveFocus();
    el.addEventListener(
      "keydown",
      () => {
        second.element().remove();
        outside.element().focus();
      },
      { once: true },
    );
    await userEvent.keyboard("{ArrowDown}");
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
    await expect.element(el).toHaveProperty("open", true);
  });

  it("recovers focus when the focused item is removed during deferred navigation", async () => {
    const { el } = await mount<Dropdown>(renderDropdown);
    const firstItem = page.getBySelector("#item-1");
    const secondItem = page.getBySelector("#item-2");

    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(firstItem).toHaveFocus();
    el.addEventListener("keydown", () => firstItem.element().remove(), { once: true });
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(secondItem).toHaveFocus();
  });

  it("preserves external focus while a shadow-root dropdown is opening", async () => {
    const { el, component } = await mount<Dropdown>(
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown referenceElement="external-trigger">
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const host = document.createElement("div");
    el.after(host);
    onTestFinished(() => host.remove());
    host.attachShadow({ mode: "open" }).append(el);
    const outside = page.getByRole("button", { name: "Outside" });
    el.addEventListener("calciteDropdownBeforeOpen", () => outside.element().focus(), {
      once: true,
    });
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();

    await expect.element(outside).toHaveFocus();
  });

  it("preserves focus changes within an external shadow root while opening", async () => {
    const outside = page.getByRole("button", { name: "Outside" });
    const { el, component } = await mount<Dropdown>(
      <>
        <button type="button">Open dropdown</button>
        <calcite-dropdown oncalciteDropdownBeforeOpen={() => outside.element().focus()}>
          <calcite-dropdown-group>
            <calcite-dropdown-item>First</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <button type="button">Outside</button>
      </>,
    );
    const waitForFocusUpdates = trackFocusUpdates(component);
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const host = document.createElement("div");
    el.after(host);
    onTestFinished(() => host.remove());
    host.attachShadow({ mode: "open" }).append(trigger.element(), outside.element());
    el.referenceElement = trigger.element();
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(trigger);
    await expect.element(el).toHaveProperty("open", true);
    await waitForFocusUpdates();

    await expect.element(host).toHaveFocus();
    await expect.element(outside).toHaveFocus();
  });

  it("focuses the first and last items with Home and End", async () => {
    await mount<Dropdown>(renderDropdown);
    await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect.element(page.getBySelector("#item-3")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
  });

  it.each([false, true])(
    "moves focus to a remaining item when the active item is removed or disabled (shadow root: %s)",
    async (inShadowRoot) => {
      const { el } = await mount<Dropdown>(renderDropdown);
      if (inShadowRoot) {
        const host = document.createElement("div");
        el.after(host);
        onTestFinished(() => host.remove());
        host.attachShadow({ mode: "open" }).append(el);
      }
      await userEvent.click(page.getByRole("button", { name: "Open dropdown" }));
      await expect.element(page.getBySelector("#item-1")).toHaveFocus();
      page.getBySelector("#item-1").element().remove();
      await expect.element(page.getBySelector("#item-2")).toHaveFocus();
      (page.getBySelector("#item-2").element() as DropdownItem["el"]).disabled = true;
      await expect.element(page.getBySelector("#item-3")).toHaveFocus();
    },
  );

  it("moves the single tab stop from the trigger to the active item and back", async () => {
    await mount<Dropdown>(renderDropdown);
    const trigger = page.getByRole("button", { name: "Open dropdown" });
    const firstItem = page.getBySelector("#item-1");
    const secondItem = page.getBySelector("#item-2");

    await userEvent.click(trigger);
    await expect.element(firstItem).toHaveFocus();
    await expect.element(trigger).toHaveProperty("tabIndex", -1);
    expect(page.getBySelector('calcite-dropdown-item[tabindex="0"]').all()).toHaveLength(1);

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(secondItem).toHaveFocus();
    await expect.element(firstItem).toHaveAttribute("tabindex", "-1");
    await expect.element(secondItem).toHaveAttribute("tabindex", "0");

    await userEvent.keyboard("{Escape}");
    await expect.element(page.getBySelector('calcite-button[slot="trigger"]')).toHaveFocus();
    await expect.element(trigger).toHaveProperty("tabIndex", 0);
    expect(page.getBySelector('calcite-dropdown-item[tabindex="0"]').all()).toHaveLength(0);
  });
});

describe("menu item focus", () => {
  it("focuses the first item when opened", async () => {
    await mount<Dropdown>(renderDropdown);
    const trigger = page.getByText("Open dropdown");

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
  });

  it("moves focus on keyboard navigation", async () => {
    await mount<Dropdown>(renderDropdown);
    const trigger = page.getByText("Open dropdown");

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  it("wraps focus on ArrowUp navigation", async () => {
    await mount<Dropdown>(renderDropdown);
    const trigger = page.getByText("Open dropdown");

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    await expect.element(page.getBySelector("#item-3")).toHaveFocus();

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  it("focuses items with a referenceElement trigger", async () => {
    await mount<Dropdown>(renderReferenceElementDropdown);
    const trigger = page.getBySelector("#trigger");

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(page.getBySelector("#item-2")).toHaveFocus();
  });

  it("focuses an item when multiple trigger slot nodes exist", async () => {
    await mount<Dropdown>(
      <calcite-dropdown>
        <span id="trigger-label" slot="trigger">
          Label
        </span>
        <calcite-button id="trigger-button" slot="trigger">
          Open dropdown
        </calcite-button>
        <calcite-dropdown-group>
          <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
          <calcite-dropdown-item id="item-2">Dropdown Item Content</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );

    const triggerButton = page.getBySelector("#trigger-button");
    const triggerLabel = page.getBySelector("#trigger-label");

    await userEvent.click(triggerButton);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    expect((triggerButton.element() as HTMLElement | null)?.ariaActiveDescendantElement).toBeNull();
    expect((triggerLabel.element() as HTMLElement | null)?.ariaActiveDescendantElement).toBeNull();
  });

  it("associates grouped items with their title in slotted-trigger mode", async () => {
    await mount<Dropdown>(renderDropdownWithGroupTitle);
    const trigger = page.getByText("Open dropdown");

    await userEvent.click(trigger);

    const activeItem = page.getBySelector("#grouped-item-1").element() as HTMLElement | null;
    const groupDescription = activeItem?.ariaDescribedByElements?.find(isDropdownGroup);

    expect(groupDescription?.getAttribute("aria-label")).toBe("Group one");
  });

  it("associates grouped items with their title in reference-element mode", async () => {
    await mount<Dropdown>(renderReferenceElementDropdownWithGroupTitle);
    const trigger = page.getBySelector("#trigger");

    await userEvent.click(trigger);

    const activeItem = page.getBySelector("#grouped-item-1").element() as HTMLElement | null;
    const groupDescription = activeItem?.ariaDescribedByElements?.find(isDropdownGroup);

    expect(groupDescription?.getAttribute("aria-label")).toBe("Group one");
  });

  it("moves focus from the referenceElement trigger when opened", async () => {
    await mount<Dropdown>(renderReferenceElementDropdown);
    const trigger = page.getBySelector("#trigger");

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
  });

  it.each([0, 2, -1])("manages an SVG referenceElement with tabindex %s", async (tabIndex) => {
    await mount<Dropdown>(
      <>
        <calcite-dropdown referenceElement="svg-trigger">
          <calcite-dropdown-group>
            <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <svg height="40" id="svg-trigger" tabIndex={tabIndex} width="40">
          <rect height="40" width="40" />
        </svg>
      </>,
    );
    const trigger = page.getBySelector("#svg-trigger");

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await expect.element(trigger).toHaveAttribute("tabindex", "-1");

    await userEvent.keyboard("{Escape}");

    await expect.element(trigger).toHaveFocus();
    await expect.element(trigger).toHaveAttribute("tabindex", String(tabIndex));
  });

  it.each(["hidden", "inert", "disabled", "removed"] as const)(
    "restores focus to an SVG referenceElement when the active item becomes %s",
    async (unavailableState) => {
      const { el } = await mount<Dropdown>(
        <>
          <calcite-dropdown referenceElement="svg-trigger">
            <calcite-dropdown-group>
              <calcite-dropdown-item id="only-item">Only item</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
          <svg height="40" id="svg-trigger" tabIndex={-1} width="40">
            <rect height="40" width="40" />
          </svg>
        </>,
      );
      const trigger = page.getBySelector("#svg-trigger");
      const item = page.getByRole("menuitemradio", { name: "Only item" });

      await userEvent.click(trigger);
      await expect.element(item).toHaveFocus();

      const itemElement = item.element() as DropdownItem["el"];
      if (unavailableState === "removed") {
        itemElement.remove();
      } else {
        itemElement[unavailableState] = true;
      }

      await expect.element(trigger).toHaveFocus();
      await expect.element(el).toHaveProperty("open", true);
    },
  );

  it("restores the referenceElement tab stop when dropdown disconnects", async () => {
    const { el } = await mount<Dropdown>(renderReferenceElementDropdown);
    const trigger = page.getBySelector("#trigger");
    const triggerButton = trigger.getByRole("button", { name: "Open dropdown" });

    await userEvent.click(trigger);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await expect.element(triggerButton).toHaveProperty("tabIndex", -1);

    el.remove();

    await expect.element(triggerButton).toHaveProperty("tabIndex", 0);
  });

  it("updates trigger tab stops when the referenceElement changes while open", async () => {
    const { el } = await mount<Dropdown>(
      <>
        <calcite-dropdown referenceElement="trigger-one">
          <calcite-dropdown-group>
            <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
            <calcite-dropdown-item id="item-2">Dropdown Item Content</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <calcite-button id="trigger-one">Open dropdown one</calcite-button>
        <calcite-button id="trigger-two">Open dropdown two</calcite-button>
      </>,
    );

    const triggerOne = page.getBySelector("#trigger-one");
    const triggerTwo = page.getBySelector("#trigger-two");
    const triggerOneButton = triggerOne.getByRole("button", { name: "Open dropdown one" });
    const triggerTwoButton = triggerTwo.getByRole("button", { name: "Open dropdown two" });

    await userEvent.click(triggerOne);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await expect.element(triggerOneButton).toHaveProperty("tabIndex", -1);

    el.referenceElement = "trigger-two";

    await expect.element(triggerOneButton).toHaveProperty("tabIndex", 0);
    await expect.element(triggerTwoButton).toHaveProperty("tabIndex", -1);
  });

  it("releases stale trigger tab stops when the referenceElement changes to a non-tabbable trigger", async () => {
    const { el } = await mount<Dropdown>(
      <>
        <calcite-dropdown referenceElement="trigger-one">
          <calcite-dropdown-group>
            <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
            <calcite-dropdown-item id="item-2">Dropdown Item Content</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <calcite-button id="trigger-one">Open dropdown one</calcite-button>
        <button id="trigger-two" tabIndex={-1} type="button">
          Open dropdown two
        </button>
      </>,
    );

    const triggerOne = page.getBySelector("#trigger-one");
    const triggerTwo = page.getBySelector("#trigger-two");
    const triggerOneButton = triggerOne.getByRole("button", { name: "Open dropdown one" });

    await userEvent.click(triggerOne);

    await expect.element(page.getBySelector("#item-1")).toHaveFocus();
    await expect.element(triggerOneButton).toHaveProperty("tabIndex", -1);

    el.referenceElement = "trigger-two";

    await expect.element(triggerOneButton).toHaveProperty("tabIndex", 0);
    await expect.element(triggerTwo).toHaveProperty("tabIndex", -1);
  });
});

describe("referenceElement keydown", () => {
  function renderReferenceElementDropdownHTML(): JsxNode {
    return (
      <>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown reference-element="external-trigger">
          <calcite-dropdown-group selection-mode="single">
            <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>
    );
  }

  it("opens when Enter is pressed on referenceElement", async () => {
    const { el } = await mount<Dropdown>(renderReferenceElementDropdownHTML);
    const trigger = page.getByRole("button", { name: "Open dropdown" });

    await expect.element(el).toHaveProperty("open", false);

    trigger.element().focus();
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getByRole("menuitemradio")).toHaveFocus();

    await expect.element(el).toHaveProperty("open", true);
  });

  it.each(["ArrowDown", "ArrowUp"])(
    "opens when %s is pressed on an SVG referenceElement",
    async (key) => {
      const { el } = await mount<Dropdown>(
        <>
          <svg height="40" id="svg-trigger" tabIndex={0} width="40">
            <rect height="40" width="40" />
          </svg>
          <calcite-dropdown referenceElement="svg-trigger">
            <calcite-dropdown-group selectionMode="single">
              <calcite-dropdown-item id="item-1">Dropdown Item Content</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
        </>,
      );
      const trigger = page.getBySelector("#svg-trigger");

      trigger.element().focus();
      await userEvent.keyboard(`{${key}}`);

      await expect.element(page.getByRole("menuitemradio")).toHaveFocus();
      await expect.element(el).toHaveProperty("open", true);
    },
  );
});

describe("autoClose", () => {
  it.each([
    {
      tabIndex: undefined,
      assertRestored: async (trigger: Locator) => {
        await expect.element(trigger).not.toHaveAttribute("tabindex");
      },
    },
    {
      tabIndex: 0,
      assertRestored: async (trigger: Locator) => {
        await expect.element(trigger).toHaveAttribute("tabindex", "0");
      },
    },
    {
      tabIndex: 2,
      assertRestored: async (trigger: Locator) => {
        await expect.element(trigger).toHaveAttribute("tabindex", "2");
      },
    },
  ])(
    "restores a shared reference's original tabindex $tabIndex only after both dropdowns close",
    async ({ tabIndex, assertRestored }) => {
      const dropdownOne = await mount<Dropdown>(
        <>
          <button id="shared-trigger" tabIndex={tabIndex} type="button">
            Open dropdowns
          </button>
          <calcite-dropdown id="dropdown-1" referenceElement="shared-trigger">
            <calcite-dropdown-group>
              <calcite-dropdown-item>First</calcite-dropdown-item>
            </calcite-dropdown-group>
          </calcite-dropdown>
        </>,
      );
      const dropdownTwo = await mount<Dropdown>(
        <calcite-dropdown id="dropdown-2" referenceElement="shared-trigger">
          <calcite-dropdown-group>
            <calcite-dropdown-item>Second</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );
      const trigger = page.getByRole("button", { name: "Open dropdowns" });

      for (const dropdowns of [
        [dropdownOne, dropdownTwo],
        [dropdownTwo, dropdownOne],
      ]) {
        await userEvent.click(trigger);
        await expect.element(dropdownOne.el).toHaveProperty("open", true);
        await expect.element(dropdownTwo.el).toHaveProperty("open", true);
        await expect.element(trigger).toHaveAttribute("tabindex", "-1");

        dropdowns[0].el.open = false;
        await dropdowns[0].component.updateComplete;
        await expect.element(trigger).toHaveAttribute("tabindex", "-1");

        dropdowns[1].el.open = false;
        await dropdowns[1].component.updateComplete;
        await assertRestored(trigger);
      }
    },
  );

  it("closes an open dropdown when another reference element dropdown opens", async () => {
    await mount<Dropdown>(
      <>
        <calcite-dropdown id="dropdown-1" referenceElement="trigger-1">
          <calcite-dropdown-group>
            <calcite-dropdown-item>Item 1</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <calcite-button id="trigger-1">Open dropdown 1</calcite-button>
        <calcite-dropdown id="dropdown-2" referenceElement="trigger-2">
          <calcite-dropdown-group>
            <calcite-dropdown-item>Item 2</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
        <calcite-button id="trigger-2">Open dropdown 2</calcite-button>
        <calcite-button id="outside">Outside</calcite-button>
      </>,
    );

    const dropdownOne = page.getBySelector("#dropdown-1").element() as Dropdown["el"];
    const dropdownTwo = page.getBySelector("#dropdown-2").element() as Dropdown["el"];
    const triggerOne = page.getByRole("button", { name: "Open dropdown 1" });
    const triggerTwo = page.getByRole("button", { name: "Open dropdown 2" });
    const outside = page.getByRole("button", { name: "Outside" });

    await expect.element(dropdownOne).toHaveProperty("open", false);
    await expect.element(dropdownTwo).toHaveProperty("open", false);

    await userEvent.click(triggerOne);

    await expect.element(dropdownOne).toHaveProperty("open", true);
    await expect.element(dropdownTwo).toHaveProperty("open", false);

    await userEvent.click(triggerTwo);

    await expect.element(dropdownOne).toHaveProperty("open", false);
    await expect.element(dropdownTwo).toHaveProperty("open", true);

    await userEvent.click(outside);

    await expect.element(dropdownTwo).toHaveProperty("open", false);
  });
});

describe("virtual referenceElement", () => {
  function renderVirtualReferenceElementDropdownHTML(): JsxNode {
    return (
      <>
        <button id="context-menu-target" type="button">
          Open context menu
        </button>
        <calcite-dropdown>
          <calcite-dropdown-group group-title="Natural places">
            <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
            <calcite-dropdown-item>Tundra</calcite-dropdown-item>
            <calcite-dropdown-item>Desert</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </>
    );
  }

  it("opens and positions on first contextmenu interaction", async () => {
    const contextMenuX = 120;
    const contextMenuY = 160;
    const { el } = await mount<Dropdown>(renderVirtualReferenceElementDropdownHTML);
    let expectedReferenceX: number | undefined;
    let expectedReferenceY: number | undefined;

    const createVirtualElement = ({
      clientX,
      clientY,
    }: MouseEvent): Dropdown["referenceElement"] => ({
      getBoundingClientRect: () => ({
        width: 0,
        height: 0,
        x: clientX,
        y: clientY,
        top: clientY,
        left: clientX,
        right: clientX,
        bottom: clientY,
      }),
    });

    const onContextMenu = (event: MouseEvent): void => {
      event.preventDefault();
      expectedReferenceX = event.clientX;
      expectedReferenceY = event.clientY;
      el.referenceElement = createVirtualElement(event);
      el.open = true;
    };

    document.addEventListener("contextmenu", onContextMenu);

    try {
      const contextMenuTarget = page.getByRole("button", { name: "Open context menu" });

      await contextMenuTarget.click({
        button: "right",
        force: true,
        position: {
          x: contextMenuX,
          y: contextMenuY,
        },
      });

      const menu = page.getByRole("menu");

      await expect.element(el).toHaveProperty("open", true);
      await expect.element(menu).toBeVisible();

      await expect
        .poll(() => {
          const wrapper = menu.element().parentElement as HTMLElement;
          const hasPlacementData = wrapper.hasAttribute("data-placement");
          const hasTranslateTransform = wrapper.style.transform.includes("translate(");

          return hasPlacementData || hasTranslateTransform;
        })
        .toBe(true);

      expect(el.referenceElement).toBeDefined();
      expect(typeof el.referenceElement).not.toBe("string");

      const referenceElement = el.referenceElement as Exclude<Dropdown["referenceElement"], string>;
      expect(referenceElement).toBeTruthy();

      const referenceRect = referenceElement!.getBoundingClientRect();

      expect(expectedReferenceX).toBeDefined();
      expect(expectedReferenceY).toBeDefined();
      expect(referenceRect.x).toBe(expectedReferenceX);
      expect(referenceRect.y).toBe(expectedReferenceY);
    } finally {
      document.removeEventListener("contextmenu", onContextMenu);
    }
  });
});

describe("keyboard navigation", () => {
  function renderReferenceElementKeyboardDropdownHTML(options?: {
    selectedItemId?: "item-1" | "item-2";
    includeDisabledAndHiddenItems?: boolean;
  }): JsxNode {
    const { selectedItemId, includeDisabledAndHiddenItems } = options || {};

    return (
      <div>
        <button id="external-trigger" type="button">
          Open dropdown
        </button>
        <calcite-dropdown reference-element="external-trigger">
          {includeDisabledAndHiddenItems ? (
            <calcite-dropdown-group selection-mode="single">
              <calcite-dropdown-item disabled id="item-1">
                1
              </calcite-dropdown-item>
              <calcite-dropdown-item disabled id="item-1.5">
                1.5
              </calcite-dropdown-item>
              <calcite-dropdown-item id="item-2" selected>
                2
              </calcite-dropdown-item>
              <calcite-dropdown-item hidden id="item-2.5">
                2.5
              </calcite-dropdown-item>
              <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
              <calcite-dropdown-item hidden id="item-4">
                4
              </calcite-dropdown-item>
            </calcite-dropdown-group>
          ) : (
            <calcite-dropdown-group selection-mode="single">
              <calcite-dropdown-item id="item-1" selected={selectedItemId === "item-1"}>
                1
              </calcite-dropdown-item>
              <calcite-dropdown-item id="item-2" selected={selectedItemId === "item-2"}>
                2
              </calcite-dropdown-item>
              <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
            </calcite-dropdown-group>
          )}
        </calcite-dropdown>
      </div>
    );
  }

  function getReferenceElementTrigger(): ReturnType<typeof page.getByRole> {
    return page.getByRole("button", { name: "Open dropdown" });
  }

  async function pressReferenceElementKey(
    el: Dropdown["el"],
    key: string,
    expectedItemName: string,
  ): Promise<void> {
    if (!el.open) {
      getReferenceElementTrigger().element().focus();
    }
    await userEvent.keyboard(`{${key}}`);
    await expect
      .element(page.getByRole("menuitemradio", { name: expectedItemName, exact: true }))
      .toHaveFocus();
  }

  it("supports navigating through items with arrow keys", async () => {
    const { el } = await mount<Dropdown>(() =>
      renderReferenceElementKeyboardDropdownHTML({ selectedItemId: "item-1" }),
    );

    await pressReferenceElementKey(el, "Enter", "1");
    await pressReferenceElementKey(el, "ArrowDown", "2");
    await pressReferenceElementKey(el, "ArrowDown", "3");
    await pressReferenceElementKey(el, "ArrowDown", "1");
    await pressReferenceElementKey(el, "ArrowUp", "3");
    await pressReferenceElementKey(el, "ArrowUp", "2");
    await pressReferenceElementKey(el, "ArrowUp", "1");
    await pressReferenceElementKey(el, "ArrowUp", "3");
  });

  it("skips disabled and hidden items when navigating with arrow keys", async () => {
    const { el } = await mount<Dropdown>(() =>
      renderReferenceElementKeyboardDropdownHTML({
        includeDisabledAndHiddenItems: true,
      }),
    );

    await pressReferenceElementKey(el, "Enter", "2");
    await pressReferenceElementKey(el, "ArrowDown", "3");
    await pressReferenceElementKey(el, "ArrowDown", "2");
    await pressReferenceElementKey(el, "ArrowUp", "3");
    await pressReferenceElementKey(el, "ArrowUp", "2");
    await pressReferenceElementKey(el, "ArrowUp", "3");
  });

  it("should open the dropdown and focus the first item with ArrowDown", async () => {
    const { el } = await mount<Dropdown>(() => renderReferenceElementKeyboardDropdownHTML());
    await pressReferenceElementKey(el, "ArrowDown", "1");

    await expect.element(getReferenceElementTrigger()).toHaveAttribute("aria-expanded", "true");

    await pressReferenceElementKey(el, "ArrowDown", "2");
    await pressReferenceElementKey(el, "ArrowUp", "1");
  });

  it("should open the dropdown and focus the last item with ArrowUp when no item is selected", async () => {
    const { el } = await mount<Dropdown>(() => renderReferenceElementKeyboardDropdownHTML());
    await pressReferenceElementKey(el, "ArrowUp", "3");

    await expect.element(getReferenceElementTrigger()).toHaveAttribute("aria-expanded", "true");

    await pressReferenceElementKey(el, "ArrowDown", "1");
    await pressReferenceElementKey(el, "ArrowUp", "3");
  });

  it("should open the dropdown and focus the last item with ArrowUp", async () => {
    const { el } = await mount<Dropdown>(() =>
      renderReferenceElementKeyboardDropdownHTML({ selectedItemId: "item-2" }),
    );
    await pressReferenceElementKey(el, "ArrowUp", "3");

    await expect.element(getReferenceElementTrigger()).toHaveAttribute("aria-expanded", "true");

    await pressReferenceElementKey(el, "ArrowUp", "2");
    await pressReferenceElementKey(el, "ArrowDown", "3");
  });
});

describe("theme", () => {
  themed(() => mount(<calcite-dropdown open />), {
    "--calcite-dropdown-width": {
      targetProp: "inlineSize",
      shadowSelector: `.${CSS.content}`,
    },
    "--calcite-dropdown-background-color": {
      targetProp: "backgroundColor",
      shadowSelector: `.${CSS.content}`,
    },
    "--calcite-dropdown-max-height": {
      targetProp: "maxHeight",
      shadowSelector: `.${CSS.content}`,
    },
  });
});

it("closes existing open dropdown when opened", async () => {
  await mount<Dropdown>(
    <>
      <calcite-dropdown id="dropdown-1">
        <calcite-button id="trigger" slot="trigger">
          Open dropdown
        </calcite-button>
        <calcite-dropdown-group id="group-1" selection-mode="single">
          <calcite-dropdown-item id="item-1"> Dropdown Item Content </calcite-dropdown-item>
          <calcite-dropdown-item id="item-2" selected>
            {" "}
            Dropdown Item Content{" "}
          </calcite-dropdown-item>
          <calcite-dropdown-item id="item-3"> Dropdown Item Content </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
      <calcite-dropdown id="dropdown-2">
        <calcite-button id="trigger" slot="trigger">
          Open dropdown
        </calcite-button>
        <calcite-dropdown-group id="group-1" selection-mode="single">
          <calcite-dropdown-item id="item-1"> Dropdown Item Content </calcite-dropdown-item>
          <calcite-dropdown-item id="item-2" selected>
            {" "}
            Dropdown Item Content{" "}
          </calcite-dropdown-item>
          <calcite-dropdown-item id="item-3"> Dropdown Item Content </calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
    </>,
  );
  const element1 = page.getBySelector("calcite-dropdown[id='dropdown-1']");
  const element2 = page.getBySelector("calcite-dropdown[id='dropdown-2']");
  const trigger1 = element1.getBySelector("#trigger");
  const trigger2 = element2.getBySelector("#trigger");
  const dropdownWrapper1 = page.getBySelector(`calcite-dropdown[id='dropdown-1'] .${CSS.wrapper}`);
  const dropdownWrapper2 = page.getBySelector(`calcite-dropdown[id='dropdown-2'] .${CSS.wrapper}`);

  await expect.element(dropdownWrapper1).not.toBeVisible();
  await expect.element(dropdownWrapper2).not.toBeVisible();

  await trigger1.click();

  await expect.element(dropdownWrapper1).toBeVisible();
  await expect.element(dropdownWrapper2).not.toBeVisible();

  await trigger2.click();

  await expect.element(dropdownWrapper1).not.toBeVisible();
  await expect.element(dropdownWrapper2).toBeVisible();
});

describe("scrolling", () => {
  it("focused item should be in view when long", async () => {
    await mount<Dropdown>(
      <calcite-dropdown>
        <calcite-button slot="trigger">Open Dropdown</calcite-button>
        <calcite-dropdown-group>
          <calcite-dropdown-item id="item-1">1</calcite-dropdown-item>
          <calcite-dropdown-item id="item-2">2</calcite-dropdown-item>
          <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
          <calcite-dropdown-item id="item-4">4</calcite-dropdown-item>
          <calcite-dropdown-item id="item-5">5</calcite-dropdown-item>
          <calcite-dropdown-item id="item-6">6</calcite-dropdown-item>
          <calcite-dropdown-item id="item-7">7</calcite-dropdown-item>
          <calcite-dropdown-item id="item-8">8</calcite-dropdown-item>
          <calcite-dropdown-item id="item-9">9</calcite-dropdown-item>
          <calcite-dropdown-item id="item-10">10</calcite-dropdown-item>
          <calcite-dropdown-item id="item-11">11</calcite-dropdown-item>
          <calcite-dropdown-item id="item-12">12</calcite-dropdown-item>
          <calcite-dropdown-item id="item-13">13</calcite-dropdown-item>
          <calcite-dropdown-item id="item-14">14</calcite-dropdown-item>
          <calcite-dropdown-item id="item-15">15</calcite-dropdown-item>
          <calcite-dropdown-item id="item-16">16</calcite-dropdown-item>
          <calcite-dropdown-item id="item-17">17</calcite-dropdown-item>
          <calcite-dropdown-item id="item-18">18</calcite-dropdown-item>
          <calcite-dropdown-item id="item-19">19</calcite-dropdown-item>
          <calcite-dropdown-item id="item-20">20</calcite-dropdown-item>
          <calcite-dropdown-item id="item-21">21</calcite-dropdown-item>
          <calcite-dropdown-item id="item-22">22</calcite-dropdown-item>
          <calcite-dropdown-item id="item-23">23</calcite-dropdown-item>
          <calcite-dropdown-item id="item-24">24</calcite-dropdown-item>
          <calcite-dropdown-item id="item-25">25</calcite-dropdown-item>
          <calcite-dropdown-item id="item-26">26</calcite-dropdown-item>
          <calcite-dropdown-item id="item-27">27</calcite-dropdown-item>
          <calcite-dropdown-item id="item-28">28</calcite-dropdown-item>
          <calcite-dropdown-item id="item-29">29</calcite-dropdown-item>
          <calcite-dropdown-item id="item-30">30</calcite-dropdown-item>
          <calcite-dropdown-item id="item-41">41</calcite-dropdown-item>
          <calcite-dropdown-item id="item-42">42</calcite-dropdown-item>
          <calcite-dropdown-item id="item-43">43</calcite-dropdown-item>
          <calcite-dropdown-item id="item-44">44</calcite-dropdown-item>
          <calcite-dropdown-item id="item-45">45</calcite-dropdown-item>
          <calcite-dropdown-item id="item-46">46</calcite-dropdown-item>
          <calcite-dropdown-item id="item-47">47</calcite-dropdown-item>
          <calcite-dropdown-item id="item-48">48</calcite-dropdown-item>
          <calcite-dropdown-item id="item-49">49</calcite-dropdown-item>
          <calcite-dropdown-item id="item-50">50</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>,
    );
    const focusedItem = page.getBySelector("#item-50");

    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");

    await expect.element(focusedItem).toHaveFocus();
    await expect.element(focusedItem).toBeInViewport();
  });

  describe("max-items", () => {
    const maxItems = 7;

    it("control max items displayed", async () => {
      const { el } = await mount<Dropdown>(
        <calcite-dropdown max-items={maxItems}>
          <calcite-button slot="trigger">Open Dropdown</calcite-button>
          <calcite-dropdown-group group-title="First group">
            <calcite-dropdown-item id="item-1">1</calcite-dropdown-item>
            <calcite-dropdown-item id="item-2">2</calcite-dropdown-item>
            <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
            <calcite-dropdown-item id="item-4">4</calcite-dropdown-item>
            <calcite-dropdown-item id="item-5">5</calcite-dropdown-item>
          </calcite-dropdown-group>
          <calcite-dropdown-group group-title="Second group">
            <calcite-dropdown-item id="item-6">6</calcite-dropdown-item>
            <calcite-dropdown-item id="item-7">7</calcite-dropdown-item>
            <calcite-dropdown-item id="item-8">8</calcite-dropdown-item>
            <calcite-dropdown-item id="item-9">9</calcite-dropdown-item>
            <calcite-dropdown-item id="item-10">10</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );

      await userEvent.click(el);
      const items = page.getBySelector("calcite-dropdown-item").all();

      for (let i = 0; i < items.length; i++) {
        await (i < maxItems
          ? /* eslint-disable vitest/no-conditional-expect -- assertion depends on current item */
            expect.element(items[i]).toBeInViewport()
          : expect.element(items[i]).not.toBeInViewport());
        /* eslint-enable vitest/no-conditional-expect */
      }

      const newMaxItems = 4;
      el.maxItems = newMaxItems;

      for (let i = 0; i < items.length; i++) {
        /* eslint-disable vitest/no-conditional-expect -- assertion depends on current item */
        await (i < newMaxItems
          ? expect.element(items[i]).toBeInViewport()
          : expect.element(items[i]).not.toBeInViewport());
        /* eslint-enable vitest/no-conditional-expect */
      }

      const totalItems = 10;
      el.maxItems = totalItems;

      for (let i = 0; i < items.length; i++) {
        await expect.element(items[i]).toBeInViewport();
      }

      // no scroller should be present when max-items === items
      const scroller = page.getByRole("menu").element();
      await expect.element(scroller).toHaveProperty("scrollHeight", scroller.clientHeight);
    });

    it("does not display a scrollbar on subsequent opens when maxItems matches the number of items", async () => {
      const openSpy = vi.fn();
      const closeSpy = vi.fn();
      const { el } = await mount<Dropdown>(
        <calcite-dropdown
          maxItems={maxItems}
          oncalciteDropdownClose={closeSpy}
          oncalciteDropdownOpen={openSpy}
        >
          <calcite-button slot="trigger">Open Dropdown</calcite-button>
          <calcite-dropdown-group groupTitle="First group">
            {Array.from({ length: maxItems }, (_, index) => index + 1).map((position) => (
              <calcite-dropdown-item id={`item-${position}`}>{position}</calcite-dropdown-item>
            ))}
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );
      const menu = page.getByRole("menu", { includeHidden: true });

      async function assertNoScrollbar(): Promise<void> {
        await expect
          .poll(() => {
            const menuEl = menu.element();
            return menuEl.scrollHeight - menuEl.clientHeight;
          })
          .toBe(0);
      }

      await userEvent.click(el);
      await expect.poll(() => openSpy.mock.calls.length).toBe(1);
      await expect.element(menu).toBeVisible();
      await assertNoScrollbar();

      await userEvent.click(el);
      await expect.poll(() => closeSpy.mock.calls.length).toBe(1);
      await expect.element(menu).not.toBeVisible();
      await assertNoScrollbar();

      await userEvent.click(el);
      await expect.poll(() => openSpy.mock.calls.length).toBe(2);
      await expect.element(menu).toBeVisible();
      await assertNoScrollbar();
    });

    it("does not scroll to selected item on open when max-items causes selected item to be beyond scroller", async () => {
      const { el } = await mount<Dropdown>(
        <calcite-dropdown max-items={maxItems}>
          <calcite-button slot="trigger">Open Dropdown</calcite-button>
          <calcite-dropdown-group group-title="First group">
            <calcite-dropdown-item id="item-1">1</calcite-dropdown-item>
            <calcite-dropdown-item id="item-2">2</calcite-dropdown-item>
            <calcite-dropdown-item id="item-3">3</calcite-dropdown-item>
            <calcite-dropdown-item id="item-4">4</calcite-dropdown-item>
            <calcite-dropdown-item id="item-5">5</calcite-dropdown-item>
          </calcite-dropdown-group>
          <calcite-dropdown-group group-title="Second group">
            <calcite-dropdown-item id="item-6">6</calcite-dropdown-item>
            <calcite-dropdown-item id="item-7">7</calcite-dropdown-item>
            <calcite-dropdown-item id="item-8">8</calcite-dropdown-item>
            <calcite-dropdown-item id="item-9">9</calcite-dropdown-item>
            <calcite-dropdown-item id="item-10" selected>
              10
            </calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>,
      );
      const selectedItem = page.getBySelector("#item-10");

      await userEvent.click(el);

      await expect.element(selectedItem).not.toBeInViewport();
    });
  });
});
