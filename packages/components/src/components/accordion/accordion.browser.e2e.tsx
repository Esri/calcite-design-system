import { Fragment, h } from "@arcgis/lumina";
import { describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import { mount } from "@arcgis/lumina-compiler/testing";
import { defaults, reflects, hidden, renders, scalePropagates, themed } from "../../tests/common";
import { afterNextFrame } from "../../tests/utils/timing";
import { CSS as ACCORDION_ITEM_CSS } from "../accordion-item/resources";
import { CSS } from "./resources";

const accordionContent = (
  <>
    <calcite-accordion-item heading="Accordion Title 1" id="1">
      <calcite-action icon="brush-tip" label="Paint" scale="s" slot="actions-start" />
      Accordion Item Content
      <calcite-action icon="sound" label="Volume" scale="s" slot="actions-end" />
    </calcite-accordion-item>
    <calcite-accordion-item description="A description" expanded heading="Accordion Title 1" id="2">
      Accordion Item Content
    </calcite-accordion-item>
    <calcite-accordion-item heading="Accordion Title 3" id="3">
      Accordion Item Content
    </calcite-accordion-item>
  </>
);

describe("defaults", () => {
  defaults(
    () => mount("calcite-accordion"),
    [
      {
        propertyName: "appearance",
        defaultValue: "solid",
      },
      {
        propertyName: "iconPosition",
        defaultValue: "end",
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "selectionMode",
        defaultValue: "multiple",
      },
      {
        propertyName: "iconType",
        defaultValue: "chevron",
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-accordion"),
    [
      {
        propertyName: "iconPosition",
        value: "start",
      },
      {
        propertyName: "iconPosition",
        value: "end",
      },
      {
        propertyName: "selectionMode",
        value: "single-persist",
      },
      {
        propertyName: "selectionMode",
        value: "single",
      },
      {
        propertyName: "selectionMode",
        value: "multiple",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-accordion"));
});

describe("renders", () => {
  renders(() => mount("calcite-accordion"), { display: "block" });
});

it.each(["single", "single-persist"] as const)(
  "only collapses the previously expanded item when selecting another in %s mode",
  async (selectionMode) => {
    const collapseHandler = vi.fn();
    const unchangedCollapseHandler = vi.fn();
    await mount(
      <calcite-accordion selection-mode={selectionMode}>
        <calcite-accordion-item heading="First">First content</calcite-accordion-item>
        <calcite-accordion-item
          expanded
          heading="Second"
          oncalciteAccordionItemCollapse={collapseHandler}
        >
          Second content
        </calcite-accordion-item>
        <calcite-accordion-item
          heading="Third"
          oncalciteAccordionItemCollapse={unchangedCollapseHandler}
        >
          Third content
        </calcite-accordion-item>
      </calcite-accordion>,
    );

    const first = page.getByRole("button", { name: "First" });
    const second = page.getByRole("button", { name: "Second" });
    const third = page.getByRole("button", { name: "Third" });
    const content = page.getBySelector(`calcite-accordion-item .${ACCORDION_ITEM_CSS.content}`);
    const firstContent = content.nth(0);
    const secondContent = content.nth(1);
    const thirdContent = content.nth(2);

    await first.click();
    await expect.element(first).toHaveAttribute("aria-expanded", "true");
    await expect.element(second).toHaveAttribute("aria-expanded", "false");
    await expect.element(third).toHaveAttribute("aria-expanded", "false");
    await expect.element(firstContent).toBeVisible();
    await expect.element(secondContent).not.toBeVisible();
    await expect.element(thirdContent).not.toBeVisible();
    await afterNextFrame();

    expect(collapseHandler).toHaveBeenCalledTimes(1);
    expect(unchangedCollapseHandler).not.toHaveBeenCalled();

    await third.click();
    await expect.element(first).toHaveAttribute("aria-expanded", "false");
    await expect.element(third).toHaveAttribute("aria-expanded", "true");
    await expect.element(firstContent).not.toBeVisible();
    await expect.element(thirdContent).toBeVisible();

    await third.click();
    await afterNextFrame();
    const persists = selectionMode === "single-persist";
    await expect.element(third).toHaveAttribute("aria-expanded", String(persists));
    expect(unchangedCollapseHandler).toHaveBeenCalledTimes(persists ? 0 : 1);
  },
);

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-accordion>
          <calcite-accordion-item heading="Item 1" />
          <calcite-accordion-item heading="Item 2" />
        </calcite-accordion>,
        mountOptions,
      ),
    { targetSelector: "calcite-accordion-item" },
  );
});

describe("theme", () => {
  themed(() => mount(<calcite-accordion>{accordionContent}</calcite-accordion>), {
    "--calcite-accordion-background-color": [
      {
        shadowSelector: `.${CSS.accordion}`,
        targetProp: "backgroundColor",
        selector: "calcite-accordion",
      },
      {
        targetProp: "backgroundColor",
        selector: "calcite-accordion-item",
      },
    ],
    "--calcite-accordion-border-color": [
      {
        shadowSelector: `.${CSS.accordion}`,
        targetProp: "borderColor",
        selector: "calcite-accordion",
      },
      {
        shadowSelector: `.${ACCORDION_ITEM_CSS.header}`,
        targetProp: "borderColor",
        selector: "calcite-accordion-item",
      },
      {
        shadowSelector: `.${ACCORDION_ITEM_CSS.content}`,
        targetProp: "borderColor",
        selector: "calcite-accordion-item",
      },
    ],
    "--calcite-accordion-text-color": [
      {
        targetProp: "color",
        selector: "calcite-accordion-item",
      },
      {
        targetProp: "color",
        shadowSelector: `.${ACCORDION_ITEM_CSS.headerContent}`,
        selector: "calcite-accordion-item",
      },
    ],
    "--calcite-accordion-text-color-hover": [
      {
        selector: "calcite-accordion-item[expanded]",
        shadowSelector: `.${ACCORDION_ITEM_CSS.expandIcon}`,
        targetProp: "color",
      },
      {
        selector: "calcite-accordion-item[expanded]",
        shadowSelector: `.${ACCORDION_ITEM_CSS.description}`,
        targetProp: "color",
      },
    ],
    "--calcite-accordion-item-heading-text-color": [
      {
        selector: "calcite-accordion-item",
        shadowSelector: `.${ACCORDION_ITEM_CSS.heading}`,
        targetProp: "color",
      },
    ],
  });
});
