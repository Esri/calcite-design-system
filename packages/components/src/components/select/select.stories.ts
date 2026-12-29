import { Option } from "../option/option";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { iconNames } from "../../../.storybook/helpers";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { Select } from "./select";
import "../option/option"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../option-group/option-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./select"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { status, scale } = ATTRIBUTES;
const widthOptions: Select["width"][] = ["auto", "full"];

interface SelectStoryArgs
  extends
    Pick<
      Select,
      "disabled" | "labelText" | "required" | "status" | "width" | "scale" | "validationIcon" | "validationMessage"
    >,
    Pick<Option, "label" | "selected" | "value"> {
  optionDisabled: Option["disabled"];
}

export default {
  title: "Components/Controls/Select",
  args: {
    disabled: false,
    status: status.defaultValue,
    width: widthOptions[0],
    scale: scale.defaultValue,
    validationMessage: "",
    validationIcon: "",
    labelText: "Label text",
    required: false,
    optionDisabled: false,
    label: "fancy label",
    selected: false,
    value: "",
  },
  argTypes: {
    status: {
      options: status.values,
      control: { type: "select" },
    },
    width: {
      options: widthOptions,
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    validationIcon: {
      options: iconNames,
      control: { type: "select" },
    },
  },
};

export const simple = (args: SelectStoryArgs): string => html`
  <div style="width:260px">
    <calcite-select
      ${boolean("disabled", args.disabled)}
      status="${args.status}"
      width="${args.width}"
      scale="${args.scale}"
      ${optionalAttribute("label-text", args.labelText)}
      ${boolean("required", args.required)}
      validation-message="${args.validationMessage}"
      ${optionalAttribute("validation-icon", args.validationIcon)}
    >
      <calcite-option
        ${boolean("disabled", args.optionDisabled)}
        label="${args.label}"
        ${boolean("selected", args.selected)}
        value="${args.value}"
      ></calcite-option>
      <calcite-option
        selected
        label="some fixed option with a very long label set on it to extend past the end"
        value="some-fixed-value"
      ></calcite-option>
      <calcite-option label="another fixed option" value="another-fixed-value"></calcite-option>
    </calcite-select>
  </div>
`;

export const grouped = (): string => html`
  <calcite-select status="idle" width="auto" scale="m">
    <calcite-option-group label="My fancy group label">
      <calcite-option label="fancy label" value="value"></calcite-option>
      <calcite-option label="some fixed option (A)" value="some-fixed-value-a"></calcite-option>
      <calcite-option label="another fixed option (A)" value="another-fixed-value-a"></calcite-option>
    </calcite-option-group>
    <calcite-option-group label="group B (fixed)">
      <calcite-option label="some fixed option (B)" value="some-fixed-value-b"></calcite-option>
      <calcite-option label="another fixed option (B)" value="another-fixed-value-b"></calcite-option>
    </calcite-option-group>
  </calcite-select>
`;

export const darkModeRTL = (): string => html`
  <calcite-select status="idle" width="auto" scale="m" dir="rtl" class="calcite-mode-dark">
    <calcite-option-group label="My fancy group label">
      <calcite-option label="fancy label" value="value"></calcite-option>
      <calcite-option label="some fixed option (A)" value="some-fixed-value-a"></calcite-option>
      <calcite-option label="another fixed option (A)" value="another-fixed-value-a"></calcite-option>
    </calcite-option-group>
    <calcite-option-group label="group B (fixed)">
      <calcite-option label="some fixed option (B)" value="some-fixed-value-b"></calcite-option>
      <calcite-option label="another fixed option (B)" value="another-fixed-value-b"></calcite-option>
    </calcite-option-group>
  </calcite-select>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const disabledAndLargeScaleGetsMediumChevron = (): string => html`
  <calcite-select disabled scale="l">
    <calcite-option label="first" value="1"></calcite-option>
    <calcite-option label="second" value="2"></calcite-option>
  </calcite-select>
`;

export const validationMessageAllScales = (): string => html`
  <style>
    .container {
      display: flex;
      flex-direction: column;
      width: 400px;
      height: 200px;
      gap: 20px;
    }
  </style>
  <div class="container">
    <calcite-select scale="s" validation-message="This field is required." validation-icon status="invalid">
      <calcite-option label="first" value="1"></calcite-option>
      <calcite-option label="second" value="2"></calcite-option>
    </calcite-select>
    <calcite-select scale="m" validation-message="This field is required." validation-icon status="invalid">
      <calcite-option label="first" value="1"></calcite-option>
      <calcite-option label="second" value="2"></calcite-option>
    </calcite-select>
    <calcite-select scale="l" validation-message="This field is required." validation-icon status="invalid">
      <calcite-option label="first" value="1"></calcite-option>
      <calcite-option label="second" value="2"></calcite-option>
    </calcite-select>
  </div>
`;
