import { h } from "@arcgis/lumina";
import { describe, it, expect } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import type { Block } from "./block";

import {
  defaults,
  reflects,
  hidden,
  renders,
  slots,
  delegatesToFloatingUiOwningComponent,
  focusable,
  handlesActionMenuPlacements,
  t9n,
  disabled,
  accessible,
  scalePropagates,
  topLayer,
  themed,
} from "../../tests/common";
import { defaultEndMenuPlacement } from "../../controllers/useFloatingUi";
import { mockConsole } from "../../tests/utils/logging";
import { CSS as DropdownCSS } from "../dropdown/resources";
import { CSS, IDS, SLOTS } from "./resources";

mockConsole();

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-block description="description" expandable expanded heading="heading">
        <div>content</div>
      </calcite-block>,
    ),
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-block"),
    [
      {
        propertyName: "collapsible",
        defaultValue: false,
      },
      {
        propertyName: "expandable",
        defaultValue: false,
      },
      {
        propertyName: "dragDisabled",
        defaultValue: false,
      },
      {
        propertyName: "headingLevel",
        defaultValue: undefined,
      },
      {
        propertyName: "expanded",
        defaultValue: false,
      },
      {
        propertyName: "overlayPositioning",
        defaultValue: "absolute",
      },
      {
        propertyName: "menuPlacement",
        defaultValue: defaultEndMenuPlacement,
      },
      {
        propertyName: "menuFlipPlacements",
        defaultValue: undefined,
      },
      {
        propertyName: "sortHandleOpen",
        defaultValue: false,
      },
      {
        propertyName: "sortDisabled",
        defaultValue: false,
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
    ],
  );
});

