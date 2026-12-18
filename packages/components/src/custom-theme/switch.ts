import "../components/label/label";
import "../components/switch/switch";
import { html } from "../tests/utils/formatting";

export const switchTokens = {
  calciteSwitchBackgroundColor: "",
  calciteSwitchBackgroundColorHover: "",
  calciteSwitchHandleBackgroundColor: "",
  calciteSwitchCornerRadius: "",
};

export const calciteSwitch = html`
  <calcite-label layout="inline">
    <calcite-switch scale="m" checked></calcite-switch>
    Red switch scale medium
  </calcite-label>
`;
