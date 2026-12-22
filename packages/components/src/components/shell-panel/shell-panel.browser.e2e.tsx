import { Fragment, h, JsxNode, LitElement } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { camelToKebab as propToAttr } from "@arcgis/toolkit/string";
import { assert, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { CSS as interactiveCSS } from "../../controllers/useInteractive";
import { commands } from "../../tests/utils/commands";
import { resizeStep } from "../../utils/resources";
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
import { waitForEvent } from "../../tests/common/utils";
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

class ShellPanelShadowRoot extends LitElement {
  static tagName = "shell-panel-shadow-root";

  override render(): JsxNode {
    return <calcite-shell-panel focusTrapDisabled heading="Tools" resizable />;
  }
}

mockConsole();

describe("accessible", () => {
  accessible(async () => {
    const renderResult = await mount(
      <calcite-shell-panel heading="Tools" position="start" slot="panel-start">
        <calcite-action-bar overflowMode="none" slot="action-bar">
          <calcite-action-group>
            <calcite-action icon="plus" text="Add" />
            <calcite-action icon="save" text="Save" />
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-group>
        </calcite-action-bar>
        <p>Primary Content</p>
      </calcite-shell-panel>,
    );

    await vi.waitFor(() => page.getByRole("button", { name: "Close", exact: true }).element());

    return renderResult;
  });

  describe("with a slotted heading", () => {
    accessible(() =>
      mount(
        <calcite-shell-panel>
          <span slot="heading">Slotted tools</span>
        </calcite-shell-panel>,
      ),
    );
  });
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
        propertyName: "collapseDisabled",
        defaultValue: false,
      },
      {
        propertyName: "disabled",
        defaultValue: false,
      },
      {
        propertyName: "focusTrapDisabled",
        defaultValue: false,
      },
      {
        propertyName: "focusTrapOptions",
        defaultValue: undefined,
      },
      {
        propertyName: "menuFlipPlacements",
        defaultValue: undefined,
      },
      {
        propertyName: "menuPlacement",
        defaultValue: "bottom-end",
      },
      {
        propertyName: "topLayerDisabled",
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
        propertyName: "disabled",
        value: true,
      },
      {
        propertyName: "focusTrapDisabled",
        value: true,
      },
      {
        propertyName: "menuPlacement",
        value: "top-start",
      },
      {
        propertyName: "topLayerDisabled",
        value: true,
      },
      {
        propertyName: "collapsed",
        value: true,
      },
      {
        propertyName: "collapseDisabled",
        value: true,
      },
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
  const actionBarSlots = [
    "action-bar",
    "action-bar-start",
    "action-bar-end",
    "action-bar-top",
    "action-bar-bottom",
  ] as const;
  const cases = [
    ...actionBarSlots.map((actionBarSlot) => ({
      actionBarSlot,
      expectedIcon: "chevrons-right",
      slot: "panel-start",
    })),
    ...actionBarSlots.map((actionBarSlot) => ({
      actionBarSlot,
      expectedIcon: "chevrons-left",
      slot: "panel-end",
    })),
    ...actionBarSlots.map((actionBarSlot) => ({
      actionBarSlot,
      expectedIcon: actionBarSlot === "action-bar-end" ? "chevrons-left" : "chevrons-right",
      slot: "panel-top",
    })),
    ...actionBarSlots.map((actionBarSlot) => ({
      actionBarSlot,
      expectedIcon: actionBarSlot === "action-bar-end" ? "chevrons-left" : "chevrons-right",
      slot: "panel-bottom",
    })),
  ] as const;

  it.each(cases)(
    "uses $expectedIcon for $slot with $actionBarSlot slot",
    async ({ actionBarSlot, expectedIcon, slot }) => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel slot={slot}>
            <calcite-action-bar slot={actionBarSlot} />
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

  it.for([{ actionBarSlot: "action-bar" }, { actionBarSlot: "action-bar-top" }] as const)(
    "updates the action bar position when the panel moves to panel-end with $actionBarSlot slot",
    async ({ actionBarSlot }) => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel slot="panel-start">
            <calcite-action-bar slot={actionBarSlot} />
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

  it.for([
    { slot: "panel-start", actionBarSlot: "action-bar-start", borderSide: "borderInlineEndWidth" },
    { slot: "panel-end", actionBarSlot: "action-bar-end", borderSide: "borderInlineStartWidth" },
  ] as const)(
    "draws the content-facing border on the action bar in the $actionBarSlot slot",
    async ({ slot, actionBarSlot, borderSide }) => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel slot={slot}>
            <calcite-action-bar slot={actionBarSlot} />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const actionBar = getByCssElement<ActionBar["el"]>(
        el,
        ":scope > calcite-shell-panel > calcite-action-bar",
      );

      await expect.poll(() => getComputedStyle(actionBar)[borderSide]).toBe("1px");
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
      { slot: "panel-bottom", actionBarSlot: "action-bar-start", layout: "horizontal" },
      { slot: "panel-start", actionBarSlot: "action-bar-top", layout: "grid" },
    ] as const)(
      "keeps a $layout layout set on the action bar in $slot with $actionBarSlot slot",
      async ({ slot, actionBarSlot, layout }) => {
        const { el } = await mount(
          <calcite-shell>
            <calcite-shell-panel slot={slot}>
              <calcite-action-bar layout={layout} slot={actionBarSlot} />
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
        actionBarSlot: "action-bar-top",
        layout: undefined,
        layoutLabel: "default",
        expectedLayout: "horizontal",
      },
      {
        slot: "panel-start",
        actionBarSlot: "action-bar-top",
        layout: "vertical",
        layoutLabel: "vertical",
        expectedLayout: "horizontal",
      },
      {
        slot: "panel-bottom",
        actionBarSlot: "action-bar-start",
        layout: undefined,
        layoutLabel: "default",
        expectedLayout: "vertical",
      },
    ] as const)(
      "derives $expectedLayout from $actionBarSlot for a $layoutLabel action bar layout in $slot",
      async ({ slot, actionBarSlot, layout, expectedLayout }) => {
        const { el } = await mount(
          <calcite-shell>
            <calcite-shell-panel slot={slot}>
              <calcite-action-bar layout={layout} slot={actionBarSlot} />
            </calcite-shell-panel>
          </calcite-shell>,
        );

        await expect
          .element(page.elementLocator(getActionBar(el)))
          .toHaveAttribute("layout", expectedLayout);
      },
    );

    it("updates a derived layout when the action bar slot changes", async () => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel slot="panel-start">
            <calcite-action-bar slot="action-bar-top" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const actionBarEl = getActionBar(el);
      const actionBar = page.elementLocator(actionBarEl);

      await expect.element(actionBar).toHaveAttribute("layout", "horizontal");

      actionBarEl.slot = "action-bar-start";

      await expect.element(actionBar).toHaveAttribute("layout", "vertical");
    });

    it("keeps a layout set on the action bar after it is slotted when the action bar slot changes", async () => {
      const { el } = await mount(
        <calcite-shell>
          <calcite-shell-panel slot="panel-start">
            <calcite-action-bar slot="action-bar-top" />
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const actionBarEl = getActionBar(el);
      const actionBar = page.elementLocator(actionBarEl);

      await expect.element(actionBar).toHaveAttribute("layout", "horizontal");

      actionBarEl.layout = "grid";
      actionBarEl.slot = "action-bar-start";

      await expect.element(actionBar).toHaveAttribute("layout", "grid");
    });
  });

  it("uses the slotted action bar height for its internal height", async () => {
    const { el } = await mount(
      <calcite-shell>
        <calcite-shell-panel slot="panel-start">
          <calcite-action-bar slot="action-bar-top" style="height: 72px" />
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
          <calcite-shell-panel slot={slot}>
            <calcite-action-bar slot="action-bar-bottom" />
            <p>Content</p>
          </calcite-shell-panel>
          <calcite-shell-panel slot={otherSlot}>
            <calcite-action-bar slot="action-bar-top" />
            <p>Other content</p>
          </calcite-shell-panel>
        </calcite-shell>,
      );
      const shellPanel = getByCssElement<ShellPanel["el"]>(
        el,
        `:scope > calcite-shell-panel[slot="${slot}"]`,
      );
      const actionBar = getByCssElement<ActionBar["el"]>(shellPanel, ":scope > calcite-action-bar");
      const shellMain = page.elementLocator(el).getBySelector(`:scope > .${SHELL_CSS.main}`);

      await expect.element(shellMain).toHaveClass(className, otherClassName);

      actionBar.slot = "action-bar";
      await expect.element(shellMain).not.toHaveClass(className);
      await expect.element(shellMain).toHaveClass(otherClassName);

      actionBar.slot = "action-bar-top";
      await expect.element(shellMain).toHaveClass(className);

      shellPanel.slot = "panel-start";
      await expect.element(shellMain).not.toHaveClass(className);
      await expect.element(shellMain).toHaveClass(otherClassName);
    },
  );
});

