import { Fragment, h } from "@arcgis/lumina";
import { describe, expect, it } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { JsxNode } from "@arcgis/lumina";
import { page, userEvent } from "vitest/browser";
import { accessible, defaults, reflects, hidden, renders, themed } from "../../tests/common";
import { mockConsole } from "../../tests/utils/logging";
import type { TabTitle } from "../tab-title/tab-title";
import type { Tabs } from "./tabs";
import { CSS as TabNavCSS } from "../tab-nav/resources";
import { CSS } from "./resources";

mockConsole("error");

async function closeTitleById(
  component: { updateComplete: Promise<unknown> },
  titleId?: string,
): Promise<void> {
  const closeButton = titleId
    ? page.getBySelector(`#${titleId}`).getByRole("button", { name: "Close" })
    : page.getByRole("button", { name: "Close" }).first();

  await userEvent.click(closeButton);
  await component.updateComplete;
}

function createTabsContent(): JsxNode {
  return (
    <>
      <calcite-tab-nav slot="title-group">
        <calcite-tab-title selected>Tab 1 Title</calcite-tab-title>
        <calcite-tab-title>Tab 2 Title</calcite-tab-title>
        <calcite-tab-title>Tab 3 Title</calcite-tab-title>
        <calcite-tab-title>Tab 4 Title</calcite-tab-title>
      </calcite-tab-nav>
      <calcite-tab selected>Tab 1 Content</calcite-tab>
      <calcite-tab>Tab 2 Content</calcite-tab>
      <calcite-tab>Tab 3 Content</calcite-tab>
      <calcite-tab>Tab 4 Content</calcite-tab>
    </>
  );
}

describe("accessible", () => {
  accessible(() => mount(<calcite-tabs>{createTabsContent()}</calcite-tabs>));
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-tabs"),
    [
      { propertyName: "layout", defaultValue: "inline" },
      { propertyName: "position", defaultValue: "top" },
      { propertyName: "scale", defaultValue: "m" },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-tabs"),
    [
      { propertyName: "bordered", value: true },
      { propertyName: "layout", value: "inline" },
      { propertyName: "position", value: "top" },
      { propertyName: "scale", value: "m" },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-tabs"));
});

describe("renders", () => {
  renders(() => mount(<calcite-tabs>{createTabsContent()}</calcite-tabs>), { display: "flex" });
});

describe("closing tabs", () => {
  async function setupClosableTabs() {
    const { el: tabsEl, component } = await mount<Tabs>(
      <calcite-tabs last-tab-closable>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title closable id="tab-title-1">
            Tab 1 Title
          </calcite-tab-title>
          <calcite-tab-title closable id="tab-title-2">
            Tab 2 Title
          </calcite-tab-title>
          <calcite-tab-title closable id="tab-title-3">
            Tab 3 Title
          </calcite-tab-title>
          <calcite-tab-title closable id="tab-title-4" selected>
            Tab 4 Title
          </calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab id="tab-1">Tab 1 Content</calcite-tab>
        <calcite-tab id="tab-2">Tab 2 Content</calcite-tab>
        <calcite-tab id="tab-3">Tab 3 Content</calcite-tab>
        <calcite-tab id="tab-4" selected>
          Tab 4 Content
        </calcite-tab>
      </calcite-tabs>,
    );

    return { tabsEl, component };
  }

  it("renders no tab-nav UI after dismissing the last closable tab", async () => {
    const { tabsEl, component } = await setupClosableTabs();

    for (let i = 1; i <= 4; i++) {
      await closeTitleById(component);
    }

    const allTabTitles = Array.from<TabTitle["el"]>(tabsEl.querySelectorAll("calcite-tab-title"));
    const visibleTabTitles = allTabTitles.filter(
      (tabTitle) => !tabTitle.closed && !tabTitle.hidden,
    );

    expect(visibleTabTitles).toHaveLength(0);
  });

  it("re-adds the last closed tab and keeps it visible", async () => {
    const { component } = await setupClosableTabs();

    for (let i = 1; i <= 4; i++) {
      await closeTitleById(component);
    }

    const reopenedTitle = page.getBySelector("#tab-title-4").element() as TabTitle["el"];

    reopenedTitle.closed = false;
    const reopenedTab = page.getBySelector("#tab-4");

    await expect.element(reopenedTitle).toHaveProperty("closed", false);
    await expect.element(reopenedTitle).toHaveProperty("hidden", false);
    await expect.element(reopenedTab).toHaveProperty("hidden", false);
    await expect.element(reopenedTab).toHaveProperty("selected", true);
    await expect.element(reopenedTitle).toHaveProperty("tabIndex", 0);
  });

  it("removes the close button again when lastTabClosable is set back to false", async () => {
    const { tabsEl, component } = await setupClosableTabs();
    const closeButtons = page.getByRole("button", { name: "Close" });
    tabsEl.lastTabClosable = true;
    await expect.element(tabsEl).toHaveProperty("lastTabClosable", true);

    for (let i = 1; i <= 3; i++) {
      await closeTitleById(component);
    }

    const lastVisibleTitle = page.getBySelector("#tab-title-4");

    await expect.element(lastVisibleTitle).toHaveProperty("closable", true);
    await expect.element(closeButtons).toHaveLength(1);

    tabsEl.lastTabClosable = false;
    await expect.element(tabsEl).toHaveProperty("lastTabClosable", false);
    await expect.element(lastVisibleTitle).toHaveProperty("closable", false);
    await expect.element(closeButtons).toHaveLength(0);
  });

  it("restores the lone tab's close button when another tab is reopened", async () => {
    const { tabsEl, component } = await setupClosableTabs();

    tabsEl.lastTabClosable = false;
    await component.updateComplete;

    for (let i = 1; i <= 3; i++) {
      await closeTitleById(component);
    }

    const loneTitle = page.getBySelector("#tab-title-4");
    const reopenedTitle = page.getBySelector("#tab-title-3").element() as TabTitle["el"];

    await expect.element(loneTitle).toHaveProperty("closable", false);

    reopenedTitle.closed = false;
    await expect.element(loneTitle).toHaveProperty("closable", true);
  });
});

describe("theme", () => {
  describe("default", () => {
    themed(() => mount("calcite-tabs"), {
      "--calcite-tab-border-color": {
        shadowSelector: `.${CSS.section}`,
        targetProp: "borderBlockStartColor",
      },
      "--calcite-tab-background-color": {
        targetProp: "backgroundColor",
      },
    });
  });

  describe("with tab-nav", () => {
    themed(() => mount(<calcite-tabs>{createTabsContent()}</calcite-tabs>), {
      "--calcite-tabs-gap": {
        selector: "calcite-tab-nav",
        shadowSelector: `.${TabNavCSS.tabTitleSlotWrapper}`,
        targetProp: "gap",
      },
    });
  });

  describe("bordered", () => {
    themed(() => mount(<calcite-tabs bordered />), {
      "--calcite-tab-background-color": {
        targetProp: "backgroundColor",
      },
      "--calcite-tab-border-color": [
        {
          targetProp: "boxShadow",
        },
        {
          shadowSelector: `.${CSS.section}`,
          targetProp: "borderColor",
        },
      ],
    });

    describe("bottom position", () => {
      themed(() => mount(<calcite-tabs bordered position="bottom" />), {
        "--calcite-tab-border-color": {
          targetProp: "boxShadow",
        },
      });
    });
  });
});