describe("setFocus", () => {
  describe("focuses block heading toggle", () => {
    focusable(
      () =>
        mount(
          <calcite-block description="summary" expandable expanded heading="Heading">
            <calcite-block-section expanded text="input block-section">
              <calcite-input
                icon="form-field"
                placeholder="This is an input field... enter something here"
              />
            </calcite-block-section>
          </calcite-block>,
        ),
      {
        shadowFocusTargetSelector: `.${CSS.toggle}`,
      },
    );
  });

  const blockSectionClass = "my-block-section";
  describe("focuses block section", () => {
    focusable(
      () =>
        mount(
          <calcite-block description="summary" expanded heading="Heading">
            <calcite-block-section class={blockSectionClass} expanded text="input block-section">
              <calcite-input
                icon="form-field"
                placeholder="This is an input field... enter something here"
              />
            </calcite-block-section>
          </calcite-block>,
        ),
      {
        focusTargetSelector: `.${blockSectionClass}`,
      },
    );
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-block"),
    [
      {
        propertyName: "collapsible",
        value: true,
      },
      {
        propertyName: "expandable",
        value: true,
      },
      {
        propertyName: "headingLevel",
        value: 2,
      },
      {
        propertyName: "expanded",
        value: true,
      },
      {
        propertyName: "overlayPositioning",
        value: "fixed",
      },
      {
        propertyName: "menuPlacement",
        value: "bottom",
      },
      {
        propertyName: "dragDisabled",
        value: true,
      },
      {
        propertyName: "sortHandleOpen",
        value: true,
      },
      {
        propertyName: "scale",
        value: "m",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-block"));
});

describe("renders", () => {
  renders(() => mount("calcite-block"), { display: "flex" });
});

it("shows and hides content as expanded changes", async () => {
  const { el } = await mount<Block>(
    <calcite-block heading="heading">
      <div>content</div>
    </calcite-block>,
  );
  const content = page.getBySelector(`#${IDS.content}`);

  await expect.element(content).not.toBeVisible();

  el.expanded = true;
  await expect.element(content).toBeVisible();

  el.expanded = false;
  await expect.element(content).not.toBeVisible();
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-block>
          <calcite-block-section />
        </calcite-block>,
        mountOptions,
      ),
    { targetSelector: "calcite-block-section, calcite-action-menu" },
  );
});

describe("slots", () => {
  slots(() => mount("calcite-block"), SLOTS);
});

describe("floating-ui", () => {
  describe("delegates to floating-ui-owner component", () => {
    delegatesToFloatingUiOwningComponent(
      () =>
        mount(
          <calcite-block>
            <calcite-action icon="plus" label="Add" slot="header-menu-actions" />
          </calcite-block>,
        ),
      "calcite-action-menu",
    );
  });

  describe("handles action-menu placement and flipPlacements", () => {
    handlesActionMenuPlacements(() =>
      mount(
        <calcite-block description="description" heading="heading">
          <calcite-action icon="banana" slot={SLOTS.headerMenuActions} text="test" />
          <div class="content">content</div>
        </calcite-block>,
      ),
    );
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-block"));
});

describe("top layer placement", () => {
  topLayer(() => mount(<calcite-block dragHandle heading="heading" />), {
    openProp: "sortHandleOpen",
    openEventName: "calciteBlockSortHandleOpen",
    closeEventName: "calciteBlockSortHandleClose",
    topLayerTarget: page.getBySelector(`.${DropdownCSS.wrapper}[popover]`),
  });
});

describe("disabled", () => {
  disabled(() => mount(<calcite-block description="description" expandable heading="heading" />));
});

describe("a11y attributes", () => {
  it("should omit aria-busy when not loading and set it when loading", async () => {
    const { reRender, el } = await mount<Block>(<calcite-block heading="heading" />);
    const container = page.getByRole("article");

    await expect.element(container).not.toHaveAttribute("aria-busy");

    el.loading = true;
    await reRender();

    await expect.element(container).toHaveAttribute("aria-busy", "true");
  });

  it("should omit aria-busy on sortable blocks when not loading and set it when loading", async () => {
    const { el, reRender } = await mount(
      <calcite-block-group drag-enabled label="Group">
        <calcite-block heading="heading" />
      </calcite-block-group>,
    );
    const block = el.querySelector<Block["el"]>("calcite-block")!;
    const container = page.getByRole("article");

    await expect.element(container).not.toHaveAttribute("aria-busy");

    block.loading = true;
    await reRender();

    await expect.element(container).toHaveAttribute("aria-busy", "true");
  });
});

it("slotted heading precedes heading property", async () => {
  await mount(
    <calcite-block heading="heading">
      <div slot="heading">slotted heading</div>
    </calcite-block>,
  );

  const heading = page.getByText("heading", { exact: true });
  const slottedHeading = page.getByText("slotted heading", { exact: true });
  await expect.element(slottedHeading).toBeVisible();
  await expect.element(slottedHeading).toHaveTextContent("slotted heading");
  await expect.element(heading).not.toBeVisible();
});

it("slotted description precedes description property", async () => {
  await mount(
    <calcite-block description="description">
      <div slot="description">slotted description</div>
    </calcite-block>,
  );

  const description = page.getByText("description", { exact: true });
  const slottedDescription = page.getByText("slotted description", { exact: true });
  await expect.element(slottedDescription).toBeVisible();
  await expect.element(slottedDescription).toHaveTextContent("slotted description");
  await expect.element(description).not.toBeVisible();
});

describe("theme", () => {
  describe("default", () => {
    themed(
      () =>
        mount(
          <calcite-block
            description="description"
            expandable
            expanded
            heading="heading"
            icon-end="pen"
            icon-start="pen"
          >
            <calcite-icon icon="compass" slot="content-start" />
            <calcite-icon icon="compass" slot="content-end" />
            <div>content</div>
          </calcite-block>,
        ),
      {
        "--calcite-block-background-color": {
          targetProp: "backgroundColor",
        },
        "--calcite-block-border-color": {
          targetProp: "borderColor",
        },
        "--calcite-block-content-space": [
          {
            shadowSelector: `section.${CSS.content}`,
            targetProp: "paddingBlock",
          },
          {
            shadowSelector: `section.${CSS.content}`,
            targetProp: "paddingInline",
          },
        ],
        "--calcite-block-header-background-color-hover": {
          shadowSelector: `.${CSS.toggle}`,
          targetProp: "backgroundColor",
          state: "hover",
        },
        "--calcite-block-header-background-color-press": {
          shadowSelector: `.${CSS.toggle}`,
          targetProp: "backgroundColor",
          state: { press: `calcite-block >>> .${CSS.toggle}` },
        },
        "--calcite-block-heading-text-color": {
          shadowSelector: `.${CSS.heading}`,
          targetProp: "color",
          state: { press: { attribute: "class", value: CSS.heading } },
        },
        "--calcite-block-description-text-color": {
          shadowSelector: `.${CSS.description}`,
          targetProp: "color",
        },
        "--calcite-block-icon-start-color": {
          shadowSelector: `.${CSS.iconStart}`,
          targetProp: "color",
        },
        "--calcite-block-icon-end-color": {
          shadowSelector: `.${CSS.iconEnd}`,
          targetProp: "color",
        },
        "--calcite-block-expandable-icon-color": {
          shadowSelector: `.${CSS.toggleIcon}`,
          targetProp: "color",
        },
        "--calcite-block-expandable-icon-color-hover": {
          shadowSelector: `.${CSS.toggleIcon}`,
          targetProp: "color",
          state: "hover",
        },
      },
    );
  });

  describe("collapsed", () => {
    themed(() => mount(<calcite-block heading="heading" />), {
      "--calcite-block-heading-text-color": {
        shadowSelector: `.${CSS.heading}`,
        targetProp: "color",
      },
    });
  });

  describe("toggleDisplay", () => {
    it("should toggle the expanded state when the toggleDisplay is switch", async () => {
      const { el } = await mount(
        <calcite-block expandable heading="heading" toggle-display="switch">
          <div>content</div>
        </calcite-block>,
      );
      await expect.element(el).toHaveProperty("expanded", false);

      await userEvent.click(el);
      await expect.element(el).toHaveProperty("expanded", true);
      const slottedEl = page.getByText("content");
      await expect.element(slottedEl).toBeVisible();
    });
  });

  describe("deprecated", () => {
    themed(
      () =>
        mount(
          <calcite-block
            description="description"
            expandable
            expanded
            heading="heading"
            icon-end="pen"
            icon-start="pen"
          >
            <calcite-icon icon="compass" slot="content-start" />
            <calcite-icon icon="compass" slot="content-end" />
            <div>content</div>
          </calcite-block>,
        ),
      {
        "--calcite-block-header-background-color": {
          shadowSelector: `.${CSS.toggle}`,
          targetProp: "backgroundColor",
        },
        "--calcite-block-icon-color": [
          {
            shadowSelector: `.${CSS.iconStart}`,
            targetProp: "color",
          },
          {
            shadowSelector: `.${CSS.iconEnd}`,
            targetProp: "color",
          },
          {
            shadowSelector: `.${CSS.toggleIcon}`,
            targetProp: "color",
          },
        ],
        "--calcite-block-icon-color-hover": {
          shadowSelector: `.${CSS.toggleIcon}`,
          targetProp: "color",
          state: "hover",
        },
        "--calcite-block-collapsible-icon-color": {
          shadowSelector: `.${CSS.toggleIcon}`,
          targetProp: "color",
        },
        "--calcite-block-collapsible-icon-color-hover": {
          shadowSelector: `.${CSS.toggleIcon}`,
          targetProp: "color",
          state: "hover",
        },
      },
    );
  });
});