describe("renders", () => {
  renders(() => mount(<calcite-shell-panel>content</calcite-shell-panel>), {
    display: "flex",
  });
});

describe("focus trapping", () => {
  it("releases sibling traps after an outside click", async () => {
    await mount(
      <calcite-shell>
        <calcite-shell-panel heading="Start" slot="panel-start">
          <button type="button">Start content</button>
        </calcite-shell-panel>
        <calcite-shell-panel heading="End" position="end" slot="panel-end">
          <button type="button">End content</button>
        </calcite-shell-panel>
        <div slot="header">
          <button type="button">Outside</button>
          <button type="button">Next outside</button>
        </div>
      </calcite-shell>,
    );

    const outside = page.getByRole("button", { name: "Outside", exact: true });
    await outside.click();
    await expect.element(outside).toHaveFocus();
    await userEvent.tab();
    await expect.element(page.getByRole("button", { name: "Next outside" })).toHaveFocus();
  });

  it.each(["standalone", "separate Shells"])(
    "releases traps after an outside click across %s",
    async (placement) => {
      const wrap = (panel: JsxNode): JsxNode =>
        placement === "standalone" ? (
          panel
        ) : (
          <calcite-shell style="position: relative; block-size: 200px">{panel}</calcite-shell>
        );

      await mount(
        <>
          {wrap(
            <calcite-shell-panel collapsed heading="Start" slot="panel-start">
              <button type="button">Start content</button>
            </calcite-shell-panel>,
          )}
          {wrap(
            <calcite-shell-panel collapsed heading="End" slot="panel-end">
              <button type="button">End content</button>
            </calcite-shell-panel>,
          )}
          <button type="button">Outside</button>
          <button type="button">Next outside</button>
        </>,
      );
      const [start, end] = document.querySelectorAll("calcite-shell-panel");

      start.collapsed = false;
      await expect.element(start).toHaveFocus();
      end.collapsed = false;
      await expect.element(end).toHaveFocus();

      const outside = page.getByRole("button", { name: "Outside", exact: true });
      await outside.click();
      await expect.element(outside).toHaveFocus();
      await userEvent.tab();
      await expect.element(page.getByRole("button", { name: "Next outside" })).toHaveFocus();
      await userEvent.tab({ shift: true });
      await expect.element(outside).toHaveFocus();
    },
  );

  it.each(["method", "method before expansion", "options"] as const)(
    "preserves a sibling trap when clicking its extra container configured via %s",
    async (configuration) => {
      const { el } = await mount<Shell>(
        <calcite-shell>
          <calcite-shell-panel
            collapsed
            focusTrapOptions={
              configuration === "options" ? { extraContainers: "#extra-container" } : undefined
            }
            heading="Start"
            slot="panel-start"
          >
            <button type="button">Start content</button>
          </calcite-shell-panel>
          <calcite-shell-panel collapsed heading="End" position="end" slot="panel-end">
            <button type="button">End content</button>
          </calcite-shell-panel>
          <div slot="header">
            <div id="extra-container">
              <calcite-button>Extra content</calcite-button>
            </div>
            <button type="button">Outside</button>
            <button type="button">Next outside</button>
          </div>
        </calcite-shell>,
      );
      const [start, end] = el.querySelectorAll("calcite-shell-panel");
      const extraContent = page.getByRole("button", { name: "Extra content" });
      const extraButton = page.getBySelector("calcite-button");

      if (configuration === "method before expansion") {
        await start.updateFocusTrapElements([page.getBySelector("#extra-container").element()]);
      }
      start.collapsed = false;
      await expect.element(start).toHaveFocus();
      if (configuration === "method") {
        await start.updateFocusTrapElements([page.getBySelector("#extra-container").element()]);
      }
      end.collapsed = false;
      await expect.element(end).toHaveFocus();

      await extraContent.click();
      await expect.element(extraButton).toHaveFocus();
      await userEvent.tab();
      await expect.element(start).toHaveFocus();
      await userEvent.tab({ shift: true });
      await expect.element(extraButton).toHaveFocus();

      await page.getByRole("button", { name: "Outside", exact: true }).click();
      await userEvent.tab();
      await expect.element(page.getByRole("button", { name: "Next outside" })).toHaveFocus();
    },
  );

  it("preserves nested modal trapping with sibling Shell Panels", async () => {
    await mount(
      <calcite-shell>
        <calcite-shell-panel heading="Start" slot="panel-start">
          <calcite-dialog heading="Nested dialog" modal>
            <button type="button">Dialog content</button>
          </calcite-dialog>
          <button type="button">Start content</button>
        </calcite-shell-panel>
        <calcite-shell-panel heading="End" position="end" slot="panel-end">
          <button type="button">End content</button>
        </calcite-shell-panel>
      </calcite-shell>,
    );

    const dialog = page.getBySelector("calcite-dialog");
    const dialogElement = dialog.element() as HTMLElement & { open: boolean };
    const dialogContent = dialog.getByRole("button", { name: "Dialog content" });

    dialogElement.open = true;
    await expect.element(dialog).toHaveFocus();
    await userEvent.tab();
    await expect.element(dialogContent).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect.element(dialog).toHaveFocus();
  });

  describe("visibility", () => {
    it("allows Tab navigation between outside controls when initially hidden", async () => {
      await mount(
        <>
          <button type="button">Before panel</button>
          <div hidden>
            <calcite-shell-panel heading="Tools">
              <button type="button">Panel content</button>
            </calcite-shell-panel>
          </div>
          <button type="button">After panel</button>
        </>,
      );

      const before = page.getByRole("button", { name: "Before panel" });
      const after = page.getByRole("button", { name: "After panel" });

      await userEvent.tab();
      await expect.element(before).toHaveFocus();
      await userEvent.tab();
      await expect.element(after).toHaveFocus();
      await userEvent.tab({ shift: true });
      await expect.element(before).toHaveFocus();
    });

    it("allows Tab navigation between outside controls when inside a closed Dialog", async () => {
      await mount(
        <>
          <button type="button">Before dialog</button>
          <calcite-dialog heading="Dialog">
            <calcite-shell-panel heading="Tools">
              <button type="button">Panel content</button>
            </calcite-shell-panel>
          </calcite-dialog>
          <button type="button">After dialog</button>
        </>,
      );

      const before = page.getByRole("button", { name: "Before dialog" });
      const after = page.getByRole("button", { name: "After dialog" });

      await userEvent.tab();
      await expect.element(before).toHaveFocus();
      await userEvent.tab();
      await expect.element(after).toHaveFocus();
      await userEvent.tab({ shift: true });
      await expect.element(before).toHaveFocus();
    });

    it.each(["hidden", "visibility", "inert"] as const)(
      "activates and deactivates trapping as an ancestor changes %s",
      async (mode) => {
        await mount(
          <>
            <button type="button">Before panel</button>
            <div
              hidden={mode === "hidden"}
              id="panel-wrapper"
              inert={mode === "inert"}
              style={mode === "visibility" ? "visibility: hidden" : ""}
            >
              <calcite-shell-panel heading="Tools">
                <button type="button">Panel content</button>
              </calcite-shell-panel>
            </div>
            <button type="button">After panel</button>
          </>,
        );

        const before = page.getByRole("button", { name: "Before panel" });
        const after = page.getByRole("button", { name: "After panel" });
        const shellPanel = page.getBySelector("calcite-shell-panel");
        const wrapper = page.getBySelector("#panel-wrapper").element() as HTMLElement;

        await userEvent.tab();
        await expect.element(before).toHaveFocus();
        wrapper.hidden = false;
        wrapper.inert = false;
        wrapper.style.visibility = "visible";
        await expect.element(shellPanel).toHaveFocus();

        wrapper.hidden = mode === "hidden";
        wrapper.inert = mode === "inert";
        wrapper.style.visibility = mode === "visibility" ? "hidden" : "visible";
        await expect.element(before).toHaveFocus();
        await userEvent.tab();
        await expect.element(after).toHaveFocus();
        await userEvent.tab({ shift: true });
        await expect.element(before).toHaveFocus();
      },
    );

    it("releases an active trap when an ancestor becomes visibility hidden", async () => {
      const { el } = await mount<ShellPanel>(
        <>
          <button onClick={() => (el.collapsed = false)} type="button">
            Open panel
          </button>
          <div id="panel-wrapper">
            <calcite-shell-panel collapsed heading="Tools">
              <button type="button">Panel content</button>
            </calcite-shell-panel>
          </div>
          <button type="button">After panel</button>
        </>,
      );
      const opener = page.getByRole("button", { name: "Open panel" });
      const after = page.getByRole("button", { name: "After panel" });
      const wrapper = page.getBySelector("#panel-wrapper").element() as HTMLElement;

      await userEvent.tab();
      await expect.element(opener).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await expect.element(el).toHaveFocus();

      wrapper.style.visibility = "hidden";
      await expect.element(opener).toHaveFocus();
      await userEvent.tab();
      await expect.element(after).toHaveFocus();
      await userEvent.tab({ shift: true });
      await expect.element(opener).toHaveFocus();
    });

    it("does not reactivate a dismissed trap when ancestor visibility stays unchanged", async () => {
      const { el, opener } = await openShellPanel();
      await opener.click();

      el.style.visibility = "visible";
      await userEvent.tab();
      await expect.element(page.getByRole("button", { name: "Return target" })).toHaveFocus();
    });

    it.each(["slot attribute", "slot name", "reassignment after an unmatched slot"])(
      "observes inert ancestors after reassignment via %s",
      async (mode) => {
        const { el } = await mount<ShellPanel>(
          <>
            <button type="button">Before panel</button>
            <div id="slot-host" />
            <calcite-shell-panel collapsed heading="Tools" slot="first">
              <button type="button">Panel content</button>
            </calcite-shell-panel>
            <button type="button">After panel</button>
          </>,
        );
        const host = page.getBySelector("#slot-host").element();
        const shadowRoot = host.attachShadow({ mode: "open" });
        shadowRoot.innerHTML = '<slot name="first"></slot><div><slot name="second"></slot></div>';
        host.append(el);
        const [firstSlot, secondSlot] = shadowRoot.querySelectorAll("slot");
        const wrapper = secondSlot.parentElement!;
        const before = page.getByRole("button", { name: "Before panel" });
        const after = page.getByRole("button", { name: "After panel" });

        await userEvent.tab();
        await expect.element(before).toHaveFocus();
        el.collapsed = false;
        await expect.element(el).toHaveFocus();

        if (mode === "reassignment after an unmatched slot") {
          const unassigned = waitForEvent(firstSlot, "slotchange");
          const focusReturned = waitForEvent(before.element(), "focus");
          el.slot = "unmatched";
          await unassigned;
          await focusReturned;

          const reassigned = waitForEvent(secondSlot, "slotchange");
          el.slot = "second";
          await reassigned;
        } else {
          const reassigned = waitForEvent(firstSlot, "slotchange");
          if (mode === "slot attribute") {
            el.slot = "second";
          } else {
            firstSlot.name = "unused";
            secondSlot.name = "first";
          }
          await reassigned;
        }

        await expect.element(el).toHaveFocus();
        wrapper.inert = true;
        await expect.element(before).toHaveFocus();
        await userEvent.tab();
        await expect.element(after).toHaveFocus();
        await userEvent.tab({ shift: true });
        await expect.element(before).toHaveFocus();

        wrapper.inert = false;
        await expect.element(el).toHaveFocus();
        await userEvent.tab({ shift: true });
        await expect.element(page.getByRole("button", { name: "Panel content" })).toHaveFocus();
      },
    );
  });

  async function openShellPanel(focusTrapOptions?: ShellPanel["focusTrapOptions"]) {
    const { el } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel collapsed focusTrapOptions={focusTrapOptions} heading="Tools">
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button
          onClick={() => {
            el.collapsed = false;
          }}
          type="button"
        >
          Open tools
        </button>
        <div id="extra-container">
          <button id="return-target" type="button">
            Return target
          </button>
        </div>
      </>,
    );
    const opener = page.getByRole("button", { name: "Open tools" });

    await userEvent.click(opener);
    await expect.element(el).toHaveFocus();

    return { el, opener };
  }

  it("traps focus when static custom content is expanded", async () => {
    const { el } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel collapsed>
          <p slot="custom-content">Static content</p>
        </calcite-shell-panel>
        <button type="button">Open tools</button>
      </>,
    );
    const opener = page.getByRole("button", { name: "Open tools" });

    await opener.click();
    el.collapsed = false;

    await expect.element(page.getByText("Static content")).toBeVisible();
    await expect.element(el).toHaveFocus();

    await userEvent.tab();
    await expect.element(el).toHaveFocus();

    await userEvent.tab({ shift: true });
    await expect.element(el).toHaveFocus();

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("collapsed", true);
    await expect.element(opener).toHaveFocus();
  });

  describe("dialog naming", () => {
    it.each([
      { name: "the heading property", headingSlot: undefined },
      {
        name: "the heading property with an empty assigned heading",
        headingSlot: <span slot="heading" />,
      },
      {
        name: "the heading property with hidden slotted text",
        headingSlot: (
          <span aria-hidden="true" slot="heading">
            Hidden tools
          </span>
        ),
      },
    ])("uses $name", async ({ headingSlot }) => {
      const { el } = await mount<ShellPanel>(
        <calcite-shell-panel heading="Tools">{headingSlot}</calcite-shell-panel>,
      );
      const container = el.shadowRoot.querySelector<HTMLElement>(".container")!;

      await expect.element(page.getByRole("dialog", { name: "Tools" })).toBeVisible();
      await expect.element(container).toHaveProperty("ariaLabel", "Tools");
      await expect.element(container).toHaveProperty("ariaLabelledByElements", null);
    });

    it("labels the dialog with the slotted heading element", async () => {
      const { el } = await mount<ShellPanel>(
        <calcite-shell-panel>
          <span slot="heading">Slotted tools</span>
        </calcite-shell-panel>,
      );
      const dialog = page
        .elementLocator(el)
        .getBySelector(`:scope > .${interactiveCSS.container} > .container`)
        .element() as HTMLElement;
      const heading = page.getBySelector('calcite-shell-panel > span[slot="heading"]').element();

      await expect.element(page.getByRole("dialog")).toBeVisible();
      await expect.element(dialog).toHaveProperty("ariaLabelledByElements", [heading]);
    });

    it("does not expose an unnamed dialog when no heading is provided", async () => {
      await mount<ShellPanel>(<calcite-shell-panel />);

      await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
    });

    it("does not expose an unnamed dialog when the heading slot is empty", async () => {
      await mount<ShellPanel>(
        <calcite-shell-panel>
          <span slot="heading" />
        </calcite-shell-panel>,
      );

      await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
    });

    it("does not expose an unnamed dialog when the heading slot contains only empty markup", async () => {
      await mount<ShellPanel>(
        <calcite-shell-panel>
          <span slot="heading">
            <strong />
          </span>
        </calcite-shell-panel>,
      );

      await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("returns focus to the opener after closing", async () => {
    const { el, opener } = await openShellPanel();

    await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

    await expect.element(el).toHaveProperty("collapsed", true);
    await expect.element(opener).toHaveFocus();
  });

  it("does not focus the container after being removed on collapse", async () => {
    const { el, opener } = await openShellPanel();
    el.addEventListener("calciteShellPanelCollapse", () => el.remove());

    await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

    await expect.element(el).not.toBeInTheDocument();
    await expect.element(opener).toHaveFocus();
  });

  it("returns focus to the opener after closing with Escape from the action bar", async () => {
    const { el } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel collapsed heading="Tools">
          <div slot="action-bar">
            <button type="button">Action bar</button>
          </div>
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">Open tools</button>
      </>,
    );
    const opener = page.getByRole("button", { name: "Open tools" });

    await userEvent.click(opener);
    el.collapsed = false;
    await userEvent.click(page.getByRole("button", { name: "Action bar" }));
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("collapsed", true);
    await expect.element(opener).toHaveFocus();
  });

  it("honors a custom return focus target", async () => {
    await openShellPanel({ setReturnFocus: "#return-target" });

    await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

    await expect.element(page.getByRole("button", { name: "Return target" })).toHaveFocus();
  });

  it("includes extra containers when updating the focus trap", async () => {
    const { el } = await openShellPanel();
    const extraContainer = page.getByRole("button", { name: "Return target" });

    await el.updateFocusTrapElements([page.getBySelector("#extra-container").element()]);
    await userEvent.click(page.getByRole("button", { name: "Panel content" }));
    await userEvent.tab();

    await expect.element(extraContainer).toHaveFocus();

    await el.updateFocusTrapElements();
    await userEvent.click(page.getByRole("button", { name: "Panel content" }));
    await userEvent.tab();

    await expect.element(el).toHaveFocus();
  });

  it("closes with Escape from an extra container", async () => {
    const { el, opener } = await openShellPanel();

    await el.updateFocusTrapElements([page.getBySelector("#extra-container").element()]);
    await userEvent.click(page.getByRole("button", { name: "Return target" }));
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveAttribute("collapsed");
    await expect.element(opener).toHaveFocus();
  });

  it.each([false, true])(
    "restores focus trapping on reconnect (extra containers: %s)",
    async (extraContainers) => {
      const { el, opener } = await openShellPanel();

      if (extraContainers) {
        await el.updateFocusTrapElements([page.getBySelector("#extra-container").element()]);
      }

      el.remove();
      await expect.element(opener).toHaveFocus();
      opener.element().before(el);
      await expect.element(el).toHaveFocus();

      await userEvent.tab();
      await expect.element(page.getByRole("button", { name: "Panel content" })).toHaveFocus();
      await userEvent.tab();
      await expect
        .element(extraContainers ? page.getByRole("button", { name: "Return target" }) : el)
        .toHaveFocus();

      await userEvent.keyboard("{Escape}");
      await expect.element(el).toHaveAttribute("collapsed");
      await expect.element(opener).toHaveFocus();
    },
  );
});

describe("content behavior", () => {
  it("focuses custom content via setFocus", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel focus-trap-disabled>
        <button slot="custom-content" type="button">
          Custom content
        </button>
      </calcite-shell-panel>,
    );

    await expect(el.setFocus({ preventScroll: true })).resolves.toBeUndefined();

    await expect.element(page.getByRole("button", { name: "Custom content" })).toHaveFocus();
  });

  it.each(["host", "nested Panel"] as const)(
    "scrolls %s content via scrollContentTo and preserves event boundaries",
    async (target) => {
      const { el } = await mount<ShellPanel>(
        <calcite-shell-panel style="block-size: 200px; inline-size: 300px">
          <div style="block-size: 1000px; flex-shrink: 0">Scrollable content</div>
          <calcite-panel style="block-size: 100px; flex-shrink: 0">
            <div style="block-size: 500px; flex-shrink: 0">Nested scrollable content</div>
          </calcite-panel>
        </calcite-shell-panel>,
      );
      const hostScroll = vi.fn();
      const panelScroll = vi.fn();
      el.addEventListener("calciteShellPanelScroll", hostScroll);
      el.addEventListener("calcitePanelScroll", panelScroll);
      const isHost = target === "host";
      const scrollTarget = isHost ? el : el.querySelector("calcite-panel")!;
      const expectedScroll = isHost ? hostScroll : panelScroll;
      const unexpectedScroll = isHost ? panelScroll : hostScroll;
      const content = page
        .getByText(isHost ? "Scrollable content" : "Nested scrollable content", { exact: true })
        .element();
      const initialTop = content.getBoundingClientRect().top;

      await scrollTarget.scrollContentTo({ behavior: "instant", top: 100 });

      await expect.poll(() => content.getBoundingClientRect().top).toBe(initialTop - 100);
      await vi.waitFor(() => expect(expectedScroll).toHaveBeenCalledTimes(1));
      expect(expectedScroll).toHaveBeenCalledWith(
        expect.objectContaining({ target: scrollTarget }),
      );
      expect(unexpectedScroll).not.toHaveBeenCalled();
    },
  );

  it("accepts omitted scrollContentTo options", async () => {
    const { el } = await mount<ShellPanel>(<calcite-shell-panel />);

    await expect(el.scrollContentTo()).resolves.toBeUndefined();
  });

  it("focuses internal panel content via setFocus", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel collapse-disabled focus-trap-disabled>
        <button type="button">Panel content</button>
      </calcite-shell-panel>,
    );
    const content = page.getByRole("button", { name: "Panel content" });
    const focus = vi.spyOn(content.element(), "focus");
    const options = { preventScroll: true };

    await expect(el.setFocus(options)).resolves.toBeUndefined();

    expect(focus).toHaveBeenCalledExactlyOnceWith(options);
    await expect.element(content).toHaveFocus();

    await expect(el.setFocus()).resolves.toBeUndefined();

    await expect.element(content).toHaveFocus();
  });

  it("opens a dropdown inside the internal panel", async () => {
    await mount(
      <calcite-shell-panel collapseDisabled focusTrapDisabled heading="Map" resizable width="s">
        <calcite-dropdown overlayPositioning="fixed">
          <calcite-button slot="trigger">Select landform</calcite-button>
          <calcite-dropdown-group>
            <calcite-dropdown-item>Mountain</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </calcite-shell-panel>,
    );

    await userEvent.click(page.getByRole("button", { name: "Select landform" }));

    await expect.element(page.getByRole("menuitemradio", { name: "Mountain" })).toHaveFocus();
  });

  it("ignores collapse toggles from nested panels", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel heading="Tools">
        <calcite-panel collapsible heading="Nested panel" id="nested-panel">
          <button type="button">Nested content</button>
        </calcite-panel>
      </calcite-shell-panel>,
    );

    await userEvent.click(
      page.getBySelector("#nested-panel").getByRole("button", { name: "Collapse", exact: true }),
    );

    await expect
      .element(page.getByRole("button", { name: "Nested content", includeHidden: true }))
      .not.toBeVisible();
    expect(el.collapsed).toBe(false);
  });

  it("forwards disabled updates to the internal panel", async () => {
    const { el } = await mount<ShellPanel>(<calcite-shell-panel disabled />);
    const panel = page.getBySelector("calcite-panel");

    await expect.element(panel).toHaveProperty("disabled", true);

    el.disabled = false;

    await expect.element(panel).toHaveProperty("disabled", false);
  });

  it.each(["built-in", "custom-content"] as const)(
    "prevents interaction with disabled %s content",
    async (slot) => {
      const { el } = await mount<ShellPanel>(
        <>
          <calcite-shell-panel disabled heading="Disabled heading" resizable>
            <div slot="action-bar">
              <button type="button">Action bar</button>
            </div>
            <button slot={slot === "custom-content" ? slot : undefined} type="button">
              Panel content
            </button>
          </calcite-shell-panel>
          <button type="button">Outside</button>
        </>,
      );
      expect(el).toHaveAttribute("aria-disabled", "true");
      await userEvent.tab();
      await expect.element(page.getByRole("button", { name: "Outside" })).toHaveFocus();
    },
  );

  it("forwards menuFlipPlacements updates to the internal panel", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel menuFlipPlacements={["top", "right"]} />,
    );
    const panel = page.getBySelector("calcite-panel");

    await expect.element(panel).toHaveProperty("menuFlipPlacements", ["top", "right"]);

    el.menuFlipPlacements = ["bottom"];

    await expect.element(panel).toHaveProperty("menuFlipPlacements", ["bottom"]);

    el.menuFlipPlacements = undefined;

    await expect.element(panel).toHaveProperty("menuFlipPlacements", undefined);
  });

  it("forwards topLayerDisabled updates to the internal panel", async () => {
    const { el } = await mount<ShellPanel>(<calcite-shell-panel topLayerDisabled />);
    const panel = page.getBySelector("calcite-panel");

    await expect.element(panel).toHaveProperty("topLayerDisabled", true);

    el.topLayerDisabled = false;

    await expect.element(panel).toHaveProperty("topLayerDisabled", false);
  });

  it.for([
    ["menuPlacement", "top-start", "bottom-end"],
    ["overlayPositioning", "fixed", "absolute"],
    ["scale", "l", "m"],
  ])(
    "forwards %s overrides and restores the default after attribute removal",
    async ([property, override, defaultValue]) => {
      const { el } = await mount<ShellPanel>(<calcite-shell-panel />);
      const panel = page.getBySelector("calcite-panel");
      const attribute = propToAttr(property);

      await expect.element(el).not.toHaveAttribute(attribute);
      await expect.element(panel).toHaveProperty(property, defaultValue);

      el.setAttribute(attribute, override);
      await expect.element(panel).toHaveProperty(property, override);

      el.removeAttribute(attribute);
      await expect.element(el).toHaveProperty(property, defaultValue);
      await expect.element(panel).toHaveProperty(property, defaultValue);
    },
  );

  it.each(["Close action", "Escape"])(
    "collapses and expands content without hiding the action bar via %s",
    async (closeMethod) => {
      const collapse = vi.fn();
      const expand = vi.fn();
      const { el } = await mount<ShellPanel>(
        <calcite-shell-panel
          heading="Tools"
          oncalciteShellPanelCollapse={collapse}
          oncalciteShellPanelExpand={expand}
        >
          <calcite-action-bar slot="action-bar">
            <calcite-action text="Layers" />
          </calcite-action-bar>
          <button type="button">Panel content</button>
        </calcite-shell-panel>,
      );
      const content = page.getByRole("button", { name: "Panel content", includeHidden: true });
      const action = page.getByRole("button", { name: "Layers" });

      await userEvent.click(content);
      await (closeMethod === "Escape"
        ? userEvent.keyboard("{Escape}")
        : userEvent.click(page.getByRole("button", { name: "Close", exact: true })));

      await expect.element(el).toHaveAttribute("collapsed");
      await expect.element(content).not.toBeVisible();
      await expect.element(action).toBeVisible();
      expect(collapse).toHaveBeenCalledOnce();

      el.collapsed = false;

      await expect.element(el).not.toHaveAttribute("collapsed");
      await expect.element(content).toBeVisible();
      await expect.element(action).toBeVisible();
      expect(expand).toHaveBeenCalledOnce();

      el.collapsed = true;

      await expect.element(el).toHaveAttribute("collapsed");
      await expect.element(content).not.toBeVisible();
      await expect.element(action).toBeVisible();
      expect(collapse).toHaveBeenCalledTimes(2);
    },
  );

  it("restores focus after the close action collapses the ShellPanel", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel heading="Tools">
        <button type="button">Panel content</button>
      </calcite-shell-panel>,
    );

    await userEvent.click(page.getByRole("button", { name: "Panel content" }));
    await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

    await expect.element(el).toHaveAttribute("collapsed");
    await expect.element(el).toHaveFocus();
  });

  it("restores focus to the container after Escape from the separator when trapping is disabled", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel focusTrapDisabled heading="Tools" resizable />,
    );
    const separator = page.getByRole("separator");
    const container = page
      .elementLocator(el)
      .getBySelector(`:scope > .${interactiveCSS.container} > .container`);

    await userEvent.click(separator);
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("collapsed", true);
    expect(el.shadowRoot.activeElement).toBe(container.element());
  });

  it("restores focus after Escape from the separator inside a shadow root", async () => {
    const { component } = await mount(ShellPanelShadowRoot);
    const componentShadowRoot = component.shadowRoot;
    assert.isNotNull(componentShadowRoot);
    const shellPanel = componentShadowRoot.querySelector("calcite-shell-panel");
    assert.isNotNull(shellPanel);
    const separator = page.getByRole("separator");
    const container = page
      .elementLocator(shellPanel)
      .getBySelector(`:scope > .${interactiveCSS.container} > .container`);

    await userEvent.click(separator);
    await userEvent.keyboard("{Escape}");

    await expect.element(shellPanel).toHaveProperty("collapsed", true);
    const shellPanelShadowRoot = shellPanel.shadowRoot;
    assert.isNotNull(shellPanelShadowRoot);
    expect(shellPanelShadowRoot.activeElement).toBe(container.element());
  });

  it("restores focus after Escape from the separator when initially expanded", async () => {
    const { el } = await mount<ShellPanel>(<calcite-shell-panel heading="Tools" resizable />);
    const separator = page.getByRole("separator");
    const container = page
      .elementLocator(el)
      .getBySelector(`:scope > .${interactiveCSS.container} > .container`);

    await userEvent.click(separator);
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("collapsed", true);
    expect(el.shadowRoot.activeElement).toBe(container.element());
  });

  it("does not collapse when the close request is canceled or immediately superseded", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel heading="Tools">
        <button type="button">Panel content</button>
      </calcite-shell-panel>,
    );
    const panel = el.shadowRoot.querySelector("calcite-panel")!;

    panel.addEventListener("calcitePanelClose", (event) => event.preventDefault(), {
      capture: true,
      once: true,
    });
    await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

    expect(el.collapsed).toBe(false);

    el.addEventListener("calciteShellPanelCollapse", () => {
      el.collapsed = false;
    });
    await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

    await expect.element(el).not.toHaveAttribute("collapsed");
  });

  it("allows keyboard exit without a close action when collapsing is disabled", async () => {
    await mount(
      <>
        <button type="button">Before</button>
        <calcite-shell-panel collapse-disabled heading="Tools">
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">After</button>
      </>,
    );

    const content = page.getByRole("button", { name: "Panel content" });

    await userEvent.click(content);
    await userEvent.keyboard("{Escape}");

    await expect
      .element(page.getByRole("button", { name: "Close", exact: true }))
      .not.toBeInTheDocument();
    await expect.element(content).toBeVisible();

    await userEvent.tab();
    await expect.element(page.getByRole("button", { name: "After", exact: true })).toHaveFocus();

    await userEvent.tab({ shift: true });
    await expect.element(content).toHaveFocus();

    await userEvent.tab({ shift: true });
    await expect.element(page.getByRole("button", { name: "Before", exact: true })).toHaveFocus();
  });

  it("releases and restores focus trapping when collapseDisabled changes", async () => {
    const { component } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel heading="Tools">
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">Outside</button>
      </>,
    );
    const content = page.getByRole("button", { name: "Panel content" });
    const outside = page.getByRole("button", { name: "Outside" });
    const close = page.getByRole("button", { name: "Close", exact: true });

    await userEvent.click(content);
    component.el.collapseDisabled = true;

    await expect.element(component.el).toHaveAttribute("collapse-disabled");
    await userEvent.click(content);
    await userEvent.tab();
    await expect.element(outside).toHaveFocus();

    component.el.collapseDisabled = false;

    await expect.element(close).toBeVisible();
    await userEvent.click(content);
    await userEvent.tab();
    await expect.element(component.el).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    await expect.element(component.el).toHaveProperty("collapsed", true);
    await expect.element(outside).toHaveFocus();
  });

  it("honors both focus trapping opt-outs when either is enabled at runtime", async () => {
    const { component } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel collapse-disabled focus-trap-disabled heading="Tools">
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">Outside</button>
      </>,
    );
    const content = page.getByRole("button", { name: "Panel content" });
    const outside = page.getByRole("button", { name: "Outside" });

    component.el.focusTrapDisabled = false;

    await expect.element(component.el).not.toHaveAttribute("focus-trap-disabled");
    await userEvent.click(content);
    await userEvent.tab();
    await expect.element(outside).toHaveFocus();

    component.el.focusTrapDisabled = true;
    component.el.collapseDisabled = false;

    await expect.element(component.el).not.toHaveAttribute("collapse-disabled");
    await userEvent.click(content);
    await userEvent.tab();
    await expect.element(outside).toHaveFocus();

    component.el.focusTrapDisabled = false;

    await expect.element(component.el).not.toHaveAttribute("focus-trap-disabled");
    await userEvent.click(content);
    await userEvent.tab();
    await expect.element(component.el).toHaveFocus();
  });

  it.each(["vertical", "horizontal"] as const)(
    "allows Tab navigation through the separator and action bar in a %s panel",
    async (layout) => {
      const { component } = await mount<ShellPanel>(
        <>
          <calcite-shell-panel heading="Tools" layout={layout} resizable>
            <div slot="action-bar">
              <button type="button">Action bar</button>
            </div>
            <button type="button">Panel content</button>
          </calcite-shell-panel>
          <button type="button">Outside</button>
        </>,
      );
      const panel = page.elementLocator(component.el);
      const content = panel.getByRole("button", { name: "Panel content" });
      const separator = panel.getByRole("separator");
      const { shadowRoot } = component.el;

      assert.isNotNull(shadowRoot);

      await userEvent.click(content);
      await userEvent.tab();

      await expect.element(panel).toHaveFocus();
      expect(shadowRoot.activeElement).toBe(separator.element());
      await userEvent.tab();
      await expect.element(panel.getByRole("button", { name: "Action bar" })).toHaveFocus();

      await userEvent.tab({ shift: true });
      await expect.element(panel).toHaveFocus();
      expect(shadowRoot.activeElement).toBe(separator.element());
      await userEvent.tab({ shift: true });
      await expect.element(content).toHaveFocus();
      await userEvent.tab({ shift: true });
      await userEvent.tab({ shift: true });
      await expect.element(panel.getByRole("button", { name: "Action bar" })).toHaveFocus();
    },
  );

  it("focuses the panel when expanded", async () => {
    const { component } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel collapsed heading="Tools">
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">Outside</button>
      </>,
    );
    const outside = page.getByRole("button", { name: "Outside" });

    await userEvent.click(outside);
    component.el.collapsed = false;

    await expect.element(page.getByRole("button", { name: "Panel content" })).toBeVisible();
    await expect.element(component.el).toHaveFocus();
  });

  it("allows focus trapping to be enabled after initially opting out", async () => {
    const { el } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel focus-trap-disabled heading="Tools">
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">Outside</button>
      </>,
    );

    await userEvent.keyboard("{Tab>3/}");
    await expect.element(page.getByRole("button", { name: "Outside" })).toHaveFocus();

    el.focusTrapDisabled = false;
    await expect.element(el).toHaveFocus();
    await userEvent.tab();
    await expect.element(page.getByRole("button", { name: "Panel content" })).toHaveFocus();
    await userEvent.tab();
    await expect.element(el).toHaveFocus();
  });

  it.each([
    { property: "focusTrapDisabled", attribute: "focus-trap-disabled" },
    { property: "collapsed", attribute: "collapsed" },
    { property: "disabled", attribute: "disabled" },
  ] as const)(
    "does not trap focus when $property becomes true",
    async ({ property, attribute }) => {
      const { el } = await mount<ShellPanel>(
        <>
          <calcite-shell-panel>
            <button type="button">Panel content</button>
          </calcite-shell-panel>
          <button type="button">Outside</button>
        </>,
      );
      const outside = page.getByRole("button", { name: "Outside" });

      await userEvent.click(page.getByRole("button", { name: "Panel content" }));
      el[property] = true;

      await expect.element(el).toHaveAttribute(attribute);
      outside.element().focus();
      await expect.element(outside).toHaveFocus();
    },
  );

  it("traps focus while custom content assignments change", async () => {
    const { component } = await mount<ShellPanel>(
      <>
        <calcite-shell-panel>
          <button type="button">Panel content</button>
          <button type="button">Custom content</button>
        </calcite-shell-panel>
        <button type="button">Outside</button>
      </>,
    );
    const panel = page.elementLocator(component.el);
    const customContent = panel.getByRole("button", { name: "Custom content" });
    const customContentElement = customContent.element();

    await userEvent.click(panel.getByRole("button", { name: "Panel content" }));
    customContentElement.setAttribute("slot", "custom-content");

    await userEvent.click(customContent);
    await userEvent.tab();
    await expect.element(customContent).toHaveFocus();

    customContentElement.removeAttribute("slot");
    await userEvent.click(customContent);
    await userEvent.tab();
    await expect.element(component.el).toHaveFocus();
  });
});

