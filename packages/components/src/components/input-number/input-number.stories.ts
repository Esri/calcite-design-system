import { iconNames } from "../../../.storybook/helpers";
import { boolean, createBreakpointStories, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { InputNumber } from "./input-number";
import "../button/button"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./input-number"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../label/label"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { scale, status, alignment, layout } = ATTRIBUTES;

type InputNumberStoryArgs = Pick<
  InputNumber,
  | "scale"
  | "status"
  | "alignment"
  | "numberButtonType"
  | "min"
  | "max"
  | "step"
  | "prefixText"
  | "suffixText"
  | "loading"
  | "clearable"
  | "disabled"
  | "groupSeparator"
  | "icon"
  | "iconFlipRtl"
  | "integer"
  | "labelText"
  | "readOnly"
  | "required"
  | "value"
  | "placeholder"
  | "validationIcon"
  | "inlineEdit"
  | "validationMessage"
>;

export default {
  title: "Components/Controls/Input Number",
  args: {
    scale: scale.defaultValue,
    status: status.defaultValue,
    alignment: alignment.defaultValue,
    numberButtonType: layout.defaultValue,
    min: 0,
    max: 100,
    step: 1,
    prefixText: "",
    suffixText: "",
    loading: false,
    clearable: false,
    disabled: false,
    groupSeparator: false,
    icon: "",
    iconFlipRtl: false,
    integer: false,
    labelText: "Label text",
    readOnly: false,
    required: false,
    value: "",
    placeholder: "Placeholder text",
    validationMessage: "",
    validationIcon: "",
    inlineEdit: false,
  },
  argTypes: {
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    status: {
      options: status.values,
      control: { type: "select" },
    },
    alignment: {
      options: alignment.values,
      control: { type: "select" },
    },
    numberButtonType: {
      options: layout.values.filter(
        (option) =>
          option !== "grid" &&
          option !== "inline" &&
          option !== "center" &&
          option !== "auto" &&
          option !== "fixed" &&
          option !== "horizontal-single",
      ),
      control: { type: "select" },
    },
    validationIcon: {
      options: iconNames,
      control: { type: "select" },
    },
    icon: {
      options: ["", ...iconNames],
      control: { type: "select" },
    },
    inlineEdit: {
      options: [false, true, "controls-disabled"],
      control: { type: "select" },
    },
  },
};

export const simple = (args: InputNumberStoryArgs): string => html`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number
      scale="${args.scale}"
      status="${args.status}"
      alignment="${args.alignment}"
      number-button-type="${args.numberButtonType}"
      min="${args.min}"
      max="${args.max}"
      step="${args.step}"
      prefix-text="${args.prefixText}"
      suffix-text="${args.suffixText}"
      ${boolean("loading", args.loading)}
      ${boolean("clearable", args.clearable)}
      ${boolean("disabled", args.disabled)}
      ${boolean("group-separator", args.groupSeparator)}
      ${optionalAttribute("icon", args.icon)}
      ${boolean("icon-flip-rtl", args.iconFlipRtl)}
      ${boolean("integer", args.integer)}
      ${optionalAttribute("label-text", args.labelText)}
      ${boolean("read-only", args.readOnly)}
      ${boolean("required", args.required)}
      value="${args.value}"
      placeholder="${args.placeholder}"
      validation-message="${args.validationMessage}"
      ${boolean("inline-edit", args.inlineEdit === true)}
      ${optionalAttribute("inline-edit", args.inlineEdit === "controls-disabled" ? args.inlineEdit : "")}
      ${optionalAttribute("validation-icon", args.validationIcon)}
    >
    </calcite-input-number>
  </div>
`;

export const withSlottedAction = (): string => html`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number
      id="input-with-slotted-action"
      status="idle"
      alignment="start"
      number-button-type="horizontal"
      min="0"
      max="100"
      step="1"
      placeholder="Placeholder text"
    >
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input-number>
  </div>
`;

export const darkModeRTL = (): string => html`
  <div dir="rtl" style="width:300px;max-width:100%;text-align:center;">
    <calcite-label class="calcite-mode-dark" status="idle" for="input-dark-mode">
      My great label
      <calcite-input-number
        id="input-dark-mode"
        status="idle"
        alignment="start"
        number-button-type="horizontal"
        min="0"
        max="100"
        step="1"
        placeholder="Placeholder text"
        validation-message="This should not appear because the status is not 'invalid'"
      >
      </calcite-input-number>
    </calcite-label>
  </div>
`;
darkModeRTL.parameters = { themes: modesDarkDefault };

export const infinityAsValue = (): string => html`<calcite-input-number value="Infinity"></calcite-input-number>`;

export const mediumIconForLargeInputStyling = (): string => html`
  <calcite-input-number number-button-type="vertical" lang="ar-EG" value="123456" scale="l"></calcite-input-number
  ><calcite-input-number
    number-button-type="vertical"
    lang="ar-EG"
    value="123456"
    scale="l"
    icon="pen"
  ></calcite-input-number>
  <calcite-input-number number-button-type="horizontal" lang="ar-EG" value="123456" scale="l"></calcite-input-number
  ><calcite-input-number
    number-button-type="horizontal"
    lang="ar-EG"
    value="123456"
    scale="l"
    icon="pen"
  ></calcite-input-number>
`;

export const arabicLocaleWithLatinNumberingSystem = (): string =>
  html`<calcite-input-number lang="ar-EG" numbering-system="latn" value="123456"></calcite-input-number>`;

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
    <calcite-input-number
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input-number>
    <calcite-input-number
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input-number>
    <calcite-input-number
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="123"
    ></calcite-input-number>
  </div>
`;

export const widthSetToBreakpoints = (): string =>
  createBreakpointStories(html`
    <style>
      .breakpoint-story-container {
        flex-wrap: wrap;
      }
      .breakpoint-story-container > * {
        flex-basis: 100%;
      }
    </style>
    <calcite-input-number
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-number>
    <calcite-input-number
      scale="{scale}"
      value="123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890"
    ></calcite-input-number>
  `);

export const fontSizeSetAtRoot = (): string =>
  html` <style>
      :root {
        font-size: 60px;
      }
      .font-size-set-at-root {
        display: grid;
        gap: var(--calcite-space-md);
      }
    </style>
    <div class="font-size-set-at-root">
      ${["s", "m", "l"]
        .map(
          (scale) => html`
            <calcite-input-number
              scale="${scale}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input-number>
          `,
        )
        .join("")}
    </div>`;

export const alignmentAllOptions = (): string => html`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number alignment="start" placeholder="Placeholder text"></calcite-input-number>
    <br />
    <calcite-input-number alignment="center" placeholder="Placeholder text"></calcite-input-number>
    <br />
    <calcite-input-number alignment="end" placeholder="Placeholder text"></calcite-input-number>
  </div>
`;

export const overlayDoesNotObscureIcon = (): string =>
  html` <style>
      .overlay {
        position: absolute;
        inset: 0;
        background-color: white;
        opacity: 0.75;
      }
    </style>
    <calcite-input-number icon="check-square-f"></calcite-input-number>
    <div class="overlay"></div>`;

export const clearable = (): string => html` <calcite-input-number clearable value="123"> </calcite-input-number> `;

export const inlineEdit = (): string => html` <calcite-input-number inline-edit value="42"></calcite-input-number> `;

export const inlineEditSuffixAlignment = (): string => html`
  <style>
    .inline-edit-suffix-alignment {
      display: grid;
      grid-template-columns: auto repeat(2, minmax(0, 1fr));
      gap: var(--calcite-space-sm);
    }
    .inline-edit-suffix-scales {
      display: grid;
      gap: var(--calcite-space-xs);
    }
  </style>
  <p>Scales: small, medium, large</p>
  <div class="inline-edit-suffix-alignment">
    <span></span><strong>LTR</strong><strong>RTL</strong>
    <span>Prefix and suffix</span>
    ${["ltr", "rtl"]
      .map(
        (direction) => html`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"]
              .map(
                (scale) => html`
                  <calcite-input-number
                    dir="${direction}"
                    prefix-text="Prefix"
                    scale="${scale}"
                    suffix-text="Suffix"
                    value="42"
                  ></calcite-input-number>
                `,
              )
              .join("")}
          </div>
        `,
      )
      .join("")}
    <span>Without suffix</span>
    ${["ltr", "rtl"]
      .map(
        (direction) => html`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"]
              .map(
                (scale) => html`
                  <calcite-input-number
                    dir="${direction}"
                    alignment="end"
                    inline-edit
                    scale="${scale}"
                    value="42"
                  ></calcite-input-number>
                `,
              )
              .join("")}
          </div>
        `,
      )
      .join("")}
    <span>With suffix (hidden)</span>
    ${["ltr", "rtl"]
      .map(
        (direction) => html`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"]
              .map(
                (scale) => html`
                  <calcite-input-number
                    dir="${direction}"
                    alignment="end"
                    inline-edit
                    scale="${scale}"
                    suffix-text="suffix"
                    value="42"
                  ></calcite-input-number>
                `,
              )
              .join("")}
          </div>
        `,
      )
      .join("")}
    <span>With suffix (editing)</span>
    ${["ltr", "rtl"]
      .map(
        (direction) => html`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"]
              .map(
                (scale) => html`
                  <calcite-input-number
                    dir="${direction}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="${scale}"
                    suffix-text="suffix"
                    value="42"
                  ></calcite-input-number>
                `,
              )
              .join("")}
          </div>
        `,
      )
      .join("")}
  </div>
`;

export const inlineEditConfirmLoading = (): string => html`
  <calcite-input-number id="inline-edit-confirm-loading" inline-edit inline-editing value="42"></calcite-input-number>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input-number");
      const input = await document.querySelector("#inline-edit-confirm-loading").componentOnReady();
      input.inlineEditingBeforeConfirm = () => new Promise(() => {});
      input.shadowRoot.querySelector(".confirm-changes").click();
    })();
  </script>
`;

inlineEditConfirmLoading.parameters = { chromatic: { delay: 500 } };

export const inlineEditControlsDisabled = (): string => html`
  <calcite-input-number inline-edit="controls-disabled" value="42"></calcite-input-number>
`;
