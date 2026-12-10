import { h } from "@arcgis/lumina";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import type { Menu } from "./menu";
import arabicMessages from "./assets/t9n/messages.ar.json";
import frenchMessages from "./assets/t9n/messages.fr.json";
import koreanMessages from "./assets/t9n/messages.ko.json";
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

  it("applies menu overrides after the item's messages load", async () => {
    let resolveBundle!: (response: Response) => void;
    const pendingBundle = new Promise<Response>((resolve) => {
      resolveBundle = resolve;
    });
    const originalFetch = window.fetch;
    vi.spyOn(window, "fetch").mockImplementation((input, init) =>
      typeof input === "string" && input.endsWith("/menu/t9n/messages.ko.json")
        ? pendingBundle
        : originalFetch(input, init),
    );
    onTestFinished(() => {
      resolveBundle(new Response(JSON.stringify(koreanMessages)));
      vi.restoreAllMocks();
    });

    const { el } = await mount<Menu>(
      <calcite-menu lang="en">
        <calcite-menu-item data-testid="item" href="#item" label="Item" lang="ko">
          <calcite-menu-item label="Child" slot="submenu-item" />
        </calcite-menu-item>
      </calcite-menu>,
    );
    el.messageOverrides = { open: "Custom open" };
    const button = page.getByTestId("item").getByRole("button");
    await expect.element(button).toHaveAccessibleName("Open");
    resolveBundle(new Response(JSON.stringify(koreanMessages)));
    await expect.element(button).toHaveAccessibleName("Custom open");
    el.messageOverrides = undefined;
    await expect.element(button).toHaveAccessibleName(koreanMessages.open);
  });

  it("uses each item's language and preserves nested menu overrides", async () => {
    const { el } = await mount<Menu>(
      <calcite-menu lang="en">
        <calcite-menu-item data-testid="parent" href="#parent" label="Parent" lang="fr">
          <calcite-menu-item
            data-testid="child"
            href="#child"
            label="Child"
            lang="ar"
            slot="submenu-item"
          >
            <calcite-menu-item label="Grandchild" slot="submenu-item" />
          </calcite-menu-item>
        </calcite-menu-item>
      </calcite-menu>,
    );
    const parent = el.querySelector("calcite-menu-item")!;
    const child = parent.querySelector("calcite-menu-item")!;
    const parentButton = page.getByTestId("parent").getByRole("button").first();
    const childButton = page.getByTestId("child").getByRole("button").first();

    await expect.element(parentButton).toHaveAccessibleName(frenchMessages.open);
    await userEvent.click(parentButton);
    await expect.element(childButton).toHaveAccessibleName(arabicMessages.open);
    await userEvent.click(childButton);
    await expect
      .element(page.getByTestId("child").getByRole("menu", { name: arabicMessages.submenu }))
      .toBeVisible();

    el.messageOverrides = { open: "Show", submenu: "Children" };
    await expect.element(parentButton).toHaveAccessibleName("Show");
    await expect.element(childButton).toHaveAccessibleName("Show");
    await expect.element(page.getByRole("menu", { name: "Children" }).nth(1)).toBeVisible();
    parent.messageOverrides = { open: "Parent open", submenu: "Parent submenu" };
    await expect.element(parentButton).toHaveAccessibleName("Parent open");
    await expect.element(page.getByRole("menu", { name: "Parent submenu" })).toBeVisible();
    await expect.element(childButton).toHaveAccessibleName("Show");

    el.messageOverrides = { open: "Updated open", submenu: "Updated submenu" };
    await expect.element(childButton).toHaveAccessibleName("Updated open");
    await expect.element(page.getByRole("menu", { name: "Updated submenu" })).toBeVisible();
    child.messageOverrides = { open: "Child open" };
    await expect.element(childButton).toHaveAccessibleName("Child open");
    child.messageOverrides = undefined;
    parent.messageOverrides = undefined;
    el.messageOverrides = undefined;
    await expect.element(childButton).toHaveAccessibleName(arabicMessages.open);

    child.removeAttribute("lang");
    await expect.element(childButton).toHaveAccessibleName(frenchMessages.open);
    parent.removeAttribute("lang");
    await expect.element(parentButton).toHaveAccessibleName("Open");
    await expect.element(childButton).toHaveAccessibleName("Open");
    el.lang = "ar";
    await expect.element(parentButton).toHaveAccessibleName(arabicMessages.open);
    await expect.element(childButton).toHaveAccessibleName(arabicMessages.open);
  });

  it("preserves inherited overrides when reconnecting a menu", async () => {
    const { el } = await mount<Menu>(
      <calcite-menu lang="en">
        <calcite-menu-item data-testid="parent" href="#parent" label="Parent">
          <calcite-menu-item data-testid="child" href="#child" label="Child" slot="submenu-item">
            <calcite-menu-item label="Grandchild" slot="submenu-item" />
          </calcite-menu-item>
        </calcite-menu-item>
      </calcite-menu>,
    );
    const container = el.parentElement!;
    const parentButton = page.getByTestId("parent").getByRole("button", { name: "Show" });
    const childButton = page.getByTestId("child").getByRole("button", { name: "Show" });
    el.messageOverrides = { open: "Show", submenu: "Children" };

    await userEvent.click(parentButton);
    await expect.element(page.getByRole("menu", { name: "Children" }).first()).toBeVisible();
    await userEvent.click(childButton);
    await expect.element(page.getByRole("menu", { name: "Children" }).nth(1)).toBeVisible();

    el.remove();
    container.append(el);

    await expect.element(parentButton).toBeVisible();
    await userEvent.click(parentButton);
    await expect.element(childButton).toBeVisible();
    await userEvent.click(childButton);
    await expect.element(page.getByRole("menu", { name: "Children" }).nth(1)).toBeVisible();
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