describe("Handles escape without an active trap", () => {
  async function mountShellPanel(focusTrapDisabled = true) {
    return mount<ShellPanel>(
      <>
        <calcite-shell-panel focusTrapDisabled={focusTrapDisabled} heading="Tools" resizable>
          <div slot="action-bar">
            <button type="button">Action bar</button>
          </div>
          <button type="button">Panel content</button>
        </calcite-shell-panel>
        <button type="button">Outside</button>
      </>,
    );
  }

  it("closes from the action bar when trapping is disabled", async () => {
    const { el } = await mountShellPanel();

    await userEvent.click(page.getByRole("button", { name: "Action bar" }));
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveAttribute("collapsed");
  });

  it("closes from the resize handle when trapping is disabled", async () => {
    const { el } = await mountShellPanel();

    await userEvent.click(page.getByRole("separator"));
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveAttribute("collapsed");
  });

  it("closes from the action bar after an outside click deactivates trapping", async () => {
    const { el } = await mountShellPanel(false);

    await userEvent.click(page.getByRole("button", { name: "Outside" }));
    await userEvent.click(page.getByRole("button", { name: "Action bar" }));
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveAttribute("collapsed");
  });

  it("does not close when collapsing is disabled", async () => {
    const { el } = await mountShellPanel();
    el.collapseDisabled = true;

    await expect.element(el).toHaveAttribute("collapse-disabled");
    await userEvent.click(page.getByRole("button", { name: "Action bar" }));
    await userEvent.keyboard("{Escape}");

    await expect.element(el).not.toHaveAttribute("collapsed");
    await expect.element(page.getByRole("button", { name: "Panel content" })).toBeVisible();
  });

  it("does not close when Escape is already handled", async () => {
    const { el } = await mountShellPanel();
    const action = page.getByRole("button", { name: "Action bar" });

    action.element().addEventListener("keydown", (event) => event.preventDefault(), { once: true });
    await userEvent.click(action);
    await userEvent.keyboard("{Escape}");

    await expect.element(el).not.toHaveAttribute("collapsed");
    await expect.element(page.getByRole("button", { name: "Panel content" })).toBeVisible();
  });
});

