import { h } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";
import { commands } from "../../tests/utils/commands";
import {
  defaults,
  hidden,
  reflects,
  renders,
  slots,
  t9n,
  accessible,
  themed,
} from "../../tests/common";
import { mockConsole } from "../../tests/utils/logging";
import { Dir } from "../types";
import { CSS as SHELL_CSS } from "../shell/resources";
import { CSS, SLOTS } from "./resources";
import type { ShellPanel } from "./shell-panel";
import type { Shell } from "../shell/shell";
import type { Panel } from "../panel/panel";
import type { ActionBar } from "../action-bar/action-bar";

function getByCssElement<T extends Element>(element: Element, css: string): T {
  return page.elementLocator(element).getBySelector(css).element() as unknown as T;
}

mockConsole();

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-shell-panel position="start" slot="panel-start">
        <calcite-action-bar slot="action-bar">
          <calcite-action-group>
            <calcite-action icon="plus" text="Add" />
            <calcite-action icon="save" text="Save" />
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-group>
        </calcite-action-bar>
        <p>Primary Content</p>
      </calcite-shell-panel>,
    ),
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-shell-panel"),
    [
      {
        propertyName: "collapsed",
        defaultValue: false,
      },
      {
        propertyName: "resizable",
        defaultValue: false,
      },
      {
        propertyName: "displayMode",
        defaultValue: "dock",
      },
      {
        propertyName: "width",
        defaultValue: "m",
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-shell-panel"),
    [
      {
        propertyName: "width",
        value: "m",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-shell-panel"));
});

describe("action bar", () => {
  const positions = [undefined, "start", "end", "top", "bottom"] as const;
  const cases = [
    ...positions.map((actionBarPosition) => ({
      actionBarPosition,
      actionBarPositionLabel: actionBarPosition ?? "default",
      expectedIcon: "chevrons-right",
      slot: "panel-start",
    })),
    ...positions.map((actionBarPosition) => ({
      actionBarPosition,
      actionBarPositionLabel: actionBarPosition ?? "default",
      expectedIcon: "chevrons-left",
      slot: "panel-end",
    })),
    ...positions.map((actionBarPosition) => ({
      actionBarPosition,
      actionBarPositionLabel: actionBarPosition ?? "default",
      expectedIcon: actionBarPosition === "end" ? "chevrons-left" : "chevrons-right",
      slot: "panel-top",
    })),
    ...positions.map((actionBarPosition) => ({
      actionBarPosition,
      actionBarPositionLabel: actionBarPosition ?? "default",
      expectedIcon: actionBarPosition === "end" ? "chevrons-left" : "chevrons-right",
      slot: "panel-bottom",
    })),
  ] as const;

  it.each(cases)(
    "uses $expectedIcon for $slot with $actionBarPositionLabel action-bar-position",
    async ({ actionBarPosition, expectedIcon, slot }) => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel actionBarPosition={actionBarPosition} slot={slot}>
            <calcite-action-bar slot="action-bar" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const actionBar = getByCssElement<ActionBar["el"]>(
        el,
        ":scope > calcite-shell-panel > calcite-action-bar",
      );

      await actionBar.manager.component.updateComplete;

      const expandToggle = getByCssElement<HTMLElement & { icon: string }>(
        actionBar,
        "#expand-toggle",
      );

      expect(expandToggle.icon).toBe(expectedIcon);
    },
  );

  it.for([
    { actionBarPosition: undefined, actionBarPositionLabel: "default" },
    { actionBarPosition: "top", actionBarPositionLabel: "top" },
  ] as const)(
    "updates the action bar position when the panel moves to panel-end with $actionBarPositionLabel action-bar-position",
    async ({ actionBarPosition }) => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel actionBarPosition={actionBarPosition} slot="panel-start">
            <calcite-action-bar slot="action-bar" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const shellPanel = getByCssElement<ShellPanel["el"]>(el, ":scope > calcite-shell-panel");
      const actionBar = page.elementLocator(
        getByCssElement<ActionBar["el"]>(shellPanel, ":scope > calcite-action-bar"),
      );

      await expect.element(actionBar).toHaveAttribute("position", "start");

      shellPanel.slot = "panel-end";

      await expect.element(actionBar).toHaveAttribute("position", "end");
    },
  );

  describe("action bar layout", () => {
    function getActionBar(el: Element): ActionBar["el"] {
      return getByCssElement<ActionBar["el"]>(
        el,
        ":scope > calcite-shell-panel > calcite-action-bar",
      );
    }

    it.for([
      { slot: "panel-bottom", actionBarPosition: "start", layout: "horizontal" },
      { slot: "panel-start", actionBarPosition: "top", layout: "grid" },
    ] as const)(
      "keeps a $layout layout set on the action bar in $slot with $actionBarPosition action-bar-position",
      async ({ slot, actionBarPosition, layout }) => {
        const { el } = await mount(
          <calcite-shell>
            <calcite-shell-panel actionBarPosition={actionBarPosition} slot={slot}>
              <calcite-action-bar layout={layout} slot="action-bar" />
            </calcite-shell-panel>
          </calcite-shell>,
        );

        await expect
          .element(page.elementLocator(getActionBar(el)))
          .toHaveAttribute("layout", layout);
      },
    );

    it.for([
      {
        slot: "panel-start",
        actionBarPosition: "top",
        layout: undefined,
        layoutLabel: "default",
        expectedLayout: "horizontal",
      },
      {
        slot: "panel-start",
        actionBarPosition: "top",
        layout: "vertical",
        layoutLabel: "vertical",
        expectedLayout: "horizontal",
      },
      {
        slot: "panel-bottom",
        actionBarPosition: "start",
        layout: undefined,
        layoutLabel: "default",
        expectedLayout: "vertical",
      },
    ] as const)(
      "derives $expectedLayout from $actionBarPosition action-bar-position for a $layoutLabel action bar layout in $slot",
      async ({ slot, actionBarPosition, layout, expectedLayout }) => {
        const { el } = await mount(
          <calcite-shell>
            <calcite-shell-panel actionBarPosition={actionBarPosition} slot={slot}>
              <calcite-action-bar layout={layout} slot="action-bar" />
            </calcite-shell-panel>
          </calcite-shell>,
        );

        await expect
          .element(page.elementLocator(getActionBar(el)))
          .toHaveAttribute("layout", expectedLayout);
      },
    );

    it("updates a derived layout when action-bar-position changes", async () => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel actionBarPosition="top" slot="panel-start">
            <calcite-action-bar slot="action-bar" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const shellPanel = getByCssElement<ShellPanel["el"]>(el, ":scope > calcite-shell-panel");
      const actionBar = page.elementLocator(getActionBar(el));

      await expect.element(actionBar).toHaveAttribute("layout", "horizontal");

      shellPanel.actionBarPosition = "start";

      await expect.element(actionBar).toHaveAttribute("layout", "vertical");
    });

    it("keeps a layout set on the action bar after it is slotted when action-bar-position changes", async () => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel actionBarPosition="top" slot="panel-start">
            <calcite-action-bar slot="action-bar" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const shellPanel = getByCssElement<ShellPanel["el"]>(el, ":scope > calcite-shell-panel");
      const actionBarEl = getActionBar(el);
      const actionBar = page.elementLocator(actionBarEl);

      await expect.element(actionBar).toHaveAttribute("layout", "horizontal");

      actionBarEl.layout = "grid";
      shellPanel.actionBarPosition = "start";

      await expect.element(actionBar).toHaveAttribute("layout", "grid");
    });
  });

  it("uses the slotted action bar height for its internal height", async () => {
    const { el } = await mount(
      <calcite-shell>
        <calcite-shell-panel actionBarPosition="top" slot="panel-start">
          <calcite-action-bar slot="action-bar" style="height: 72px" />
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const shellPanel = getByCssElement<ShellPanel["el"]>(el, "calcite-shell-panel");
    const actionBar = getByCssElement<ActionBar["el"]>(el, "calcite-action-bar");
    const getActionBarHeight = (): number =>
      parseFloat(
        getComputedStyle(shellPanel).getPropertyValue(
          "--calcite-internal-shell-panel-action-bar-height",
        ),
      );

    await actionBar.manager.component.updateComplete;
    await expect.poll(getActionBarHeight).toBe(actionBar.getBoundingClientRect().height);

    actionBar.style.height = "84px";
    await expect.poll(getActionBarHeight).toBe(actionBar.getBoundingClientRect().height);
  });

  it.for([
    {
      slot: "panel-top",
      className: SHELL_CSS.hasActionBarPositionPanelTop,
      otherSlot: "panel-bottom",
      otherClassName: SHELL_CSS.hasActionBarPositionPanelBottom,
    },
    {
      slot: "panel-bottom",
      className: SHELL_CSS.hasActionBarPositionPanelBottom,
      otherSlot: "panel-top",
      otherClassName: SHELL_CSS.hasActionBarPositionPanelTop,
    },
  ] as const)(
    "reflects action bar position on the shell independently for $slot",
    async ({ slot, className, otherSlot, otherClassName }) => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-panel heading="Content" />
          <calcite-shell-panel actionBarPosition="bottom" slot={slot}>
            <p>Content</p>
          </calcite-shell-panel>
          <calcite-shell-panel actionBarPosition="top" slot={otherSlot}>
            <p>Other content</p>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const shellPanel = getByCssElement<ShellPanel["el"]>(
        el,
        `:scope > calcite-shell-panel[slot="${slot}"]`,
      );
      const shellMain = page.elementLocator(el).getBySelector(`:scope > .${SHELL_CSS.main}`);

      await expect.element(shellMain).toHaveClass(className, otherClassName);

      shellPanel.actionBarPosition = undefined;
      await expect.element(shellMain).not.toHaveClass(className);
      await expect.element(shellMain).toHaveClass(otherClassName);

      shellPanel.actionBarPosition = "top";
      await expect.element(shellMain).toHaveClass(className);

      shellPanel.slot = "panel-start";
      await expect.element(shellMain).not.toHaveClass(className);
      await expect.element(shellMain).toHaveClass(otherClassName);
    },
  );
});

