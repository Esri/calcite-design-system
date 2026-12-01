import { h } from "@arcgis/lumina";
import { describe, expect, it } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page } from "vitest/browser";
import {
  defaults,
  disabled,
  focusable,
  hidden,
  renders,
  slots,
  accessible,
  themed,
} from "../../tests/common";
import { CSS, SLOTS } from "./resources";

describe("defaults", () => {
  defaults(() => mount("calcite-swatch"), [{ propertyName: "scale", defaultValue: "m" }]);
});

describe("accessible", () => {
  describe("default", () => {
    accessible(() => mount("calcite-swatch"));
  });

  describe("selected + value", () => {
    accessible(() => mount(<calcite-swatch label="swatch" selected value="123" />));
  });

  describe("color + value", () => {
    accessible(() => mount(<calcite-swatch color="#c0ffee" label="swatch" value="123" />));
  });

  describe("color + selected + value", () => {
    accessible(() => mount(<calcite-swatch color="#c0ffee" label="swatch" selected value="123" />));
  });
});

describe("disabled", () => {
  disabled(() => mount(<calcite-swatch interactive />));
});

describe("is focusable", () => {
  focusable(() => mount(<calcite-swatch interactive />));
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-swatch"));
});

describe("renders", () => {
  renders(() => mount("calcite-swatch"), { display: "block" });
});

describe("slots", () => {
  slots(() => mount("calcite-swatch"), SLOTS);
});

describe("themed", () => {
  it.each([undefined, "#007ac2", "rgba(0, 122, 194, 0.4)"])(
    "preserves the shorthand on the outline for %s",
    async (color) => {
      const { el } = await mount(
        <calcite-swatch color={color} style="--calcite-corner-radius: 12px 0px" />,
      );
      const container = page.elementLocator(el).getBySelector(`.${CSS.container}`);
      await expect.element(container).toHaveStyle("border-radius: 12px 0px;");
      const outline = getComputedStyle(container.element(), "::after");
      expect(outline.borderRadius).toBe("12px 0px");
      expect(outline.borderStyle).toBe("solid");
    },
  );

  describe("global corner radius", () => {
    themed(() => mount("calcite-swatch"), {
      "--calcite-corner-radius": [
        { shadowSelector: `.${CSS.container}`, targetProp: "borderRadius" },
        { shadowSelector: `.${CSS.swatch}`, targetProp: "borderRadius" },
        { shadowSelector: `.${CSS.imageContainer}`, targetProp: "borderRadius" },
        { shadowSelector: `.${CSS.container}::after`, targetProp: "borderRadius" },
      ],
    });
  });

  describe("default", () => {
    themed(() => mount("calcite-swatch"), {
      "--calcite-swatch-corner-radius": [
        { shadowSelector: `.${CSS.container}`, targetProp: "borderRadius" },
        { shadowSelector: `.${CSS.container}::after`, targetProp: "borderRadius" },
      ],
    });
  });
  describe("solid", () => {
    themed(() => mount(<calcite-swatch color="#ff8200" />), {
      "--calcite-swatch-corner-radius": [
        { shadowSelector: `.${CSS.container}::after`, targetProp: "borderRadius" },
      ],
    });
  });
  describe("transparent", () => {
    themed(() => mount(<calcite-swatch color="rgba(255, 255, 255, 0.5)" />), {
      "--calcite-swatch-corner-radius": [
        { shadowSelector: `.${CSS.container}::after`, targetProp: "borderRadius" },
      ],
    });
  });
});
