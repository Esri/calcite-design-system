import { h } from "@arcgis/lumina";
import { describe, expect, it } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import type { Menu } from "./menu";
import arabicMessages from "./assets/t9n/messages.ar.json";
import frenchMessages from "./assets/t9n/messages.fr.json";
import {
  defaults,
  focusable,
  hidden,
  renders,
  scalePropagates,
  t9n,
  accessible,
  globalProps,
} from "../../tests/common";

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-menu>
        <calcite-menu-item text="calcite" />
      </calcite-menu>,
    ),
  );
});

describe("honors hidden attribute", () => {
  hidden(() =>
    mount(
      <calcite-menu>
        <calcite-menu-item text="calcite" />
      </calcite-menu>,
    ),
  );
});

describe("renders", () => {
  renders(
    () =>
      mount(
        <calcite-menu>
          <calcite-menu-item text="calcite" />
        </calcite-menu>,
      ),
    {
      display: "flex",
    },
  );
});

describe("focusable", () => {
  focusable(
    () =>
      mount(
        <calcite-menu>
          <calcite-menu-item text="calcite" />
        </calcite-menu>,
      ),
    {
      focusTargetSelector: "calcite-menu-item",
    },
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-menu"),
    [
      {
        propertyName: "scale",
        defaultValue: "m",
      },
    ],
  );
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-menu>
          <calcite-menu-item>
            <calcite-menu-item slot="submenu-item" />
          </calcite-menu-item>
        </calcite-menu>,
        mountOptions,
      ),
    { targetSelector: "calcite-menu-item" },
  );
});

describe("keyboard navigation", () => {
  it("bubbles native keydown events and only prevents handled keys", async () => {
    const { el } = await mount<"calcite-menu">(
      <calcite-menu>
        <calcite-menu-item text="Parent" />
      </calcite-menu>,
    );
    const item = el.querySelector("calcite-menu-item")!;
    const keydownEvents: KeyboardEvent[] = [];

    el.parentElement!.addEventListener("keydown", (event) => keydownEvents.push(event));
    await item.setFocus();

    await userEvent.keyboard("{ArrowRight}");
    expect(keydownEvents.at(-1)?.defaultPrevented).toBe(true);

    await userEvent.keyboard("a");
    expect(keydownEvents.at(-1)?.defaultPrevented).toBe(false);
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-menu"));

  it("propagates menu messages through nested submenus", async () => {
    const { el } = await mount<Menu>(
      <calcite-menu lang="en">
        <calcite-menu-item data-testid="parent" href="#parent" label="Parent">
          <calcite-menu-item data-testid="child" href="#child" label="Child" slot="submenu-item">
            <calcite-menu-item label="Grandchild" slot="submenu-item" />
          </calcite-menu-item>
        </calcite-menu-item>
      </calcite-menu>,
    );
    const parent = el.querySelector("calcite-menu-item")!;
    const parentLocator = page.getByTestId("parent");
    const childLocator = page.getByTestId("child");

    el.messageOverrides = { open: "Show", submenu: "Children" };
    await userEvent.click(parentLocator.getByRole("button", { name: "Show" }));
    await expect.element(childLocator.getByRole("button", { name: "Show" })).toBeVisible();
    await userEvent.click(childLocator.getByRole("button", { name: "Show" }));
    await expect.element(page.getByRole("menu", { name: "Children" }).nth(1)).toBeVisible();

    parent.messageOverrides = { open: "Parent open", submenu: "Parent submenu" };
    await expect.element(parentLocator.getByRole("button", { name: "Parent open" })).toBeVisible();
    await expect.element(childLocator.getByRole("button", { name: "Show" })).toBeVisible();
    await expect.element(page.getByRole("menu", { name: "Children" })).toBeVisible();

    el.messageOverrides = { open: "Updated open", submenu: "Updated submenu" };
    await expect.element(childLocator.getByRole("button", { name: "Updated open" })).toBeVisible();
    await expect.element(page.getByRole("menu", { name: "Updated submenu" })).toBeVisible();

    parent.messageOverrides = undefined;
    el.messageOverrides = undefined;
    await expect.element(childLocator.getByRole("button", { name: "Open" })).toBeVisible();
    await expect.element(page.getByRole("menu", { name: "Submenu" }).nth(1)).toBeVisible();
  });

  it("updates menu item messages when the menu language or overrides change", async () => {
    const { el } = await mount<Menu>(
      <calcite-menu lang="en">
        <calcite-menu-item data-testid="item" href="#parent" label="Parent">
          <calcite-menu-item label="Child" slot="submenu-item" />
        </calcite-menu-item>
      </calcite-menu>,
    );
    const item = el.querySelector("calcite-menu-item")!;
    const itemLocator = page.getByTestId("item");

    const openButton = itemLocator.getByRole("button", { name: "Open" });
    await expect.element(openButton).toBeVisible();
    await userEvent.click(openButton);
    await expect.element(page.getByRole("menu", { name: "Submenu" })).toBeVisible();

    el.lang = "fr";
    await expect
      .element(itemLocator.getByRole("button", { name: frenchMessages.open }))
      .toBeVisible();
    await expect.element(page.getByRole("menu", { name: frenchMessages.submenu })).toBeVisible();

    el.messageOverrides = { open: "Custom open", submenu: "Custom submenu" };
    await expect.element(itemLocator.getByRole("button", { name: "Custom open" })).toBeVisible();
    await expect.element(page.getByRole("menu", { name: "Custom submenu" })).toBeVisible();

    item.messageOverrides = { open: "Item open" };
    await expect.element(itemLocator.getByRole("button", { name: "Item open" })).toBeVisible();

    item.messageOverrides = undefined;
    await expect.element(itemLocator.getByRole("button", { name: "Custom open" })).toBeVisible();
    await expect.element(page.getByRole("menu", { name: "Custom submenu" })).toBeVisible();

    el.messageOverrides = undefined;
    await expect
      .element(itemLocator.getByRole("button", { name: frenchMessages.open }))
      .toBeVisible();
    await expect.element(page.getByRole("menu", { name: frenchMessages.submenu })).toBeVisible();

    el.lang = "ar";
    await expect
      .element(itemLocator.getByRole("button", { name: arabicMessages.open }))
      .toBeVisible();
    await expect.element(page.getByRole("menu", { name: arabicMessages.submenu })).toBeVisible();
  });
});

describe("global props", () => {
  globalProps(
    () =>
      mount<"calcite-menu">(
        <calcite-menu role="menu">
          <calcite-menu-item data-testid="menu-item" text="Item" />
        </calcite-menu>,
      ),
    () => page.getBySelector("ul").first(),
    {
      role: "menu",
    },
    {
      role: "menubar",
    },
  );
});