describe("renders", () => {
  renders(() => mount(<calcite-shell-panel>content</calcite-shell-panel>), { display: "flex" });
});

describe("slots", () => {
  slots(() => mount("calcite-shell-panel"), SLOTS);
});

describe("translation support", () => {
  t9n(() => mount("calcite-shell-panel"));
});

describe("shell-panel updateSize public method", () => {
  mockConsole();

  type PanelSlot = "panel-start" | "panel-end" | "panel-top" | "panel-bottom";
  type PanelLayout = ShellPanel["layout"];
  type ResizeAxis = "inline" | "block";
  type ComputedSizeProp = "inlineSize" | "blockSize";
  type SizeCssProp = "--calcite-shell-panel-width" | "--calcite-shell-panel-height";
  type RectDimensionProp = "width" | "height";

  type TestCase = {
    dir: Dir;
    changeAfterMount?: "dir" | "slot" | "position";
    slot: PanelSlot;
    position: ShellPanel["position"];
  };

  /**
   * Options representing supported use cases to test.
   *
   * Note: mismatched slot and position are not supported (e.g., slot=panel-start + position=end)
   */
  const testCases: TestCase[] = [
    { dir: "ltr", slot: "panel-start", position: "start" },
    { dir: "ltr", slot: "panel-end", position: "end" },
    { dir: "rtl", slot: "panel-start", position: "start" },
    { dir: "rtl", slot: "panel-end", position: "end" },

    { dir: "ltr", slot: "panel-start", position: "start", changeAfterMount: "dir" },
    { dir: "ltr", slot: "panel-end", position: "end", changeAfterMount: "dir" },
    { dir: "rtl", slot: "panel-start", position: "start", changeAfterMount: "dir" },
    { dir: "rtl", slot: "panel-end", position: "end", changeAfterMount: "dir" },

    { dir: "ltr", slot: "panel-start", position: "start", changeAfterMount: "slot" },
    { dir: "ltr", slot: "panel-end", position: "end", changeAfterMount: "slot" },
    { dir: "rtl", slot: "panel-start", position: "start", changeAfterMount: "slot" },
    { dir: "rtl", slot: "panel-end", position: "end", changeAfterMount: "slot" },

    { dir: "ltr", slot: "panel-top", position: "start" },
    { dir: "ltr", slot: "panel-bottom", position: "end" },
    { dir: "rtl", slot: "panel-top", position: "start" },
    { dir: "rtl", slot: "panel-bottom", position: "end" },

    { dir: "ltr", slot: "panel-top", position: "start", changeAfterMount: "dir" },
    { dir: "ltr", slot: "panel-bottom", position: "end", changeAfterMount: "dir" },
    { dir: "rtl", slot: "panel-top", position: "start", changeAfterMount: "dir" },
    { dir: "rtl", slot: "panel-bottom", position: "end", changeAfterMount: "dir" },

    { dir: "ltr", slot: "panel-top", position: "start", changeAfterMount: "slot" },
    { dir: "ltr", slot: "panel-bottom", position: "end", changeAfterMount: "slot" },
    { dir: "rtl", slot: "panel-top", position: "start", changeAfterMount: "slot" },
    { dir: "rtl", slot: "panel-bottom", position: "end", changeAfterMount: "slot" },
  ];

  function layoutFromPanelSlot(slot: PanelSlot): PanelLayout {
    return slot === "panel-start" || slot === "panel-end" ? "vertical" : "horizontal";
  }

  function getCrossAxisResizeTestSlot(slot: PanelSlot): PanelSlot {
    const layout = layoutFromPanelSlot(slot);

    return layout === "horizontal"
      ? slot === "panel-bottom"
        ? "panel-end"
        : "panel-start"
      : slot === "panel-start"
        ? "panel-top"
        : "panel-bottom";
  }

  function getRectDimensionProp(layout: PanelLayout): RectDimensionProp {
    return layout === "vertical" ? "width" : "height";
  }

  type SetupResult = Awaited<ReturnType<typeof setUpShellPanel>>;
  type LayoutResetContext = Pick<
    SetupResult,
    "shell" | "content" | "afterConnectContentRect" | "panel"
  > & {
    slot: PanelSlot;
  };
  type MethodOverrideContext = Pick<
    SetupResult,
    | "axis"
    | "baselineContentSize"
    | "shell"
    | "content"
    | "overrideSize"
    | "panel"
    | "computedSizeProp"
  >;

  async function assertLayoutChangeResetsSize({
    shell,
    content,
    afterConnectContentRect,
    panel,
    slot,
  }: LayoutResetContext): Promise<void> {
    const layout = layoutFromPanelSlot(slot);
    panel.slot = getCrossAxisResizeTestSlot(slot);
    await panel.manager.component.updateComplete;
    await shell.manager.component.updateComplete;
    const currentRect = content.getBoundingClientRect();
    const rectDimensionProp = getRectDimensionProp(layout);

    expect(currentRect[rectDimensionProp]).toBe(afterConnectContentRect[rectDimensionProp]);

    panel.slot = slot;
    await panel.manager.component.updateComplete;
    await shell.manager.component.updateComplete;
  }

  async function assertMethodOverride({
    axis,
    baselineContentSize,
    shell,
    content,
    overrideSize,
    panel,
    computedSizeProp,
  }: MethodOverrideContext): Promise<void> {
    await panel.updateSize({ [axis]: overrideSize });
    await shell.manager.component.updateComplete;
    expect(getComputedStyle(content)[computedSizeProp]).toBe(`${overrideSize}px`);

    await panel.updateSize({ [axis]: null });
    await shell.manager.component.updateComplete;
    expect(getComputedStyle(content)[computedSizeProp]).toBe(`${baselineContentSize}px`);
  }

  async function setUpShellPanel({ dir, changeAfterMount, slot, position }: TestCase): Promise<{
    axis: ResizeAxis;
    panel: ShellPanel["el"];
    content: HTMLElement;
    handle: HTMLElement;
    shell: Shell["el"];
    computedSizeProp: ComputedSizeProp;
    sizeCssProp: SizeCssProp;
    afterConnectContentRect: DOMRect;
    baselineContentSize: number;
    overrideSize: number;
  }> {
    const layout = layoutFromPanelSlot(slot);
    const axis: ResizeAxis = layout === "vertical" ? "inline" : "block";
    const initialShellPanelSlot: PanelSlot =
      changeAfterMount === "slot"
        ? // we use cross-axis slot for additional coverage
          getCrossAxisResizeTestSlot(slot)
        : slot;
    const initialPosition: ShellPanel["position"] =
      changeAfterMount === "position" ? (position === "start" ? "end" : "start") : position;

    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell dir={changeAfterMount === "dir" ? undefined : dir} style="block-size: 100vh;">
        <calcite-shell-panel position={initialPosition} resizable slot={initialShellPanelSlot}>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = page
      .getBySelector("calcite-shell > calcite-shell-panel")
      .element() as ShellPanel["el"];
    const { content, handle } = getShellPanelElements(panel);
    const sizeCssProp =
      layout === "horizontal" ? "--calcite-shell-panel-height" : "--calcite-shell-panel-width";
    const computedSizeProp: ComputedSizeProp = layout === "horizontal" ? "blockSize" : "inlineSize";
    const afterConnectContentRect = content.getBoundingClientRect();

    if (changeAfterMount === "dir") {
      el.dir = dir;
    } else if (changeAfterMount === "slot") {
      panel.slot = slot;
    } else if (changeAfterMount === "position") {
      panel.position = position;
    }

    await component.updateComplete;
    await panel.manager.component.updateComplete;

    const baselineContentSize = parseFloat(getComputedStyle(content)[computedSizeProp]);
    const overrideSize = Math.round(baselineContentSize + 10);

    return {
      axis,
      panel,
      content,
      handle,
      shell: component,
      computedSizeProp,
      sizeCssProp,
      afterConnectContentRect,
      baselineContentSize,
      overrideSize,
    };
  }

  function getUserInteraction({ dir, slot }: Pick<TestCase, "dir" | "slot">): {
    keyboardKey: string;
    mouseDelta: {
      dx: number;
      dy: number;
    };
  } {
    const layout = layoutFromPanelSlot(slot);
    const isVertical = layout === "vertical";
    const isRtl = dir === "rtl";
    const direction = isVertical
      ? slot === "panel-start"
        ? isRtl
          ? "left"
          : "right"
        : isRtl
          ? "right"
          : "left"
      : slot === "panel-bottom"
        ? "up"
        : "down";

    const keyboardKey =
      direction === "left"
        ? "{ArrowLeft}"
        : direction === "right"
          ? "{ArrowRight}"
          : direction === "up"
            ? "{ArrowUp}"
            : "{ArrowDown}";

    const sign = direction === "left" || direction === "up" ? -1 : 1;
    const deltaAmount = sign * 10;
    const mouseDelta =
      layout === "vertical" ? { dx: deltaAmount, dy: 0 } : { dx: 0, dy: deltaAmount };

    return {
      keyboardKey,
      mouseDelta,
    };
  }

  function getShellPanelBySlot(slot: PanelSlot): ShellPanel["el"] {
    return page
      .getBySelector(`calcite-shell > calcite-shell-panel[slot="${slot}"]`)
      .element() as ShellPanel["el"];
  }

  function getShellPanelElements(panel: ShellPanel["el"]): {
    actionBarContainer: HTMLElement;
    content: HTMLElement;
    handle: HTMLElement;
  } {
    const panelLocator = page.elementLocator(panel);

    return {
      actionBarContainer: panelLocator
        .getBySelector(`:scope > .${CSS.container} > .${CSS.actionBarContainer}`)
        .element() as HTMLElement,
      content: panelLocator
        .getBySelector(`:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`)
        .element() as HTMLElement,
      handle: panelLocator
        .getBySelector(
          panel.displayMode === "overlay" || panel.displayMode === "float-content"
            ? `:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content} > .${CSS.resizeHandle}`
            : `:scope > .${CSS.container} > .${CSS.resizeHandle}`,
        )
        .element() as HTMLElement,
    };
  }

  async function dragPanelToMax({
    component,
    handle,
    layout,
    panel,
    shellSize,
  }: {
    component: Shell;
    handle: HTMLElement;
    layout: PanelLayout;
    panel: ShellPanel["el"];
    shellSize: number;
  }): Promise<void> {
    const handleRect = handle.getBoundingClientRect();

    await userEvent.hover(handle);
    await commands.mouseDown();
    await commands.mouseMove(
      layout === "vertical" ? handleRect.left - shellSize : handleRect.left + handleRect.width / 2,
      layout === "vertical" ? handleRect.top + handleRect.height / 2 : handleRect.top - shellSize,
    );
    await commands.mouseUp();

    await component.updateComplete;
    await panel.manager.component.updateComplete;
  }

  it("accounts for action bar width when applying max width to vertical panels", async () => {
    const shellWidth = 700;
    const { component } = await mount<"calcite-shell">(
      <calcite-shell style={`inline-size: ${shellWidth}px; block-size: 400px; position: relative;`}>
        <calcite-shell-panel slot="panel-start">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Start content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
        <calcite-shell-panel
          resizable
          slot="panel-end"
          style="--calcite-shell-panel-max-width: 100%;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-end");
    const { actionBarContainer, content, handle } = getShellPanelElements(panel);

    await dragPanelToMax({ component, handle, layout: "vertical", panel, shellSize: shellWidth });

    const occupiedWidth =
      actionBarContainer.getBoundingClientRect().width + content.getBoundingClientRect().width;

    expect(Math.ceil(occupiedWidth)).toBeLessThanOrEqual(shellWidth);
  });

  it("accounts for action bar width and float-all spacing when applying max width to vertical panels", async () => {
    const shellWidth = 700;
    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell style={`inline-size: ${shellWidth}px; block-size: 400px; position: relative;`}>
        <calcite-shell-panel slot="panel-start">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Start content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
        <calcite-shell-panel
          display-mode="float-all"
          resizable
          slot="panel-end"
          style="--calcite-shell-panel-max-width: 100%;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-end");
    const { actionBarContainer, handle } = getShellPanelElements(panel);

    await dragPanelToMax({ component, handle, layout: "vertical", panel, shellSize: shellWidth });

    expect(Math.ceil(actionBarContainer.getBoundingClientRect().right)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().right),
    );
  });

  it("accounts for action bar width and float spacing when applying max width to vertical panels", async () => {
    const shellWidth = 700;
    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell style={`inline-size: ${shellWidth}px; block-size: 400px; position: relative;`}>
        <calcite-shell-panel slot="panel-start">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Start content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
        <calcite-shell-panel
          display-mode="float-content"
          resizable
          slot="panel-end"
          style="--calcite-shell-panel-max-width: 100%;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-end");
    const { actionBarContainer, handle } = getShellPanelElements(panel);

    await dragPanelToMax({ component, handle, layout: "vertical", panel, shellSize: shellWidth });

    expect(Math.ceil(actionBarContainer.getBoundingClientRect().right)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().right),
    );
  });

  it("accounts for action bar height when applying max height to horizontal panels", async () => {
    const shellHeight = 700;
    const { component } = await mount<"calcite-shell">(
      <calcite-shell
        style={`inline-size: 700px; block-size: ${shellHeight}px; position: relative;`}
      >
        <calcite-shell-panel slot="panel-top">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Top content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
        <calcite-shell-panel
          resizable
          slot="panel-bottom"
          style="--calcite-shell-panel-max-height: 100%;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-bottom");
    const siblingPanel = getShellPanelBySlot("panel-top");
    const centerPanel = page
      .getBySelector("calcite-shell > calcite-panel:not([slot])")
      .element() as Panel["el"];
    const { actionBarContainer, content, handle } = getShellPanelElements(panel);

    await dragPanelToMax({
      component,
      handle,
      layout: "horizontal",
      panel,
      shellSize: shellHeight,
    });

    const occupiedHeight =
      actionBarContainer.getBoundingClientRect().height + content.getBoundingClientRect().height;
    const centerPanelComputedStyle = getComputedStyle(centerPanel);
    const centerPanelBorderHeight =
      parseFloat(centerPanelComputedStyle.borderBlockStartWidth) +
      parseFloat(centerPanelComputedStyle.borderBlockEndWidth);
    const totalOccupiedHeight =
      siblingPanel.getBoundingClientRect().height + occupiedHeight + centerPanelBorderHeight;

    expect(Math.ceil(occupiedHeight)).toBeLessThanOrEqual(shellHeight);
    expect(Math.ceil(totalOccupiedHeight)).toBeLessThanOrEqual(shellHeight);
  });

  it("accounts for action bar height and float-all spacing when applying max height to horizontal panels", async () => {
    const shellHeight = 700;
    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell
        style={`inline-size: 700px; block-size: ${shellHeight}px; position: relative;`}
      >
        <calcite-shell-panel slot="panel-top">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Top content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
        <calcite-shell-panel
          display-mode="float-all"
          resizable
          slot="panel-bottom"
          style="--calcite-shell-panel-max-height: 100%;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-bottom");
    const { actionBarContainer, handle } = getShellPanelElements(panel);

    await dragPanelToMax({
      component,
      handle,
      layout: "horizontal",
      panel,
      shellSize: shellHeight,
    });

    expect(Math.ceil(actionBarContainer.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().bottom),
    );
  });

  it("accounts for action bar height and float spacing when applying max height to horizontal panels", async () => {
    const shellHeight = 700;
    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell
        style={`inline-size: 700px; block-size: ${shellHeight}px; position: relative;`}
      >
        <calcite-shell-panel slot="panel-top">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Top content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
        <calcite-shell-panel
          display-mode="float-content"
          resizable
          slot="panel-bottom"
          style="--calcite-shell-panel-max-height: 100%;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-bottom");
    const { actionBarContainer, handle } = getShellPanelElements(panel);

    await dragPanelToMax({
      component,
      handle,
      layout: "horizontal",
      panel,
      shellSize: shellHeight,
    });

    expect(Math.ceil(actionBarContainer.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().bottom),
    );
  });

  it("keeps the resize handle within the shell when a dock panel is resized to its maximum block size", async () => {
    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell style="inline-size: 700px; block-size: 400px; position: relative;">
        <calcite-shell-panel resizable slot="panel-top">
          <calcite-panel>Top content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-top");
    const { handle } = getShellPanelElements(panel);

    await userEvent.keyboard("{Tab}{End}");
    await component.updateComplete;
    await panel.manager.component.updateComplete;

    expect(Math.ceil(handle.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().bottom),
    );
  });

  it("keeps the shell content and resize handle within the shell while a top dock panel is dragged past its maximum block size", async () => {
    const shellHeight = 400;
    const { el, component } = await mount<"calcite-shell">(
      <calcite-shell
        style={`inline-size: 700px; block-size: ${shellHeight}px; position: relative;`}
      >
        <calcite-shell-panel resizable slot="panel-top">
          <calcite-action-bar slot="action-bar">
            <calcite-action icon="save" text="Save" />
          </calcite-action-bar>
          <calcite-panel>Top content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>
          <div style="block-size: 1000px;">Main content</div>
        </calcite-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-top");
    const centerPanel = page
      .getBySelector("calcite-shell > calcite-panel:not([slot])")
      .element() as Panel["el"];
    const shellContent = page
      .elementLocator(el)
      .getBySelector(`:scope > .${SHELL_CSS.main} > .${SHELL_CSS.content}`)
      .element() as HTMLElement;
    const { handle } = getShellPanelElements(panel);
    const handleRect = handle.getBoundingClientRect();

    await userEvent.hover(handle);
    await commands.mouseDown();
    await commands.mouseMove(
      handleRect.left + handleRect.width / 2,
      handleRect.top + handleRect.height / 2 + shellHeight,
    );
    await component.updateComplete;

    expect(shellContent.scrollHeight).toBeLessThanOrEqual(shellContent.clientHeight);
    expect(Math.ceil(centerPanel.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().bottom),
    );

    await commands.mouseUp();
    await component.updateComplete;
    await panel.manager.component.updateComplete;

    expect(shellContent.scrollHeight).toBeLessThanOrEqual(shellContent.clientHeight);
    expect(Math.ceil(handle.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
      Math.ceil(el.getBoundingClientRect().bottom),
    );
  });

  it.for([
    { slot: "panel-start", sizeProp: "--calcite-shell-panel-width", dimension: "width", size: 300 },
    { slot: "panel-end", sizeProp: "--calcite-shell-panel-width", dimension: "width", size: 300 },
    { slot: "panel-top", sizeProp: "--calcite-shell-panel-height", dimension: "height", size: 200 },
    {
      slot: "panel-bottom",
      sizeProp: "--calcite-shell-panel-height",
      dimension: "height",
      size: 200,
    },
  ] as const)(
    "includes the resize handle gutter in the configured size of a resizable $slot panel",
    async ({ slot, sizeProp, dimension, size }) => {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 1000px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel resizable slot={slot} style={`${sizeProp}: ${size}px;`}>
            <calcite-panel>Panel content</calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const panel = getShellPanelBySlot(slot);

      await expect.poll(() => Math.round(panel.getBoundingClientRect()[dimension])).toBe(size);
    },
  );

  it.for(
    (["panel-start", "panel-end"] as const).flatMap((slot) =>
      (["start", "end", "top", "bottom"] as const).map((actionBarPosition) => ({
        slot,
        actionBarPosition,
      })),
    ),
  )(
    "keeps the $slot panel width when toggling resizable with $actionBarPosition action-bar-position",
    async ({ slot, actionBarPosition }) => {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 1000px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            actionBarPosition={actionBarPosition}
            slot={slot}
            style="--calcite-shell-panel-width: 300px;"
          >
            <calcite-action-bar slot="action-bar">
              <calcite-action icon="plus" text="Add" />
            </calcite-action-bar>
            <calcite-panel>Panel content</calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const panel = getShellPanelBySlot(slot);
      await panel.manager.component.updateComplete;
      const width = Math.round(panel.getBoundingClientRect().width);

      panel.resizable = true;

      await expect.element(page.getByRole("separator")).toBeInTheDocument();
      expect(Math.round(panel.getBoundingClientRect().width)).toBe(width);
    },
  );

  it("applies touch-action:none to the resize handle to enable resizing on mobile/touch devices", async () => {
    const { el } = await mount<"calcite-shell-panel">(
      <calcite-shell-panel resizable>
        <calcite-panel>Content</calcite-panel>
      </calcite-shell-panel>,
    );
    const handle = page
      .elementLocator(el)
      .getBySelector(`:scope > .${CSS.container} > .${CSS.resizeHandle}`)
      .element() as HTMLElement;

    expect(getComputedStyle(handle).touchAction).toBe("none");
  });

  const contentResizeHandleSelector = `:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content} > .${CSS.resizeHandle}`;

  it.for([
    {
      displayMode: "dock",
      handleSelector: `:scope > .${CSS.container} > .${CSS.resizeHandle}`,
    },
    {
      displayMode: "overlay",
      handleSelector: contentResizeHandleSelector,
    },
    {
      displayMode: "float-content",
      handleSelector: contentResizeHandleSelector,
    },
  ] as const)(
    "renders the resize handle in the expected parent for $displayMode display mode",
    async ({ displayMode, handleSelector }) => {
      const { el } = await mount<"calcite-shell-panel">(
        <calcite-shell-panel display-mode={displayMode} resizable>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>,
      );

      expect(page.elementLocator(el).getBySelector(handleSelector).element()).toBeDefined();
    },
  );

  it("resizes an overlay panel with its nested resize handle", async () => {
    await mount<"calcite-shell">(
      <calcite-shell style="inline-size: 700px; block-size: 400px; position: relative;">
        <calcite-shell-panel display-mode="overlay" resizable slot="panel-start">
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-start");
    const panelLocator = page.elementLocator(panel);
    const content = panelLocator
      .getBySelector(`:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`)
      .element() as HTMLElement;
    const handle = panelLocator.getBySelector(contentResizeHandleSelector).element() as HTMLElement;
    const widthBefore = content.getBoundingClientRect().width;

    handle.focus();
    await userEvent.keyboard("{ArrowRight}");
    await panel.manager.component.updateComplete;

    expect(content.getBoundingClientRect().width).toBeGreaterThan(widthBefore);
  });

  describe("horizontal height constraints without an action bar position", () => {
    const maxHeight = 200;

    async function mountTallBottomPanel(
      displayMode: ShellPanel["displayMode"],
      resizable = false,
    ): Promise<{ content: HTMLElement; panel: ShellPanel["el"] }> {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 700px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            display-mode={displayMode}
            resizable={resizable}
            slot="panel-bottom"
            style={`--calcite-shell-panel-max-height: ${maxHeight}px;`}
          >
            <calcite-panel>
              <div style="block-size: 1000px;">Tall content</div>
            </calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const panel = getShellPanelBySlot("panel-bottom");
      const content = page
        .elementLocator(panel)
        .getBySelector(`:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`)
        .element() as HTMLElement;

      return { content, panel };
    }

    it.for(["dock", "overlay"] as const)(
      "limits $0 content to the max height",
      async (displayMode) => {
        const { content } = await mountTallBottomPanel(displayMode);

        await expect.poll(() => content.getBoundingClientRect().height).toBe(maxHeight);
      },
    );

    it("does not reserve in-flow space for overlay content", async () => {
      const { panel } = await mountTallBottomPanel("overlay");

      await expect.poll(() => panel.getBoundingClientRect().height).toBe(0);
    });

    it("reports overlay resize handle values within the max height", async () => {
      await mountTallBottomPanel("overlay", true);
      const handle = page.getByRole("separator");

      await expect.element(handle).toHaveAttribute("aria-valuemax", `${maxHeight}`);
      await expect.element(handle).toHaveAttribute("aria-valuenow", `${maxHeight}`);
    });
  });

  it.for([
    { height: "s", minHeight: 160 },
    { height: "m", minHeight: 240 },
    { height: "l", minHeight: 320 },
  ] as const)(
    "applies the $height float-all minimum height to horizontal content",
    async ({ height, minHeight }) => {
      await page.viewport(1000, 800);
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 1000px; block-size: 600px; position: relative;">
          <calcite-shell-panel
            display-mode="float-all"
            height={height}
            layout="horizontal"
            slot="panel-top"
          >
            <calcite-panel heading="Example" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const content = page
        .elementLocator(getShellPanelBySlot("panel-top"))
        .getBySelector(`:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`)
        .element();

      await expect.poll(() => Math.round(content.getBoundingClientRect().height)).toBe(minHeight);
    },
  );

  it.for([
    { slot: "panel-top", actionBarPosition: "start" },
    { slot: "panel-top", actionBarPosition: "end" },
    { slot: "panel-bottom", actionBarPosition: "start" },
    { slot: "panel-bottom", actionBarPosition: "end" },
  ] as const)(
    "scrolls the $actionBarPosition action bar when $slot is resized below the action bar height",
    async ({ slot, actionBarPosition }) => {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 700px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            actionBarPosition={actionBarPosition}
            resizable
            slot={slot}
            style="--calcite-shell-panel-max-height: 500px;"
          >
            <calcite-action-bar slot="action-bar">
              <calcite-action-group>
                {["Add", "Save", "Layers", "Share", "Print", "Comment", "Notify", "Edit"].map(
                  (text) => (
                    <calcite-action icon="plus" text={text} />
                  ),
                )}
              </calcite-action-group>
            </calcite-action-bar>
            <calcite-panel>Panel content</calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const panel = getShellPanelBySlot(slot);
      const { actionBarContainer, content } = getShellPanelElements(panel);
      const handle = page.getByRole("separator");

      await handle.click();
      await userEvent.keyboard("{Home}");

      await expect
        .poll(() => actionBarContainer.clientHeight)
        .toBe(Math.round(content.getBoundingClientRect().height));
      expect(actionBarContainer.scrollHeight).toBeGreaterThan(actionBarContainer.clientHeight);
    },
  );

  it.for([
    { key: "{Home}", boundProp: "--calcite-shell-panel-min-height", bound: 200 },
    { key: "{End}", boundProp: "--calcite-shell-panel-max-height", bound: 400 },
  ] as const)(
    "applies $boundProp to the whole panel, including a stacked action bar, when pressing $key",
    async ({ key, boundProp, bound }) => {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 700px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            actionBarPosition="top"
            resizable
            slot="panel-top"
            style={`${boundProp}: ${bound}px;`}
          >
            <calcite-action-bar slot="action-bar">
              <calcite-action icon="plus" text="Add" />
            </calcite-action-bar>
            <calcite-panel>Panel content</calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const panel = getShellPanelBySlot("panel-top");
      const { content } = getShellPanelElements(panel);
      const handle = page.getByRole("separator");

      await handle.click();
      await userEvent.keyboard(key);

      await expect.poll(() => Math.round(panel.getBoundingClientRect().height)).toBe(bound);
      await expect
        .element(handle)
        .toHaveAttribute("aria-valuenow", `${Math.round(content.getBoundingClientRect().height)}`);
    },
  );

  describe("resizing horizontal panels with a side action bar", () => {
    const minHeight = 100;
    const maxHeight = 500;
    const sideActionBarCases = [
      { slot: "panel-top", actionBarPosition: "start" },
      { slot: "panel-top", actionBarPosition: "end" },
      { slot: "panel-bottom", actionBarPosition: "start" },
      { slot: "panel-bottom", actionBarPosition: "end" },
    ] as const;

    async function mountSideActionBarPanel(
      slot: "panel-top" | "panel-bottom",
      actionBarPosition: "start" | "end",
    ): Promise<{ handle: HTMLElement; panel: ShellPanel["el"] }> {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 700px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            actionBarPosition={actionBarPosition}
            resizable
            slot={slot}
            style={`--calcite-shell-panel-min-height: ${minHeight}px; --calcite-shell-panel-max-height: ${maxHeight}px;`}
          >
            <calcite-action-bar slot="action-bar">
              <calcite-action icon="plus" text="Add" />
            </calcite-action-bar>
            <calcite-panel>Panel content</calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const panel = getShellPanelBySlot(slot);
      const { handle } = getShellPanelElements(panel);

      await expect.poll(() => Math.round(panel.getBoundingClientRect().height)).toBe(minHeight);

      return { handle, panel };
    }

    function expectHandleOnResizeEdge(
      slot: "panel-top" | "panel-bottom",
      panel: ShellPanel["el"],
      handle: HTMLElement,
    ): void {
      const panelRect = panel.getBoundingClientRect();
      const handleRect = handle.getBoundingClientRect();
      const resizeEdge = slot === "panel-top" ? panelRect.bottom : panelRect.top;

      expect(handleRect.top).toBeLessThanOrEqual(resizeEdge);
      expect(handleRect.bottom).toBeGreaterThanOrEqual(resizeEdge);
    }

    it.for(sideActionBarCases)(
      "drags $slot with $actionBarPosition action-bar-position",
      async ({ slot, actionBarPosition }) => {
        const dragDistance = 100;
        const { handle, panel } = await mountSideActionBarPanel(slot, actionBarPosition);
        const handleRect = handle.getBoundingClientRect();

        await userEvent.hover(handle);
        await commands.mouseDown();
        await commands.mouseMove(
          handleRect.left + handleRect.width / 2,
          handleRect.top +
            handleRect.height / 2 +
            (slot === "panel-top" ? dragDistance : -dragDistance),
        );
        await commands.mouseUp();

        await expect
          .poll(() => Math.round(panel.getBoundingClientRect().height))
          .toBe(minHeight + dragDistance);
        expectHandleOnResizeEdge(slot, panel, handle);
      },
    );

    it.for(sideActionBarCases)(
      "keyboard-resizes $slot with $actionBarPosition action-bar-position",
      async ({ slot, actionBarPosition }) => {
        const { handle, panel } = await mountSideActionBarPanel(slot, actionBarPosition);

        await page.elementLocator(handle).click();
        await userEvent.keyboard("{End}");

        await expect.poll(() => Math.round(panel.getBoundingClientRect().height)).toBe(maxHeight);
        expectHandleOnResizeEdge(slot, panel, handle);

        await userEvent.keyboard("{Home}");

        await expect.poll(() => Math.round(panel.getBoundingClientRect().height)).toBe(minHeight);
        expectHandleOnResizeEdge(slot, panel, handle);
      },
    );
  });

  it.for(["panel-start", "panel-bottom"] as const)(
    "does not clip $0 overlay content",
    async (slot) => {
      await page.viewport(1000, 800);
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 1000px; block-size: 800px; position: relative;">
          <calcite-panel heading="Main">Main content</calcite-panel>
          <calcite-shell-panel display-mode="overlay" slot={slot}>
            <calcite-panel heading="Overlay" id="overlay-panel">
              Overlay content
            </calcite-panel>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const content = page
        .elementLocator(getShellPanelBySlot(slot))
        .getBySelector(`:scope > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`)
        .element();

      await expect
        .poll(() => {
          const { left, top, width, height } = content.getBoundingClientRect();

          return document.elementFromPoint(left + width / 2, top + height / 2)?.id;
        })
        .toBe("overlay-panel");
    },
  );

  it("does not render a container-level resize handle for overlay display mode", async () => {
    await mount<"calcite-shell">(
      <calcite-shell style="inline-size: 700px; block-size: 400px; position: relative;">
        <calcite-shell-panel display-mode="overlay" resizable slot="panel-start">
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
        <calcite-panel>Main content</calcite-panel>
      </calcite-shell>,
    );
    const panelLocator = page.elementLocator(getShellPanelBySlot("panel-start"));

    expect(panelLocator.getBySelector(contentResizeHandleSelector).element()).toBeDefined();
    expect(
      panelLocator.getBySelector(`:scope > .${CSS.container} > .${CSS.resizeHandle}`).query(),
    ).toBeNull();
  });

  it("does not render the resize handle when collapsed", async () => {
    const { el } = await mount<"calcite-shell-panel">(
      <calcite-shell-panel collapsed resizable>
        <calcite-panel>Content</calcite-panel>
      </calcite-shell-panel>,
    );

    expect(el.shadowRoot.querySelector(`.${CSS.resizeHandle}`)).toBeNull();
  });

  it("allows resizing a top action bar panel down to its configured minimum width", async () => {
    const { component } = await mount<"calcite-shell">(
      <calcite-shell style="inline-size: 700px; block-size: 400px; position: relative;">
        <calcite-shell-panel
          action-bar-position="top"
          resizable
          slot="panel-start"
          style="--calcite-shell-panel-min-width: 200px; --calcite-shell-panel-width: 320px;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action-group>
              <calcite-action icon="save" text="Save" />
              <calcite-action icon="layers" text="Layers" />
            </calcite-action-group>
          </calcite-action-bar>
          <calcite-panel>Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-start");
    const { handle } = getShellPanelElements(panel);
    const handleRect = handle.getBoundingClientRect();

    await userEvent.hover(handle);
    await commands.mouseDown();
    await commands.mouseMove(handleRect.left - 200, handleRect.top + handleRect.height / 2);
    await commands.mouseUp();
    await component.updateComplete;

    expect(Math.round(panel.getBoundingClientRect().width)).toBe(200);
  });

  it("resizes the whole panel down to the configured minimum with a wide top action bar and no explicit width override", async () => {
    const { component } = await mount<"calcite-shell">(
      <calcite-shell style="inline-size: 1200px; block-size: 400px; position: relative;">
        <calcite-shell-panel
          action-bar-position="top"
          resizable
          slot="panel-start"
          style="--calcite-shell-panel-min-width: 200px; --calcite-shell-panel-max-width: 900px;"
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action-group>
              <calcite-action icon="gear" text="Test default slot" textEnabled />
            </calcite-action-group>
            <calcite-action-group>
              <calcite-action icon="gear" text="Test start slot" textEnabled />
            </calcite-action-group>
            <calcite-action-group>
              <calcite-action icon="gear" text="Test end slot" textEnabled />
            </calcite-action-group>
          </calcite-action-bar>
          <calcite-panel heading="Layers">Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-start");
    const { content, actionBarContainer, handle } = getShellPanelElements(panel);

    await userEvent.hover(handle);
    await commands.mouseDown();
    await commands.mouseMove(0, 0);
    await commands.mouseUp();
    await component.updateComplete;

    expect(Math.round(panel.getBoundingClientRect().width)).toBe(200);
    expect(actionBarContainer.getBoundingClientRect().width).toBeLessThanOrEqual(
      content.getBoundingClientRect().width,
    );
  });

  it("does not subtract the stacked action bar width when resizing to the maximum width", async () => {
    const maxWidth = 900;
    const { component } = await mount<"calcite-shell">(
      <calcite-shell style="inline-size: 1200px; block-size: 400px; position: relative;">
        <calcite-shell-panel
          action-bar-position="top"
          resizable
          slot="panel-start"
          style={`--calcite-shell-panel-max-width: ${maxWidth}px; --calcite-shell-panel-width: 320px;`}
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action-group>
              <calcite-action icon="gear" text="Test default slot" textEnabled />
            </calcite-action-group>
            <calcite-action-group>
              <calcite-action icon="gear" text="Test start slot" textEnabled />
            </calcite-action-group>
            <calcite-action-group>
              <calcite-action icon="gear" text="Test end slot" textEnabled />
            </calcite-action-group>
          </calcite-action-bar>
          <calcite-panel heading="Layers">Content</calcite-panel>
        </calcite-shell-panel>
      </calcite-shell>,
    );
    const panel = getShellPanelBySlot("panel-start");
    const { handle } = getShellPanelElements(panel);
    const handleRect = handle.getBoundingClientRect();

    await userEvent.hover(handle);
    await commands.mouseDown();
    await commands.mouseMove(handleRect.left + maxWidth, handleRect.top + handleRect.height / 2);
    await commands.mouseUp();
    await component.updateComplete;
    await panel.manager.component.updateComplete;

    expect(Math.round(panel.getBoundingClientRect().width)).toBe(maxWidth);
  });

  testCases.forEach(({ dir, changeAfterMount, slot, position }) => {
    const layout = layoutFromPanelSlot(slot);
    const { keyboardKey, mouseDelta } = getUserInteraction({ dir, slot });

    const testLabel = `${layout} panel [dir=${dir}, changeAfterMount=${changeAfterMount ?? "none"}, slot=${slot}, position=${position}]`;

    it(`default size → token resize → KEYBOARD resize → method resize → clear method override (${testLabel})`, async () => {
      const {
        axis,
        panel,
        content,
        shell,
        computedSizeProp,
        sizeCssProp,
        afterConnectContentRect,
        baselineContentSize,
        overrideSize,
      } = await setUpShellPanel({
        dir,
        changeAfterMount,
        slot,
        position,
      });

      panel.style.setProperty(sizeCssProp, `${baselineContentSize}px`);
      await shell.manager.component.updateComplete;

      expect(getComputedStyle(content)).toHaveProperty(
        computedSizeProp,
        `${baselineContentSize}px`,
      );

      await userEvent.keyboard(`{Tab}${keyboardKey}`);
      const afterUserResize = parseFloat(getComputedStyle(content)[computedSizeProp]);
      expect(afterUserResize).toBeGreaterThan(baselineContentSize);

      if (changeAfterMount === "slot") {
        await assertLayoutChangeResetsSize({
          shell,
          content,
          afterConnectContentRect,
          panel,
          slot,
        });
      }

      await assertMethodOverride({
        axis,
        baselineContentSize,
        shell,
        content,
        overrideSize,
        panel,
        computedSizeProp,
      });
    });

    it(`default size → token resize → MOUSE resize → method resize → clear method override (${testLabel})`, async () => {
      const {
        axis,
        panel,
        content,
        handle,
        shell,
        computedSizeProp,
        sizeCssProp,
        afterConnectContentRect,
        baselineContentSize,
        overrideSize,
      } = await setUpShellPanel({
        dir,
        changeAfterMount,
        slot,
        position,
      });

      panel.style.setProperty(sizeCssProp, `${baselineContentSize}px`);
      await shell.manager.component.updateComplete;
      expect(getComputedStyle(content)[computedSizeProp]).toBe(`${baselineContentSize}px`);

      const handleRect = handle.getBoundingClientRect();
      const startX = handleRect.left + handleRect.width / 2 + mouseDelta.dx;
      const startY = handleRect.top + handleRect.height / 2 + mouseDelta.dy;

      await userEvent.hover(handle);
      await commands.mouseDown();
      await commands.mouseMove(startX, startY);
      await commands.mouseUp();

      const afterUserResize = parseFloat(getComputedStyle(content)[computedSizeProp]);
      expect(afterUserResize).toBeGreaterThan(baselineContentSize);

      if (changeAfterMount === "slot") {
        await assertLayoutChangeResetsSize({
          shell,
          content,
          afterConnectContentRect,
          panel,
          slot,
        });
      }

      await assertMethodOverride({
        axis,
        baselineContentSize,
        shell,
        content,
        overrideSize,
        panel,
        computedSizeProp,
      });
    });
  });
});

describe("themed", () => {
  describe("default", () => {
    themed(
      () => mount(<calcite-shell-panel display-mode="float-all" resizable slot="panel-start" />),
      {
        "--calcite-shell-panel-corner-radius": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderRadius",
        },
        "--calcite-shell-panel-shadow": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "boxShadow",
        },
        "--calcite-shell-panel-border-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderInlineStartColor",
        },
        "--calcite-shell-panel-background-color": {
          shadowSelector: `.${CSS.content}`,
          targetProp: "backgroundColor",
        },
        "--calcite-shell-panel-text-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "color",
        },
        "--calcite-shell-panel-resize-background-color": {
          shadowSelector: `.${CSS.resizeHandleBar}`,
          targetProp: "backgroundColor",
        },
        "--calcite-shell-panel-resize-icon-color": {
          shadowSelector: `.${CSS.resizeHandleBar}`,
          targetProp: "color",
        },
      },
    );
  });

  describe("border configurations", () => {
    themed(
      () =>
        mount(<calcite-shell-panel display-mode="float-all" position="end" slot="panel-start" />),
      {
        "--calcite-shell-panel-border-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderInlineEndColor",
        },
      },
    );
    themed(
      () =>
        mount(
          <calcite-shell-panel display-mode="float-all" layout="horizontal" slot="panel-top" />,
        ),
      {
        "--calcite-shell-panel-border-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderInlineColor",
        },
      },
    );
    themed(() => mount(<calcite-shell-panel display-mode="float-all" slot="panel-top" />), {
      "--calcite-shell-panel-border-color": {
        shadowSelector: `.${CSS.container}`,
        targetProp: "borderInlineStartColor",
      },
    });
    themed(
      () =>
        mount(
          <calcite-shell-panel
            display-mode="float-all"
            layout="horizontal"
            position="end"
            slot="panel-bottom"
          />,
        ),
      {
        "--calcite-shell-panel-border-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderInlineColor",
        },
      },
    );
    themed(
      () =>
        mount(
          <calcite-shell-panel display-mode="float-all" layout="vertical" slot="panel-bottom" />,
        ),
      {
        "--calcite-shell-panel-border-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderInlineStartColor",
        },
      },
    );
  });

  describe("height", () => {
    themed(() => mount(<calcite-shell-panel layout="horizontal" />), {
      "--calcite-shell-panel-height": {
        shadowSelector: `.${CSS.content}`,
        targetProp: "blockSize",
      },
      "--calcite-shell-panel-min-height": {
        shadowSelector: `.${CSS.content}`,
        targetProp: "minBlockSize",
      },
      "--calcite-shell-panel-max-height": {
        shadowSelector: `.${CSS.content}`,
        targetProp: "maxBlockSize",
      },
    });

    describe("with action bar position", () => {
      themed(() => mount(<calcite-shell-panel actionBarPosition="top" layout="horizontal" />), {
        "--calcite-shell-panel-min-height": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "minBlockSize",
        },
        "--calcite-shell-panel-max-height": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "maxBlockSize",
        },
      });
    });
  });

  describe("width", () => {
    themed(() => mount(<calcite-shell-panel layout="vertical" />), {
      "--calcite-shell-panel-width": {
        shadowSelector: `.${CSS.content}`,
        targetProp: "inlineSize",
      },
      "--calcite-shell-panel-max-width": {
        shadowSelector: `.${CSS.content}`,
        targetProp: "maxInlineSize",
      },
      "--calcite-shell-panel-min-width": {
        shadowSelector: `.${CSS.content}`,
        targetProp: "minInlineSize",
      },
    });
  });
});
