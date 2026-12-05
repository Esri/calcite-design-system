import { iconNames } from "../../../.storybook/helpers";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../../support/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { SegmentedControl } from "./segmented-control";
import "../label/label"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./segmented-control"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../segmented-control-item/segmented-control-item"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { layout, scale, status } = ATTRIBUTES;
const widthOptions: SegmentedControl["width"][] = ["auto", "full"];
const selectionAppearance = {
  defaultValue: "neutral",
  values: ["brand", "neutral", "highlight"],
} as const;

type SegmentedControlStoryArgs = Pick<
  SegmentedControl,
  | "layout"
  | "selectionAppearance"
  | "scale"
  | "width"
  | "disabled"
  | "labelText"
  | "required"
  | "status"
  | "validationIcon"
  | "validationMessage"
>;

export default {
  title: "Components/Controls/Radio/Segmented Control",
  args: {
    layout: layout.defaultValue,
    selectionAppearance: selectionAppearance.defaultValue,
    scale: scale.defaultValue,
    width: widthOptions[0],
    disabled: false,
    labelText: "Label text",
    required: false,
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
    selectionAppearance: {
      options: selectionAppearance.values,
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    width: {
      options: widthOptions,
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

export const simple = (args: SegmentedControlStoryArgs): string => html`
  <calcite-segmented-control
    layout="${args.layout}"
    selection-appearance="${args.selectionAppearance}"
    scale="${args.scale}"
    width="${args.width}"
    ${boolean("disabled", args.disabled)}
    ${optionalAttribute("label-text", args.labelText)}
    ${boolean("required", args.required)}
    status="${args.status}"
    ${optionalAttribute("validation-icon", args.validationIcon)}
    validation-message="${args.validationMessage}"
  >
    <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
    <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
    <calcite-segmented-control-item value="angular">Angular</calcite-segmented-control-item>
    <calcite-segmented-control-item value="vue">Vue</calcite-segmented-control-item>
  </calcite-segmented-control>
`;

export const themed = (): string => html`
  <style>
    calcite-segmented-control {
      margin-block-end: 1rem;
      --calcite-segmented-control-corner-radius: 16px;
      --calcite-segmented-control-shadow: var(--calcite-shadow-md);

      &.minimal {
        --calcite-segmented-control-background-color: var(--calcite-color-surface-highlight);
      }

      &.complete {
        --calcite-segmented-control-background-color: var(--calcite-color-status-info);
        --calcite-segmented-control-color: var(--calcite-color-text-inverse);
        --calcite-segmented-control-icon-color: var(--calcite-color-text-inverse);

        > [checked] {
          --calcite-segmented-control-item-background-color: var(--calcite-color-status-success);
          --calcite-segmented-control-item-border-color: var(--calcite-color-status-success);
        }
        > :not([checked]) {
          &:hover {
            --calcite-segmented-control-item-background-color: var(--calcite-color-status-info-hover);
          }
          &:active {
            --calcite-segmented-control-item-background-color: var(--calcite-color-status-info-press);
          }
        }
      }
    }
  </style>
  <calcite-segmented-control class="minimal" label-text="Minimal theming">
    <calcite-segmented-control-item value="car" icon-start="car" checked>Car</calcite-segmented-control-item>
    <calcite-segmented-control-item value="plane" icon-start="plane">Plane</calcite-segmented-control-item>
    <calcite-segmented-control-item value="bicycle" icon-start="biking">Bicycle</calcite-segmented-control-item>
  </calcite-segmented-control>
  <calcite-segmented-control class="complete" label-text="Complete theming">
    <calcite-segmented-control-item value="car" icon-start="car" checked>Car</calcite-segmented-control-item>
    <calcite-segmented-control-item value="plane" icon-start="plane">Plane</calcite-segmented-control-item>
    <calcite-segmented-control-item value="bicycle" icon-start="biking">Bicycle</calcite-segmented-control-item>
  </calcite-segmented-control>
`;

export const allScales = (): string => html`
  <style>
    .all-scales-container {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
  </style>
  <div class="all-scales-container">
    <calcite-segmented-control scale="s">
      <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
      <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
    </calcite-segmented-control>
    <calcite-segmented-control scale="m">
      <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
      <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
    </calcite-segmented-control>
    <calcite-segmented-control scale="l">
      <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
      <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
    </calcite-segmented-control>
  </div>
`;

export const fullWidthWithIcons = (): string => html`
  <div style="width:33vw;">
    <calcite-label scale="m">
      My great segmented control
      <calcite-segmented-control layout="horizontal" selection-appearance="brand" width="full" status="idle">
        <calcite-segmented-control-item icon-start="car" value="car" checked>Car</calcite-segmented-control-item>
        <calcite-segmented-control-item icon-start="plane" value="plane">Plane</calcite-segmented-control-item>
        <calcite-segmented-control-item icon-start="biking" value="bicycle">Bicycle</calcite-segmented-control-item>
      </calcite-segmented-control>
    </calcite-label>
  </div>
`;

export const darkModeRTL = (): string => html`
  <calcite-segmented-control
    class="calcite-mode-dark"
    dir="rtl"
    validation-message="This should not appear because the status is not 'invalid'"
  >
    <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
    <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
    <calcite-segmented-control-item value="angular">Angular</calcite-segmented-control-item>
    <calcite-segmented-control-item value="vue">Vue</calcite-segmented-control-item>
  </calcite-segmented-control>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const disabled = (): string =>
  html`<calcite-segmented-control disabled>
    <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
    <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
    <calcite-segmented-control-item value="angular">Angular</calcite-segmented-control-item>
    <calcite-segmented-control-item value="vue">Vue</calcite-segmented-control-item>
  </calcite-segmented-control>`;

export const WithIconStartAndEnd = (): string =>
  html` <calcite-segmented-control scale="s">
    <calcite-segmented-control-item icon-start="car" icon-end="car" value="car" checked
      >Car</calcite-segmented-control-item
    >
    <calcite-segmented-control-item icon-start="plane" icon-end="plane" value="plane"
      >Plane</calcite-segmented-control-item
    >
    <calcite-segmented-control-item icon-start="biking" icon-end="biking" value="bicycle"
      >Bicycle</calcite-segmented-control-item
    >
    <calcite-segmented-control-item value="nothing">Nothing</calcite-segmented-control-item>
  </calcite-segmented-control>`;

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
  <div class="container">
    <calcite-segmented-control
      name="validation"
      required
      scale="s"
      status="invalid"
      validation-icon
      validation-message="Please select an item."
    >
      <calcite-segmented-control-item scale="s" value="react" checked>React</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="s" value="ember">Ember</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="s" value="angular">Angular</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="s" value="vue">Vue</calcite-segmented-control-item>
    </calcite-segmented-control>

    <calcite-segmented-control
      name="validation"
      required
      scale="m"
      status="invalid"
      validation-icon
      validation-message="Please select an item."
    >
      <calcite-segmented-control-item scale="m" value="react" checked>React</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="m" value="ember">Ember</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="m" value="angular">Angular</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="m" value="vue">Vue</calcite-segmented-control-item>
    </calcite-segmented-control>

    <calcite-segmented-control
      name="validation"
      required
      scale="l"
      status="invalid"
      validation-icon
      validation-message="Please select an item."
    >
      <calcite-segmented-control-item scale="l" value="react" checked>React</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="l" value="ember">Ember</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="l" value="angular">Angular</calcite-segmented-control-item>
      <calcite-segmented-control-item scale="l" value="vue">Vue</calcite-segmented-control-item>
    </calcite-segmented-control>
  </div>
`;

export const iconOnly = (): string => html`
  <h1>small</h1>
  <calcite-segmented-control scale="s">
    <calcite-segmented-control-item icon-start="banana" value="react" checked></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-start="gear" value="ember"></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-start="3d-glasses" value="angular"></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-start="effects" value="vue"></calcite-segmented-control-item>
  </calcite-segmented-control>

  <h1>medium</h1>
  <calcite-segmented-control scale="m">
    <calcite-segmented-control-item icon-end="banana" value="react" checked></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-end="gear" value="ember"></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-end="3d-glasses" value="angular"></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-end="effects" value="vue"></calcite-segmented-control-item>
  </calcite-segmented-control>

  <h1>medium</h1>
  <calcite-segmented-control scale="l">
    <calcite-segmented-control-item icon-end="banana" value="react" checked></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-end="gear" value="ember"></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-end="3d-glasses" value="angular"></calcite-segmented-control-item>
    <calcite-segmented-control-item icon-end="effects" value="vue"></calcite-segmented-control-item>
  </calcite-segmented-control>
`;
