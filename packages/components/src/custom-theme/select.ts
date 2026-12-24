import "../components/option/option";
import "../components/select/select";
import { html } from "../tests/utils/formatting";

export const selectTokens = {
  calciteSelectFontSize: "",
  calciteSelectTextColor: "",
  calciteSelectBorderColor: "",
  calciteSelectIconColor: "",
  calciteSelectIconColorHover: "",
  calciteSelectBackgroundColor: "",
  calciteSelectCornerRadius: "",
  calciteSelectShadow: "",
};

export const select = html`<calcite-select>
  <calcite-option>uno</calcite-option>
  <calcite-option>dos</calcite-option>
  <calcite-option>tres</calcite-option>
</calcite-select>`;
