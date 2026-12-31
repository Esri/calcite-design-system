import { Fragment, h, JsxNode } from "@arcgis/lumina";
import { describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";

import {
  defaults,
  focusable,
  handlesActionMenuPlacements,
  hidden,
  reflects,
  renders,
  scalePropagates,
  slots,
  t9n,
  accessible,
  topLayer,
  themed,
} from "../../tests/common";
import { mockConsole } from "../../tests/utils/logging";
import { wrapActionContent } from "../../tests/utils/dom";
import { SLOTS } from "./resources";
import { ActionGroup } from "./action-group";

mockConsole();

describe("wrapped actions", () => {
  it("applies selection semantics to actual actions and updates selection after removal", async () => {
    const { el } = await mount<ActionGroup>(
      <calcite-action-group selection-mode="single-persist">
        {wrapActionContent(<calcite-action text="First" />)}
        {wrapActionContent(<calcite-action text="Second" />)}
      </calcite-action-group>,
    );
    const first = page.getByRole("radio", { name: "First" });
    const second = page.getByRole("radio", { name: "Second" });
    const change = vi.fn();
    el.addEventListener("calciteActionGroupChange", change);

    await first.click();
    await expect.element(first).toBeChecked();
    expect(el.selectedActions).toHaveLength(1);

    await second.click();
    await expect.element(second).toBeChecked();
    await expect.element(first).not.toBeChecked();
    expect(el.selectedActions[0]).toHaveProperty("text", "Second");
    expect(change).toHaveBeenCalledTimes(2);

    const wrapper = el.lastElementChild!;
    wrapper.remove();
    await expect.poll(() => el.selectedActions).toEqual([]);

    el.prepend(wrapper);
    await expect.element(second).toBeChecked();
    expect(el.selectedActions[0]).toHaveProperty("text", "Second");
    expect(change).toHaveBeenCalledTimes(2);
  });
});

function renderActionGroup(): JsxNode {
  return (
    <calcite-action-group scale="l">
      <calcite-action icon="plus" id="plus" slot="menu-actions" text="Add" />
      <calcite-action icon="banana" id="banana" slot="menu-actions" text="Banana" />
    </calcite-action-group>
  );
}

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-action-group scale="l">
        <calcite-action icon="plus" id="plus" slot="menu-actions" text="Add" />
        <calcite-action icon="banana" id="banana" slot="menu-actions" text="Banana" />
      </calcite-action-group>,
    ),
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-action-group"),
    [
      {
        propertyName: "expanded",
        defaultValue: false,
      },
      {
        propertyName: "layout",
        defaultValue: "vertical",
      },
      {
        propertyName: "overlayPositioning",
        defaultValue: "absolute",
      },
      {
        propertyName: "overflowActionsDisabled",
        defaultValue: false,
      },
      {
        propertyName: "menuPlacement",
        defaultValue: undefined,
      },
      {
        propertyName: "menuFlipPlacements",
        defaultValue: undefined,
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "selectionMode",
        defaultValue: "none",
      },
      {
        propertyName: "actions",
        defaultValue: [],
      },
      {
        propertyName: "selectedActions",
        defaultValue: [],
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-action-group"),
    [
      {
        propertyName: "menuPlacement",
        value: "bottom",
      },
      {
        propertyName: "overflowActionsDisabled",
        value: true,
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-action-group"));
});

describe("renders", () => {
  renders(
    () =>
      mount(
        <calcite-action-group>
          <calcite-action icon="polygon" />
        </calcite-action-group>,
      ),
    { display: "flex" },
  );
});

describe("slots", () => {
  slots(() => mount("calcite-action-group"), SLOTS);
});

describe("floating-ui", () => {
  describe("handles action-menu placement and flipPlacements", () => {
    handlesActionMenuPlacements(() =>
      mount(
        <calcite-action-group overlay-positioning="fixed" scale="l">
          <calcite-action icon="plus" id="plus" slot={SLOTS.menuActions} text="Add" />
          <calcite-action icon="banana" id="banana" slot={SLOTS.menuActions} text="Banana" />
        </calcite-action-group>,
      ),
    );
  });
});

describe("focusable", () => {
  focusable(() => mount(renderActionGroup), { shadowFocusTargetSelector: "calcite-action" });
});

describe("translation support", () => {
  t9n(() => mount("calcite-action-group"));
});

describe("top layer placement", () => {
  topLayer(
    () =>
      mount(
        <calcite-action-group>
          <calcite-action icon="plus" slot={SLOTS.menuActions} text="Add" />
        </calcite-action-group>,
      ),
    {
      delegatedTopLayer: true,
      openProp: "menuOpen",
      topLayerTarget: page.getBySelector("calcite-action-group [popover]"),
    },
  );
});

describe("actions have no ARIA attributes when selectionMode is 'none'", () => {
  it("does not activate actions or set ARIA attributes", async () => {
    await mount<"calcite-action-group">(
      <calcite-action-group selection-mode="none">
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
      </calcite-action-group>,
    );

    const actions = page.getBySelector("calcite-action-group > calcite-action");
    const action1 = actions.nth(0);
    const action2 = actions.nth(1);

    await userEvent.click(action1);
    await expect.element(action1).toHaveProperty("active", false);
    await expect.element(action2).toHaveProperty("active", false);

    await userEvent.click(action2);
    await expect.element(action1).toHaveProperty("active", false);
    await expect.element(action2).toHaveProperty("active", false);

    await expect.element(action1).not.toHaveAttribute("aria-checked");
    await expect.element(action1).not.toHaveAttribute("role");

    await expect.element(action2).not.toHaveAttribute("aria-checked");
    await expect.element(action2).not.toHaveAttribute("role");
  });
});

describe("selection change event and selectedActions state", () => {
  it("fires when selection changes", async () => {
    let changeCount = 0;
    const { el } = await mount<"calcite-action-group">(
      <calcite-action-group
        oncalciteActionGroupChange={() => {
          changeCount += 1;
        }}
        selection-mode="single"
      >
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
      </calcite-action-group>,
    );

    const [action1, action2] = el.querySelectorAll("calcite-action");

    await userEvent.click(action1);
    expect(changeCount).toBe(1);

    await userEvent.click(action2);
    expect(changeCount).toBe(2);
  });

  it("tracks active actions based on selection", async () => {
    const { el } = await mount<"calcite-action-group">(
      <calcite-action-group selection-mode="single">
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
      </calcite-action-group>,
    );

    const actions = page.getBySelector("calcite-action-group > calcite-action");
    const action1 = actions.nth(0);
    const action2 = actions.nth(1);

    await userEvent.click(action1);
    await expect.element(el).toHaveProperty("selectedActions.length", 1);
    await expect.element(el).toHaveProperty("selectedActions.0", action1.element());

    await userEvent.click(action2);
    await expect.element(el).toHaveProperty("selectedActions.length", 1);
    await expect.element(el).toHaveProperty("selectedActions.0", action2.element());

    await userEvent.click(action2);
    await expect.element(el).toHaveProperty("selectedActions.length", 0);
  });
});

describe("propagates", () => {
  scalePropagates((mountOptions) => mount(<calcite-action-group />, mountOptions), {
    targetSelector: "calcite-action-menu",
  });
});

it("should set side flip placements on vertical action menu", async () => {
  await mount(renderActionGroup);
  const menu = page.getByRole("dialog", { includeHidden: true, name: "More" });

  await expect.element(menu).toHaveProperty("flipPlacements", ["left", "right"]);
});

it("should honor overlayPositioning", async () => {
  await mount(
    <calcite-action-group overlay-positioning="fixed" scale="l">
      <calcite-action icon="plus" id="plus" slot="menu-actions" text="Add" />
      <calcite-action icon="banana" id="banana" slot="menu-actions" text="Banana" />
    </calcite-action-group>,
  );
  const menu = page.getByRole("dialog", { includeHidden: true, name: "More" });

  await expect.element(menu).toHaveProperty("overlayPositioning", "fixed");
});

it("should honor label", async () => {
  await mount(
    <calcite-action-group label="test">
      <calcite-action icon="plus" id="plus" slot="menu-actions" text="Add" />
      <calcite-action icon="banana" id="banana" slot="menu-actions" text="Banana" />
    </calcite-action-group>,
  );
  const menu = page.getByLabelText(`test`);

  await expect.element(menu).toBeVisible();
});

it("preserves explicitly slotted menu actions when selection mode is enabled", async () => {
  await mount(
    <calcite-action-group selection-mode="multiple">
      <calcite-action
        data-testid="menu-action"
        icon="plus"
        id="plus"
        slot="menu-actions"
        text="Add"
      />
      <calcite-action icon="banana" id="banana" slot="menu-actions" text="Banana" />
      <calcite-action icon="save" text="Save" />
    </calcite-action-group>,
  );

  const menu = page.getByRole("button", { name: "More" });
  const menuAction = page.getByTestId("menu-action");

  await expect.element(menu).not.toHaveAttribute("hidden");

  await userEvent.click(menu);
  await expect.element(menuAction).toHaveFocus();
  await userEvent.keyboard("{Enter}");

  await expect.element(menuAction).toHaveProperty("active", true);
});

it("emits expansion events and closes the menu only when expansion changes", async () => {
  const collapseEventHandler = vi.fn();
  const expandEventHandler = vi.fn();
  const { el, reRender } = await mount<ActionGroup>(
    <calcite-action-group
      label="Test"
      oncalciteActionGroupCollapse={collapseEventHandler}
      oncalciteActionGroupExpand={expandEventHandler}
    >
      <calcite-action slot="menu-actions" text="Add" />
    </calcite-action-group>,
  );
  const menu = page.getByRole("button", { name: "More" });

  await userEvent.click(menu);
  await expect.element(menu).toHaveAttribute("aria-expanded", "true");

  el.expanded = false;
  await reRender();

  await expect.element(el).toHaveProperty("menuOpen", true);
  await expect.element(menu).toHaveAttribute("aria-expanded", "true");
  expect(collapseEventHandler).not.toHaveBeenCalled();

  el.expanded = true;
  await reRender();

  await expect.element(menu).toHaveAttribute("aria-expanded", "false");
  expect(expandEventHandler).toHaveBeenCalledTimes(1);
  expect(collapseEventHandler).toHaveBeenCalledTimes(0);

  el.expanded = false;
  await reRender();

  expect(expandEventHandler).toHaveBeenCalledTimes(1);
  expect(collapseEventHandler).toHaveBeenCalledTimes(1);
});

it("stores slotted actions and emits an actions change event without detail", async () => {
  const actionsChange = vi.fn();

  const { component, el } = await mount<ActionGroup>(
    <calcite-action-group label="Test" oncalciteInternalActionGroupActionsChange={actionsChange} />,
  );

  await expect.element(el).toHaveProperty("actions", []);

  el.innerHTML = `
    <calcite-action icon="plus" text="Add"></calcite-action>
    <calcite-action icon="save" slot="menu-actions" text="Save"></calcite-action>
  `;

  await component.updateComplete;

  await expect.element(el).toHaveProperty("actions.length", 2);
  await expect.element(el).toHaveProperty("actions.0.text", "Add");
  await expect.element(el).toHaveProperty("actions.1.text", "Save");
  expect(actionsChange).toHaveBeenCalled();
});

it("reapplies selection ARIA state and selectedActions when slotted actions change", async () => {
  const actionFromEvent = {
    current: null as ActionGroup["actions"][number] | null,
  };

  const { component, el } = await mount<ActionGroup>(
    <calcite-action-group
      oncalciteInternalActionGroupActionsChange={(event) => {
        actionFromEvent.current = (event.currentTarget as ActionGroup["el"]).actions[0];
      }}
      selection-mode="single"
    />,
  );

  el.innerHTML = `<calcite-action active icon="plus" text="Add"></calcite-action>`;

  await component.updateComplete;

  const action = el.actions[0];

  expect(actionFromEvent.current).not.toBeNull();
  expect(actionFromEvent.current).toBe(action);
  await expect.element(action).toHaveProperty("aria", {
    checked: "true",
    role: "radio",
  });
  await expect.element(el).toHaveProperty("selectedActions", [action]);
});

describe("theme", () => {
  describe("border", () => {
    themed(
      () =>
        mount(
          <>
            <calcite-action-menu open>
              <calcite-action-group />
              <calcite-action-group />
            </calcite-action-menu>
          </>,
        ),
      {
        "--calcite-action-group-border-color": {
          selector: "calcite-action-group",
          targetProp: "borderBlockEndColor",
        },
      },
    );
  });
});

describe("overflowActionsDisabled semantics", () => {
  it("honors overflowActionsDisabled when selectionMode is none", async () => {
    const { el, reRender } = await mount<ActionGroup>(
      <calcite-action-group label="Overflow test">
        <calcite-action icon="plus" slot="menu-actions" text="Add" />
        <calcite-action icon="save" slot="menu-actions" text="Save" />
        <calcite-action icon="trash" text="Delete" />
      </calcite-action-group>,
    );

    const menu = page.getByRole("button", { name: "More" });

    el.overflowActionsDisabled = true;
    await reRender();
    await expect.element(el).toHaveProperty("overflowActionsDisabled", true);
    await expect.element(menu).toBeVisible();

    el.overflowActionsDisabled = false;
    await reRender();
    await expect.element(el).toHaveProperty("overflowActionsDisabled", false);
    await expect.element(menu).toBeVisible();
  });

  it("forces overflowActionsDisabled when selectionMode is not none", async () => {
    const { el, reRender } = await mount<ActionGroup>(
      <calcite-action-group label="Overflow test" selection-mode="multiple">
        <calcite-action icon="plus" slot="menu-actions" text="Add" />
        <calcite-action icon="save" slot="menu-actions" text="Save" />
        <calcite-action icon="trash" text="Delete" />
      </calcite-action-group>,
    );

    const menu = page.getByRole("button", { name: "More" });

    el.overflowActionsDisabled = false;
    await reRender();

    await expect.element(el).toHaveProperty("overflowActionsDisabled", true);
    await expect.element(menu).toBeVisible();
  });
});
