import "../components/time-picker/time-picker";
import { html } from "../tests/utils/formatting";

export const timePickerTokens = {
  calciteTimePickerBackgroundColor: "",
  calciteTimePickerCornerRadius: "",
  calciteTimePickerButtonBackgroundColorHover: "",
  calciteTimePickerButtonBackgroundColorPress: "",
  calciteTimePickerColor: "",
  calciteTimePickerIconColor: "",
  calciteTimePickerInputBorderColorPress: "",
  calciteTimePickerInputBorderColorHover: "",
  calciteTimePickerBorderColor: "",
};

export const timePicker = html`
  <calcite-time-picker></calcite-time-picker>
  <calcite-time-picker hour-format="12" step="60" value="10:37"></calcite-time-picker>
  <calcite-time-picker hour-format="12" step="1" value="10:37:09"></calcite-time-picker>
  <calcite-time-picker hour-format="12" step="0.001" value="10:37:09.023"></calcite-time-picker>
  <calcite-time-picker lang="ko" hour-format="12" step="60" value="10:37"></calcite-time-picker>
  <calcite-time-picker dir="rtl" hour-format="12" step="60" value="10:37"></calcite-time-picker>
`;
