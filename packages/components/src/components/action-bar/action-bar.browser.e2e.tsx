import { Fragment, h, JsxNode, LitElement } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { userEvent, page } from "vitest/browser";
import { afterEach, beforeEach, describe, it, expect, onTestFinished, vi } from "vitest";

import {
  cancelable,
  defaults,
  focusable,
  reflects,
  hidden,
  renders,
  scalePropagates,
  slots,
  t9n,
  delegatesToFloatingUiOwningComponent,
  accessible,
  topLayer,
  themed,
} from "../../tests/common";
import { mockConsole } from "../../tests/utils/logging";
import { DEBOUNCE } from "../../utils/resources";
import { SLOTS } from "./resources";
import { ActionBar } from "./action-bar";
import type { Action } from "../action/action";
import type { ActionGroup } from "../action-group/action-group";
import type { ActionMenu } from "../action-menu/action-menu";
import type { Loader } from "../loader/loader";
import { overflowActions as overflowActionsWithMeasurements } from "./utils";
import { CSS } from "./resources";

mockConsole();

const overflowActions = (
  options: Omit<
    Parameters<typeof overflowActionsWithMeasurements>[0],
    "actionSizes" | "actionGroupGaps" | "menuSizes" | "authoredMenuActions"
  >,
): void => {
  const { actionGroups } = options;
  overflowActionsWithMeasurements({
    ...options,
    actionSizes: new Map(
      actionGroups.flatMap((group) => group.actions.map((action) => [action, 1] as const)),
    ),
    actionGroupGaps: new Map(actionGroups.map((group) => [group, 0] as const)),
    menuSizes: new Map(actionGroups.map((group) => [group, 1] as const)),
    authoredMenuActions: new Set(),
  });
};

class ActionBarTestWrapper extends LitElement {
  static tagName = "action-bar-test-wrapper";

  override render(): JsxNode {
    return (
      <calcite-action-bar expand-toggle-disabled layout="horizontal">
        <calcite-action-group>
          <slot />
        </calcite-action-group>
      </calcite-action-bar>
    );
  }
}

class ProjectedActionBarTestWrapper extends LitElement {
  static tagName = "projected-action-bar-test-wrapper";

  override render(): JsxNode {
    return (
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <slot />
      </calcite-action-bar>
    );
  }
}

describe("accessible", () => {
  describe("default", () => {
    accessible(() =>
      mount(
        <calcite-action-bar>
          <calcite-action-group>
            <calcite-action icon="plus" text="Add" />
          </calcite-action-group>
        </calcite-action-bar>,
      ),
    );
  });

  describe("when expanded", () => {
    accessible(() =>
      mount(
        <calcite-action-bar expanded>
          <calcite-action-group>
            <calcite-action icon="plus" text="Add" />
          </calcite-action-group>
        </calcite-action-bar>,
      ),
    );
  });
});

describe("cancelable", () => {
  cancelable("calcite-action-bar");
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-action-bar"),
    [
      {
        propertyName: "expandToggleDisabled",
        defaultValue: false,
      },
      {
        propertyName: "floating",
        defaultValue: false,
      },
      {
        propertyName: "expanded",
        defaultValue: false,
      },
      {
        propertyName: "scale",
        defaultValue: "m",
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
        propertyName: "selectionAppearance",
        defaultValue: "neutral",
      },
      {
        propertyName: "expandPosition",
        defaultValue: "end",
      },
      {
        propertyName: "overflowMode",
        defaultValue: "collapse",
      },
    ],
  );
});

describe("is focusable", () => {
  focusable(
    () =>
      mount(
        <calcite-action-bar>
          <calcite-action-group>
            <calcite-action icon="plus" text="Add" />
          </calcite-action-group>
        </calcite-action-bar>,
      ),
    {
      focusTargetSelector: "calcite-action",
    },
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-action-bar"),
    [
      {
        propertyName: "expandToggleDisabled",
        value: true,
      },
      {
        propertyName: "expanded",
        value: true,
      },
      {
        propertyName: "floating",
        value: true,
      },
      {
        propertyName: "overlayPositioning",
        value: "fixed",
      },
      {
        propertyName: "selectionAppearance",
        value: "neutral",
      },
      {
        propertyName: "expandPosition",
        value: "start",
      },
      {
        propertyName: "overflowMode",
        value: "wrap",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-action-bar"));
});

describe("renders", () => {
  renders(() => mount("calcite-action-bar"), { display: "inline-flex" });
});

describe("propagates", () => {
  scalePropagates((mountOptions) => mount(<calcite-action-bar />, mountOptions), {
    targetSelector: "calcite-action-group, calcite-action",
  });
});

describe("slots", () => {
  slots(() => mount("calcite-action-bar"), SLOTS);
});

describe("delegates to floating-ui-owner component", () => {
  delegatesToFloatingUiOwningComponent(
    () =>
      mount(
        <calcite-action-bar>
          <calcite-action icon="plus" id="plus" slot="menu-actions" text="Add" />
        </calcite-action-bar>,
      ),
    "calcite-action-group",
  );
});

describe("translation support", () => {
  t9n(() => mount("calcite-action-bar"));
});

describe("top layer placement", () => {
  topLayer(
    () =>
      mount(
        <calcite-action-bar expand-toggle-disabled overflow-actions-disabled>
          <calcite-action-group>
            <calcite-action icon="plus" slot="menu-actions" text="Add" />
          </calcite-action-group>
        </calcite-action-bar>,
      ),
    {
      componentTarget: page.getBySelector("calcite-action-bar > calcite-action-group"),
      delegatedTopLayer: true,
      openProp: "menuOpen",
      topLayerTarget: page.getBySelector("calcite-action-bar > calcite-action-group [popover]"),
    },
  );
});

describe("selection-mode", () => {
  it("automatically disables overflow when selection mode is enabled", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar expand-toggle-disabled layout="horizontal">
        <calcite-action-group data-testid="selection-group" selection-mode="multiple">
          <calcite-action icon="information" text="Identify" />
          <calcite-action icon="filter" text="Filter" />
          <calcite-action icon="refresh" text="Refresh" />
          <calcite-action icon="bookmark" text="Bookmark" />
          <calcite-action icon="gear" text="Settings" />
          <calcite-action icon="sliders" text="Configure" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actionGroup = page.getByTestId("selection-group");

    await expect.element(actionGroup).toHaveProperty("overflowActionsDisabled", true);
  });

  it("supports toolbar pattern keyboard navigation", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" overflow-actions-disabled>
        <calcite-action-group selection-mode="single-persist">
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actions = page.getBySelector("calcite-action");
    const action1 = actions.nth(0);
    const action2 = actions.nth(1);
    const action3 = actions.nth(2);

    await userEvent.click(action1);
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    await expect.element(action2).toHaveFocus();

    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{End}");
    await expect.element(action3).toHaveFocus();

    await userEvent.keyboard("{Home}");
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect.element(action1).toHaveProperty("active", true);
  });

  it("preserves four-arrow grid navigation for selection-mode none actions", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar expand-toggle-disabled layout="grid" overflow-actions-disabled>
        <calcite-action-group selection-mode="none">
          <calcite-action data-testid="first-action" icon="plus" text="Add" />
          <calcite-action data-testid="second-action" icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const action1 = page.getByTestId("first-action");
    const action2 = page.getByTestId("second-action");

    await userEvent.click(action1);

    await userEvent.keyboard("{ArrowRight}");
    await expect.element(action2).toHaveFocus();

    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(action2).toHaveFocus();

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(action1).toHaveFocus();
  });

  it("cycles secondary-arrow navigation within a selectable group's actions", async () => {
    await mount(
      <calcite-action-bar expand-toggle-disabled layout="horizontal">
        <calcite-action-group data-testid="action-group" selection-mode="single">
          <calcite-action data-testid="first-action" icon="plus" text="Add" />
          <calcite-action data-testid="second-action" icon="save" text="Save" />
          <calcite-action icon="ellipsis" slot="menu-actions" text="Command" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actionGroup = page.getByTestId("action-group").element() as ActionGroup["el"];
    const firstAction = page.getByTestId("first-action");
    const secondAction = page.getByTestId("second-action");

    await userEvent.keyboard("{Tab}{ArrowRight}");
    await expect.element(secondAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(firstAction).toHaveFocus();

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(secondAction).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    expect(actionGroup.actionMenu?.matches(":focus-within")).toBe(true);
  });

  it("does not use secondary arrow keys within multiple-selection action group", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" overflow-actions-disabled>
        <calcite-action-group selection-mode="multiple">
          <calcite-action
            data-testid="secondary-nav-add"
            icon="plus"
            label="Secondary nav add"
            text="add"
          />
          <calcite-action icon="save" label="Secondary nav save" text="save" />
          <calcite-action icon="trash" label="Secondary nav delete" text="delete" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const action1 = page.getByTestId("secondary-nav-add");

    await userEvent.click(action1);
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(action1).toHaveFocus();

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(action1).toHaveFocus();
  });

  it("has single-persist and multiple selection modes", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group selection-mode="single-persist">
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-group>
        <calcite-action-group selection-mode="multiple">
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="layer-basemap" text="Basemaps" />
          <calcite-action icon="bookmark" text="Bookmarks" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actions = page.getBySelector("calcite-action");
    const action1 = actions.nth(0);
    const action2 = actions.nth(1);
    const action3 = actions.nth(2);
    const action4 = actions.nth(3);

    await userEvent.click(action1);
    await expect.element(action1).toHaveProperty("active", true);
    await expect.element(action2).toHaveProperty("active", false);

    await userEvent.click(action1);
    await expect.element(action1).toHaveProperty("active", true);
    await expect.element(action2).toHaveProperty("active", false);

    await userEvent.click(action2);
    await expect.element(action1).toHaveProperty("active", false);
    await expect.element(action2).toHaveProperty("active", true);

    await userEvent.click(action3);
    await expect.element(action3).toHaveProperty("active", true);
    await expect.element(action4).toHaveProperty("active", false);

    await userEvent.click(action4);
    await expect.element(action3).toHaveProperty("active", true);
    await expect.element(action4).toHaveProperty("active", true);

    await userEvent.click(action4);
    await expect.element(action3).toHaveProperty("active", true);
    await expect.element(action4).toHaveProperty("active", false);
  });
});

