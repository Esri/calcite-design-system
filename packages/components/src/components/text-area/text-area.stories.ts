import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { iconNames } from "../../../.storybook/helpers";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { TextArea } from "./text-area";
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../button/button"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./text-area"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { scale, status, textAreaWrap } = ATTRIBUTES;

type TextAreaStoryArgs = Pick<
  TextArea,
  | "scale"
  | "status"
  | "placeholder"
  | "disabled"
  | "columns"
  | "resize"
  | "rows"
  | "label"
  | "labelText"
  | "limitText"
  | "loading"
  | "maxLength"
  | "minLength"
  | "readOnly"
  | "required"
  | "validationIcon"
  | "validationMessage"
  | "value"
  | "wrap"
>;

export default {
  title: "Components/TextArea",
  args: {
    scale: scale.defaultValue,
    status: status.defaultValue,
    placeholder: "Add Notes",
    disabled: false,
    columns: 20,
    resize: "both",
    rows: 2,
    label: "",
    labelText: "Label text",
    limitText: false,
    loading: false,
    maxLength: undefined,
    minLength: undefined,
    readOnly: false,
    required: false,
    validationMessage: "",
    validationIcon: "",
    value: "",
    wrap: "soft",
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
    maxLength: {
      control: { type: "number" },
    },
    minLength: {
      control: { type: "number" },
    },
    validationIcon: {
      options: iconNames,
      control: { type: "select" },
    },
    wrap: {
      options: textAreaWrap.values,
      control: { type: "select" },
    },
  },
};

export const simple = (args: TextAreaStoryArgs): string => html`
  <calcite-text-area
    scale="${args.scale}"
    status="${args.status}"
    placeholder="${args.placeholder}"
    ${boolean("disabled", args.disabled)}
    ${boolean("loading", args.loading)}
    ${boolean("read-only", args.readOnly)}
    ${boolean("required", args.required)}
    columns="${args.columns}"
    resize="${args.resize}"
    rows="${args.rows}"
    label="${args.label}"
    ${optionalAttribute("label-text", args.labelText)}
    ${optionalAttribute("max-length", args.maxLength)}
    ${optionalAttribute("min-length", args.minLength)}
    limit-text="${args.limitText}"
    value="${args.value}"
    wrap="${args.wrap}"
    validation-message="${args.validationMessage}"
    ${optionalAttribute("validation-icon", args.validationIcon)}
  >
  </calcite-text-area>
`;

export const darkModeRTL = (): string => html`
  <calcite-text-area
    dir="rtl"
    class="calcite-mode-dark"
    validation-message="This should not appear because the status is not 'invalid'"
  >
  </calcite-text-area>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const withSlottedElements = (): string => html`
  <calcite-text-area placeholder="Add Notes" max-length="50" scale="m" placeholder="Add Notes" columns="20" rows="2">
    <calcite-button slot="footer-start">RESET</calcite-button>
    <calcite-action icon="code" slot="footer-end"></calcite-action>
  </calcite-text-area>
`;

export const withSlottedElementsDarkModeRTL = (): string => html`
  <calcite-text-area max-length="50" placeholder="Add Notes" dir="rtl" class="calcite-mode-dark">
    <calcite-button slot="footer-start">RESET</calcite-button>
    <calcite-action icon="code" slot="footer-end"></calcite-action>
  </calcite-text-area>
`;

withSlottedElementsDarkModeRTL.parameters = { themes: modesDarkDefault };

export const disabled = (): string => html` <calcite-text-area disabled> </calcite-text-area> `;

export const readonly = (): string => html` <calcite-text-area readonly> </calcite-text-area> `;

export const resizeDisabled = (): string => html` <calcite-text-area resize="none"> </calcite-text-area> `;

export const groupSeparator = (): string => html`
  <calcite-text-area value="Rocky Mountains National Park" lang="fr" max-length="123456" group-separator>
  </calcite-text-area>
`;

export const exceedingMaxLength = (): string => html`
  <calcite-text-area value="Rocky Mountains National Park" max-length="10"> </calcite-text-area>
`;

export const chineseLang = (): string => html`
  <calcite-text-area value="Rocky Mountains National Park" lang="zh-cn" group-separator max-length="654321">
  </calcite-text-area>
`;

export const insideContainerWithHeightAndWidth = (): string =>
  html`<div style="width:500px;height:500px"><calcite-text-area></calcite-text-area></div>`;

export const inLayoutContainers = (): string => html`
  <style>
    .layout-examples {
      display: flex;
      gap: var(--calcite-spacing-lg);
    }

    .layout-example {
      width: 320px;
      height: 240px;
    }

    .layout-example--flex {
      display: flex;
      flex-direction: column;
    }

    .layout-example--grid {
      display: grid;
    }

    .layout-example--max-width {
      --calcite-text-area-max-width: 240px;
      transform: scale(0.75);
      transform-origin: top left;
    }
  </style>
  <div class="layout-examples">
    ${["flex", "grid", "max-width"]
      .map(
        (layout) => html`
          <div class="layout-example layout-example--${layout}">
            <div>${layout} container${layout === "max-width" ? " (scaled)" : ""}</div>
            <calcite-text-area
              label-text="Description"
              max-length="600"
              rows="3"
              status="invalid"
              validation-message="This field is required."
            ></calcite-text-area>
            <div>Following content</div>
          </div>
        `,
      )
      .join("")}
  </div>
`;

/** Adds explicit height/width for components using position:fixed per Chromatic doc <https://www.chromatic.com/docs/snapshots/#why-isn%E2%80%99t-my-modal-or-dialog-captured>. */
const wrapperStyles = html`
  <style>
    .wrapper {
      display: flex;
      width: 800px;
      height: 250px;
      padding: 64px;
      gap: 10px;
    }
  </style>
`;

export const validationMessageAllScales = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-text-area
      scale="s"
      label-text="Description"
      max-length="600"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-text-area>
    <calcite-text-area
      scale="m"
      label-text="Description"
      max-length="600"
      status="invalid"
      validation-message="Less than the minimum length of 6 characters"
      validation-icon
      value="Hi"
    ></calcite-text-area>
    <calcite-text-area
      scale="l"
      label-text="Description"
      status="invalid"
      validation-message="Exceeds the maximum length of 9 characters"
      validation-icon
      value="Lorem ipsum"
    ></calcite-text-area>
  </div>
`;
