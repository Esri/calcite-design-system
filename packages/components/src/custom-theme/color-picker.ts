import "../components/color-picker/color-picker";
import { html } from "../tests/utils/formatting";

export const colorPickerTokens = {
  calciteColorPickerBackgroundColor: "",
  calciteColorPickerBorderColor: "",
  calciteColorPickerCornerRadius: "",
  calciteColorPickerTextColor: "",
  calciteColorPickerShadow: "",
  calciteColorPickerInputBackgroundColor: "",
  calciteColorPickerInputBorderColor: "",
  calciteColorPickerInputTextColor: "",
  calciteColorPickerInputPrefixBackgroundColor: "",
  calciteColorPickerInputPrefixTextColor: "",
  calciteColorPickerInputSuffixBackgroundColor: "",
  calciteColorPickerInputSuffixTextColor: "",
  calciteColorPickerTabBorderColor: "",
  calciteColorPickerTabTextColor: "",
  calciteColorPickerTabAccentColorPress: "",
  calciteColorPickerSwatchCornerRadius: "",
  calciteColorPickerActionTextColorPress: "",
  calciteColorPickerActionTextColorHover: "",
  calciteColorPickerActionTextColor: "",
};

export const colorPicker = html`<calcite-color-picker alpha-channel></calcite-color-picker>`;

export const colorPickerFieldDisabled = html`<calcite-color-picker field-disabled></calcite-color-picker>`;