describe("overflowing actions", () => {
  const collapseToggleLabel = "Collapse action bar";

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("only collapses and expand direct actions and trigger actions for direct action-menus", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled expanded layout="horizontal">
        <calcite-action-menu>
          <calcite-action active icon="toggle" text-enabled />
          <calcite-action icon="toggle" />
          <calcite-action icon="toggle" />
          <calcite-dropdown>
            <calcite-action icon="pushpin" slot="trigger" />
            <calcite-dropdown-item>1</calcite-dropdown-item>
            <calcite-dropdown-item>2</calcite-dropdown-item>
            <calcite-dropdown-item>3</calcite-dropdown-item>
          </calcite-dropdown>
        </calcite-action-menu>
        <calcite-action-group>
          <calcite-action icon="toggle" />
          <calcite-action icon="toggle" />
          <calcite-action icon="toggle" />
          <calcite-dropdown>
            <calcite-action icon="pushpin" slot="trigger" />
            <calcite-dropdown-item>1</calcite-dropdown-item>
            <calcite-dropdown-item>2</calcite-dropdown-item>
            <calcite-dropdown-item>3</calcite-dropdown-item>
          </calcite-dropdown>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="toggle" />
          <calcite-action icon="toggle" />
          <calcite-action icon="toggle" />
          <calcite-dropdown>
            <calcite-action icon="pushpin" slot="trigger" />
            <calcite-dropdown-item>1</calcite-dropdown-item>
            <calcite-dropdown-item>2</calcite-dropdown-item>
            <calcite-dropdown-item>3</calcite-dropdown-item>
          </calcite-dropdown>
        </calcite-action-group>
      </calcite-action-bar>,
    );
    const triggerActions = page.getBySelector("calcite-action[slot='trigger']");

    el.style.width = "100%";
    vi.advanceTimersByTime(DEBOUNCE.resize);

    await expect.element(triggerActions.nth(0)).not.toBeInViewport(); // collapsed in action-menu
    await expect.element(triggerActions.nth(1)).toBeInViewport();
    await expect.element(triggerActions.nth(2)).toBeInViewport();

    el.style.width = "100px";
    vi.advanceTimersByTime(DEBOUNCE.resize);

    await expect.element(triggerActions.nth(0)).not.toBeInViewport(); // collapsed in action-menu
    await expect.element(triggerActions.nth(1)).toBeInViewport();
    await expect.element(triggerActions.nth(2)).toBeInViewport();

    el.style.width = "100%";
    vi.advanceTimersByTime(DEBOUNCE.resize);

    await expect.element(triggerActions.nth(0)).not.toBeInViewport(); // collapsed in action-menu
    await expect.element(triggerActions.nth(1)).toBeInViewport();
    await expect.element(triggerActions.nth(2)).toBeInViewport();
  });

  it("honors consumer-slotted menu-actions in wrap and none modes", async () => {
    const { el, component } = await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-mode="wrap">
        <calcite-action-group>
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="map" slot="menu-actions" text="New" />
          <calcite-action icon="collection" slot="menu-actions" text="Open" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const authoredCount = (): number =>
      page.getBySelector("calcite-action[slot='menu-actions']").elements().length;

    await component.updateComplete;

    // `wrap` leaves slotting to the consumer, so authored menu-actions render in the group's menu.
    expect(authoredCount()).toBe(2);

    el.overflowMode = "none";
    await component.updateComplete;

    // `none` behaves the same way.
    expect(authoredCount()).toBe(2);
  });

  it("overflows when an actions-end group adds trailing divider and wrapper gaps", async () => {
    await mount<ActionBar>(
      <calcite-action-bar expanded style={{ height: "515px" }}>
        <calcite-action-group>
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="plus" text="New" />
          <calcite-action icon="folder-open" text="Open" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="layer-basemap" text="Basemaps" />
          <calcite-action icon="legend" text="Legend" />
          <calcite-action icon="bookmark" text="Bookmarks" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="share" text="Share" />
          <calcite-action icon="print" text="Print" />
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action icon="speech-bubble-plus" text="Feedback" />
          <calcite-action icon="plus-square" text="What's next" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector("calcite-action[slot='menu-actions']");

    expect(overflowedActions.length).toBeGreaterThan(0);
  });

  it("keeps vertical overflow stable across repeated calculations and resizing", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expanded style={{ height: "300px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "32px" }}>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
          <calcite-action icon="layers" text="Layers" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector("calcite-action[slot='menu-actions']");
    const initialOverflowedActions = overflowedActions.elements();

    expect(initialOverflowedActions.length).toBeGreaterThan(0);

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.elements()).toEqual(initialOverflowedActions);

    el.style.height = "1000px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.elements()).toHaveLength(0);

    el.style.height = "300px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.elements()).toEqual(initialOverflowedActions);

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.elements()).toEqual(initialOverflowedActions);
  });

  it("keeps horizontal overflow stable across repeated calculations", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" style={{ width: "300px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "32px" }}>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
          <calcite-action icon="layers" text="Layers" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector("calcite-action[slot='menu-actions']");
    const initialOverflowedActions = overflowedActions.elements();

    expect(initialOverflowedActions.length).toBeGreaterThan(0);

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.elements()).toEqual(initialOverflowedActions);

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.elements()).toEqual(initialOverflowedActions);
  });

  it("uses visual slot order for overflow spacing regardless of light-DOM order", async () => {
    const { component, el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled expanded style={{ height: "220px" }}>
        <calcite-action-group
          style={{
            borderBlockEndStyle: "solid",
            borderBlockEndWidth: "20px",
            paddingBlockEnd: "120px",
          }}
        >
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="layer-basemap" text="Basemaps" />
          <calcite-action icon="bookmark" text="Bookmarks" />
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action icon="gear" text="Settings" />
          <calcite-action icon="speech-bubble-plus" text="Feedback" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const defaultSlotGroup = page
      .getBySelector("calcite-action-bar > calcite-action-group:not([slot])")
      .element() as ActionGroup["el"];
    const actionsEndGroup = page
      .getBySelector("calcite-action-bar > calcite-action-group[slot='actions-end']")
      .element() as ActionGroup["el"];

    const getOverflowedActionTexts = (): string[] =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .map((action) => (action as Action["el"]).text);

    const defaultSlotFirstOverflowedTexts = getOverflowedActionTexts();

    el.prepend(actionsEndGroup);
    el.append(defaultSlotGroup);

    await component.updateComplete;
    vi.advanceTimersByTime(DEBOUNCE.resize);

    const actionsEndFirstOverflowedTexts = getOverflowedActionTexts();

    expect(defaultSlotFirstOverflowedTexts.length).toBeGreaterThan(0);
    expect(actionsEndFirstOverflowedTexts).toEqual(defaultSlotFirstOverflowedTexts);
  });

  it("accounts for direct default-slot section gaps when evaluating overflow", async () => {
    await mount<ActionBar>(
      <calcite-action-bar
        expanded
        style={{
          "--calcite-action-bar-items-space": "200px",
          height: "360px",
        }}
      >
        <calcite-action-menu label="More actions">
          <calcite-action icon="ellipsis" slot="trigger" text="More" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-menu>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="layer-basemap" text="Basemaps" />
          <calcite-action icon="bookmark" text="Bookmarks" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector(
      "calcite-action-group calcite-action[slot='menu-actions']",
    );

    expect(overflowedActions.length).toBeGreaterThan(0);
  });

  it("accounts for action-menus slotted in action-groups when evaluating overflow", async () => {
    await mount<ActionBar>(
      <calcite-action-bar
        expanded
        messageOverrides={{
          collapseLabel: collapseToggleLabel,
          expandLabel: "Expand action bar",
        }}
        style={{ height: "160px" }}
      >
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action-menu label="More actions">
            <calcite-action icon="ellipsis" slot="trigger" text="More" />
            <calcite-action icon="layers" text="Layers" />
            <calcite-action icon="layer-basemap" text="Basemaps" />
          </calcite-action-menu>
          <calcite-action icon="bookmark" text="Bookmarks" />
          <calcite-action icon="gear" text="Settings" />
          <calcite-action icon="information" text="Info" />
          <calcite-action icon="link" text="Share" />
          <calcite-action icon="table" text="Table" />
          <calcite-action icon="measure" text="Measure" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector(
      "calcite-action-bar > calcite-action-group calcite-action[slot='menu-actions']",
    );
    const collapseToggle = page.getByRole("button", { name: collapseToggleLabel });

    expect(overflowedActions.length).toBeGreaterThan(0);
    await expect.element(collapseToggle).toBeInViewport();
  });

  it("increases overflow when constrained and keeps the collapse toggle visible", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar
        expanded
        messageOverrides={{
          collapseLabel: collapseToggleLabel,
          expandLabel: "Expand action bar",
        }}
        style={{ height: "320px" }}
      >
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action-menu label="More actions">
            <calcite-action icon="ellipsis" slot="trigger" text="More" />
            <calcite-action icon="layers" text="Layers" />
            <calcite-action icon="layer-basemap" text="Basemaps" />
          </calcite-action-menu>
          <calcite-action icon="bookmark" text="Bookmarks" />
          <calcite-action icon="gear" text="Settings" />
          <calcite-action icon="information" text="Info" />
          <calcite-action icon="link" text="Share" />
          <calcite-action icon="table" text="Table" />
          <calcite-action icon="measure" text="Measure" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector(
      "calcite-action-bar > calcite-action-group calcite-action[slot='menu-actions']",
    );
    const collapseToggle = page.getByRole("button", { name: collapseToggleLabel });
    const overflowCountAtLargeHeight = overflowedActions.length;

    await expect.element(collapseToggle).toBeInViewport();

    el.style.height = "160px";
    vi.advanceTimersByTime(DEBOUNCE.resize + 1);

    expect(overflowedActions.length).toBeGreaterThanOrEqual(overflowCountAtLargeHeight);
    await expect.element(collapseToggle).toBeInViewport();
  });

  it("overflows selection-mode none actions after a horizontal resize", async () => {
    vi.useRealTimers();

    const { component, el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "320px" }}>
        <calcite-action-group data-testid="selection-none-group" selection-mode="none">
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
          <calcite-action icon="bookmark" text="Bookmark" />
          <calcite-action icon="gear" text="Settings" />
          <calcite-action icon="share" text="Share" />
          <calcite-action icon="export" text="Export" />
          <calcite-action icon="print" text="Print" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actionGroup = page.getByTestId("selection-none-group").element() as ActionGroup["el"];
    const overflowedActionCount = (): number =>
      actionGroup.actions.filter((action) => action.slot === "menu-actions").length;

    await component.updateComplete;

    expect(overflowedActionCount()).toBe(0);

    el.style.width = "220px";

    await expect.poll(overflowedActionCount).toBeGreaterThan(0);

    const overflowCountAtMediumWidth = overflowedActionCount();

    el.style.width = "100px";

    await expect.poll(overflowedActionCount).toBeGreaterThan(overflowCountAtMediumWidth);
  });

  it("does not select overflow actions in a selection-mode none group", async () => {
    await mount(
      <calcite-action-bar overflow-mode="none">
        <calcite-action-group data-testid="selection-none-group" selection-mode="none">
          <calcite-action icon="plus" text="Add" />
          <calcite-action
            data-testid="overflow-action"
            icon="save"
            slot="menu-actions"
            text="Save"
          />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actionGroup = page.getByTestId("selection-none-group").element() as ActionGroup["el"];
    const overflowAction = page.getByTestId("overflow-action");

    actionGroup.menuOpen = true;
    await userEvent.click(overflowAction);

    await expect.element(overflowAction).toHaveProperty("active", false);
    await expect.element(actionGroup).toHaveProperty("menuOpen", false);
  });

  it("overflows actions from slotted actions-end groups", async () => {
    await mount<ActionBar>(
      <calcite-action-bar expanded style={{ height: "140px" }}>
        <calcite-action-group slot="actions-end">
          <calcite-action icon="speech-bubble-plus" text="Feedback" />
          <calcite-action icon="plus-square" text="What's next" />
          <calcite-action icon="banana" text="News" />
          <calcite-action icon="information" text="Info" />
          <calcite-action icon="gear" text="Settings" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const overflowedInActionsEndGroup = page.getBySelector(
      "calcite-action-bar > calcite-action-group[slot='actions-end'] calcite-action[slot='menu-actions']",
    );

    expect(overflowedInActionsEndGroup.length).toBeGreaterThan(0);
  });

  it("restores automatic overflow when selection mode changes and preserves explicit menu actions", async () => {
    const { reRender } = await mount<ActionBar>(
      <calcite-action-bar expanded style={{ height: "140px" }}>
        <calcite-action-group data-testid="selection-group">
          <calcite-action
            data-testid="explicit-menu-action"
            icon="star"
            slot="menu-actions"
            text="Favorite"
          />
          <calcite-action data-testid="feedback-action" icon="speech-bubble-plus" text="Feedback" />
          <calcite-action data-testid="next-action" icon="plus-square" text="What's next" />
          <calcite-action data-testid="news-action" icon="banana" text="News" />
          <calcite-action data-testid="info-action" icon="information" text="Info" />
          <calcite-action data-testid="settings-action" icon="gear" text="Settings" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const group = page.getByTestId("selection-group").element() as ActionGroup["el"];
    const explicitMenuAction = page.getByTestId("explicit-menu-action");
    const overflowCandidates = [
      page.getByTestId("feedback-action"),
      page.getByTestId("next-action"),
      page.getByTestId("news-action"),
      page.getByTestId("info-action"),
      page.getByTestId("settings-action"),
    ];
    const automaticMenuActionCount = (): number =>
      overflowCandidates.filter((action) => action.element().slot === "menu-actions").length;

    expect(automaticMenuActionCount()).toBeGreaterThan(0);

    group.selectionMode = "multiple";
    await reRender();

    await expect.poll(automaticMenuActionCount).toBe(0);
    await expect.element(explicitMenuAction).toHaveAttribute("slot", "menu-actions");
    await expect.element(page.getByRole("button", { name: "More" })).toBeVisible();
  });

  it("keeps explicit menu actions keyboard reachable when overflow is disabled", async () => {
    const { el, reRender } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled>
        <calcite-action-group data-testid="overflow-disabled-group">
          <calcite-action data-testid="visible-action" icon="plus" text="Add" />
          <calcite-action
            data-testid="explicit-menu-action"
            icon="star"
            slot="menu-actions"
            text="Favorite"
          />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const group = page.getByTestId("overflow-disabled-group").element() as ActionGroup["el"];
    const explicitMenuAction = page.getByTestId("explicit-menu-action");

    group.overflowActionsDisabled = true;
    await el.overflowActions();
    await reRender();

    await expect.element(explicitMenuAction).toHaveAttribute("slot", "menu-actions");
    await expect.element(page.getByRole("button", { name: "More" })).toBeVisible();

    await userEvent.keyboard("{Tab}{End}{ArrowRight}");
    await expect.element(explicitMenuAction).toHaveFocus();
  });

  it("accounts for wrapped section gaps when expand-toggle-disabled is true", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled expanded style={{ height: "320px" }}>
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
          <calcite-action icon="layers" text="Layers" />
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action icon="gear" text="Settings" />
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action icon="speech-bubble-plus" text="Feedback" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    vi.advanceTimersByTime(DEBOUNCE.resize);

    const overflowedInDefaultGroup = page.getBySelector(
      "calcite-action-bar > calcite-action-group:not([slot]) calcite-action[slot='menu-actions']",
    );

    const beforeGapOverflowedCount = overflowedInDefaultGroup.length;

    const actionsEndWrapperGroup = page
      .getBySelector("calcite-action-bar .action-group--end")
      .element() as ActionGroup["el"];

    actionsEndWrapperGroup.style.setProperty("--calcite-internal-action-group-gap", "2000px");

    await el.overflowActions();
    vi.advanceTimersByTime(DEBOUNCE.resize);

    const afterGapOverflowedCount = overflowedInDefaultGroup.length;

    expect(afterGapOverflowedCount).toBeGreaterThan(beforeGapOverflowedCount);
  });
});

describe("per-group overflow-actions-disabled", () => {
  it("does not slot projected non-direct actions when evaluating overflow", async () => {
    const { component, el } = await mount(ActionBarTestWrapper);

    el.innerHTML = `
      <calcite-action icon="plus" text="Add"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
      <calcite-action icon="trash" text="Delete"></calcite-action>
      <calcite-action icon="pencil" text="Edit"></calcite-action>
    `;

    await component.updateComplete;

    const group = page
      .getBySelector("action-bar-test-wrapper calcite-action-group:not([hidden])")
      .element() as ActionGroup["el"];
    const projectedActions = page
      .getBySelector("action-bar-test-wrapper > calcite-action")
      .elements() as Action["el"][];

    await expect.element(group).toHaveProperty("actions.length", 4);
    expect(projectedActions.every((action) => action.parentElement === component)).toBe(true);

    overflowActions({ actionGroups: [group], expanded: false, overflowSize: 10 });

    expect(projectedActions.every((action) => !action.slot)).toBe(true);
  });

  it("does not mutate the provided group order when evaluating overflow", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="layer-basemap" text="Basemaps" />
          <calcite-action icon="bookmark" text="Bookmarks" />
          <calcite-action icon="information" text="Info" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const before = [...groups];

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });

    expect(groups).toEqual(before);
  });

  it("utility skips slotting for groups with overflowActionsDisabled but still removes previously-overflowed actions from the overflow slot", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group overflow-actions-disabled>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const [group1, group2] = groups;
    const overflowedIn = (group: ActionGroup["el"]): number =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .filter((a) => group.contains(a)).length;

    // Call utility directly with a large overflow size to trigger slotting.
    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });

    // Disabled group1 should have no overflowed actions
    expect(overflowedIn(group1)).toBe(0);
    // Enabled group2 should have some overflowed actions
    expect(overflowedIn(group2)).toBeGreaterThan(0);

    // With no overflow, previously-overflowed actions in group2 are unslotted.
    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 0 });
    expect(overflowedIn(group2)).toBe(0);
  });

  it("utility surfaces authored menu-actions when no overflow is needed", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" slot="menu-actions" text="Save" />
          <calcite-action icon="trash" slot="menu-actions" text="Delete" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const directActions = page
      .getBySelector("calcite-action-group > calcite-action")
      .elements()
      .filter((action) => groups[0].contains(action)) as Action["el"][];

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 0 });

    expect(directActions.filter((action) => action.slot === "menu-actions")).toHaveLength(0);
  });

  it("overflows the last eligible group before preceding groups", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group>
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="map" slot="menu-actions" text="New" />
          <calcite-action icon="collection" slot="menu-actions" text="Open" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="basemap" text="Basemaps" />
          <calcite-action icon="legend" text="Legend" />
          <calcite-action icon="bookmark" text="Bookmarks" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="share" text="Share" />
          <calcite-action icon="print" text="Print" />
          <calcite-action icon="speech-bubble-plus" text="Feedback" />
          <calcite-action icon="mega-phone" text="What's next" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const overflowedIn = (group: ActionGroup["el"]): string[] =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .filter((action) => group.contains(action))
        .map((action) => (action as Action["el"]).text);

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 2 });

    expect(overflowedIn(groups[0])).toEqual([]);
    expect(overflowedIn(groups[1])).toEqual([]);
    expect(overflowedIn(groups[2]).length).toBeGreaterThan(0);
  });

  it("setting overflowActionsDisabled to true on a group removes its overflowed actions when overflow is re-evaluated", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const overflowedIn = (group: ActionGroup["el"]): number =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .filter((a) => group.contains(a)).length;

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });
    expect(overflowedIn(groups[0])).toBeGreaterThan(0);

    // Disable overflow on the group, then re-evaluate — previously-overflowed actions must surface
    groups[0].overflowActionsDisabled = true;
    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });
    expect(overflowedIn(groups[0])).toBe(0);
  });

  it("setting overflowActionsDisabled to false on a group allows its actions to be overflowed when overflow is re-evaluated", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group overflow-actions-disabled>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const overflowedIn = (group: ActionGroup["el"]): number =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .filter((a) => group.contains(a)).length;

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });
    expect(overflowedIn(groups[0])).toBe(0);

    // Enable overflow on the group, then re-evaluate — actions can now be slotted
    groups[0].overflowActionsDisabled = false;
    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });
    expect(overflowedIn(groups[0])).toBeGreaterThan(0);
  });

  it("toggling bar-level overflowActionsDisabled preserves each group's individual setting", async () => {
    const { component, el } = await mount<ActionBar>(
      <calcite-action-bar>
        <calcite-action-group overflow-actions-disabled>
          <calcite-action icon="plus" text="Add" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="save" text="Save" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const [group1, group2] = page
      .getBySelector("calcite-action-group")
      .elements() as ActionGroup["el"][];

    await expect.element(group1).toHaveProperty("overflowActionsDisabled", true);
    await expect.element(group2).toHaveProperty("overflowActionsDisabled", false);

    // Enable bar-level disable — groups are never touched
    el.overflowActionsDisabled = true;
    await component.updateComplete;
    await expect.element(group1).toHaveProperty("overflowActionsDisabled", true);
    await expect.element(group2).toHaveProperty("overflowActionsDisabled", false);

    // Remove bar-level disable — group settings are preserved (restore semantic)
    el.overflowActionsDisabled = false;
    await component.updateComplete;
    await expect.element(group1).toHaveProperty("overflowActionsDisabled", true);
    await expect.element(group2).toHaveProperty("overflowActionsDisabled", false);
  });
  it("keeps actions tabbable when tabbing out", async () => {
    await mount(
      <>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action icon="number-circle-1" text="first" />
          <calcite-action icon="number-circle-2" text="second" />
        </calcite-action-bar>
        <calcite-action icon="number-circle-3" text="third" />
      </>,
    );
    const actions = page.getBySelector("calcite-action");

    await userEvent.keyboard("{Tab}");
    await expect.element(actions.nth(0)).toHaveFocus();

    await userEvent.keyboard("{Tab}");
    await expect.element(actions.nth(2)).toHaveFocus();

    await userEvent.keyboard("{Tab}");
    await expect.element(document.body).toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}{Shift/}");
    await expect.element(actions.nth(2)).toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}{Shift/}");
    await expect.element(actions.nth(0)).toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}{Shift/}");
    await expect.element(document.body).toHaveFocus();
  });

  it("maintains a roving tab index across navigation items", async () => {
    await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal">
        <calcite-action data-testid="first-action" icon="number-circle-1" text="first" />
        <calcite-action data-testid="second-action" icon="number-circle-2" text="second" />
        <calcite-action-menu data-testid="action-menu" label="More">
          <calcite-action icon="number-circle-3" text="third" />
        </calcite-action-menu>
      </calcite-action-bar>,
    );

    const firstAction = page.getByTestId("first-action");
    const secondAction = page.getByTestId("second-action");
    const actionMenu = page.getByTestId("action-menu");

    await expect.element(firstAction).not.toHaveAttribute("tabindex");
    await expect.element(secondAction).toHaveAttribute("tabindex", "-1");
    await expect.element(actionMenu).toHaveAttribute("tabindex", "-1");

    await userEvent.keyboard("{Tab}{ArrowRight}");

    await expect.element(secondAction).toHaveFocus();
    await expect.element(firstAction).toHaveAttribute("tabindex", "-1");
    await expect.element(secondAction).not.toHaveAttribute("tabindex");
    await expect.element(actionMenu).toHaveAttribute("tabindex", "-1");

    await userEvent.keyboard("{ArrowRight}");

    await expect.element(actionMenu).toHaveFocus();
    await expect.element(firstAction).toHaveAttribute("tabindex", "-1");
    await expect.element(secondAction).toHaveAttribute("tabindex", "-1");
    await expect.element(actionMenu).not.toHaveAttribute("tabindex");
  });

  it("includes grouped actions and menus in named-slot navigation", async () => {
    await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal">
        <calcite-action-group slot={SLOTS.actionsStart}>
          <calcite-action data-testid="start-action" icon="number-circle-1" text="start action" />
          <calcite-action-menu data-testid="start-menu" label="Start menu">
            <calcite-action icon="number-circle-2" text="start menu action" />
          </calcite-action-menu>
        </calcite-action-group>
        <calcite-action data-testid="default-action" icon="number-circle-3" text="default action" />
        <calcite-action-group slot={SLOTS.actionsEnd}>
          <calcite-action data-testid="end-action" icon="number-circle-4" text="end action" />
          <calcite-action-menu data-testid="end-menu" label="End menu">
            <calcite-action icon="number-circle-5" text="end menu action" />
          </calcite-action-menu>
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const navigationItems = [
      page.getByTestId("start-action"),
      page.getByTestId("start-menu"),
      page.getByTestId("default-action"),
      page.getByTestId("end-action"),
      page.getByTestId("end-menu"),
    ];

    await expect.element(navigationItems[0]).not.toHaveAttribute("tabindex");

    for (const item of navigationItems.slice(1)) {
      await expect.element(item).toHaveAttribute("tabindex", "-1");
    }

    await userEvent.keyboard("{Tab}");

    for (const item of navigationItems.slice(1)) {
      await userEvent.keyboard("{ArrowRight}");
      await expect.element(item).toHaveFocus();
    }
  });

  it("supports keyboard navigation after focus moves to another action bar", async () => {
    await mount(
      <>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group selection-mode="multiple">
            <calcite-action icon="number-circle-1" id="first-bar-action" text="first" />
          </calcite-action-group>
        </calcite-action-bar>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group selection-mode="multiple">
            <calcite-action data-testid="second-bar-action" icon="number-circle-2" text="second" />
            <calcite-action
              data-testid="second-bar-next-action"
              icon="number-circle-3"
              text="third"
            />
          </calcite-action-group>
        </calcite-action-bar>
      </>,
    );

    const secondAction = page.getByTestId("second-bar-action");
    const secondNextAction = page.getByTestId("second-bar-next-action");

    await userEvent.keyboard("{Tab}");
    await userEvent.keyboard("{Tab}");
    await expect.element(secondAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(secondNextAction).toHaveFocus();
  });

  it("tabs backward from the current action when multiple action bars are present", async () => {
    await mount(
      <>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group>
            <calcite-action data-testid="first-bar-action" icon="number-circle-1" text="first" />
            <calcite-action
              data-testid="first-bar-next-action"
              icon="number-circle-2"
              text="second"
            />
          </calcite-action-group>
        </calcite-action-bar>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group>
            <calcite-action data-testid="second-bar-action" icon="number-circle-3" text="third" />
            <calcite-action
              data-testid="second-bar-next-action"
              icon="number-circle-4"
              text="fourth"
            />
          </calcite-action-group>
        </calcite-action-bar>
      </>,
    );

    const firstAction = page.getByTestId("first-bar-action");
    const firstNextAction = page.getByTestId("first-bar-next-action");
    const secondAction = page.getByTestId("second-bar-action");

    await userEvent.keyboard("{Tab}");
    await expect.element(firstAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(firstNextAction).toHaveFocus();

    await userEvent.keyboard("{Tab}");
    await expect.element(secondAction).toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}{Shift/}");
    await expect.element(firstNextAction).toHaveFocus();
  });

  it("opens a focused action menu with Enter", async () => {
    await mount(
      <calcite-action-bar expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action data-testid="first-action" icon="number-circle-1" text="first" />
        </calcite-action-group>
        <calcite-action-menu data-testid="action-menu" label="more">
          <calcite-action icon="number-circle-2" text="second" />
        </calcite-action-menu>
      </calcite-action-bar>,
    );

    const firstAction = page.getByTestId("first-action");
    const actionMenu = page.getByTestId("action-menu").element() as HTMLElement & {
      open: boolean;
    };

    await userEvent.keyboard("{Tab}");
    await expect.element(firstAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(actionMenu).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await expect.element(actionMenu).toHaveProperty("open", true);
  });

  it("reserves primary-axis arrows for navigation from a default-placement action menu", async () => {
    await mount(
      <calcite-action-bar expand-toggle-disabled>
        <calcite-action data-testid="first-action" icon="number-circle-1" text="first" />
        <calcite-action-menu data-testid="action-menu" label="more">
          <calcite-action data-testid="menu-action" icon="number-circle-2" text="menu action" />
        </calcite-action-menu>
        <calcite-action data-testid="last-action" icon="number-circle-3" text="last" />
      </calcite-action-bar>,
    );

    const actionMenu = page.getByTestId("action-menu");
    const lastAction = page.getByTestId("last-action");
    const menuAction = page.getByTestId("menu-action");

    await userEvent.keyboard("{Tab}{ArrowDown}");
    await expect.element(actionMenu).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(lastAction).toHaveFocus();
    await expect.element(actionMenu).not.toHaveAttribute("open");

    await userEvent.keyboard("{ArrowUp}{ArrowRight}");
    await expect.element(menuAction).toHaveFocus();
  });

  it("opens a focused overflow action menu at its last item in a vertical action bar", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar expand-toggle-disabled>
        <calcite-action-group data-testid="overflow-action-group">
          <calcite-action data-testid="first-action" icon="number-circle-1" text="first" />
          <calcite-action
            icon="number-circle-2"
            id="second-action"
            slot="menu-actions"
            text="second"
          />
          <calcite-action
            data-testid="third-action"
            icon="number-circle-3"
            id="third-action"
            slot="menu-actions"
            text="third"
          />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const firstAction = page.getByTestId("first-action");
    const overflowMenu = page.getByTestId("overflow-action-group").getByRole("menu");
    const thirdAction = page.getByTestId("third-action");

    await userEvent.keyboard("{Tab}");
    await expect.element(firstAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{ArrowLeft}");

    await expect.element(overflowMenu).toBeVisible();
    await expect.element(thirdAction).toHaveFocus();
    await expect.element(thirdAction).toHaveAttribute("tabindex", "0");
  });

  it("opens a focused overflow action menu at its first item in a vertical action bar", async () => {
    await mount<"calcite-action-bar">(
      <calcite-action-bar expand-toggle-disabled>
        <calcite-action-group data-testid="overflow-action-group">
          <calcite-action data-testid="first-action" icon="number-circle-1" text="first" />
          <calcite-action
            data-testid="second-action"
            icon="number-circle-2"
            id="second-action"
            slot="menu-actions"
            text="second"
          />
          <calcite-action
            icon="number-circle-3"
            id="third-action"
            slot="menu-actions"
            text="third"
          />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const firstAction = page.getByTestId("first-action");
    const overflowMenu = page.getByTestId("overflow-action-group").getByRole("menu");
    const secondAction = page.getByTestId("second-action");

    await userEvent.keyboard("{Tab}");
    await expect.element(firstAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{ArrowRight}");

    await expect.element(overflowMenu).toBeVisible();
    await expect.element(secondAction).toHaveFocus();
    await expect.element(secondAction).toHaveAttribute("tabindex", "0");

    await userEvent.keyboard("{Escape}");
    await expect.element(overflowMenu).not.toBeInTheDocument();

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(firstAction).toHaveFocus();
  });

  it("tabs backward to the previous action menu when multiple action bars are present", async () => {
    await mount(
      <>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group>
            <calcite-action data-testid="first-bar-action" icon="number-circle-1" text="first" />
          </calcite-action-group>
        </calcite-action-bar>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group>
            <calcite-action data-testid="second-bar-action" icon="number-circle-2" text="second" />
          </calcite-action-group>
          <calcite-action-menu data-testid="second-bar-menu" label="more">
            <calcite-action icon="number-circle-3" text="third" />
          </calcite-action-menu>
        </calcite-action-bar>
        <calcite-action-bar expand-toggle-disabled>
          <calcite-action-group>
            <calcite-action data-testid="third-bar-action" icon="number-circle-4" text="fourth" />
          </calcite-action-group>
        </calcite-action-bar>
      </>,
    );

    const firstAction = page.getByTestId("first-bar-action");
    const secondAction = page.getByTestId("second-bar-action");
    const actionMenu = page.getByTestId("second-bar-menu").element() as HTMLElement;
    const thirdAction = page.getByTestId("third-bar-action");

    await userEvent.keyboard("{Tab}");
    await expect.element(firstAction).toHaveFocus();

    await userEvent.keyboard("{Tab}");
    await expect.element(secondAction).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(actionMenu).toHaveFocus();

    await userEvent.keyboard("{Tab}");
    await expect.element(thirdAction).toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}{Shift/}");
    await expect.element(actionMenu).toHaveFocus();
  });
});

describe("overflow-disabled actions", () => {
  it("actions with overflowDisabled are not overflowed into the menu", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group>
          <calcite-action icon="plus" overflow-disabled text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const overflowedIn = (group: ActionGroup["el"]): Element[] =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .filter((a) => group.contains(a));

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 10 });

    const overflowed = overflowedIn(groups[0]);
    expect(overflowed.length).toBeGreaterThan(0);
    expect(overflowed.every((action) => !(action as Action["el"]).overflowDisabled)).toBe(true);
    await expect
      .element(page.getBySelector("calcite-action[overflow-disabled]"))
      .not.toHaveAttribute("slot");
  });

  it("setting overflowDisabled on an already-overflowed action surfaces it when overflow is re-evaluated", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar overflow-actions-disabled>
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const groups = page
      .getBySelector("calcite-action-group")
      .elements()
      .filter((group) => group.parentElement === el) as ActionGroup["el"][];
    const overflowedIn = (group: ActionGroup["el"]): Element[] =>
      page
        .getBySelector("calcite-action[slot='menu-actions']")
        .elements()
        .filter((a) => group.contains(a));

    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 2 });
    const overflowed = overflowedIn(groups[0]);
    expect(overflowed.length).toBeGreaterThan(0);

    // Disable overflow on one of the overflowed actions, then re-evaluate (as the mutation observer does)
    const overflowDisabledAction = overflowed[0] as Action["el"];
    overflowDisabledAction.overflowDisabled = true;
    overflowActions({ actionGroups: groups, expanded: false, overflowSize: 2 });

    await expect
      .element(page.getBySelector("calcite-action[overflow-disabled]"))
      .not.toHaveAttribute("slot");
  });
});

