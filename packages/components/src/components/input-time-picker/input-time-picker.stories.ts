import { iconNames } from "../../../.storybook/helpers";
import { boolean, createBreakpointStories, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { InputTimePicker } from "./input-time-picker";
import "./input-time-picker"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../label/label"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { hourFormat, menuPlacement, scale, status } = ATTRIBUTES;

interface InputTimePickerStoryArgs extends Pick<
  InputTimePicker,
  | "clearable"
  | "disabled"
  | "hourFormat"
  | "labelText"
  | "max"
  | "min"
  | "open"
  | "placeholder"
  | "placement"
  | "readOnly"
  | "required"
  | "scale"
  | "status"
  | "step"
  | "validationIcon"
  | "validationMessage"
  | "value"
> {
  hidden: boolean;
}

export default {
  title: "Components/Controls/Time/Input Time Picker",
  args: {
    clearable: false,
    disabled: false,
    hidden: false,
    hourFormat: undefined,
    labelText: "Label text",
    max: "",
    min: "",
    open: false,
    placement: menuPlacement.defaultValue,
    readOnly: false,
    required: false,
    scale: scale.defaultValue,
    status: status.defaultValue,
    step: 1,
    validationMessage: "",
    validationIcon: "",
    value: "10:37",
  },
  argTypes: {
    hourFormat: {
      options: hourFormat.values,
      control: { type: "select" },
    },
    placement: {
      options: menuPlacement.values,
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
      options: iconNames,
      control: { type: "select" },
    },
  },
};

export const simple = (args: InputTimePickerStoryArgs): string => html`
  <calcite-input-time-picker
    ${boolean("clearable", args.clearable)}
    ${boolean("disabled", args.disabled)}
    ${boolean("hidden", args.hidden)}
    hour-format="${args.hourFormat}"
    ${optionalAttribute("label-text", args.labelText)}
    max="${args.max}"
    min="${args.min}"
    placeholder="${args.placeholder}"
    placement="${args.placement}"
    ${boolean("read-only", args.readOnly)}
    ${boolean("required", args.required)}
    scale="${args.scale}"
    status="${args.status}"
    step="${args.step}"
    validation-message="${args.validationMessage}"
    ${optionalAttribute("validation-icon", args.validationIcon)}
    value="${args.value}"
  >
  </calcite-input-time-picker>
`;

export const deciSeconds = (): string => html`
  <calcite-input-time-picker step="0.1" value="10:37:09.5" open> </calcite-input-time-picker>
`;

export const centiseconds = (): string => html`
  <calcite-input-time-picker step="0.01" value="10:37:09.06" open> </calcite-input-time-picker>
`;

export const milliseconds = (): string => html`
  <calcite-input-time-picker step="0.001" value="10:37:09.023" open> </calcite-input-time-picker>
`;

export const disabled = (): string =>
  html`<calcite-input-time-picker disabled scale="l" icon step="1" value="01:02"></calcite-input-time-picker>`;

export const scales = (): string => html`
  <div style="display: flex; gap: 20px">
    <div style="display: flex; flex-direction: column; gap: 10px">
      <calcite-label>
        value
        <calcite-input-time-picker scale="s" icon value="01:02"></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        value
        <calcite-input-time-picker scale="m" icon value="01:02"></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        value
        <calcite-input-time-picker scale="l" icon value="01:02"></calcite-input-time-picker>
      </calcite-label>
    </div>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <calcite-label>
        placeholder
        <calcite-input-time-picker scale="s" icon placeholder="With placeholder text"></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        placeholder
        <calcite-input-time-picker scale="m" icon placeholder="With placeholder text"></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        placeholder
        <calcite-input-time-picker scale="l" icon placeholder="With placeholder text"></calcite-input-time-picker>
      </calcite-label>
    </div>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <calcite-label>
        placeholder + value
        <calcite-input-time-picker
          scale="s"
          icon
          placeholder="With placeholder text"
          value="01:02"
        ></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        placeholder + value
        <calcite-input-time-picker
          scale="m"
          icon
          placeholder="With placeholder text"
          value="01:02"
        ></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        placeholder + value
        <calcite-input-time-picker
          scale="l"
          icon
          placeholder="With placeholder text"
          value="01:02"
        ></calcite-input-time-picker>
      </calcite-label>
    </div>
    <div style="display: flex; flex-direction: column; gap: 10px">
      <calcite-label>
        no placeholder + no value
        <calcite-input-time-picker scale="s" icon></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        no placeholder + no value
        <calcite-input-time-picker scale="m" icon></calcite-input-time-picker>
      </calcite-label>
      <calcite-label>
        no placeholder + no value
        <calcite-input-time-picker scale="l" icon></calcite-input-time-picker>
      </calcite-label>
    </div>
  </div>
`;

export const darkModeRTL = (): string => html`
  <calcite-input-time-picker
    class="calcite-mode-dark"
    value="22:37"
    step="1"
    validation-message="This should not appear because the status is not 'invalid'"
  >
  </calcite-input-time-picker>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const open = (): string => html` <calcite-input-time-picker value="10:37" open> </calcite-input-time-picker> `;

export const frenchCanadianLocale = (): string => html`
  <calcite-input-time-picker lang="fr-CA" value="10:37:45.321" step=".001" hour-format="12" open>
  </calcite-input-time-picker>
`;

export const koreanLocale = (): string => html`
  <calcite-input-time-picker lang="ko" value="10:37" step="1" open> </calcite-input-time-picker>
`;

export const arabicLocaleNumberingSystem = (): string => html`
  <calcite-input-time-picker dir="rtl" lang="ar" numbering-system="arab" step="1" value="1:33:7" open>
  </calcite-input-time-picker>
`;

export const readOnlyHasNoDropdownAffordance = (): string => html`
  <calcite-input-time-picker read-only value="10:37"></calcite-input-time-picker>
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
    <calcite-input-time-picker
      scale="s"
      status="invalid"
      value="13:37"
      validation-message="Choose a more recent time"
      validation-icon
    ></calcite-input-time-picker>
    <calcite-input-time-picker
      scale="m"
      status="invalid"
      value="4:20"
      validation-message="Choose a more recent time"
      validation-icon
    ></calcite-input-time-picker>
    <calcite-input-time-picker
      scale="l"
      status="invalid"
      value="11:11"
      validation-message="Choose a more recent time"
      validation-icon
    ></calcite-input-time-picker>
  </div>
`;

export const widthSetToBreakpoints = (): string =>
  createBreakpointStories(html`<calcite-input-time-picker scale="{scale}" value="12:34"></calcite-input-time-picker>`);

export const Focus = (): string =>
  html`<calcite-input-time-picker></calcite-input-time-picker>
    <script>
      (async () => {
        await customElements.whenDefined("calcite-input-time-picker");
        const inputDatePicker = await document.querySelector("calcite-input-time-picker").componentOnReady();
        await inputDatePicker.setFocus();
      })();
    </script>`;

Focus.parameters = {
  chromatic: { delay: 2000 },
};

export const clearable = (): string => html`
  <calcite-input-time-picker clearable value="10:37"></calcite-input-time-picker>
`;

export const timePartsAlignedInBothDirectionsWhenWide = (): string => html`
  <style>
    calcite-input-time-picker {
      width: 300px;
    }
  </style>
  <calcite-input-time-picker value="22:37"></calcite-input-time-picker>
  <br />
  <calcite-input-time-picker dir="rtl" lang="ar" numbering-system="arab" value="22:37"></calcite-input-time-picker>
`;

export const hasMinContentWidth = (): string => html`
  <style>
    .narrow-input-time-picker {
      width: 1rem;
    }
  </style>
  <calcite-input-time-picker class="narrow-input-time-picker" label-text="Default"></calcite-input-time-picker>
  <br />
  <br />
  <calcite-input-time-picker
    class="narrow-input-time-picker"
    label-text="With fractional seconds"
    step="0.1"
  ></calcite-input-time-picker>
  </div>
`;
