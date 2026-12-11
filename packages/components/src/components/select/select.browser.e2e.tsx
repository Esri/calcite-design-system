import { h } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { TemplateResult } from "lit/html.js";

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
  t9n,
  accessible,
  themed,
} from "../../tests/common";
import { defaultValidity } from "../../tests/common/defaults";
import { afterNextFrame } from "../../tests/utils/timing";
import type { Option } from "../option/option";
import { Select } from "./select";
import { CSS } from "./resources";

it.for(["unsetting the value", "deselecting the selected option"])(
  "can reselect the same option after %s",
  async (clearAction) => {
    const changeSpy = vi.fn();
    const { container } = await mount(
      <form>
        <calcite-select label="Choice" name="choice" oncalciteSelectChange={changeSpy} required>
          <calcite-option value="">Empty</calcite-option>
          <calcite-option-group label="Numbers">
            <calcite-option id="two" value="two">
              Two
            </calcite-option>
            <calcite-option value="four">Four</calcite-option>
          </calcite-option-group>
        </calcite-select>
      </form>,
    );
    const form = container.querySelector("form")!;
    const el = form.querySelector("calcite-select")!;
    const nativeSelect = page.getByRole("combobox", { name: "Choice" });
    const two = el.querySelector<Option["el"]>("calcite-option#two")!;
    await userEvent.tab();
    await expect.element(nativeSelect).toHaveFocus();
    await userEvent.keyboard("t");
    await expect.element(el).toHaveProperty("selectedOption", two);
    await expect.element(el).toHaveProperty("validity.valueMissing", false);
    expect(new FormData(form).get("choice")).toBe("two");
    await afterNextFrame();
    expect(changeSpy).toHaveBeenCalledTimes(1);

    if (clearAction === "unsetting the value") {
      el.value = undefined;
    } else {
      two.selected = false;
    }

    await expect.element(el).toHaveProperty("selectedOption", undefined);
    await expect.element(el).toHaveProperty("value", undefined);
    await expect.element(nativeSelect).toHaveProperty("selectedIndex", -1);
    await expect.element(two).not.toHaveAttribute("selected");
    await expect.element(el).toHaveProperty("validity.valueMissing", true);
    expect(new FormData(form).get("choice")).toBeNull();
    await afterNextFrame();
    expect(changeSpy).toHaveBeenCalledTimes(1);

    const extraOption = document.createElement("calcite-option");
    extraOption.textContent = "Extra";
    el.append(extraOption);
    await expect.element(nativeSelect).toHaveProperty("options.length", 4);
    await expect.element(nativeSelect).toHaveProperty("selectedIndex", -1);

    await userEvent.keyboard("t");
    await expect.element(el).toHaveProperty("selectedOption", two);
    await expect.element(el).toHaveProperty("value", "two");
    await expect.element(nativeSelect).toHaveValue("two");
    await expect.element(two).toHaveAttribute("selected");
    await afterNextFrame();
    expect(changeSpy).toHaveBeenCalledTimes(2);

    form.reset();
    await expect.element(el).toHaveProperty("value", "");
    await expect.element(nativeSelect).toHaveProperty("selectedIndex", 0);
  },
);

it("keeps the replacement when options are deselected and selected together", async () => {
  const { el } = await mount<Select>(
    <calcite-select label="Choice">
      <calcite-option value="one">One</calcite-option>
      <calcite-option value="two">Two</calcite-option>
    </calcite-select>,
  );
  const [first, second] = el.querySelectorAll("calcite-option");
  const nativeSelect = page.getByRole("combobox", { name: "Choice" });
  await expect.element(el).toHaveProperty("selectedOption", first);

  first.selected = false;
  second.selected = true;
  await expect.element(el).toHaveProperty("selectedOption", second);
  await expect.element(nativeSelect).toHaveValue("two");

  first.selected = true;
  second.selected = false;
  await expect.element(el).toHaveProperty("selectedOption", first);
  await expect.element(nativeSelect).toHaveValue("one");
});

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-select", mountOptions));
});

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-select label="required-for-a11y-test">
        <calcite-option>uno</calcite-option>
        <calcite-option>dos</calcite-option>
        <calcite-option>tres</calcite-option>
      </calcite-select>,
    ),
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-select"),
    [
      { propertyName: "scale", defaultValue: "m" },
      { propertyName: "status", defaultValue: "idle" },
      { propertyName: "validationIcon", defaultValue: undefined },
      { propertyName: "validationMessage", defaultValue: undefined },
      { propertyName: "value", defaultValue: undefined },
      { propertyName: "selectedOption", defaultValue: undefined },
      {
        propertyName: "validity",
        defaultValue: defaultValidity,
      },
    ],
  );
});

describe("is form-associated", () => {
  formAssociated(
    () =>
      mount(
        <calcite-select name="calciteSelect">
          <calcite-option />
          <calcite-option>uno</calcite-option>
          <calcite-option>dos</calcite-option>
          <calcite-option>tres</calcite-option>
        </calcite-select>,
      ),
    {
      testValue: "dos",
      validation: true,
      // we use <select>'s char-matching behavior vs navigating with arrows + space/enter
      // due to the context menu not being accessible in the browser rendering environment
      changeValueKeys: ["t"],
    },
  );
});

function renderSelect(): TemplateResult {
  return (
    <calcite-select label="required-for-a11y-test">
      <calcite-option>uno</calcite-option>
      <calcite-option>dos</calcite-option>
      <calcite-option>tres</calcite-option>
    </calcite-select>
  );
}

describe("reflects", () => {
  reflects(
    () => mount<Select>(renderSelect()),
    [
      {
        propertyName: "disabled",
        value: true,
      },
      {
        propertyName: "scale",
        value: "m",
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
  hidden(() => mount("calcite-select"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-select`));
});

describe("renders", () => {
  renders(() => mount(renderSelect()), { display: "flex" });
});

describe("is focusable", () => {
  focusable(() => mount(renderSelect()));
});

describe("translation support", () => {
  t9n(() => mount("calcite-select"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-select"));
});

describe("theme", () => {
  themed(
    () =>
      mount(
        <calcite-select label="calcite select">
          <calcite-option value="high">uno</calcite-option>
          <calcite-option value="medium">dos</calcite-option>
          <calcite-option value="low">tres</calcite-option>
        </calcite-select>,
      ),
    {
      "--calcite-select-font-size": {
        shadowSelector: `.${CSS.select}`,
        targetProp: "fontSize",
      },
      "--calcite-select-text-color": {
        shadowSelector: `.${CSS.select}`,
        targetProp: "color",
      },
      "--calcite-select-border-color": [
        {
          shadowSelector: `.${CSS.select}`,
          targetProp: "borderColor",
        },
        {
          shadowSelector: `.${CSS.iconContainer}`,
          targetProp: "borderColor",
        },
      ],
      "--calcite-select-icon-color": {
        shadowSelector: `.${CSS.icon}`,
        targetProp: "color",
      },
      "--calcite-select-icon-color-hover": {
        shadowSelector: `.${CSS.icon}`,
        targetProp: "color",
        state: "hover",
      },
      "--calcite-select-background-color": {
        shadowSelector: `.${CSS.select}`,
        targetProp: "backgroundColor",
      },
      "--calcite-select-corner-radius": {
        shadowSelector: `.${CSS.select}`,
        targetProp: "borderRadius",
      },
      "--calcite-select-shadow": {
        shadowSelector: `.${CSS.select}`,
        targetProp: "boxShadow",
      },
    },
  );
});