describe("wrap", () => {
  it("wraps items when enabled for horizontal layout", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-mode="wrap">
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
        <calcite-action icon="trash" text="Delete" />
      </calcite-action-bar>,
    );

    const container = page.getByRole("toolbar").element();
    expect(getComputedStyle(container).flexWrap).toBe("wrap");
  });

  it("wraps items when enabled for vertical layout", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="vertical" overflow-mode="wrap">
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
        <calcite-action icon="trash" text="Delete" />
      </calcite-action-bar>,
    );

    const container = page.getByRole("toolbar").element();
    expect(getComputedStyle(container).flexWrap).toBe("wrap");
  });

  it("keeps top-level items in the default slot when enabled", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-mode="wrap">
        <calcite-action icon="plus" text="Add" />
        <calcite-action-group>
          <calcite-action icon="save" text="Save" />
        </calcite-action-group>
        <calcite-action icon="trash" text="Delete" />
      </calcite-action-bar>,
    );

    Array.from(el.children).forEach((child) => {
      expect(child.slot).toBe("");
    });
  });

  it("removes the divider overlay when leaving wrap mode", async () => {
    const { el, component } = await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-mode="wrap" style="width: 120px;">
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="measure" text="Measure" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search" />
          <calcite-action icon="information" text="About" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await component.updateComplete;

    await expect
      .poll(() => page.getBySelector(`calcite-action-bar .${CSS.line}`).elements().length)
      .toBeGreaterThan(0);
    await expect
      .element(page.getBySelector(`calcite-action-bar .${CSS.lineOverlay}`))
      .toBeInTheDocument();

    el.overflowMode = "collapse";
    await component.updateComplete;

    await expect
      .element(page.getBySelector(`calcite-action-bar .${CSS.lineOverlay}`))
      .not.toBeInTheDocument();
  });

  it("does not render the divider overlay when layout is grid", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="grid" overflow-mode="wrap">
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
      </calcite-action-bar>,
    );

    await expect
      .element(page.getBySelector(`calcite-action-bar .${CSS.lineOverlay}`))
      .not.toBeInTheDocument();
  });

  it("keeps the container's leading padding when only bare actions are slotted", async () => {
    const { component } = await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-mode="wrap" style="width: 120px;">
        <calcite-action icon="plus" text="Add" />
        <calcite-action icon="save" text="Save" />
        <calcite-action icon="layers" text="Layers" />
      </calcite-action-bar>,
    );

    await component.updateComplete;

    // Without groups there are no dividers to clip, so the clipping machinery stays off and the
    // container keeps its default leading padding.
    const container = page.getByRole("toolbar").element();
    expect(container.classList.contains(CSS.hasActionGroups)).toBe(false);
    expect(getComputedStyle(container).paddingInlineStart).not.toBe("0px");
  });

  it("ignores hidden top-level items when measuring wrapped lines", async () => {
    const { component } = await mount<ActionBar>(
      <calcite-action-bar
        expandToggleDisabled
        layout="horizontal"
        overflow-mode="wrap"
        style="width: 120px;"
      >
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-group>
        <calcite-action-group hidden>
          <calcite-action icon="layers" text="Layers" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search" />
          <calcite-action icon="information" text="About" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await component.updateComplete;
    await expect
      .poll(() => page.getBySelector(`calcite-action-bar .${CSS.line}`).elements().length)
      .toBeGreaterThan(0);

    // The two visible groups wrap into two rows → exactly one divider; the hidden group must not
    // add a phantom line.
    expect(page.getBySelector(`calcite-action-bar .${CSS.line}`).elements()).toHaveLength(1);
  });

  it("re-measures wrapped lines when the actions-end group becomes visible", async () => {
    const { el, component } = await mount<ActionBar>(
      <calcite-action-bar
        expand-toggle-disabled
        layout="horizontal"
        overflow-mode="wrap"
        style="width: 120px;"
      >
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search" />
          <calcite-action icon="information" text="About" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const lineCount = (): number =>
      page.getBySelector(`calcite-action-bar .${CSS.line}`).elements().length;

    await component.updateComplete;
    await expect.poll(lineCount).toBeGreaterThan(0);
    const initial = lineCount();

    // Showing the expand toggle un-hides the actions-end group, adding it to the wrap flow. The
    // divider overlay must re-measure to account for the new wrapped line.
    el.expandToggleDisabled = false;
    await component.updateComplete;

    await expect.poll(lineCount).toBeGreaterThan(initial);
  });
});

