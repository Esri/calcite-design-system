import { describe, it, expect, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { h } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import {
  accessible,
  defaults,
  focusable,
  hidden,
  reflects,
  renders,
  slots,
  t9n,
  themed,
} from "../../tests/common";
import { CSS, IDS, SLOTS } from "./resources";
import messages from "./assets/t9n/messages.json";
import type { AccordionItem } from "./accordion-item";
import { afterNextFrame } from "../../tests/utils/timing";

describe("accessible", () => {
  accessible(() => mount(<calcite-accordion-item heading="My Heading" />));
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-accordion-item"),
    [
      {
        propertyName: "expanded",
        defaultValue: false,
      },
      {
        propertyName: "headingLevel",
        defaultValue: undefined,
      },
      {
        propertyName: "scale",
        defaultValue: undefined,
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-accordion-item"),
    [
      {
        propertyName: "headingLevel",
        value: 2,
      },
      {
        propertyName: "scale",
        value: "m",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-accordion-item"));
});

describe("renders", () => {
  renders(() => mount("calcite-accordion-item"), { display: "flex" });
});

describe("slots", () => {
  slots(() => mount("calcite-accordion-item"), SLOTS);
});

describe("is focusable", () => {
  focusable(() => mount("calcite-accordion-item"));
});

describe("translation support", () => {
  t9n(() => mount("calcite-accordion-item"));
});

describe("theme", () => {
  const accordionItem = () =>
    mount(
      <calcite-accordion-item
        appearance="solid"
        description="Description"
        expanded
        heading="Heading"
        icon-end="home"
        icon-start="home"
      >
        content
      </calcite-accordion-item>,
    );

  describe("default", () => {
    themed(accordionItem, {
      "--calcite-accordion-item-content-space": {
        targetProp: "padding",
        shadowSelector: `.${CSS.content}`,
      },
      "--calcite-accordion-item-header-background-color": {
        targetProp: "backgroundColor",
        shadowSelector: `.${CSS.header}`,
      },
      "--calcite-accordion-item-header-background-color-hover": {
        targetProp: "backgroundColor",
        shadowSelector: `.${CSS.header}`,
        state: "hover",
      },
      "--calcite-accordion-item-header-background-color-press": {
        targetProp: "backgroundColor",
        shadowSelector: `.${CSS.header}`,
        state: { press: `calcite-accordion-item >>> .${CSS.header}` },
      },
      "--calcite-accordion-item-heading-text-color": {
        shadowSelector: `.${CSS.headerContent}`,
        targetProp: "color",
      },
    });
  });

  describe("icons", () => {
    themed(accordionItem, {
      "--calcite-accordion-item-start-icon-color": {
        shadowSelector: `.${CSS.iconStart}`,
        targetProp: "color",
      },
      "--calcite-accordion-item-end-icon-color": {
        shadowSelector: `.${CSS.iconEnd}`,
        targetProp: "color",
      },
      "--calcite-accordion-item-expand-icon-color": {
        shadowSelector: `.${CSS.expandIcon}`,
        targetProp: "color",
      },
    });
  });
});

it("properly uses ARIA and types", async () => {
  // this test covers a11y relationships not reported by axe-core/accessible test helper
  const { el } = await mount("calcite-accordion-item");

  const headerContent = page.getByRole("button");

  await expect.element(headerContent).toHaveAttribute("aria-expanded", "false");
  await expect.element(headerContent).toHaveAttribute("aria-controls", IDS.section);
  await expect.element(headerContent).toHaveAttribute("type", "button");

  const content = page.getBySelector(`calcite-accordion-item .${CSS.content}`);

  await expect.element(content).toHaveAttribute("aria-labelledby", IDS.sectionToggle);
  await expect.element(content).toHaveProperty("id", IDS.section);

  el.expanded = true;

  await expect.element(headerContent).toHaveAttribute("aria-expanded", "true");
});

it("should emit expanded/collapsed events when toggled", async () => {
  const collapseHandler = vi.fn();
  const expandHandler = vi.fn();
  const { el, reRender } = await mount<AccordionItem>(
    <calcite-accordion-item
      heading="Test"
      oncalciteAccordionItemCollapse={collapseHandler}
      oncalciteAccordionItemExpand={expandHandler}
    />,
  );

  const expandIcon = page.getBySelector(`calcite-accordion-item .${CSS.expandIcon}`);

  el.expanded = true;
  await reRender();
  expect(expandHandler).toHaveBeenCalledTimes(1);
  expect(collapseHandler).toHaveBeenCalledTimes(0);
  await expect.element(expandIcon).toHaveAttribute("title", messages.collapse);

  el.expanded = false;
  await reRender();
  expect(expandHandler).toHaveBeenCalledTimes(1);
  expect(collapseHandler).toHaveBeenCalledTimes(1);
  await expect.element(expandIcon).toHaveAttribute("title", messages.expand);
});

it.each(["single", "single-persist"] as const)(
  "does not emit collapse for unchanged siblings in %s mode",
  async (selectionMode) => {
    const collapseHandler = vi.fn();
    const unchangedCollapseHandler = vi.fn();
    await mount(
      <calcite-accordion selection-mode={selectionMode}>
        <calcite-accordion-item heading="First" />
        <calcite-accordion-item
          expanded
          heading="Second"
          oncalciteAccordionItemCollapse={collapseHandler}
        />
        <calcite-accordion-item
          heading="Third"
          oncalciteAccordionItemCollapse={unchangedCollapseHandler}
        />
      </calcite-accordion>,
    );

    await userEvent.click(page.getByRole("button", { name: "First" }));
    await expect
      .element(page.getByRole("button", { name: "First" }))
      .toHaveAttribute("aria-expanded", "true");
    await expect
      .element(page.getByRole("button", { name: "Second" }))
      .toHaveAttribute("aria-expanded", "false");
    await afterNextFrame();

    expect(collapseHandler).toHaveBeenCalledTimes(1);
    expect(unchangedCollapseHandler).not.toHaveBeenCalled();
  },
);
