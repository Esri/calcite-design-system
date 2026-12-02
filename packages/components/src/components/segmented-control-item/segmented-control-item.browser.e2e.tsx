import { h } from "@arcgis/lumina";
import { describe, expect, it } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page } from "vitest/browser";
import { defaults, hidden, renders, themed } from "../../tests/common";

import { CSS } from "./resources";

describe("defaults", () => {
  defaults(
    () => mount("calcite-segmented-control-item"),
    [{ propertyName: "scale", defaultValue: "m" }],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-segmented-control-item"));
});

describe("renders", () => {
  renders(() => mount("calcite-segmented-control-item"), { display: "flex" });
});

describe("theme", () => {
  it.each(["12px 0px", "12px / 4px"])(
    "preserves the shorthand on inset labels for %s",
    async (radius) => {
      const { el } = await mount(
        <calcite-segmented-control-item style={`--calcite-corner-radius: ${radius}`}>
          Day
        </calcite-segmented-control-item>,
      );
      await expect
        .element(page.elementLocator(el).getBySelector(`.${CSS.label}`))
        .toHaveStyle(
          `border-radius: ${radius}; border-width: 2px; border-style: solid; background-clip: padding-box;`,
        );
    },
  );

  themed(() => mount("calcite-segmented-control-item"), {
    "--calcite-segmented-control-color": {
      shadowSelector: `.${CSS.label}`,
      targetProp: "color",
    },
    "--calcite-segmented-control-background-color": {
      shadowSelector: `.${CSS.label}`,
      targetProp: "backgroundColor",
    },
    "--calcite-segmented-control-corner-radius": {
      shadowSelector: `.${CSS.label}`,
      targetProp: "borderRadius",
    },
    "--calcite-segmented-control-shadow": {
      shadowSelector: `.${CSS.label}`,
      targetProp: "boxShadow",
    },
  });
  themed(
    () =>
      mount(
        <calcite-segmented-control-item icon-start="car">Content</calcite-segmented-control-item>,
      ),
    {
      "--calcite-segmented-control-icon-color": {
        shadowSelector: `.${CSS.icon}`,
        targetProp: "--calcite-icon-color",
      },
    },
  );
  describe("checked", () => {
    themed(() => mount(<calcite-segmented-control-item checked />), {
      "--calcite-segmented-control-item-border-color": {
        shadowSelector: `.${CSS.label}`,
        targetProp: "borderColor",
      },
    });
  });
});