describe("slots", () => {
  slots(() => mount("calcite-shell-panel"), SLOTS);

  it("supports an action bar in content-top independently of the outer action bar", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel heading="Tools">
        <calcite-action-bar slot="action-bar">
          <calcite-action icon="layers" text="Layers" />
        </calcite-action-bar>
        <calcite-action-bar layout="horizontal" overflowMode="none" slot="content-top">
          <calcite-action icon="plus" text="Add layer" />
        </calcite-action-bar>
      </calcite-shell-panel>,
    );
    const outerAction = page.getByRole("button", { name: "Layers", exact: true });
    const contentAction = page.getByRole("button", {
      name: "Add layer",
      exact: true,
    });

    await expect.element(outerAction).toBeVisible();
    await expect.element(contentAction).toBeVisible();
    await expect
      .element(page.getByRole("button", { name: "Collapse", exact: true }))
      .not.toBeInTheDocument();

    await page.getByRole("button", { name: "Close", exact: true }).click();

    await expect.element(el).toHaveProperty("collapsed", true);
    await expect.element(outerAction).toBeVisible();
    await expect
      .element(page.getBySelector('calcite-action-bar[slot="content-top"]'))
      .not.toBeVisible();

    el.collapsed = false;

    await expect.element(contentAction).toBeVisible();
  });

  it("forwards heading content to the internal panel", async () => {
    await mount(
      <calcite-shell-panel heading="Property heading" headingLevel={2}>
        <span slot="heading">Slotted heading</span>
      </calcite-shell-panel>,
    );

    await expect.element(page.getByRole("heading", { name: "Slotted heading" })).toBeVisible();
    await expect.element(page.getByText("Property heading")).not.toBeInTheDocument();
  });

  it("forwards description content to the internal panel", async () => {
    await mount(
      <calcite-shell-panel description="Property description" heading="Tools">
        <span slot="description">Slotted description</span>
      </calcite-shell-panel>,
    );

    await expect.element(page.getByText("Slotted description")).toBeVisible();
    await expect.element(page.getByText("Property description")).not.toBeInTheDocument();
  });

  it("forwards header-top content to the internal panel", async () => {
    await mount(
      <calcite-shell-panel heading="Tools">
        <div slot="header-top">Header top</div>
      </calcite-shell-panel>,
    );

    await expect.element(page.getByText("Header top")).toBeVisible();
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-shell-panel"));
});

