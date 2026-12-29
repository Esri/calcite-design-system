import "../components/action/action";
import "../components/button/button";
import "../components/checkbox/checkbox";
import "../components/label/label";
import "../components/shell-panel/shell-panel";
import { html } from "../tests/utils/formatting";

export const shellPanelTokens = {
  calciteShellPanelActionMenuBorderColor: "",
  calciteShellPanelBackgroundColor: "",
  calciteShellPanelBorderColor: "",
  calciteShellPanelContentBottomSpace: "",
  calciteShellPanelContentTopSpace: "",
  calciteShellPanelCornerRadius: "",
  calciteShellPanelDescriptionTextColor: "",
  calciteShellPanelFooterBackgroundColor: "",
  calciteShellPanelFooterSpace: "",
  calciteShellPanelHeaderActionBackgroundColor: "",
  calciteShellPanelHeaderActionBackgroundColorHover: "",
  calciteShellPanelHeaderActionBackgroundColorPress: "",
  calciteShellPanelHeaderActionTextColor: "",
  calciteShellPanelHeaderActionTextColorPress: "",
  calciteShellPanelHeaderBackgroundColor: "",
  calciteShellPanelHeaderContentSpace: "",
  calciteShellPanelHeaderTopSpace: "",
  calciteShellPanelHeadingTextColor: "",
  calciteShellPanelHeight: "",
  calciteShellPanelIconColor: "",
  calciteShellPanelMaxHeight: "",
  calciteShellPanelMaxWidth: "",
  calciteShellPanelMinHeight: "",
  calciteShellPanelMinWidth: "",
  calciteShellPanelResizeBackgroundColor: "",
  calciteShellPanelResizeIconColor: "",
  calciteShellPanelResizeTextColor: "",
  calciteShellPanelShadow: "",
  calciteShellPanelSpace: "",
  calciteShellPanelTextColor: "",
  calciteShellPanelWidth: "",
  calciteShellPanelZIndex: "",
  calciteShellShadow: "",
  calciteShellTextColor: "",
};

export const shellPanel = html`
  <calcite-shell-panel heading="Panel Heading" description="Panel description">
    <calcite-action text="Action 1" text-enabled icon="number-circle-1" slot="header-menu-actions"></calcite-action>
    <calcite-action text="Action 2" text-enabled icon="number-circle-2" slot="header-menu-actions"></calcite-action>
    <calcite-action text="Action 3" icon="number-circle-3" slot="header-actions-end"></calcite-action>
    <div slot="content-top">Content at the top</div>
    <calcite-label slot="content-bottom" layout="inline-space-between" style="--calcite-label-margin-bottom: 0">
      <calcite-checkbox></calcite-checkbox>Agree to terms
    </calcite-label>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante
      dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris.
    </p>
    <calcite-button slot="footer-end">Done</calcite-button>
  </calcite-shell-panel>
`;
