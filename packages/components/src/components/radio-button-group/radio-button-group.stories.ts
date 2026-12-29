import { iconNames } from "../../../.storybook/helpers";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { RadioButtonGroup } from "./radio-button-group";
import "../button/button"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../label/label"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../radio-button/radio-button"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./radio-button-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { layout, scale, status } = ATTRIBUTES;

interface RadioButtonGroupStoryArgs extends Pick<
  RadioButtonGroup,
  "disabled" | "labelText" | "layout" | "required" | "scale" | "status" | "validationIcon" | "validationMessage"
> {
  hidden: boolean;
}

export default {
  title: "Components/Controls/Radio/Radio Button Group",
  args: {
    disabled: false,
    hidden: false,
    labelText: "Label text",
    layout: layout.defaultValue,
    required: false,
    scale: scale.defaultValue,
    status: status.defaultValue,
    validationIcon: "",
    validationMessage: "",
  },
  argTypes: {
    layout: {
      options: layout.values.filter(
        (option) =>
          option !== "grid" &&
          option !== "inline" &&
          option !== "center" &&
          option !== "auto" &&
          option !== "fixed" &&
          option !== "none" &&
          option !== "horizontal-single",
      ),
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    status: {
      options: status.values,
      control: { type: "select" },
    },
    validationIcon: {
      options: ["", ...iconNames],
      control: { type: "select" },
    },
  },
};

export const simple = (args: RadioButtonGroupStoryArgs): string => html`
  <calcite-radio-button-group
    name="simple"
    ${boolean("disabled", args.disabled)}
    ${boolean("hidden", args.hidden)}
    ${optionalAttribute("label-text", args.labelText)}
    layout="${args.layout}"
    ${boolean("required", args.required)}
    scale="${args.scale}"
    status="${args.status}"
    ${optionalAttribute("validation-icon", args.validationIcon)}
    validation-message="${args.validationMessage}"
  >
    <calcite-label layout="inline">
      <calcite-radio-button value="react"></calcite-radio-button>
      React
    </calcite-label>
    <calcite-label layout="inline">
      <calcite-radio-button value="ember"></calcite-radio-button>
      Ember
    </calcite-label>
    <calcite-label layout="inline">
      <calcite-radio-button value="angular"></calcite-radio-button>
      Angular
    </calcite-label>
    <calcite-label layout="inline">
      <calcite-radio-button value="vue"></calcite-radio-button>
      Vue
    </calcite-label>
  </calcite-radio-button-group>
`;

export const darkModeRTL = (): string => html`
  <calcite-radio-button-group
    class="calcite-mode-dark"
    dir="rtl"
    name="dark"
    layout="vertical"
    validation-icon
    validation-message="This should not appear because the status is not 'invalid'"
  >
    <calcite-label layout="inline">
      <calcite-radio-button value="react" checked></calcite-radio-button>
      React
    </calcite-label>
    <calcite-label layout="inline">
      <calcite-radio-button value="ember"></calcite-radio-button>
      Ember
    </calcite-label>
    <calcite-label layout="inline">
      <calcite-radio-button value="angular"></calcite-radio-button>
      Angular
    </calcite-label>
    <calcite-label layout="inline">
      <calcite-radio-button value="vue"></calcite-radio-button>
      Vue
    </calcite-label>
  </calcite-radio-button-group>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const validationMessage = (): string => html`
  <style>
    .container {
      display: flex;
      flex-direction: column;
      width: 400px;
      height: 200px;
      gap: 20px;
    }
  </style>
  <form>
    <div class="container">
      <calcite-radio-button-group
        layout="horizontal"
        name="validation-s"
        required
        scale="s"
        status="invalid"
        validation-icon
        validation-message="Please select an option."
      >
        <calcite-label layout="inline" scale="s">
          <calcite-radio-button value="one" scale="s"></calcite-radio-button>
          One
        </calcite-label>
        <calcite-label layout="inline" scale="s">
          <calcite-radio-button value="two" scale="s"></calcite-radio-button>
          Two
        </calcite-label>
        <calcite-label layout="inline" scale="s">
          <calcite-radio-button value="three" scale="s"></calcite-radio-button>
          Three
        </calcite-label>
      </calcite-radio-button-group>

      <calcite-radio-button-group
        layout="horizontal"
        name="validation-m"
        required
        scale="m"
        status="invalid"
        validation-icon
        validation-message="Please select an option."
      >
        <calcite-label layout="inline" scale="m">
          <calcite-radio-button value="one" scale="m"></calcite-radio-button>
          One
        </calcite-label>
        <calcite-label layout="inline" scale="m">
          <calcite-radio-button value="two" scale="m"></calcite-radio-button>
          Two
        </calcite-label>
        <calcite-label layout="inline" scale="m">
          <calcite-radio-button value="three" scale="m"></calcite-radio-button>
          Three
        </calcite-label>
      </calcite-radio-button-group>

      <calcite-radio-button-group
        layout="horizontal"
        name="validation-l"
        required
        scale="l"
        status="invalid"
        validation-icon
        validation-message="Please select an option."
      >
        <calcite-label layout="inline" scale="l">
          <calcite-radio-button value="one" scale="l"></calcite-radio-button>
          One
        </calcite-label>
        <calcite-label layout="inline" scale="l">
          <calcite-radio-button value="two" scale="l"></calcite-radio-button>
          Two
        </calcite-label>
        <calcite-label layout="inline" scale="l">
          <calcite-radio-button value="three" scale="l"></calcite-radio-button>
          Three
        </calcite-label>
      </calcite-radio-button-group>
      <calcite-button type="submit">Submit</calcite-button>
      <calcite-button type="reset" kind="danger">Reset</calcite-button>
    </div>
  </form>
`;