describe("slot-change action tracking", () => {
  it("synchronizes navigation when an action-group is added dynamically", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" />,
    );
    const group = document.createElement("calcite-action-group");

    group.innerHTML = `
      <calcite-action icon="plus" text="Add"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
    `;
    el.append(group);

    const actions = page.getBySelector(
      "calcite-action-bar > calcite-action-group > calcite-action",
    );
    const firstAction = actions.nth(0);
    const secondAction = actions.nth(1);

    await expect.element(firstAction).not.toHaveAttribute("tabindex");
    await expect.element(secondAction).toHaveAttribute("tabindex", "-1");

    await userEvent.keyboard("{Tab}{ArrowRight}");
    await expect.element(secondAction).toHaveFocus();
  });

  it("updates slotted action state when an action-group emits an actions change event", async () => {
    const actionsChange = vi.fn();

    const { component } = await mount<ActionBar>(
      <calcite-action-bar expanded selection-appearance="highlight">
        <calcite-action-group oncalciteInternalActionGroupActionsChange={actionsChange} />
      </calcite-action-bar>,
    );

    const group = page
      .getBySelector("calcite-action-bar > calcite-action-group")
      .element() as ActionGroup["el"];
    const actions = page.getBySelector(
      "calcite-action-bar > calcite-action-group > calcite-action",
    );

    await expect.element(group).toHaveProperty("actions", []);

    group.innerHTML = `
      <calcite-action icon="plus" text="Add"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
    `;

    await component.updateComplete;

    const action1 = actions.nth(0).element() as Action["el"];
    const action2 = actions.nth(1).element() as Action["el"];

    expect(actionsChange).toHaveBeenCalled();
    await expect.element(group).toHaveProperty("actions", [action1, action2]);
    await expect.element(action1).toHaveProperty("selectionAppearance", "highlight");
    await expect.element(action2).toHaveProperty("selectionAppearance", "highlight");
  });

  it("requests overflow recomputation when an action-group's actions change", async () => {
    const { component } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal">
        <calcite-action-group>
          <calcite-action icon="plus" text="Add" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const overflowSpy = vi.spyOn(component, "overflowActions");
    onTestFinished(() => overflowSpy.mockRestore());

    const group = page
      .getBySelector("calcite-action-bar > calcite-action-group")
      .element() as ActionGroup["el"];

    group.innerHTML = `
      <calcite-action icon="plus" text="Add"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
      <calcite-action icon="trash" text="Delete"></calcite-action>
      <calcite-action icon="pencil" text="Edit"></calcite-action>
    `;

    await component.updateComplete;

    expect(overflowSpy).toHaveBeenCalled();
  });

  it("updates slotted action state when an action-menu emits an actions change event", async () => {
    const actionsChange = vi.fn();

    const { component } = await mount<ActionBar>(
      <calcite-action-bar expanded selection-appearance="highlight">
        <calcite-action-menu
          label="Actions"
          oncalciteInternalActionMenuActionsChange={actionsChange}
        />
      </calcite-action-bar>,
    );

    const menu = page
      .getBySelector("calcite-action-bar > calcite-action-menu")
      .element() as ActionMenu["el"];

    await expect.element(menu).toHaveProperty("actions", []);

    menu.innerHTML = `
      <calcite-action icon="ellipsis" slot="trigger" text="Open"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
    `;

    await component.updateComplete;

    const triggerAction = page
      .getBySelector("calcite-action-bar > calcite-action-menu > calcite-action[slot='trigger']")
      .element() as Action["el"];
    const menuAction = page
      .getBySelector("calcite-action-bar > calcite-action-menu > calcite-action:not([slot])")
      .element() as Action["el"];

    expect(actionsChange).toHaveBeenCalled();
    await expect.element(menu).toHaveProperty("actions.length", 2);
    expect(menu.actions[0]).toBe(triggerAction);
    expect(menu.actions[1]).toBe(menuAction);
    await expect.element(triggerAction).toHaveProperty("selectionAppearance", "highlight");
    await expect.element(menuAction).toHaveProperty("selectionAppearance", "highlight");
  });

  it("updates slotted action state when an actions-start action-menu emits an actions change event", async () => {
    const actionsChange = vi.fn();

    const { component } = await mount<ActionBar>(
      <calcite-action-bar expanded selection-appearance="highlight">
        <calcite-action-menu
          label="Actions"
          oncalciteInternalActionMenuActionsChange={actionsChange}
          slot={SLOTS.actionsStart}
        />
      </calcite-action-bar>,
    );

    const menu = page
      .getBySelector("calcite-action-bar > calcite-action-menu[slot='actions-start']")
      .element() as ActionMenu["el"];

    await expect.element(menu).toHaveProperty("actions", []);

    menu.innerHTML = `
      <calcite-action icon="ellipsis" slot="trigger" text="Open"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
    `;

    await component.updateComplete;

    const triggerAction = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu[slot='actions-start'] > calcite-action[slot='trigger']",
      )
      .element() as Action["el"];
    const menuAction = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu[slot='actions-start'] > calcite-action:not([slot])",
      )
      .element() as Action["el"];

    expect(actionsChange).toHaveBeenCalled();
    await expect.element(menu).toHaveProperty("actions.length", 2);
    expect(menu.actions[0]).toBe(triggerAction);
    expect(menu.actions[1]).toBe(menuAction);
    await expect.element(triggerAction).toHaveProperty("selectionAppearance", "highlight");
    await expect.element(menuAction).toHaveProperty("selectionAppearance", "highlight");
  });

  it("updates slotted action state when an actions-end action-menu emits an actions change event", async () => {
    const actionsChange = vi.fn();

    const { component } = await mount<ActionBar>(
      <calcite-action-bar expanded selection-appearance="highlight">
        <calcite-action-menu
          label="Actions"
          oncalciteInternalActionMenuActionsChange={actionsChange}
          slot={SLOTS.actionsEnd}
        />
      </calcite-action-bar>,
    );

    const menu = page
      .getBySelector("calcite-action-bar > calcite-action-menu[slot='actions-end']")
      .element() as ActionMenu["el"];

    await expect.element(menu).toHaveProperty("actions", []);

    menu.innerHTML = `
      <calcite-action icon="ellipsis" slot="trigger" text="Open"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
    `;

    await component.updateComplete;

    const triggerAction = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu[slot='actions-end'] > calcite-action[slot='trigger']",
      )
      .element() as Action["el"];
    const menuAction = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu[slot='actions-end'] > calcite-action:not([slot])",
      )
      .element() as Action["el"];

    expect(actionsChange).toHaveBeenCalled();
    await expect.element(menu).toHaveProperty("actions.length", 2);
    expect(menu.actions[0]).toBe(triggerAction);
    expect(menu.actions[1]).toBe(menuAction);
    await expect.element(triggerAction).toHaveProperty("selectionAppearance", "highlight");
    await expect.element(menuAction).toHaveProperty("selectionAppearance", "highlight");
  });

  it("closes default-slot group menu when a slotted actions-start group menu opens", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-actions-disabled>
        <calcite-action-group id="default-group">
          <calcite-action icon="plus" text="Default" />
          <calcite-action icon="save" slot="menu-actions" text="Save" />
        </calcite-action-group>
        <calcite-action-group id="start-group" slot={SLOTS.actionsStart}>
          <calcite-action icon="pin" text="Start" />
          <calcite-action icon="trash" slot="menu-actions" text="Delete" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const defaultGroup = page.getBySelector("calcite-action-group#default-group");
    const startGroup = page.getBySelector("calcite-action-group#start-group[slot='actions-start']");
    const defaultTrigger = page.getBySelector(
      "calcite-action-group#default-group calcite-action[slot='trigger']",
    );
    const startTrigger = page.getBySelector(
      "calcite-action-group#start-group calcite-action[slot='trigger']",
    );

    await expect.element(defaultTrigger).toBeVisible();
    await expect.element(startTrigger).toBeVisible();

    await defaultTrigger.click();
    await expect.element(defaultGroup).toHaveProperty("menuOpen", true);

    await startTrigger.click();
    await expect.element(startGroup).toHaveProperty("menuOpen", true);
    await expect.element(defaultGroup).toHaveProperty("menuOpen", false);
  });

  it("closes default-slot group menu when a slotted actions-end group menu opens", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="horizontal" overflow-actions-disabled>
        <calcite-action-group id="default-group">
          <calcite-action icon="plus" text="Default" />
          <calcite-action icon="save" slot="menu-actions" text="Save" />
        </calcite-action-group>
        <calcite-action-group id="end-group" slot={SLOTS.actionsEnd}>
          <calcite-action icon="pin" text="End" />
          <calcite-action icon="trash" slot="menu-actions" text="Delete" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const defaultGroup = page.getBySelector("calcite-action-group#default-group");
    const endGroup = page.getBySelector("calcite-action-group#end-group[slot='actions-end']");
    const defaultTrigger = page.getBySelector(
      "calcite-action-group#default-group calcite-action[slot='trigger']",
    );
    const endTrigger = page.getBySelector(
      "calcite-action-group#end-group calcite-action[slot='trigger']",
    );

    await expect.element(defaultTrigger).toBeVisible();
    await expect.element(endTrigger).toBeVisible();

    await defaultTrigger.click();
    await expect.element(defaultGroup).toHaveProperty("menuOpen", true);

    await endTrigger.click();
    await expect.element(endGroup).toHaveProperty("menuOpen", true);
    await expect.element(defaultGroup).toHaveProperty("menuOpen", false);
  });

  it("closes other direct action-menus when one opens", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="horizontal">
        <calcite-action-menu id="menu-one" label="Menu One">
          <calcite-action icon="ellipsis" slot="trigger" text="Open One" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-menu>
        <calcite-action-menu id="menu-two" label="Menu Two">
          <calcite-action icon="ellipsis" slot="trigger" text="Open Two" />
          <calcite-action icon="download" text="Download" />
        </calcite-action-menu>
      </calcite-action-bar>,
    );

    const menuOne = page
      .getBySelector("calcite-action-bar > calcite-action-menu#menu-one")
      .element() as ActionMenu["el"];
    const menuTwo = page
      .getBySelector("calcite-action-bar > calcite-action-menu#menu-two")
      .element() as ActionMenu["el"];
    const triggerOne = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu#menu-one > calcite-action[slot='trigger']",
      )
      .element() as Action["el"];
    const triggerTwo = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu#menu-two > calcite-action[slot='trigger']",
      )
      .element() as Action["el"];

    await userEvent.click(triggerOne);
    await expect.element(menuOne).toHaveProperty("open", true);

    await userEvent.click(triggerTwo);
    await expect.element(menuTwo).toHaveProperty("open", true);
    await expect.element(menuOne).toHaveProperty("open", false);
  });

  it("closes default-slot action-menu when an actions-start action-menu opens", async () => {
    await mount<ActionBar>(
      <calcite-action-bar layout="horizontal">
        <calcite-action-menu id="menu-default" label="Default Menu">
          <calcite-action icon="ellipsis" slot="trigger" text="Open Default" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-menu>
        <calcite-action-menu id="menu-start" label="Start Menu" slot={SLOTS.actionsStart}>
          <calcite-action icon="ellipsis" slot="trigger" text="Open Start" />
          <calcite-action icon="download" text="Download" />
        </calcite-action-menu>
      </calcite-action-bar>,
    );

    const defaultMenu = page
      .getBySelector("calcite-action-bar > calcite-action-menu#menu-default")
      .element() as ActionMenu["el"];
    const startMenu = page
      .getBySelector("calcite-action-bar > calcite-action-menu#menu-start[slot='actions-start']")
      .element() as ActionMenu["el"];
    const defaultTrigger = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu#menu-default > calcite-action[slot='trigger']",
      )
      .element() as Action["el"];
    const startTrigger = page
      .getBySelector(
        "calcite-action-bar > calcite-action-menu#menu-start[slot='actions-start'] > calcite-action[slot='trigger']",
      )
      .element() as Action["el"];

    await userEvent.click(defaultTrigger);
    await expect.element(defaultMenu).toHaveProperty("open", true);

    await userEvent.click(startTrigger);
    await expect.element(startMenu).toHaveProperty("open", true);
    await expect.element(defaultMenu).toHaveProperty("open", false);
  });

  it("updates actions when actions are slotted through a shadow wrapper", async () => {
    const { component, el } = await mount(ActionBarTestWrapper);
    const actions = page.getBySelector("action-bar-test-wrapper calcite-action");

    el.innerHTML = `
      <calcite-action icon="plus" text="Add"></calcite-action>
      <calcite-action icon="save" text="Save"></calcite-action>
    `;

    await component.updateComplete;

    const actionBar = page
      .getBySelector("action-bar-test-wrapper calcite-action-bar")
      .element() as ActionBar["el"];
    const group = page
      .getBySelector("action-bar-test-wrapper calcite-action-group:not([hidden])")
      .element() as ActionGroup["el"];
    const action1 = actions.nth(0).element() as Action["el"];
    const action2 = actions.nth(1).element() as Action["el"];

    await expect.element(group).toHaveProperty("actions.length", 2);
    expect(group.actions[0]).toBe(action1);
    expect(group.actions[1]).toBe(action2);

    await userEvent.click(action1);
    await expect.element(actions.nth(0)).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    await expect.element(actions.nth(1)).toHaveFocus();

    await expect.element(actionBar).toHaveProperty("expanded", false);
  });

  it("syncs layout to actions-start and actions-end groups", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar>
        <calcite-action icon="plus" slot={SLOTS.actionsStart} text="Start" />
        <calcite-action icon="save" slot={SLOTS.actionsEnd} text="End" />
      </calcite-action-bar>,
    );

    const getStartGroup = (): ActionGroup["el"] =>
      page.getBySelector("calcite-action-bar .action-group--start").element() as ActionGroup["el"];
    const getEndGroup = (): ActionGroup["el"] =>
      page.getBySelector("calcite-action-bar .action-group--end").element() as ActionGroup["el"];

    await expect.element(getStartGroup()).toHaveProperty("layout", "vertical");
    await expect.element(getEndGroup()).toHaveProperty("layout", "vertical");

    el.layout = "horizontal";

    await expect.element(getStartGroup()).toHaveProperty("layout", "horizontal");
    await expect.element(getEndGroup()).toHaveProperty("layout", "horizontal");
  });

  it("syncs layout and scale to slotted groups in actions-start and actions-end", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar>
        <calcite-action-group slot={SLOTS.actionsStart}>
          <calcite-action icon="plus" text="Start" />
        </calcite-action-group>
        <calcite-action-group slot={SLOTS.actionsEnd}>
          <calcite-action icon="save" text="End" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const getSlottedStartGroup = (): ActionGroup["el"] =>
      page
        .getBySelector("calcite-action-bar > calcite-action-group[slot='actions-start']")
        .element() as ActionGroup["el"];
    const getSlottedEndGroup = (): ActionGroup["el"] =>
      page
        .getBySelector("calcite-action-bar > calcite-action-group[slot='actions-end']")
        .element() as ActionGroup["el"];

    await expect.element(getSlottedStartGroup()).toHaveProperty("layout", "vertical");
    await expect.element(getSlottedEndGroup()).toHaveProperty("layout", "vertical");
    await expect.element(getSlottedStartGroup()).toHaveProperty("scale", "m");
    await expect.element(getSlottedEndGroup()).toHaveProperty("scale", "m");

    el.layout = "horizontal";
    el.scale = "l";

    await expect.element(getSlottedStartGroup()).toHaveProperty("layout", "horizontal");
    await expect.element(getSlottedEndGroup()).toHaveProperty("layout", "horizontal");
    await expect.element(getSlottedStartGroup()).toHaveProperty("scale", "l");
    await expect.element(getSlottedEndGroup()).toHaveProperty("scale", "l");
  });

  it("syncs expanded state to action-menus in actions-start and actions-end", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar>
        <calcite-action-menu label="Start" slot={SLOTS.actionsStart}>
          <calcite-action icon="ellipsis" slot="trigger" text="Start menu" />
          <calcite-action icon="plus" text="Add" />
        </calcite-action-menu>
        <calcite-action-menu label="End" slot={SLOTS.actionsEnd}>
          <calcite-action icon="ellipsis" slot="trigger" text="End menu" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-menu>
      </calcite-action-bar>,
    );

    const getStartMenu = (): ActionMenu["el"] =>
      page
        .getBySelector("calcite-action-bar > calcite-action-menu[slot='actions-start']")
        .element() as ActionMenu["el"];
    const getEndMenu = (): ActionMenu["el"] =>
      page
        .getBySelector("calcite-action-bar > calcite-action-menu[slot='actions-end']")
        .element() as ActionMenu["el"];

    await expect.element(getStartMenu()).toHaveProperty("expanded", false);
    await expect.element(getEndMenu()).toHaveProperty("expanded", false);

    el.expanded = true;

    await expect.element(getStartMenu()).toHaveProperty("expanded", true);
    await expect.element(getEndMenu()).toHaveProperty("expanded", true);

    el.expanded = false;

    await expect.element(getStartMenu()).toHaveProperty("expanded", false);
    await expect.element(getEndMenu()).toHaveProperty("expanded", false);
  });

  it("syncs expanded state when expand-toggle-disabled is true", async () => {
    const { el, reRender } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled>
        <calcite-action icon="plus" text="Add" />
        <calcite-action-menu label="Start" slot={SLOTS.actionsStart}>
          <calcite-action icon="ellipsis" slot="trigger" text="Start menu" />
          <calcite-action icon="save" text="Save" />
        </calcite-action-menu>
      </calcite-action-bar>,
    );

    const action = page.getBySelector("calcite-action-bar > calcite-action").element() as
      | Action["el"]
      | undefined;
    const startMenu = page
      .getBySelector("calcite-action-bar > calcite-action-menu[slot='actions-start']")
      .element() as ActionMenu["el"];

    expect(action?.textEnabled).toBe(false);
    await expect.element(startMenu).toHaveProperty("expanded", false);

    el.expanded = true;
    await reRender();

    expect(action?.textEnabled).toBe(true);
    await expect.element(startMenu).toHaveProperty("expanded", true);

    el.expanded = false;
    await reRender();

    expect(action?.textEnabled).toBe(false);
    await expect.element(startMenu).toHaveProperty("expanded", false);
  });

  it("applies expanded state to child actions when expanded is toggled", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar>
        <calcite-action-group>
          <calcite-action icon="plus" id="my-action" label="Add Item" text="Add" />
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action-menu label="Save and open">
            <calcite-action icon="save" id="menu-action" label="Save" text="Save" text-enabled />
          </calcite-action-menu>
        </calcite-action-group>
      </calcite-action-bar>,
    );

    const actionBarAction = page.getBySelector("#my-action").element() as Action["el"];
    const menuAction = page.getBySelector("#menu-action").element() as Action["el"];

    await expect.element(el).toHaveProperty("expanded", false);
    await expect.element(actionBarAction).toHaveProperty("textEnabled", false);
    await expect.element(menuAction).toHaveProperty("textEnabled", true);

    el.expanded = true;

    await expect.element(actionBarAction).toHaveProperty("textEnabled", true);
    await expect.element(menuAction).toHaveProperty("textEnabled", true);

    el.expanded = false;

    await expect.element(actionBarAction).toHaveProperty("textEnabled", false);
    await expect.element(menuAction).toHaveProperty("textEnabled", true);
  });
});

