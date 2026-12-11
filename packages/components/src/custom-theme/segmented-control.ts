import "../components/label/label";
import "../components/segmented-control-item/segmented-control-item";
import "../components/segmented-control/segmented-control";
import { html } from "../tests/utils/formatting";

export const segmentedControlTokens = {
  calciteSegmentedControlColor: "",
  calciteSegmentedControlBackgroundColor: "",
  calciteSegmentedControlItemBackgroundColor: "",
  calciteSegmentedControlItemBorderColor: "",
  calciteSegmentedControlCornerRadius: "",
  calciteSegmentedControlShadow: "",
  calciteSegmentedControlIconColor: "",
};

export const segmentedControl = html`<calcite-segmented-control label-text="Segmented control">
  <calcite-segmented-control-item value="react" checked>React</calcite-segmented-control-item>
  <calcite-segmented-control-item value="ember">Ember</calcite-segmented-control-item>
  <calcite-segmented-control-item value="angular">Angular</calcite-segmented-control-item>
  <calcite-segmented-control-item value="vue">Vue</calcite-segmented-control-item>
</calcite-segmented-control>`;

export const segmentedControlBackgroundOnly = html`<style>
    calcite-segmented-control.background-only {
      --calcite-segmented-control-background-color: var(--calcite-color-surface-highlight);
      --calcite-segmented-control-item-background-color: initial;
    }
  </style>
  <calcite-segmented-control class="background-only" label-text="Background only theming">
    <calcite-segmented-control-item value="car" icon-start="car" checked>Car</calcite-segmented-control-item>
    <calcite-segmented-control-item value="plane" icon-start="plane">Plane</calcite-segmented-control-item>
    <calcite-segmented-control-item value="bicycle" icon-start="biking">Bicycle</calcite-segmented-control-item>
  </calcite-segmented-control>`;
