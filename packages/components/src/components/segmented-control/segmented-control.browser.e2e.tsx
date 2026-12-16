import { h } from "@arcgis/lumina";
import { describe, expect, it } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page } from "vitest/browser";
import {
  defaults,
  disabled,
  focusable,
  formAssociated,
  hidden,
  internalLabel,
  labelable,
  reflects,
  renders,
  scalePropagates,
  t9n,
  themed,
} from "../../tests/common";
import { defaultValidity } from "../../tests/common/defaults";
import { CSS as ItemCSS } from "../segmented-control-item/resources";
import { CSS } from "./resources";
import type { SegmentedControl } from "./segmented-control";

it("sets value to undefined when selectedItem is unset", async () => {
  const { el } = await mount<SegmentedControl>(
    <calcite-segmented-control>
      <calcite-segmented-control-item checked value="1">
        one
      </calcite-segmented-control-item>
    </calcite-segmented-control>,
  );

  await expect.element(el).toHaveProperty("value", "1");

  el.selectedItem = undefined;

  await expect.element(el).toHaveProperty("value", undefined);
});

describe("labelable", () => {
  labelable(
    (mountOptions) =>
      mount(
        <calcite-segmented-control>
          <calcite-segmented-control-item value="1" />
          <calcite-segmented-control-item value="2" />
          <calcite-segmented-control-item value="3" />
        </calcite-segmented-control>,
        mountOptions,
      ),
    {
      focusTarget: () => page.getBySelector("calcite-segmented-control-item").first(),
    },
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-segmented-control"),
    [
      {
        propertyName: "selectionAppearance",
        defaultValue: "neutral",
      },
      {
        propertyName: "layout",
        defaultValue: "horizontal",
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },

      {
        propertyName: "width",
        defaultValue: "auto",
      },
      {
        propertyName: "status",
        defaultValue: "idle",
      },
      {
        propertyName: "validationIcon",
        defaultValue: undefined,
      },
      {
        propertyName: "validationMessage",
        defaultValue: undefined,
      },
      {
        propertyName: "validity",
        defaultValue: defaultValidity,
      },
      {
        propertyName: "value",
        defaultValue: undefined,
      },
      {
        propertyName: "selectedItem",
        defaultValue: undefined,
      },
    ],
  );
});

describe("is form-associated", () => {
  describe("unselected value", () => {
    formAssociated(
      () =>
        mount(
          <calcite-segmented-control>
            <calcite-segmented-control-item id="child-1" value="1">
              one
            </calcite-segmented-control-item>
            <calcite-segmented-control-item id="child-2" value="2">
              two
            </calcite-segmented-control-item>
            <calcite-segmented-control-item id="child-3" value="3">
              three
            </calcite-segmented-control-item>
          </calcite-segmented-control>,
        ),
      { testValue: 2, validation: true, changeValueKeys: ["{Space}"] },
    );
  });

  describe("selected-value", () => {
    formAssociated(
      () =>
        mount(
          <calcite-segmented-control>
            <calcite-segmented-control-item id="child-1" value="1">
              one
            </calcite-segmented-control-item>
            <calcite-segmented-control-item checked id="child-2" value="2">
              two
            </calcite-segmented-control-item>
            <calcite-segmented-control-item id="child-3" value="3">
              three
            </calcite-segmented-control-item>
          </calcite-segmented-control>,
        ),
      { testValue: 2 },
    );
  });
});

describe("is focusable", () => {
  describe("focuses the first item if there is no selection", () => {
    focusable(
      () =>
        mount(
          <calcite-segmented-control>
            <calcite-segmented-control-item id="child-1" value="1">
              one
            </calcite-segmented-control-item>
            <calcite-segmented-control-item id="child-2" value="2">
              two
            </calcite-segmented-control-item>
            <calcite-segmented-control-item id="child-3" value="3">
              three
            </calcite-segmented-control-item>
          </calcite-segmented-control>,
        ),
      {
        focusTargetSelector: "#child-1",
      },
    );
  });

  describe("focuses the selected item", () => {
    focusable(
      () =>
        mount(
          <calcite-segmented-control>
            <calcite-segmented-control-item id="child-1" value="1">
              one
            </calcite-segmented-control-item>
            <calcite-segmented-control-item id="child-2" value="2">
              two
            </calcite-segmented-control-item>
            <calcite-segmented-control-item checked id="child-3" value="3">
              three
            </calcite-segmented-control-item>
          </calcite-segmented-control>,
        ),
      {
        focusTargetSelector: "#child-3",
      },
    );
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-segmented-control"),
    [
      {
        propertyName: "scale",
        value: "m",
      },
      {
        propertyName: "layout",
        value: "horizontal",
      },
      {
        propertyName: "selectionAppearance",
        value: "brand",
      },
      {
        propertyName: "width",
        value: "auto",
      },
      {
        propertyName: "status",
        value: "invalid",
      },
      {
        propertyName: "validationIcon",
        value: true,
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-segmented-control"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-segmented-control`));
});

describe("renders", () => {
  renders(
    () =>
      mount(
        <calcite-segmented-control>
          <calcite-segmented-control-item checked icon-start="banana" value="test" />
        </calcite-segmented-control>,
      ),
    { display: "flex" },
  );
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-segmented-control>
          <calcite-segmented-control-item value="1" />
          <calcite-segmented-control-item value="2" />
        </calcite-segmented-control>,
        mountOptions,
      ),
    { targetSelector: "calcite-segmented-control-item" },
  );
});

describe("translation support", () => {
  t9n(() => mount("calcite-segmented-control"));
});

describe("disabled", () => {
  disabled(
    () =>
      mount(
        <calcite-segmented-control>
          <calcite-segmented-control-item value="1" />
          <calcite-segmented-control-item value="2" />
          <calcite-segmented-control-item value="3" />
        </calcite-segmented-control>,
      ),
    { focusTarget: "child" },
  );
});

describe("theme", () => {
  themed(() => mount("calcite-segmented-control"), {
    "--calcite-segmented-control-background-color": {
      shadowSelector: `.${CSS.itemWrapper}`,
      targetProp: "backgroundColor",
    },
    "--calcite-segmented-control-shadow": {
      shadowSelector: `.${CSS.itemWrapper}`,
      targetProp: "boxShadow",
    },
    "--calcite-segmented-control-corner-radius": {
      shadowSelector: `.${CSS.itemWrapper}`,
      targetProp: "borderRadius",
    },
  });

  describe(`selection-appearance="highlight"`, () => {
    themed(
      () =>
        mount(
          <calcite-segmented-control selection-appearance="highlight">
            <calcite-segmented-control-item checked value="1">
              One
            </calcite-segmented-control-item>
          </calcite-segmented-control>,
        ),
      {
        "--calcite-color-brand": {
          selector: "calcite-segmented-control-item",
          shadowSelector: `.${ItemCSS.label}`,
          targetProp: "borderColor",
        },
        "--calcite-color-surface-highlight": {
          selector: "calcite-segmented-control-item",
          shadowSelector: `.${ItemCSS.label}`,
          targetProp: "backgroundColor",
        },
        "--calcite-color-text-highlight": {
          selector: "calcite-segmented-control-item",
          shadowSelector: `.${ItemCSS.label}`,
          targetProp: "color",
        },
      },
    );
  });
});
