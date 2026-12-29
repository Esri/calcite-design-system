import "../components/label/label";
import "../components/progress/progress";
import { html } from "../tests/utils/formatting";

export const progressTokens = {
  calciteProgressBackgroundColor: "",
  calciteProgressFillColor: "",
  calciteProgressTextColor: "",
};

export const progress = html`
  <calcite-label layout="inline">
    <calcite-progress text="optional text" type="determinate" value="50"></calcite-progress>
  </calcite-label>
`;