it("should emit expanded/collapsed events when toggled", async () => {
  const collapseSpy = vi.fn();
  const expandSpy = vi.fn();
  const { el, reRender } = await mount<ActionBar>(
    <calcite-action-bar
      oncalciteActionBarCollapse={collapseSpy}
      oncalciteActionBarExpand={expandSpy}
    />,
  );

  el.expanded = true;
  await reRender();
  await expect.element(el).toHaveProperty("expanded", true);
  expect(expandSpy).toHaveBeenCalledTimes(1);
  expect(collapseSpy).toHaveBeenCalledTimes(0);

  el.expanded = false;
  await reRender();
  await expect.element(el).toHaveProperty("expanded", false);
  expect(expandSpy).toHaveBeenCalledTimes(1);
  expect(collapseSpy).toHaveBeenCalledTimes(1);
});

describe("theme", () => {
  describe("default", () => {
    themed(
      () =>
        mount(
          <calcite-action-bar expanded layout="vertical">
            <calcite-action-group>
              <calcite-action icon="plus" id="my-action" label="Add Item" text="Add" />
            </calcite-action-group>
            <calcite-action-group>
              <calcite-action-menu label="Save and open">
                <calcite-action
                  icon="save"
                  id="menu-action"
                  label="Save"
                  text="Save"
                  text-enabled
                />
              </calcite-action-menu>
            </calcite-action-group>
          </calcite-action-bar>,
        ),
      {
        "--calcite-action-bar-background-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "backgroundColor",
        },
        "--calcite-action-bar-expanded-max-width": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "maxInlineSize",
        },
        "--calcite-action-bar-items-space": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "gap",
        },
      },
    );
  });
  describe("floating", () => {
    themed(
      () =>
        mount(
          <calcite-action-bar expanded floating layout="vertical">
            <calcite-action-group>
              <calcite-action icon="plus" id="my-action" label="Add Item" text="Add" />
            </calcite-action-group>
            <calcite-action-group>
              <calcite-action-menu label="Save and open">
                <calcite-action
                  icon="save"
                  id="menu-action"
                  label="Save"
                  text="Save"
                  text-enabled
                />
              </calcite-action-menu>
            </calcite-action-group>
          </calcite-action-bar>,
        ),
      {
        "--calcite-action-bar-corner-radius": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderRadius",
        },
        "--calcite-action-bar-shadow": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "boxShadow",
        },
      },
    );
  });
});

