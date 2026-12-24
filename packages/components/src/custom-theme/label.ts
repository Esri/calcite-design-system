import "../components/input/input";
import "../components/label/label";
import { html } from "../tests/utils/formatting";

export const labelTokens = {
  calciteLabelMarginBottom: "",
  calciteLabelTextColor: "",
};

export const label = html`
  <calcite-label>
    Label text
    <calcite-input></calcite-input>
  </calcite-label>
`;