describe("shell-panel updateSize public method", () => {
  mockConsole();

  it.each([
    { axis: "inline", crossAxis: "block", layout: "vertical" },
    { axis: "block", crossAxis: "inline", layout: "horizontal" },
  ] as const)(
    "preserves the $axis separator value after partial sizing and reset",
    async ({ axis, crossAxis, layout }) => {
      const { component } = await mount<ShellPanel>(
        <calcite-shell-panel
          collapse-disabled
          layout={layout}
          resizable
          style="display: inline-flex; --calcite-shell-panel-width: 320px; --calcite-shell-panel-min-width: 200px; --calcite-shell-panel-max-width: 600px; --calcite-shell-panel-height: 320px; --calcite-shell-panel-min-height: 200px; --calcite-shell-panel-max-height: 600px"
        />,
      );
      const separator = page.getByRole("separator");

      await component.el.updateSize({ [axis]: 360 });
      await expect.element(separator).toHaveAttribute("aria-valuenow", "360");

      await component.el.updateSize({ [crossAxis]: 400 });
      await expect.element(separator).toHaveAttribute("aria-valuenow", "360");

      await component.el.updateSize({ [axis]: null });
      await expect.element(separator).toHaveAttribute("aria-valuenow", "320");
    },
  );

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
        .getBySelector(
          `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.actionBarContainer}`,
        )
        .element() as HTMLElement,
      content: panelLocator
        .getBySelector(
          `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
        )
        .element() as HTMLElement,
      handle: panelLocator
        .getBySelector(
          panel.displayMode === "overlay" || panel.displayMode === "float-content"
            ? `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content} > .${CSS.resizeHandle}`
            : `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.resizeHandle}`,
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

  it("prevents resizing while disabled and resumes resizing when enabled", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel
        resizable
        style="display: inline-flex; --calcite-shell-panel-width: 320px; --calcite-shell-panel-max-width: 600px"
      >
        <button type="button">Panel content</button>
      </calcite-shell-panel>,
    );
    const handle = page.getByRole("separator", { includeHidden: true });
    const content = page
      .elementLocator(el)
      .getBySelector(
        `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
      );

    async function expectWidth(width: number): Promise<void> {
      await expect.element(content).toHaveStyle({ inlineSize: `${width}px` });
      await expect.element(handle).toHaveAttribute("aria-valuenow", `${width}`);
    }

    async function dragResizeHandle(): Promise<void> {
      const { left, top, width, height } = handle.element().getBoundingClientRect();
      await commands.mouseMove(left + width / 2, top + height / 2);
      await commands.mouseDown();
      await commands.mouseMove(left + width / 2 + 20, top + height / 2);
      await commands.mouseUp();
    }

    await expectWidth(320);
    await dragResizeHandle();
    await expectWidth(340);
    await handle.click();
    await userEvent.keyboard("{ArrowRight}");
    await expectWidth(340 + resizeStep);

    el.disabled = true;

    await expect.element(el).toHaveAttribute("aria-disabled", "true");
    handle.element().focus();
    await expect.element(handle).not.toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expectWidth(340 + resizeStep);
    await dragResizeHandle();
    await expectWidth(340 + resizeStep);

    el.disabled = false;

    await expect.element(el).not.toHaveAttribute("aria-disabled");
    await handle.click();
    await userEvent.keyboard("{ArrowRight}");
    await expectWidth(340 + 2 * resizeStep);
    await dragResizeHandle();
    await expectWidth(360 + 2 * resizeStep);
  });

  it("resumes mouse resizing after collapsing and expanding", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel
        resizable
        style="display: inline-flex; --calcite-shell-panel-width: 320px"
      >
        <button type="button">Panel content</button>
      </calcite-shell-panel>,
    );
    const handle = page.getByRole("separator", { includeHidden: true });
    const content = page
      .elementLocator(el)
      .getBySelector(
        `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
      );

    await expect.element(handle).toHaveAttribute("aria-valuenow", "320");

    el.collapsed = true;

    await expect.element(handle).not.toBeInTheDocument();

    el.collapsed = false;

    await expect.element(handle).toBeVisible();
    const { left, top, width, height } = handle.element().getBoundingClientRect();

    await userEvent.hover(handle);
    await commands.mouseDown();
    await commands.mouseMove(left + width / 2 + resizeStep, top + height / 2);
    await commands.mouseUp();

    await expect.element(handle).toHaveAttribute("aria-valuenow", `${320 + resizeStep}`);
    await expect.element(content).toHaveStyle({ inlineSize: `${320 + resizeStep}px` });
  });

  it("resizes horizontal panels with the keyboard within their bounds", async () => {
    const { el } = await mount<ShellPanel>(
      <calcite-shell-panel
        layout="horizontal"
        resizable
        style="--calcite-shell-panel-height: 100px; --calcite-shell-panel-min-height: 60px; --calcite-shell-panel-max-height: 300px"
      >
        <button type="button">Panel content</button>
      </calcite-shell-panel>,
    );
    const handle = page.getByRole("separator");
    const content = page
      .elementLocator(el)
      .getBySelector(
        `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
      );

    async function expectHeight(height: number): Promise<void> {
      await expect.element(handle).toHaveAttribute("aria-valuenow", `${height}`);
      await expect.element(content).toHaveStyle({ blockSize: `${height}px` });
    }

    await expectHeight(100);
    await userEvent.click(handle);
    await userEvent.keyboard("{ArrowDown}");
    await expectHeight(100 + resizeStep);
    await userEvent.keyboard("{ArrowUp}");
    await expectHeight(100);
    await userEvent.keyboard("{ArrowUp}");
    await expectHeight(100 - resizeStep);
    await userEvent.keyboard("{ArrowDown}");
    await expectHeight(100);
    await userEvent.keyboard("{ArrowDown}");
    await expectHeight(100 + resizeStep);
    await userEvent.keyboard("{Home}");
    await expectHeight(60);
    await userEvent.keyboard("{ArrowUp}");
    await expectHeight(60);
    await userEvent.keyboard("{End}");
    await expectHeight(300);
  });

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
    const shellWidth = 1000;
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
    const shellWidth = 1000;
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
      (["start", "end", "top", "bottom"] as const).map((position) => ({
        slot,
        actionBarSlot: `action-bar-${position}`,
      })),
    ),
  )(
    "keeps the $slot panel width when toggling resizable with $actionBarSlot slot",
    async ({ slot, actionBarSlot }) => {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 1000px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel slot={slot} style="--calcite-shell-panel-width: 300px;">
            <calcite-action-bar slot={actionBarSlot}>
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
      .getBySelector(
        `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.resizeHandle}`,
      )
      .element() as HTMLElement;

    expect(getComputedStyle(handle).touchAction).toBe("none");
  });

  const contentResizeHandleSelector = `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content} > .${CSS.resizeHandle}`;

  it.for([
    {
      displayMode: "dock",
      handleSelector: `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.resizeHandle}`,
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
      .getBySelector(
        `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
      )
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
        .getBySelector(
          `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
        )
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
        .getBySelector(
          `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
        )
        .element();

      await expect.poll(() => Math.round(content.getBoundingClientRect().height)).toBe(minHeight);
    },
  );

  it.for([
    { slot: "panel-top", actionBarSlot: "action-bar-start" },
    { slot: "panel-top", actionBarSlot: "action-bar-end" },
    { slot: "panel-bottom", actionBarSlot: "action-bar-start" },
    { slot: "panel-bottom", actionBarSlot: "action-bar-end" },
  ] as const)(
    "scrolls the action bar in $actionBarSlot when $slot is resized below the action bar height",
    async ({ slot, actionBarSlot }) => {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 700px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            resizable
            slot={slot}
            style="--calcite-shell-panel-max-height: 500px;"
          >
            <calcite-action-bar slot={actionBarSlot}>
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
          <calcite-shell-panel resizable slot="panel-top" style={`${boundProp}: ${bound}px;`}>
            <calcite-action-bar slot="action-bar-top">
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
      { slot: "panel-top", actionBarSlot: "action-bar-start" },
      { slot: "panel-top", actionBarSlot: "action-bar-end" },
      { slot: "panel-bottom", actionBarSlot: "action-bar-start" },
      { slot: "panel-bottom", actionBarSlot: "action-bar-end" },
    ] as const;

    async function mountSideActionBarPanel(
      slot: "panel-top" | "panel-bottom",
      actionBarSlot: "action-bar-start" | "action-bar-end",
    ): Promise<{ handle: HTMLElement; panel: ShellPanel["el"] }> {
      await mount<"calcite-shell">(
        <calcite-shell style="inline-size: 700px; block-size: 800px; position: relative;">
          <calcite-panel>Main content</calcite-panel>
          <calcite-shell-panel
            resizable
            slot={slot}
            style={`--calcite-shell-panel-min-height: ${minHeight}px; --calcite-shell-panel-max-height: ${maxHeight}px;`}
          >
            <calcite-action-bar slot={actionBarSlot}>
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
      "drags $slot with $actionBarSlot slot",
      async ({ slot, actionBarSlot }) => {
        const dragDistance = 100;
        const { handle, panel } = await mountSideActionBarPanel(slot, actionBarSlot);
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
      "keyboard-resizes $slot with $actionBarSlot slot",
      async ({ slot, actionBarSlot }) => {
        const { handle, panel } = await mountSideActionBarPanel(slot, actionBarSlot);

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
        .getBySelector(
          `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.contentContainer} > .${CSS.content}`,
        )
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
      panelLocator
        .getBySelector(
          `:scope > .${interactiveCSS.container} > .${CSS.container} > .${CSS.resizeHandle}`,
        )
        .query(),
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
          resizable
          slot="panel-start"
          style="--calcite-shell-panel-min-width: 200px; --calcite-shell-panel-width: 320px;"
        >
          <calcite-action-bar slot="action-bar-top">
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
          resizable
          slot="panel-start"
          style="--calcite-shell-panel-min-width: 200px; --calcite-shell-panel-max-width: 900px;"
        >
          <calcite-action-bar slot="action-bar-top">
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
          resizable
          slot="panel-start"
          style={`--calcite-shell-panel-max-width: ${maxWidth}px; --calcite-shell-panel-width: 320px;`}
        >
          <calcite-action-bar slot="action-bar-top">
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

      await page.getByRole("separator", { name: "Resize", exact: true }).click();
      await userEvent.keyboard(keyboardKey);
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
      () =>
        mount(
          <calcite-shell-panel
            display-mode="float-all"
            heading="Panel heading"
            resizable
            slot="panel-start"
          >
            <p>
              Panel content <span style="color: rgb(1, 2, 3)">Custom text color</span>
            </p>
          </calcite-shell-panel>,
        ),
      {
        "--calcite-shell-panel-corner-radius": [
          {
            shadowSelector: `.${CSS.container}`,
            targetProp: "borderRadius",
          },
          {
            shadowSelector: "calcite-panel",
            targetProp: "--calcite-panel-corner-radius",
          },
        ],
        "--calcite-shell-panel-heading-text-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-heading-text-color",
        },
        "--calcite-shell-panel-icon-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-icon-color",
        },
        "--calcite-shell-panel-description-text-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-description-text-color",
        },
        "--calcite-shell-panel-border-color": [
          {
            shadowSelector: `.${CSS.container}`,
            targetProp: "borderInlineStartColor",
          },
          {
            shadowSelector: "calcite-panel",
            targetProp: "--calcite-panel-border-color",
          },
        ],
        "--calcite-shell-panel-background-color": [
          {
            shadowSelector: `.${CSS.content}`,
            targetProp: "backgroundColor",
          },
          {
            shadowSelector: "calcite-panel",
            targetProp: "--calcite-panel-background-color",
          },
        ],
        "--calcite-shell-panel-content-top-space": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-content-top-space",
        },
        "--calcite-shell-panel-content-bottom-space": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-content-bottom-space",
        },
        "--calcite-shell-panel-header-top-space": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-top-space",
        },
        "--calcite-shell-panel-header-background-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-background-color",
        },
        "--calcite-shell-panel-header-action-background-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-action-background-color",
        },
        "--calcite-shell-panel-header-action-background-color-hover": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-action-background-color-hover",
        },
        "--calcite-shell-panel-header-action-background-color-press": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-action-background-color-press",
        },
        "--calcite-shell-panel-header-action-text-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-action-text-color",
        },
        "--calcite-shell-panel-header-action-text-color-press": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-action-text-color-press",
        },
        "--calcite-shell-panel-footer-background-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-footer-background-color",
        },
        "--calcite-shell-panel-space": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-space",
        },
        "--calcite-shell-panel-header-content-space": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-header-content-space",
        },
        "--calcite-shell-panel-footer-space": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-panel-footer-space",
        },
        "--calcite-shell-panel-action-menu-border-color": {
          shadowSelector: "calcite-panel",
          targetProp: "--calcite-popover-border-color",
        },
        "--calcite-shell-panel-shadow": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "boxShadow",
        },
        "--calcite-shell-panel-text-color": [
          {
            shadowSelector: `.${CSS.container}`,
            targetProp: "color",
          },
          {
            shadowSelector: "p",
            targetProp: "color",
          },
          {
            shadowSelector: "p span",
            targetProp: "color",
            expectedValue: "rgb(1, 2, 3)",
          },
        ],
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

    describe("with action-bar-top slot", () => {
      themed(
        () =>
          mount(
            <calcite-shell-panel layout="horizontal">
              <calcite-action-bar slot="action-bar-top" />
            </calcite-shell-panel>,
          ),
        {
          "--calcite-shell-panel-min-height": {
            shadowSelector: `.${CSS.container}`,
            targetProp: "minBlockSize",
          },
          "--calcite-shell-panel-max-height": {
            shadowSelector: `.${CSS.container}`,
            targetProp: "maxBlockSize",
          },
        },
      );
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