describe("overflow regression", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("preserves action order when recalculating overflow after a text change", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "50px" }} text="A" />
          <calcite-action style={{ width: "50px" }} text="B" />
          <calcite-action style={{ width: "50px" }} text="C" />
          <calcite-action id="before-last" style={{ width: "50px" }} text="D" />
          <calcite-action id="last" style={{ width: "140px" }} text="E" />
        </calcite-action-group>
      </calcite-action-bar>,
    );
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "245px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const beforeLast = page.getBySelector("#before-last");
    const last = page.getBySelector("#last");
    await expect.element(beforeLast).toHaveAttribute("slot", "menu-actions");
    await expect.element(last).toHaveAttribute("slot", "menu-actions");

    el.style.width = "295px";
    const action = last.element() as Action["el"] & LitElement;
    action.text = "Updated E";
    await action.updateComplete;
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(last).toHaveAttribute("slot", "menu-actions");
    await expect.element(beforeLast).not.toHaveAttribute("slot", "menu-actions");
  });

  it("only overflows actions assigned to the action group's action slots", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "50px" }} text="A" />
          <calcite-action style={{ width: "50px" }} text="B" />
          <calcite-action style={{ width: "50px" }} text="C" />
          <calcite-action style={{ width: "50px" }} text="D" />
          <calcite-action id="unassigned" slot="unassigned" text="Unassigned" />
        </calcite-action-group>
      </calcite-action-bar>,
    );
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "190px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(page.getBySelector("#unassigned")).toHaveAttribute("slot", "unassigned");
    expect(page.getBySelector('calcite-action[slot="menu-actions"]').length).toBe(2);
  });

  it("keeps main actions visible when collapsing actions-end frees enough space", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled style={{ height: "410px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "32px" }}>
          <calcite-action icon="plus" text="Add" />
          <calcite-action icon="save" text="Save" />
          <calcite-action icon="trash" text="Delete" />
          <calcite-action icon="pencil" text="Edit" />
        </calcite-action-group>
        <calcite-action-group
          slot="actions-end"
          style={{ "--calcite-internal-action-group-gap": "32px" }}
        >
          <calcite-action icon="layers" text="Layers" />
          <calcite-action icon="basemap" text="Basemaps" />
          <calcite-action icon="legend" text="Legend" />
          <calcite-action icon="bookmark" text="Bookmarks" />
          <calcite-action icon="gear" text="Settings" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector("calcite-action[slot='menu-actions']");
    const endActions = page.getBySelector(
      'calcite-action-group[slot="actions-end"] > calcite-action[slot="menu-actions"]',
    );

    expect(overflowedActions.length).toBe(4);
    expect(endActions.length).toBe(4);

    el.style.height = "480px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.length).toBe(3);
    expect(endActions.length).toBe(3);
  });

  it("keeps the overflow trigger within the bar on repeated calculations", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "32px" }}>
          <calcite-action style={{ width: "12px" }} text="A" />
          <calcite-action style={{ width: "12px" }} text="B" />
          <calcite-action style={{ width: "24px" }} text="C" />
          <calcite-action style={{ width: "12px" }} text="D" />
          <calcite-action style={{ width: "12px" }} text="E" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "181px";

    for (let pass = 0; pass < 3; pass++) {
      await el.overflowActions();
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

      const trigger = page.getByRole("button", { name: "More", exact: true }).element();
      expect(trigger.getBoundingClientRect().right).toBeLessThanOrEqual(
        el.getBoundingClientRect().right,
      );
    }
  });

  it.each(["closed", "open"])("recalculates action widths with More %s", async (menuState) => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="resized-action" style={{ width: "140px" }} text="D" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#resized-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    if (menuState === "open") {
      await userEvent.click(page.getByRole("button", { name: "More", exact: true }));
      await userEvent.keyboard("{ArrowDown}");
    }
    await expect.poll(() => action.element().matches(":focus")).toBe(menuState === "open");

    action.element().style.width = "16px";
    el.style.width = "250px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
    await expect.poll(() => action.element().matches(":focus")).toBe(menuState === "open");
  });

  it.each(["closed", "open"])(
    "uses return-to-bar widths for initially text-enabled actions with More %s",
    async (menuState) => {
      const { el } = await mount<ActionBar>(
        <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "1000px" }}>
          <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
            <calcite-action icon="plus" text="Add" />
            <calcite-action icon="save" text="A very long action label" textEnabled />
            <calcite-action icon="trash" text="Another very long action label" textEnabled />
          </calcite-action-group>
        </calcite-action-bar>,
      );

      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
      const labeledActions = page.getBySelector("calcite-action[text-enabled]");
      expect(labeledActions.length).toBe(2);

      el.style.width = "200px";
      await el.overflowActions();
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

      const overflowedActions = page.getBySelector("calcite-action[slot='menu-actions']");
      expect(overflowedActions.length).toBe(2);

      if (menuState === "open") {
        await userEvent.click(page.getByRole("button", { name: "More", exact: true }));
      }

      await el.overflowActions();
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

      await expect.poll(() => overflowedActions.length).toBe(0);
      expect(labeledActions.length).toBe(0);
    },
  );

  it.each<Partial<Action["el"]>>([{ icon: "plus" }, { loading: true }, { indicator: true }])(
    "remeasures overflowed action content changes with More closed (%j)",
    async (properties) => {
      const { el } = await mount<ActionBar>(
        <calcite-action-bar
          expand-toggle-disabled
          expanded
          layout="horizontal"
          style={{ width: "500px" }}
        >
          <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
            <calcite-action style={{ width: "40px" }} text="A" />
            <calcite-action style={{ width: "40px" }} text="B" />
            <calcite-action style={{ width: "40px" }} text="C" />
            <calcite-action id="resized-action" text="Short" textEnabled />
          </calcite-action-group>
        </calcite-action-bar>,
      );

      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
      el.style.width = "145px";
      await el.overflowActions();
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

      const action = page.getBySelector("#resized-action");
      await expect.element(action).toHaveAttribute("slot", "menu-actions");
      const actionElement = action.element() as Action["el"] & LitElement;
      Object.assign(actionElement, properties);
      await actionElement.updateComplete;
      if (properties.loading) {
        await (action.getBySelector("calcite-loader").element() as Loader["el"]).componentOnReady();
      }
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

      el.style.width = "220px";
      await el.overflowActions();
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
      await expect.element(action).toHaveAttribute("slot", "menu-actions");

      Object.assign(actionElement, { icon: undefined, loading: false, indicator: false });
      await actionElement.updateComplete;
      await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
      await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
    },
  );

  it("remeasures overflowed actions when slotted content changes", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar
        expand-toggle-disabled
        expanded
        layout="horizontal"
        style={{ width: "500px" }}
      >
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="slotted-content-action" text="Short" textEnabled />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "145px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#slotted-content-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    const actionElement = action.element() as Action["el"] & LitElement;
    const decoration = document.createElement("span");
    decoration.style.width = "40px";
    decoration.setAttribute("aria-hidden", "true");
    actionElement.append(decoration);
    await actionElement.updateComplete;

    el.style.width = "220px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).toHaveAttribute("slot", "menu-actions");
  });

  it.each([1, 2])("updates text and focus with %i overflowed actions", async (count) => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="resized-action" text="A very long action label" textEnabled />
          {count === 2 && <calcite-action style={{ width: "140px" }} text="E" />}
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#resized-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    await userEvent.click(page.getByRole("button", { name: "More", exact: true }));
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(action).toHaveFocus();

    const actionElement = action.element() as Action["el"] & LitElement;
    actionElement.text = "D";
    await actionElement.updateComplete;
    el.style.width = count === 1 ? "200px" : "250px";
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveFocus();
  });

  it("does not restore focus over a control focused during remeasurement", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="focused-action" style={{ width: "140px" }} text="D" />
        </calcite-action-group>
      </calcite-action-bar>,
    );
    const outsideButton = document.createElement("button");
    outsideButton.textContent = "Outside";
    el.after(outsideButton);
    onTestFinished(() => outsideButton.remove());

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#focused-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    await userEvent.click(page.getByRole("button", { name: "More", exact: true }));
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(action).toHaveFocus();

    const observer = new MutationObserver(() => outsideButton.focus());
    observer.observe(action.element(), { attributes: true, attributeFilter: ["slot"] });
    onTestFinished(() => observer.disconnect());

    action.element().style.width = "16px";
    el.style.width = "250px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(outsideButton).toHaveFocus();
  });

  it("preserves overflowed actions when text changes after automatic overflow is disabled", async () => {
    const { component, el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="overflowed-action" text="A very long action label" textEnabled />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#overflowed-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    el.overflowMode = "none";
    await component.updateComplete;

    (action.element() as Action["el"] & LitElement).text = "D";
    await (action.element() as Action["el"] & LitElement).updateComplete;
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    el.style.width = "220px";
    el.overflowMode = "collapse";
    await component.updateComplete;
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
  });

  it("preserves menu actions when overflow is disabled during text remeasurement", async () => {
    const { component, el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="remeasured-action" text="A very long action label" textEnabled />
          <calcite-action style={{ width: "140px" }} text="E" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#remeasured-action");
    const otherOverflowedAction = page.getBySelector(
      "calcite-action[slot='menu-actions']:not(#remeasured-action)",
    );
    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    expect(otherOverflowedAction.length).toBe(1);

    el.style.width = "250px";
    const actionElement = action.element() as Action["el"] & LitElement;
    actionElement.text = "D";
    await actionElement.updateComplete;
    vi.advanceTimersByTime(DEBOUNCE.resize);
    el.overflowMode = "none";
    await component.updateComplete;

    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    await expect.element(otherOverflowedAction).toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveProperty("textEnabled", true);
  });

  it("preserves moved actions and continues resizing after text remeasurement", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="moving-action" text="A very long action label" textEnabled />
          <calcite-action id="remaining-action" style={{ width: "140px" }} text="E" />
        </calcite-action-group>
      </calcite-action-bar>,
    );
    const { el: newGroup } = await mount<ActionGroup>(<calcite-action-group />);

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#moving-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    const actionElement = action.element() as Action["el"] & LitElement;
    actionElement.text = "D";
    await actionElement.updateComplete;
    vi.advanceTimersByTime(DEBOUNCE.resize);
    newGroup.append(actionElement);
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveProperty("textEnabled", true);

    const remainingAction = page.getBySelector("#remaining-action");
    await expect.element(remainingAction).toHaveAttribute("slot", "menu-actions");

    el.style.width = "500px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    await expect.element(remainingAction).not.toHaveAttribute("slot", "menu-actions");

    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    await expect.element(remainingAction).toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveProperty("textEnabled", true);
  });

  it("preserves overflow state when the bar is hidden during text remeasurement", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="hidden-bar-action" text="A very long action label" textEnabled />
          <calcite-action style={{ width: "140px" }} text="E" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "205px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#hidden-bar-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    const actionElement = action.element() as Action["el"] & LitElement;
    actionElement.text = "D";
    await actionElement.updateComplete;
    vi.advanceTimersByTime(DEBOUNCE.resize);
    el.style.display = "none";
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveProperty("textEnabled", true);
  });

  it("remeasures an overflowed label changed while the bar is hidden", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar
        expand-toggle-disabled
        expanded
        layout="horizontal"
        style={{ width: "500px" }}
      >
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="hidden-label-action" text="Short" textEnabled />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "145px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#hidden-label-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    el.style.display = "none";
    const actionElement = action.element() as Action["el"] & LitElement;
    actionElement.text = "A much longer action label which does not fit";
    await actionElement.updateComplete;
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    el.style.width = "250px";
    el.style.display = "";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).toHaveAttribute("slot", "menu-actions");
  });

  it("remeasures expanded widths after a visible label changes while collapsed", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar
        expand-toggle-disabled
        expanded
        layout="horizontal"
        style={{ width: "500px" }}
      >
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "40px" }} text="A" />
          <calcite-action style={{ width: "40px" }} text="B" />
          <calcite-action style={{ width: "40px" }} text="C" />
          <calcite-action id="changed-label-action" text="Short" textEnabled />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.expanded = false;
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#changed-label-action");
    await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveProperty("textEnabled", false);

    const actionElement = action.element() as Action["el"] & LitElement;
    actionElement.text = "A much longer action label which does not fit";
    await actionElement.updateComplete;
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    el.style.width = "145px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    el.expanded = true;
    el.style.width = "250px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    await expect.element(action).toHaveAttribute("slot", "menu-actions");
  });

  it("restores collapsed text when a text change returns an action to the bar", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action icon="plus" text="A" />
          <calcite-action icon="save" text="B" />
          <calcite-action icon="trash" text="C" />
          <calcite-action icon="pencil" text="D" />
          <calcite-action icon="layers" id="collapsed-action" text="A long action label" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "150px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#collapsed-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");

    const actionElement = action.element() as Action["el"] & LitElement;
    el.style.width = "320px";
    actionElement.text = "D";
    await actionElement.updateComplete;
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
    await expect.element(action).toHaveProperty("textEnabled", false);
  });

  it("uses bar action sizes while the More menu is open", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action icon="plus" text="A very long action label" />
          <calcite-action icon="save" text="Another long action label" />
          <calcite-action icon="trash" text="A third long action label" />
          <calcite-action icon="pencil" text="A fourth long action label" />
          <calcite-action icon="layers" text="A fifth long action label" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "160px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector("calcite-action[slot='menu-actions']");
    expect(overflowedActions.length).toBeGreaterThan(0);

    await userEvent.click(page.getByRole("button", { name: "More", exact: true }));
    await expect
      .element(page.getByRole("button", { name: "A very long action label" }))
      .toBeVisible();

    el.style.width = "300px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.poll(() => overflowedActions.length).toBe(0);
  });

  it("overflows into an existing authored menu when needed without moving authored actions", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "100px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action data-testid="visible-a" icon="plus" text="A" />
          <calcite-action data-testid="visible-b" icon="save" text="B" />
          <calcite-action
            data-testid="authored-a"
            icon="map"
            slot="menu-actions"
            text="Authored A"
          />
          <calcite-action
            data-testid="authored-b"
            icon="collection"
            slot="menu-actions"
            text="Authored B"
          />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(page.getByTestId("visible-a")).not.toHaveAttribute("slot", "menu-actions");
    await expect.element(page.getByTestId("visible-b")).toHaveAttribute("slot", "menu-actions");
    await expect.element(page.getByTestId("authored-a")).toHaveAttribute("slot", "menu-actions");
    await expect.element(page.getByTestId("authored-b")).toHaveAttribute("slot", "menu-actions");
    expect(
      page.getByRole("button", { name: "More", exact: true }).element().getBoundingClientRect()
        .right,
    ).toBeLessThanOrEqual(el.getBoundingClientRect().right);
  });

  it("uses in-bar action sizes when the menu applies a wider action style", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <style>{`
          #menu-width-group > calcite-action { width: 50px; }
          #menu-width-group > calcite-action[slot="menu-actions"] { width: 200px; }
        `}</style>
        <calcite-action-group
          id="menu-width-group"
          style={{ "--calcite-internal-action-group-gap": "8px" }}
        >
          <calcite-action text="A" />
          <calcite-action text="B" />
          <calcite-action text="C" />
          <calcite-action text="D" />
        </calcite-action-group>
      </calcite-action-bar>,
    );

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "190px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const overflowedActions = page.getBySelector('calcite-action[slot="menu-actions"]');
    expect(overflowedActions.length).toBeGreaterThan(0);

    el.style.width = "300px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(overflowedActions.length).toBe(0);
  });

  it("restores actions in a projected group when the bar grows", async () => {
    const { el } = await mount(ProjectedActionBarTestWrapper);
    el.innerHTML = `
      <calcite-action-group>
        <calcite-action text="A" style="width: 40px"></calcite-action>
        <calcite-action text="B" style="width: 40px"></calcite-action>
        <calcite-action text="C" style="width: 40px"></calcite-action>
        <calcite-action text="D" style="width: 40px"></calcite-action>
        <calcite-action text="E" style="width: 40px"></calcite-action>
      </calcite-action-group>
    `;
    const bar = el.shadowRoot.querySelector<ActionBar["el"]>("calcite-action-bar")!;

    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    bar.style.width = "160px";
    await bar.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    expect(el.querySelectorAll('[slot="menu-actions"]').length).toBeGreaterThan(0);

    bar.style.width = "500px";
    await bar.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    expect(el.querySelectorAll('[slot="menu-actions"]').length).toBe(0);
  });

  it("does not overflow a group when its More trigger would save no space", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled style={{ height: "410px" }}>
        <calcite-action-group>
          <calcite-action style={{ height: "70px" }} text="A" />
          <calcite-action style={{ height: "70px" }} text="B" />
          <calcite-action style={{ height: "70px" }} text="C" />
        </calcite-action-group>
        <calcite-action-group
          data-testid="narrow-end"
          slot="actions-end"
          style={{ "--calcite-internal-action-group-gap": "0px" }}
        >
          <calcite-action style={{ height: "10px" }} text="D" />
          <calcite-action style={{ height: "10px" }} text="E" />
          <calcite-action style={{ height: "10px" }} text="F" />
        </calcite-action-group>
      </calcite-action-bar>,
    );
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.height = "230px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    expect(page.getByTestId("narrow-end").getBySelector('[slot="menu-actions"]').length).toBe(0);
  });

  it("remeasures an overflowed action when its inline-size changes", async () => {
    const { el } = await mount<ActionBar>(
      <calcite-action-bar expand-toggle-disabled layout="horizontal" style={{ width: "500px" }}>
        <calcite-action-group style={{ "--calcite-internal-action-group-gap": "8px" }}>
          <calcite-action style={{ width: "50px" }} text="A" />
          <calcite-action style={{ width: "50px" }} text="B" />
          <calcite-action style={{ width: "50px" }} text="C" />
          <calcite-action id="logical-size-action" style={{ inlineSize: "120px" }} text="D" />
        </calcite-action-group>
      </calcite-action-bar>,
    );
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);
    el.style.width = "230px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    const action = page.getBySelector("#logical-size-action");
    await expect.element(action).toHaveAttribute("slot", "menu-actions");
    action.element().style.inlineSize = "40px";
    el.style.width = "260px";
    await el.overflowActions();
    await vi.advanceTimersByTimeAsync(DEBOUNCE.resize);

    await expect.element(action).not.toHaveAttribute("slot", "menu-actions");
  });
});
