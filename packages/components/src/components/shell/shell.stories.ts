import type { Decorator } from "@storybook/web-components-vite";
import { userEvent } from "storybook/test";
import { Shell } from "./shell";
import { ShellPanel } from "../shell-panel/shell-panel";
import type { ActionBar } from "../action-bar/action-bar";
import type { Position } from "../types";
import { placeholderImage } from "../../../.storybook/placeholder-image";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../../support/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { Dialog } from "../dialog/dialog";
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../action-bar/action-bar"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../action-group/action-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../alert/alert"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../block/block"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../block-group/block-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../block-section/block-section"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../button/button"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../chip/chip"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../chip-group/chip-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../dialog/dialog"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../dropdown/dropdown"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../dropdown-group/dropdown-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../dropdown-item/dropdown-item"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../fab/fab"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../flow/flow"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../flow-item/flow-item"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../icon/icon"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../list/list"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../list-item/list-item"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../notice/notice"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../panel/panel"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../popover/popover"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../sheet/sheet"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./shell"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../shell-panel/shell-panel"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tab/tab"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tab-nav/tab-nav"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tab-title/tab-title"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tabs/tabs"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tooltip/tooltip"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { dialogPlacement, shellDisplayMode, position, scale } = ATTRIBUTES;

interface ShellPanelArgs extends Pick<ShellPanel, "collapsed" | "displayMode" | "height" | "resizable"> {
  centerPanelPosition: ShellPanel["position"];
  leadingPanelPosition: ShellPanel["position"];
  trailingPanelPosition: ShellPanel["position"];
}

type ShellStoryPosition = "absolute" | "not set";

const shellStoryPositions: ShellStoryPosition[] = ["absolute", "not set"];

const shellAbsolutePositionStyle =
  "position: absolute; inset: var(--calcite-space-none); inline-size: 100%; block-size: 100%; overflow: hidden;";

/**
 * Returns the inline styles for the story's `position` control.
 */
const shellPositionStyle = ({ position }: { position: ShellStoryPosition }): string =>
  position === "absolute" ? shellAbsolutePositionStyle : "";

type ShellStoryArgs = ShellPanelArgs & Pick<Shell, "contentBehind"> & { position: ShellStoryPosition };

type ShellSlottedElementsStoryArgs = {
  position: ShellStoryPosition;
  dialogPlacement: Dialog["placement"];
  dialogWidth: number;
  dialogHeight: number;
};

type ShellPanelSlot = "panel-start" | "panel-end" | "panel-top" | "panel-bottom";

type ActionBarSlot = "action-bar-start" | "action-bar-end" | "action-bar-top" | "action-bar-bottom";

type PanelWithActionBarPositionStoryArgs = {
  shellPanelSlot: ShellPanelSlot;
  actionBarSlot: ActionBarSlot;
  contentBehind: Shell["contentBehind"];
  displayMode: ShellPanel["displayMode"];
  panelContent: "text" | "image";
  applyShellBorderColor: boolean;
  includeActionBar: boolean;
  isResizable: boolean;
};

type ActionBarPositionPanelSlotItem = {
  id: string;
  shellId: string;
  slot: ShellPanelSlot;
  displayMode: ShellPanel["displayMode"];
  actionBarPosition: Position;
  applyShellBorderColor: boolean;
  layout: "horizontal" | "vertical";
  position: Position;
  resizable: boolean;
  sizeAttribute: string;
};

type ShellPanelWithActionBarPositionPanelSlotStoryArgs = Pick<
  PanelWithActionBarPositionStoryArgs,
  "applyShellBorderColor"
>;

export default {
  title: "Components/Shell",
  args: {
    centerPanelPosition: position.values[0],
    collapsed: false,
    displayMode: shellDisplayMode.defaultValue,
    leadingPanelPosition: position.values[0],
    trailingPanelPosition: position.values[1],
    resizable: true,
    contentBehind: false,
    position: shellStoryPositions[0],
    detached: false,
    height: scale.values[0],
  },
  argTypes: {
    centerPanelPosition: {
      options: position.values,
      control: { type: "select" },
    },
    displayMode: {
      options: shellDisplayMode.values,
      control: { type: "select" },
    },
    leadingPanelPosition: {
      options: position.values,
      control: { type: "select" },
    },
    trailingPanelPosition: {
      options: position.values,
      control: { type: "select" },
    },
    height: {
      options: scale.values,
      control: { type: "select" },
    },
    position: {
      options: shellStoryPositions,
      control: { type: "radio" },
    },
  },
  parameters: {
    chromatic: {
      delay: 1000,
    },
    layout: "fullscreen",
  },
};

const actionBarStartContentHTML = html`
  <calcite-action-group>
    <calcite-action text="Add" label="Add Item" icon="plus"></calcite-action>
    <calcite-action text="Save" label="Save Item" icon="save"></calcite-action>
  </calcite-action-group>
  <calcite-action-group>
    <calcite-action text="Layers" label="View Layers" icon="layers"></calcite-action>
  </calcite-action-group>
`;

const actionBarEndContentHTML = html`
  <calcite-action-group>
    <calcite-action text="Idea" label="Add Item" icon="lightbulb"></calcite-action>
    <calcite-action text="Information" label="Save Item" icon="information"></calcite-action>
  </calcite-action-group>
  <calcite-action-group>
    <calcite-action text="Question" label="View Layers" icon="question"></calcite-action>
  </calcite-action-group>
`;

const actionBarStartHTML = html`
  <calcite-action-bar class="calcite-mode-dark" slot="action-bar"> ${actionBarStartContentHTML} </calcite-action-bar>
`;

const actionBarEndHTML = html`
  <calcite-action-bar slot="action-bar"> ${actionBarEndContentHTML} </calcite-action-bar>
`;

const leadingPanelHTML = html`
  ${actionBarStartHTML}
  <div>Content</div>
`;

const leadingPanelOverflowHiddenHTML = html`
  ${actionBarStartHTML}
  <div>This Shell has "overflow: hidden" applied to enable rounded corners.</div>
`;

const centerPanelHTML = html`<div>Content</div>`;

const bottomPanelHTML = html`<div>Content</div> `;

const centerPanelWithActionBarHTML = html`
  <calcite-action-bar slot="action-bar">
    <calcite-action-group>
      <calcite-action text="Save" icon="save" indicator> </calcite-action>
      <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
      <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
    </calcite-action-group>
    <calcite-action-group>
      <calcite-action icon="layers" text="Layers" active> </calcite-action>
      <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
      <calcite-action icon="legend" text="Legend"> </calcite-action>
      <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
    </calcite-action-group>
    <calcite-action-group>
      <calcite-action text="Share" icon="share"></calcite-action>
      <calcite-action text="Print" icon="print"></calcite-action>
    </calcite-action-group>
    <calcite-action-group slot="actions-end">
      <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
      <calcite-action text="What's next" icon="mega-phone"></calcite-action>
    </calcite-action-group>
  </calcite-action-bar>
  Panel
`;

const trailingPanelHTML = html`
  ${actionBarEndHTML}
  <div>Content</div>
`;

const headerHTML = html`
  <header slot="header">
    <h2>My Shell Header</h2>
  </header>
`;

const footerHTML = `<footer slot="footer">My Shell Footer</footer>`;

const contentHTML = html`
  <div
    style="
    width:100%;
    height:100%;
    background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
    background-size: 20px 20px;
    background-position: 0 0, 0 10px, 10px -10px, -10px 0;
  "
  ></div>
`;

const advancedLeadingPanelHTML = html`
  ${actionBarStartHTML}
  <calcite-block expandable expanded heading="Start Content" description="This is the primary.">
    <calcite-block-content>
      <calcite-action text="Play" text-enabled indicator icon="play"></calcite-action>
      <calcite-action text="Extent" text-enabled icon="extent"></calcite-action>
      <calcite-action text="Chart" text-enabled icon="arrow-up-right"></calcite-action>
    </calcite-block-content>
  </calcite-block>
  <calcite-block expandable expanded heading="Another Block" description="This is the primary.">
    <calcite-block-content>
      <div style="height: 300px;">
        <p>Cool thing.</p>
      </div>
    </calcite-block-content>
  </calcite-block>
  <calcite-block expandable expanded heading="Additional Block" description="This is the primary.">
    <calcite-block-content>
      <div style="height: 300px;">
        <p>Cool thing.</p>
      </div>
    </calcite-block-content>
  </calcite-block>
  <calcite-block expandable expanded heading="More Block" description="This is the primary.">
    <calcite-block-content>
      <div style="height: 300px;">
        <p>Cool thing.</p>
        <p>Cool thing.</p>
      </div>
    </calcite-block-content>
  </calcite-block>
`;

// TODO: UPDATE
const advancedTrailingPanelHTMl = html`
  ${actionBarEndHTML}
  <calcite-flow slot="custom-content">
    <calcite-flow-item heading="Layer settings">
      <calcite-action slot="header-menu-actions" text="Cool thing" text-enabled></calcite-action>
      <calcite-action slot="header-menu-actions" text="Cool thing" text-enabled></calcite-action>
      <calcite-action slot="header-menu-actions" text="Cool thing" text-enabled></calcite-action>
      <calcite-block expandable expanded heading="End Content" description="Select goodness">
        <calcite-block-content>
          <img alt="demo" src="${placeholderImage({ width: 640, height: 480 })}" width="100%" />
          <calcite-block-section text="Cool things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
          <calcite-block-section text="Neat things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
        </calcite-block-content>
      </calcite-block>
      <calcite-button slot="footer" width="half" appearance="outline">Cancel</calcite-button>
      <calcite-button slot="footer" width="half">Save</calcite-button>
    </calcite-flow-item>
    <calcite-flow-item heading="Deeper flow item">
      <calcite-block expandable expanded heading="End Content" description="Select goodness">
        <calcite-block-content>
          <calcite-block-section text="Cool things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
          <img alt="demo" src="${placeholderImage({ width: 640, height: 480 })}" width="100%" />
          <calcite-block-section text="Neat things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
        </calcite-block-content>
      </calcite-block>
      <calcite-block expandable expanded heading="Even more content" description="Select goodness">
        <calcite-block-content>
          <calcite-block-section text="Cool things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
          <img alt="demo" src="${placeholderImage({ width: 640, height: 480 })}" width="100%" />
          <calcite-block-section text="Neat things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
        </calcite-block-content>
      </calcite-block>
      <calcite-button slot="footer" width="half" appearance="outline">Cancel</calcite-button>
      <calcite-button slot="footer" width="half">Save</calcite-button>
    </calcite-flow-item>
  </calcite-flow>
`;

const shellSetStyles = `
  <style>
    .shell-set {
      display: flex;
      flex-direction: column;
      gap: 32px;
      background-color: white;
    }

    .shell-set__item {
      position: relative;
      height: 750px;
    }
  </style>`;

const shellSampleContentStyles = `
  <style>
    .text {
      font-weight: bold;
      color: black;
      background-color: white;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      position: absolute;
      inset: 0;
      z-index: 1;
    }

    .text > div:nth-child(2) {
      justify-self: end;
      align-self: start;
    }

    .text > div:nth-child(3) {
      justify-self: start;
      align-self: end;
    }

    .text > div:nth-child(4) {
      justify-self: end;
      align-self: end;
    }

    .panel-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  </style>
`;

const renderActionBarHTML = (layout?: ActionBar["layout"], slot = "action-bar"): string => html`
  <calcite-action-bar ${layout ? `layout="${layout}"` : ""} slot="${slot}">
    <calcite-action-group>
      <calcite-action text="Save" icon="save" indicator> </calcite-action>
      <calcite-action text="New" icon="map"> </calcite-action>
      <calcite-action text="Open" icon="collection"> </calcite-action>
    </calcite-action-group>
    <calcite-action-group>
      <calcite-action text="Layers" icon="layers" active> </calcite-action>
      <calcite-action text="Basemaps" icon="basemap"> </calcite-action>
      <calcite-action text="Legend" icon="legend"> </calcite-action>
      <calcite-action text="Bookmarks" icon="bookmark"> </calcite-action>
    </calcite-action-group>
    <calcite-action-group>
      <calcite-action text="Share" icon="share"></calcite-action>
      <calcite-action text="Print" icon="print"></calcite-action>
    </calcite-action-group>
    <calcite-action-group slot="actions-end">
      <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
      <calcite-action text="What's next" icon="mega-phone"></calcite-action>
    </calcite-action-group>
  </calcite-action-bar>
`;

const panelHTML = html`
  <calcite-panel heading="Panel heading" slot="custom-content">
    <calcite-block expandable heading="Block heading" description="Description">
      <calcite-notice open>
        <div slot="message">The viewers are going to love this</div>
      </calcite-notice>
    </calcite-block>
    <calcite-block expandable heading="Block heading" description="Description">
      <calcite-notice open>
        <div slot="message">The viewers are going to love this</div>
      </calcite-notice>
    </calcite-block>
    <calcite-block expandable heading="Block heading" description="Description">
      <calcite-notice open>
        <div slot="message">The viewers are going to love this</div>
      </calcite-notice>
    </calcite-block>
    <calcite-block expandable heading="Block heading" description="Description">
      <calcite-notice open>
        <div slot="message">The viewers are going to love this</div>
      </calcite-notice>
    </calcite-block>
    <calcite-block expandable heading="Block heading" description="Description">
      <calcite-notice open>
        <div slot="message">The viewers are going to love this</div>
      </calcite-notice>
    </calcite-block>
  </calcite-panel>
`;

const actionBarPositionPanelHTML = html`
  <calcite-panel>
    <div class="text">
      <div>ESRI</div>
      <div>ESRI</div>
      <div>ESRI</div>
      <div>ESRI</div>
    </div>
    <div class="media"></div>
  </calcite-panel>
`;

export const simple = (args: ShellStoryArgs): string => html`
  <calcite-shell
    ${boolean("content-behind", args.contentBehind)}
    ${optionalAttribute("style", shellPositionStyle(args))}
  >
    ${headerHTML}
    <calcite-shell-panel
      collapse-disabled
      slot="panel-start"
      ${boolean("collapsed", args.collapsed)}
      display-mode="${args.displayMode}"
      ${boolean("resizable", args.resizable)}
      heading="Advanced panel example"
    >
      ${advancedLeadingPanelHTML}
    </calcite-shell-panel>
    ${contentHTML}
    <calcite-shell-panel
      collapse-disabled
      display-mode="${args.displayMode}"
      height="${args.height}"
      position="${args.centerPanelPosition}"
      slot="panel-bottom"
      heading="Center row content"
    >
      ${centerPanelHTML}
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-end"
      ${boolean("collapsed", args.collapsed)}
      display-mode="${args.displayMode}"
      ${boolean("resizable", args.resizable)}
    >
      ${advancedTrailingPanelHTMl}
    </calcite-shell-panel>
    ${footerHTML}
  </calcite-shell>
`;

simple.args = { position: "not set" };

export const simplePositionAbsolute = (args: ShellStoryArgs): string => simple(args);
simplePositionAbsolute.args = { position: "absolute" };

export const collapsedShellPanels = (): string => html`
  <calcite-shell style="${shellAbsolutePositionStyle}">
    <calcite-shell-panel collapsed heading="Tools" slot="panel-start"> ${leadingPanelHTML} </calcite-shell-panel>
    ${contentHTML}
  </calcite-shell>
`;

export const shellPanelHeaderSlots = (): string => html`
  <style>
    .shell-panel-header-slots {
      --calcite-shell-panel-text-color: var(--calcite-color-brand);
      --calcite-shell-panel-background-color: var(--calcite-color-foreground-3);
      --calcite-shell-panel-header-background-color: var(--calcite-color-background);
      --calcite-shell-panel-heading-text-color: var(--calcite-color-status-success);
      --calcite-shell-panel-description-text-color: var(--calcite-color-text-1);
      --calcite-shell-panel-icon-color: var(--calcite-color-brand);
      --calcite-shell-panel-header-top-space: var(--calcite-space-lg);
      --calcite-shell-panel-space: var(--calcite-space-md);
      --calcite-shell-panel-footer-background-color: var(--calcite-color-foreground-2);
      --calcite-shell-panel-footer-space: var(--calcite-space-xl);
    }
  </style>
  <calcite-shell style="${shellAbsolutePositionStyle}">
    <calcite-shell-panel
      class="shell-panel-header-slots"
      heading-level="2"
      icon="layers"
      menu-open
      menu-placement="bottom-start"
      slot="panel-start"
      top-layer-disabled
    >
      <div slot="header-top">Map tools</div>
      <span slot="heading"><strong>Layers</strong></span>
      <span slot="description">Manage the layers in this map.</span>
      <calcite-action icon="gear" slot="header-menu-actions" text="Layer settings"></calcite-action>
      <calcite-action-bar layout="horizontal" slot="content-top">
        <calcite-action icon="plus" text="Add layer"></calcite-action>
      </calcite-action-bar>
      <p>Layer content</p>
      <calcite-panel heading="Nested layer">
        <p>This panel inherits the Shell Panel styles.</p>
        <calcite-button slot="footer">Edit layer</calcite-button>
      </calcite-panel>
      <calcite-button slot="footer">Add layer</calcite-button>
    </calcite-shell-panel>
    <calcite-shell-panel focus-trap-disabled heading="Tools" slot="panel-end">
      <span slot="heading"></span>
      <p>An empty heading slot falls back to the heading property.</p>
    </calcite-shell-panel>
    ${contentHTML}
  </calcite-shell>
`;

export const shellPanelCustomContentFullHeight = (): string => html`
  <style>
    .shell-panel-custom-content-full-height {
      position: relative;
      inline-size: 100%;
      block-size: 100vh;
    }

    .shell-panel-custom-content-full-height calcite-panel[slot="custom-content"] {
      --calcite-panel-background-color: var(--calcite-color-foreground-2);
    }
  </style>
  <div class="shell-panel-custom-content-full-height">
    <calcite-shell style="block-size: 100%;">
      <calcite-shell-panel collapse-disabled slot="panel-start" width="s">
        <calcite-panel heading="Full-height custom content" slot="custom-content">
          <p>This custom panel should fill the Shell Panel's full content height.</p>
        </calcite-panel>
      </calcite-shell-panel>
      <calcite-panel heading="Map">Map content</calcite-panel>
    </calcite-shell>
  </div>
`;

export const disabledShellPanel = (): string => html`
  <calcite-shell style="${shellAbsolutePositionStyle}">
    <calcite-shell-panel disabled heading="Layers" slot="panel-start">
      <calcite-button>Add layer</calcite-button>
    </calcite-shell-panel>
    ${contentHTML}
  </calcite-shell>
`;

const fullResizeArgs: ShellStoryArgs = {
  centerPanelPosition: "start",
  collapsed: false,
  displayMode: shellDisplayMode.defaultValue,
  leadingPanelPosition: "start",
  trailingPanelPosition: "end",
  resizable: true,
  contentBehind: false,
  position: "not set",
  height: scale.values[0],
};

export const fullResize = (): string => html`
  <h1>Full Resize Horizontal</h1>
  ${fullResizeHorizontal(fullResizeArgs)}
  <h1>Full Resize Horizontal Float</h1>
  ${fullResizeHorizontalFloat(fullResizeArgs)}
  <h1>Full Resize Horizontal Float All</h1>
  ${fullResizeHorizontalFloatAll(fullResizeArgs)}
  <h1>Full Resize Vertical</h1>
  ${fullResizeVertical(fullResizeArgs)}
  <h1>Full Resize Vertical Float</h1>
  ${fullResizeVerticalFloat(fullResizeArgs)}
  <h1>Full Resize Vertical Float All</h1>
  ${fullResizeVerticalFloatAll(fullResizeArgs)}
`;

fullResize.parameters = { controls: { disable: true } };

export const fullResizeHorizontal = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;

export const fullResizeHorizontalFloat = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;

export const fullResizeHorizontalFloatAll = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;

export const fullResizeVertical = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;

export const fullResizeVerticalFloat = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;

export const fullResizeVerticalFloatAll = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;

fullResizeHorizontal.args = { position: "absolute" };
fullResizeHorizontal.storyName = "Full Resize Horizontal Position Absolute";
fullResizeHorizontalFloat.args = { position: "absolute" };
fullResizeHorizontalFloat.storyName = "Full Resize Horizontal Float Position Absolute";
fullResizeHorizontalFloatAll.args = { position: "absolute" };
fullResizeHorizontalFloatAll.storyName = "Full Resize Horizontal Float All Position Absolute";
fullResizeVertical.args = { position: "absolute" };
fullResizeVertical.storyName = "Full Resize Vertical Position Absolute";
fullResizeVerticalFloat.args = { position: "absolute" };
fullResizeVerticalFloat.storyName = "Full Resize Vertical Float Position Absolute";
fullResizeVerticalFloatAll.args = { position: "absolute" };
fullResizeVerticalFloatAll.storyName = "Full Resize Vertical Float All Position Absolute";

export const darkModeRTL = (args: ShellStoryArgs): string => html`
  <calcite-shell dir="rtl" class="calcite-mode-dark" ${optionalAttribute("style", shellPositionStyle(args))}>
    ${headerHTML}
    <calcite-shell-panel collapse-disabled slot="panel-start" display-mode="dock" heading="Advanced panel example">
      ${advancedLeadingPanelHTML}
    </calcite-shell-panel>
    ${contentHTML}
    <calcite-shell-panel collapse-disabled height="s" slot="panel-bottom" heading="Center row content">
      ${centerPanelHTML}
    </calcite-shell-panel>
    ${contentHTML}
    <calcite-shell-panel slot="panel-end" display-mode="dock"> ${advancedTrailingPanelHTMl} </calcite-shell-panel>
    ${footerHTML}
  </calcite-shell>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };
darkModeRTL.args = { position: "not set" };

export const darkModeRTLPositionAbsolute = (args: ShellStoryArgs): string => darkModeRTL(args);
darkModeRTLPositionAbsolute.args = { position: "absolute" };
darkModeRTLPositionAbsolute.parameters = { themes: modesDarkDefault };

const closedPanelsHtml = (args: ShellStoryArgs): string =>
  html`<calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-start" display-mode="float-content">
      <calcite-action-bar slot="action-bar">
        <calcite-action data-action-id="layers" icon="layers" text="Layers"></calcite-action>
        <calcite-action data-action-id="basemaps" icon="basemap" text="Basemaps"></calcite-action>
        <calcite-action data-action-id="legend" icon="legend" text="Legend"></calcite-action>
        <calcite-action data-action-id="bookmarks" icon="bookmark" text="Bookmarks"></calcite-action>
        <calcite-action data-action-id="print" icon="print" text="Print"></calcite-action>
      </calcite-action-bar>
      <div slot="custom-content">
        <calcite-panel heading="Layers" height-scale="l" data-panel-id="layers" closable closed>
          <div id="layers-container"></div>
        </calcite-panel>
        <calcite-panel heading="Basemaps" height-scale="l" data-panel-id="basemaps" closable closed>
          <div id="basemaps-container"></div>
        </calcite-panel>
        <calcite-panel heading="Legend" height-scale="l" data-panel-id="legend" closable closed>
          <div id="legend-container"></div>
        </calcite-panel>
        <calcite-panel heading="Bookmarks" height-scale="l" data-panel-id="bookmarks" closable closed>
          <div id="bookmarks-container"></div>
        </calcite-panel>
        <calcite-panel heading="Print" height-scale="l" data-panel-id="print" closable closed>
          <div id="print-container"></div>
        </calcite-panel>
      </div>
    </calcite-shell-panel>
  </calcite-shell>`;
export const closedPanelsFloatContent = (args: ShellStoryArgs): string => closedPanelsHtml(args);
closedPanelsFloatContent.args = { position: "not set" };
export const closedPanelsFloatContentPositionAbsolute = (args: ShellStoryArgs): string => closedPanelsHtml(args);
closedPanelsFloatContentPositionAbsolute.args = { position: "absolute" };

const endPanelHtml = (args: ShellStoryArgs): string =>
  html`<calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    <header slot="header">
      <h2>My Shell Header</h2>
    </header>
    <div
      style="
width:100%;
height:100%;
background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
  linear-gradient(-45deg, #ccc 25%, transparent 25%),
  linear-gradient(45deg, transparent 75%, #ccc 75%),
  linear-gradient(-45deg, transparent 75%, #ccc 75%);
background-size: 20px 20px;
background-position: 0 0, 0 10px, 10px -10px, -10px 0;
"
    ></div>
    <calcite-shell-panel slot="panel-end" display-mode="float-content">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Idea" label="Add Item" icon="lightbulb" appearance="solid" scale="m"></calcite-action>
          <calcite-action
            text="Information"
            label="Save Item"
            icon="information"
            appearance="solid"
            scale="m"
          ></calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action
            text="Question"
            label="View Layers"
            icon="question"
            appearance="solid"
            scale="m"
          ></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Layer settings">
          <calcite-action
            slot="header-menu-actions"
            text="Cool thing"
            text-enabled
            appearance="solid"
            scale="m"
          ></calcite-action>
          <calcite-action
            slot="header-menu-actions"
            text="Cool thing"
            text-enabled
            appearance="solid"
            scale="m"
          ></calcite-action>
          <calcite-action
            slot="header-menu-actions"
            text="Cool thing"
            text-enabled
            appearance="solid"
            scale="m"
          ></calcite-action>
          <calcite-block expandable expanded heading="End Content" description="Select goodness">
            <calcite-block-content>
              <img
                alt="demo"
                src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22480%22%20viewBox%3D%220%200%20640%20480%22%3E%20%3Crect%20fill%3D%22%23ddd%22%20width%3D%22640%22%20height%3D%22480%22%2F%3E%20%3Ctext%20fill%3D%22rgba%280%2C0%2C0%2C0.5%29%22%20font-family%3D%22sans-serif%22%20font-size%3D%2296%22%20dy%3D%2233.599999999999994%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3E640%C3%97480%3C%2Ftext%3E%20%3C%2Fsvg%3E"
                width="100%"
              />
              <calcite-block-section text="Cool things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
              <calcite-block-section text="Neat things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
            </calcite-block-content>
          </calcite-block>
          <calcite-button slot="footer" width="half" appearance="outline" alignment="center" kind="brand" scale="m">
            Cancel
          </calcite-button>
          <calcite-button slot="footer" width="half" alignment="center" appearance="solid" kind="brand" scale="m">
            Save
          </calcite-button>
        </calcite-flow-item>
        <calcite-flow-item heading="Deeper flow item" show-back-button>
          <calcite-block expandable expanded heading="End Content" description="Select goodness">
            <calcite-block-content>
              <calcite-block-section text="Cool things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
              <img
                alt="demo"
                src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22480%22%20viewBox%3D%220%200%20640%20480%22%3E%20%3Crect%20fill%3D%22%23ddd%22%20width%3D%22640%22%20height%3D%22480%22%2F%3E%20%3Ctext%20fill%3D%22rgba%280%2C0%2C0%2C0.5%29%22%20font-family%3D%22sans-serif%22%20font-size%3D%2296%22%20dy%3D%2233.599999999999994%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3E640%C3%97480%3C%2Ftext%3E%20%3C%2Fsvg%3E"
                width="100%"
              />
              <calcite-block-section text="Neat things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
            </calcite-block-content>
          </calcite-block>
          <calcite-block expandable expanded heading="Even more content" description="Select goodness">
            <calcite-block-content>
              <calcite-block-section text="Cool things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
              <img
                alt="demo"
                src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22480%22%20viewBox%3D%220%200%20640%20480%22%3E%20%3Crect%20fill%3D%22%23ddd%22%20width%3D%22640%22%20height%3D%22480%22%2F%3E%20%3Ctext%20fill%3D%22rgba%280%2C0%2C0%2C0.5%29%22%20font-family%3D%22sans-serif%22%20font-size%3D%2296%22%20dy%3D%2233.599999999999994%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3E640%C3%97480%3C%2Ftext%3E%20%3C%2Fsvg%3E"
                width="100%"
              />
              <calcite-block-section text="Neat things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
            </calcite-block-content>
          </calcite-block>
          <calcite-button slot="footer" width="half" appearance="outline" alignment="center" kind="brand" scale="m">
            Cancel
          </calcite-button>
          <calcite-button slot="footer" width="half" alignment="center" appearance="solid" kind="brand" scale="m">
            Save
          </calcite-button>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <footer slot="footer">My Shell Footer</footer>
  </calcite-shell>`;
export const endPanelFloatContent = (args: ShellStoryArgs): string => endPanelHtml(args);
endPanelFloatContent.args = { position: "not set" };
export const endPanelFloatContentPositionAbsolute = (args: ShellStoryArgs): string => endPanelHtml(args);
endPanelFloatContentPositionAbsolute.args = { position: "absolute" };

export const slotted = (args: ShellStoryArgs): string => html`
  <h1>Slotted Dialog And Alert</h1>
  ${slottedDialogAndAlert(args)}
  <h1>Slotted Sheet Overlay</h1>
  ${slottedSheetOverlay(args)}
  <h1>Slotted Sheet Float</h1>
  ${slottedSheetFloat(args)}
  <h1>Slotted Sheet Float Content</h1>
  ${slottedSheetFloatContent(args)}
  <h1>Slotted Panel Top</h1>
  ${slottedPanelTop(args)}
  <h1>Slotted Panel Bottom</h1>
  ${slottedPanelBottom(args)}
  <h1>Slotted Panel Top And Bottom</h1>
  ${slottedPanelTopAndBottom(args)}
  <h1>Slotted Panel Top And Bottom And Sides</h1>
  ${slottedPanelTopAndBottomAndSides(args)}
`;
slotted.args = { position: "not set" };
slotted.parameters = { controls: { disable: true } };

const slottedDialogAndAlert = (args: ShellStoryArgs): string =>
  html` <main>
    <p class="padded-content">
      <calcite-notice width="full" open><span slot="title">Other page content outside of shell</span></calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
    </p>
    <calcite-shell
      style="${shellPositionStyle(args)}
        width:100%;
        height:500px;
        position:relative;
      "
    >
      <div class="global-nav" slot="header">Header Example</div>
      <calcite-dialog open modal slot="dialogs"
        ><span slot="header-content">Dialog slotted in Shell</span></calcite-dialog
      >
      <calcite-alert open slot="alerts" placement="top-end"
        ><span slot="title">Alert slotted in Shell</span>
      </calcite-alert>
      <calcite-shell-panel heading="Panel" collapse-disabled id="primary-panel" slot="panel-start">
        <calcite-action-bar slot="action-bar">
          <calcite-action-group>
            <calcite-action text="Save" icon="save" indicator> </calcite-action>
            <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
            <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
          </calcite-action-group>
          <calcite-action-group>
            <calcite-action icon="layers" text="Layers" active> </calcite-action>
            <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
            <calcite-action icon="legend" text="Legend"> </calcite-action>
            <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
          </calcite-action-group>
        </calcite-action-bar>
        <div class="padded-content">Panel content<br />Padding is fake.</div>
      </calcite-shell-panel>
      <calcite-shell-panel slot="panel-end" heading="Main content">
        <calcite-action-bar slot="action-bar">
          <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
          <calcite-action-group>
            <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
            <calcite-action text="Styles" icon="shapes"> </calcite-action>
            <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
            <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
            <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
            </calcite-action>
            <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
            <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
          </calcite-action-group>
        </calcite-action-bar>
        <calcite-flow slot="custom-content">
          <calcite-flow-item heading="Flow 01">
            <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
          </calcite-flow-item>
          <calcite-flow-item heading="Flow 02">
            <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
          </calcite-flow-item>
        </calcite-flow>
      </calcite-shell-panel>
      <calcite-panel heading="Main content">
        <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
      </calcite-panel>
      <footer slot="footer">Footer Example</footer>
    </calcite-shell>
    <p class="padded-content">
      <calcite-notice width="full" open><span slot="title">Notice outside of shell</span></calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur.
    </p>
  </main>`;

const slottedSheetOverlay = (args: ShellStoryArgs): string => html`
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Other page content outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
    sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum
    dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
  </p>
  <calcite-shell
    style="${shellPositionStyle(args)}
    width:100%;
    height:500px;
    position:relative;
    "
  >
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="overlay"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel collapse-disabled id="primary-panel" slot="panel-start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Notice outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur.
  </p>
`;

const slottedSheetHtml = (args: ShellStoryArgs, displayMode: "float" | "float-content"): string => html`
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Other page content outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
    sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum
    dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
  </p>
  <calcite-shell
    style="${shellPositionStyle(args)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="${displayMode}"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel heading="Panel" collapse-disabled id="primary-panel" slot="panel-start">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Notice outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur.
  </p>
`;
const slottedSheetFloat = (args: ShellStoryArgs): string => slottedSheetHtml(args, "float");

const slottedSheetFloatContent = (args: ShellStoryArgs): string => slottedSheetHtml(args, "float-content");

const slottedPanelTop = (args: ShellStoryArgs): string =>
  html`<calcite-shell
    style="${shellPositionStyle(args)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel collapse-disabled slot="panel-top" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell> `;

const slottedPanelBottom = (args: ShellStoryArgs): string => html`
  <calcite-shell
    style="${shellPositionStyle(args)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`;

const slottedPanelTopAndBottom = (args: ShellStoryArgs): string => html`
  <calcite-shell
    style="${shellPositionStyle(args)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel collapse-disabled slot="panel-top" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`;

const slottedPanelTopAndBottomAndSides = (args: ShellStoryArgs): string => html`
  <calcite-shell
    style="${shellPositionStyle(args)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel
      collapse-disabled
      slot="panel-start"
      display-mode="dock"
      width="m"
      heading="Advanced panel example"
    >
      ${advancedLeadingPanelHTML}
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end" display-mode="dock" width="m">
      ${advancedTrailingPanelHTMl}
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-top" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`;

export const contentBehind = (args: ShellStoryArgs): string =>
  html`<calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    ${headerHTML}
    <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
      >${leadingPanelHTML}</calcite-shell-panel
    >
    ${contentHTML}
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${centerPanelHTML}</calcite-shell-panel
    >
    <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
      >${trailingPanelHTML}</calcite-shell-panel
    >
    ${footerHTML}
  </calcite-shell>`;
contentBehind.args = { position: "not set" };
export const contentBehindPositionAbsolute = (args: ShellStoryArgs): string => contentBehind(args);
contentBehindPositionAbsolute.args = { position: "absolute" };

const contentBehindPanelBottomHtml = (args: ShellStoryArgs): string => html`
  <calcite-shell
    content-behind
    style="${shellPositionStyle(args)}
      width:700px;
      height:700px;
      position:relative;
      "
  >
    <div
      style="
        width:100%;
        height:100%;
        background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
        linear-gradient(-45deg, #ccc 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #ccc 75%),
        linear-gradient(-45deg, transparent 75%, #ccc 75%);
        background-size: 20px 20px;
        background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      heading="Panel bottom content"
      collapse-disabled
      slot="panel-bottom"
      display-mode="float-content"
      >${bottomPanelHTML}</calcite-shell-panel
    >
  </calcite-shell>
`;
export const contentBehindPanelBottomFloatContent = (args: ShellStoryArgs): string =>
  contentBehindPanelBottomHtml(args);
contentBehindPanelBottomFloatContent.args = { position: "not set" };

export const shellCenterRowWithActionBar = (args: ShellStoryArgs): string =>
  html`<calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    ${headerHTML}
    <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
      >${leadingPanelHTML}</calcite-shell-panel
    >
    ${contentHTML}
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${centerPanelWithActionBarHTML}</calcite-shell-panel
    >
    <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
      >${trailingPanelHTML}</calcite-shell-panel
    >
    ${footerHTML}
  </calcite-shell>`;
shellCenterRowWithActionBar.args = { position: "not set" };
export const shellCenterRowWithActionBarPositionAbsolute = (args: ShellStoryArgs): string =>
  shellCenterRowWithActionBar(args);
shellCenterRowWithActionBarPositionAbsolute.args = { position: "absolute" };

export const shellPanelZIndex = (args: ShellStoryArgs): string =>
  html` <calcite-shell
      style="${shellPositionStyle(args)}
height:400px;
position:relative;
"
    >
      <calcite-shell-panel slot="panel-start" collapsed>
        <calcite-action-bar slot="action-bar">
          <calcite-tooltip slot="expand-tooltip">Expand</calcite-tooltip>
        </calcite-action-bar>
      </calcite-shell-panel>
      <calcite-shell-panel slot="panel-bottom" collapse-disabled>
        <div style="height: 100%; width: 600px; background-color: black;"></div>
      </calcite-shell-panel>
    </calcite-shell>
    <script>
      document.addEventListener("DOMContentLoaded", () => {
        document.querySelector("calcite-tooltip").open = true;
      });
    </script>`;

shellPanelZIndex.parameters = {
  chromatic: { delay: 800 },
};
shellPanelZIndex.args = { position: "not set" };

export const resizableShellPanels = (args: ShellStoryArgs): string =>
  html`<calcite-shell
    style="${shellPositionStyle(args)}
width:100%;
height:500px;
max-height:80%;
position:relative;
"
  >
    <calcite-shell-panel collapse-disabled resizable slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Start Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
        >
          <p>End Panel</p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel resizable slot="panel-top" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Top Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-bottom" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Bottom Panel</p>
    </calcite-shell-panel>
  </calcite-shell>`;

resizableShellPanels.parameters = {
  chromatic: { delay: 500 },
};
resizableShellPanels.args = { position: "not set" };

export const resizableShellPanelsRTL = (args: ShellStoryArgs): string =>
  html`<calcite-shell
    dir="rtl"
    style="${shellPositionStyle(args)}
width:100%;
height:500px;
max-height:80%;
position:relative;
"
  >
    <calcite-shell-panel collapse-disabled resizable slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Start Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
        >
          <p>End Panel</p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel resizable slot="panel-top" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Top Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-bottom" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Bottom Panel</p>
    </calcite-shell-panel>
  </calcite-shell>`;

resizableShellPanelsRTL.parameters = {
  chromatic: { delay: 500 },
};
resizableShellPanelsRTL.args = { position: "not set" };

export const overlayDisplayMode = (args: ShellStoryArgs): string =>
  html`<calcite-shell
    style="${shellPositionStyle(args)}
width:800px;
height:600px;
position:relative;
"
  >
    <calcite-shell-panel
      collapse-disabled
      display-mode="overlay"
      resizable
      id="primary-panel"
      slot="panel-start"
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-fab slot="fab" id="layer-fab" text="Add layers"></calcite-fab>
      <calcite-tooltip reference-element="layer-fab">Add layers</calcite-tooltip>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="overlay" resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
          width-scale="m"
        >
          <calcite-action slot="header-actions-end" icon="x" text="Close"> </calcite-action>
          <calcite-block heading="Title" description="County: {NAME}" expandable icon-start="title">
            <div class="combo-control">
              <div class="combo-button">
                <button class="combo-button__main">County: {NAME}</button>
                <calcite-action label="code icon" class="combo-action" scale="s" icon="code"></calcite-action>
              </div>
            </div>
          </calcite-block>
          <calcite-block-group drag-enabled label="Attributes">
            <calcite-block heading="Attributes" description="2/98" expandable icon-start="feature-details">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <calcite-list drag-enabled>
                <calcite-list-item
                  label="2018 Total Households (Esri)"
                  value="Households"
                  description="{TOTHH_CY}"
                ></calcite-list-item>
                <calcite-list-item
                  label="2018 Average Household Size (Esri)"
                  value="Household"
                  description="{AVGHHSZ_CY}"
                ></calcite-list-item>
              </calcite-list>
              <div class="row">
                <calcite-button id="attribute-add" round icon="plus" scale="s" width="full" kind="neutral"
                  >Select attributes</calcite-button
                >
              </div>
            </calcite-block>
            <calcite-block heading="Image" expandable icon-start="image">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <section class="form-section">
                <label>
                  URL
                  <input type="text" value="https://ca-times.brightspotcdn.com/dims4/default/" />
                </label>
              </section>
              <calcite-block-section text="Options">
                <section class="form-section">
                  <label>
                    Title
                    <input type="text" placeholder="My cool title" />
                  </label>
                  <label>
                    Caption
                    <input type="text" placeholder="My cool caption" />
                  </label>
                  <label>
                    State
                    <select placeholder="My cool caption">
                      <option value="Denial">Denial</option>
                      <option value="Grace">Grace</option>
                      <option value="Confusion">Confusion</option>
                    </select>
                  </label>
                </section>
              </calcite-block-section>
              <calcite-block-section text="Advanced options">
                <section class="form-section">
                  <label>
                    Title
                    <input type="text" placeholder="My cool title" />
                  </label>
                  <label>
                    Caption
                    <input type="text" placeholder="My cool caption" />
                  </label>
                  <label>
                    State
                    <select placeholder="My cool caption">
                      <option value="Denial">Denial</option>
                      <option value="Grace">Grace</option>
                      <option value="Confusion">Confusion</option>
                    </select>
                  </label>
                </section>
              </calcite-block-section>
            </calcite-block>
            <calcite-block heading="Text" description="Cool. he {expression/..." expandable icon-start="image">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <button class="multiline-button">Cool. he {expression/expr1} population is {expression/expr2}%...</button>
            </calcite-block>
          </calcite-block-group>
          <calcite-fab slot="fab" id="label-fab" text="Add label class"></calcite-fab>
          <calcite-tooltip reference-element="label-fab"> Add label class </calcite-tooltip>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      collapse-disabled
      collapsed
      display-mode="overlay"
      resizable
      slot="panel-top"
      heading="Example"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      Example
    </calcite-shell-panel>
    <calcite-shell-panel
      collapse-disabled
      collapsed
      display-mode="overlay"
      resizable
      slot="panel-bottom"
      heading="Example"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      Example
    </calcite-shell-panel>
  </calcite-shell>`;

overlayDisplayMode.parameters = {
  chromatic: { delay: 500 },
};
overlayDisplayMode.args = { position: "not set" };

export const panelEndWithPositionStart = (args: ShellStoryArgs): string =>
  html`<calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel collapse-disabled slot="panel-end" width="l" resizable heading="Map Options">
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Save" icon="save" indicator></calcite-action>
        <calcite-action active icon="map" text="Map"></calcite-action>
        <calcite-action icon="layer" text="Layer"></calcite-action>
      </calcite-action-bar>
      <calcite-button width="half" slot="footer"> Next </calcite-button>
      <calcite-block
        expandable
        heading="Layer effects"
        description="Adjust blur, highlight, and more"
        icon-start="effects"
      >
        <calcite-notice open>
          <div slot="message">Use layer effects sparingly, for emphasis</div>
        </calcite-notice>
      </calcite-block>
      <calcite-block
        expandable
        heading="Symbology"
        description="Select type, color, and transparency"
        icon-start="map-pin"
      >
        <calcite-notice open>
          <div slot="message">The viewers are going to love this</div>
        </calcite-notice>
      </calcite-block>
      <calcite-fab slot="fab"></calcite-fab>
    </calcite-shell-panel>
  </calcite-shell>`;
panelEndWithPositionStart.args = { position: "not set" };
export const panelEndWithPositionStartPositionAbsolute = (args: ShellStoryArgs): string =>
  panelEndWithPositionStart(args);
panelEndWithPositionStartPositionAbsolute.args = { position: "absolute" };

export const panelTopFloatHorizontal = (args: ShellStoryArgs): string =>
  html`<calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-top" display-mode="float-all" width="m" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled layout="horizontal" overlay-positioning="absolute">
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Save" icon="save" indicator appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="map" text="New" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="collection" text="Open" appearance="solid" scale="m"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action icon="layers" text="Layers" active appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="legend" text="Legend" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks" appearance="solid" scale="m"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Share" icon="share" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="Print" icon="print" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end" layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Feedback" icon="speech-bubble-plus" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">
        <calcite-block expanded heading="Preview display-mode" overlay-positioning="absolute">
          <calcite-chip-group id="chip-group-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="dock" appearance="solid" kind="neutral" scale="m">dock</calcite-chip>
            <calcite-chip value="float-content" appearance="solid" kind="neutral" scale="m">float content</calcite-chip>
            <calcite-chip value="overlay" appearance="solid" kind="neutral" scale="m">overlay</calcite-chip>
            <calcite-chip value="float-all" appearance="solid" kind="neutral" scale="m" selected
              >float all</calcite-chip
            >
          </calcite-chip-group>
          <calcite-chip-group id="chip-layout-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="vertical" appearance="solid" kind="neutral" scale="m">Vertical</calcite-chip>
            <calcite-chip selected value="horizontal" appearance="solid" kind="neutral" scale="m"
              >Horizontal</calcite-chip
            >
          </calcite-chip-group>
          <div class="tall-content-example" style="display: none"></div>
        </calcite-block>
      </div>
    </calcite-shell-panel>
  </calcite-shell>`;
panelTopFloatHorizontal.args = { position: "not set" };

export const panelTopFloatHorizontalPositionAbsolute = (args: ShellStoryArgs): string => panelTopFloatHorizontal(args);
panelTopFloatHorizontalPositionAbsolute.args = { position: "absolute" };

export const panelTopFloatVertical = (args: ShellStoryArgs): string =>
  html`<calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-top" display-mode="float-all" width="m" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled layout="vertical" overlay-positioning="absolute">
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Save" icon="save" indicator appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="map" text="New" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action icon="collection" text="Open" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action icon="layers" text="Layers" active appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action icon="legend" text="Legend" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action
            icon="bookmark"
            text="Bookmarks"
            appearance="solid"
            scale="m"
            text-enabled
            slot="menu-actions"
          >
          </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Share" icon="share" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="Print" icon="print" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end" layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Feedback" icon="speech-bubble-plus" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">
        <calcite-block expanded heading="Preview display-mode" overlay-positioning="absolute">
          <calcite-chip-group id="chip-group-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="dock" appearance="solid" kind="neutral" scale="m">dock</calcite-chip>
            <calcite-chip value="float-content" appearance="solid" kind="neutral" scale="m">float content</calcite-chip>
            <calcite-chip value="overlay" appearance="solid" kind="neutral" scale="m">overlay</calcite-chip>
            <calcite-chip value="float-all" appearance="solid" kind="neutral" scale="m" selected
              >float all</calcite-chip
            >
          </calcite-chip-group>
          <calcite-chip-group id="chip-layout-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="vertical" appearance="solid" kind="neutral" scale="m" selected>Vertical</calcite-chip>
            <calcite-chip value="horizontal" appearance="solid" kind="neutral" scale="m">Horizontal</calcite-chip>
          </calcite-chip-group>
          <div class="tall-content-example" style="display: none"></div>
        </calcite-block>
      </div>
    </calcite-shell-panel>
  </calcite-shell>`;
panelTopFloatVertical.args = { position: "not set" };

export const panelTopFloatVerticalPositionAbsolute = (args: ShellStoryArgs): string => panelTopFloatVertical(args);
panelTopFloatVerticalPositionAbsolute.args = { position: "absolute" };

export const resizeHandlePositioning = (args: ShellStoryArgs): string =>
  html` <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel collapse-disabled id="panel-start" slot="panel-start" resizable heading="Panel 1">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator></calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Main content"></calcite-panel>
    <calcite-shell-panel collapse-disabled id="panel-end" slot="panel-end" resizable heading="Panel 1">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator></calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>
  </calcite-shell>`;
resizeHandlePositioning.args = { position: "not set" };

export const resizeHandlePositioningPositionAbsolute = (args: ShellStoryArgs): string => resizeHandlePositioning(args);
resizeHandlePositioningPositionAbsolute.args = { position: "absolute" };

export const shellPanelWithTabs = (args: ShellStoryArgs): string =>
  html`<calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-start" id="shell-panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
          <calcite-action active text="Layers" indicator icon="layers"></calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Undo" icon="undo"></calcite-action>
          <calcite-action text="Redo" indicator icon="redo"></calcite-action>
          <calcite-action text="Save" disabled icon="save"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" icon="question"></calcite-action>
          <calcite-action text="Settings" indicator icon="gear"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block
        expandable
        heading="Symbology"
        description="Select type, color, and transparency"
        icon-start="map-pin"
      >
        <calcite-notice open>
          <div slot="message">The viewers are going to love this</div>
        </calcite-notice>
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Content">
      <calcite-tabs>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title selected> Watercraft </calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab selected>
          <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
      </calcite-tabs>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-end" heading="Content">
      <calcite-tabs>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title selected> Watercraft </calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab selected>
          <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
      </calcite-tabs>
    </calcite-shell-panel>
  </calcite-shell>`;
shellPanelWithTabs.args = { position: "not set" };

export const shellPanelWithTabsPositionAbsolute = (args: ShellStoryArgs): string => shellPanelWithTabs(args);
shellPanelWithTabsPositionAbsolute.args = { position: "absolute" };

export const panelWithPopoverZIndex = (args: ShellStoryArgs): string =>
  html` <style>
      #viewDiv {
        padding: 0;
        margin: 0;
        height: 100%;
        width: 100%;
        background-color: gray;
      }
    </style>
    <calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
      <div id="viewDiv"></div>
      <calcite-shell-panel slot="panel-start" collapse-disabled></calcite-shell-panel>
      <calcite-shell-panel slot="panel-end">
        <calcite-flow slot="custom-content">
          <calcite-flow-item heading="panel header">
            <calcite-button id="button" style="margin-top:20px">open popover</calcite-button>
          </calcite-flow-item>
        </calcite-flow>
      </calcite-shell-panel> </calcite-shell
    ><calcite-popover open reference-element="button" offset-distance="-50" offset-skidding="15" style="z-index: 100">
      <calcite-panel height-scale="m" heading="popover panel header" style="height: 400px;"> </calcite-panel
    ></calcite-popover>`;
panelWithPopoverZIndex.args = { position: "not set" };

export const panelWithPopoverZIndexPositionAbsolute = (args: ShellStoryArgs): string => panelWithPopoverZIndex(args);
panelWithPopoverZIndexPositionAbsolute.args = { position: "absolute" };

export const popoverZIndex = (args: ShellStoryArgs): string =>
  html`<calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel collapse-disabled slot="panel-start" id="shell-panel-start" heading="Map">
      <calcite-action-bar slot="action-bar">
        <calcite-action id="target-element" text="Save" icon="save" indicator></calcite-action>
        <calcite-action active icon="map" text="Map"></calcite-action>
        <calcite-action icon="layer" text="Layer"></calcite-action>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>

    <!--  Popover here  -->
    <calcite-popover overlay-positioning="fixed" reference-element="target-element" open
      ><p>This is a popover</p></calcite-popover
    >

    <calcite-shell-panel slot="panel-end" id="shell-panel-end" collapsed>
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Layer" icon="sliders-horizontal"></calcite-action>
        <calcite-action text="Styles" icon="shapes"></calcite-action>
        <calcite-action text="Filter" icon="layer-filter"></calcite-action>
        <calcite-action text="Configure" icon="popup"></calcite-action>
      </calcite-action-bar>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>`;
popoverZIndex.args = { position: "not set" };

export const popoverZIndexPositionAbsolute = (args: ShellStoryArgs): string => popoverZIndex(args);
popoverZIndexPositionAbsolute.args = { position: "absolute" };

export const floatAllArrangements = (args: ShellStoryArgs): string =>
  html` <calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel display-mode="float-all" slot="panel-start" heading="Layers" >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
     <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end" heading="Configure popup" description="Popular Demographics in the United States (Beta) - County">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
        </calcite-action>
        <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
        <calcite-action text-enabled text="Tables" icon="table" slot="menu-actions"> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Tips" icon="lightbulb" slot="actions-end"> </calcite-action>
      </calcite-action-bar>
       <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-top" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-bottom" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action text="Save" icon="save" indicator> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Feedback" icon="speech-bubble-plus" slot="actions-end"></calcite-action>
        <calcite-action text="What's next" icon="mega-phone" slot="actions-end"></calcite-action>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
  </calcite-shell>`;
floatAllArrangements.args = { position: "not set" };

export const floatAllArrangementsPositionAbsolute = (args: ShellStoryArgs): string => floatAllArrangements(args);
floatAllArrangementsPositionAbsolute.args = { position: "absolute" };

export const resizableShellPanelWithDropdown = (args: ShellStoryArgs): string =>
  html`<calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      collapse-disabled
      focus-trap-disabled
      slot="panel-start"
      id="shell-panel-start"
      resizable
      width="s"
      heading="Map"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Save" icon="save" indicator text-enabled></calcite-action>
        <calcite-action active icon="map" text="Map" text-enabled></calcite-action>
        <calcite-action icon="layer" text="Layer" text-enabled></calcite-action>
      </calcite-action-bar>
      <calcite-dropdown width="m" overlay-positioning="fixed">
        <calcite-button slot="trigger">Select landform</calcite-button>
        <calcite-dropdown-group group-title="Natural places">
          <calcite-dropdown-item>Mountain</calcite-dropdown-item>
          <calcite-dropdown-item>River</calcite-dropdown-item>
          <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
          <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
          <calcite-dropdown-item>Tundra</calcite-dropdown-item>
          <calcite-dropdown-item>Desert</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
    </calcite-shell-panel>
  </calcite-shell>`;

resizableShellPanelWithDropdown.play = async ({ canvasElement }: { canvasElement: HTMLElement }): Promise<void> => {
  const shell = canvasElement.querySelector<Shell["el"]>("calcite-shell")!;
  const trigger = canvasElement.querySelector("calcite-button[slot='trigger']")!;

  await shell.componentOnReady();
  await userEvent.click(trigger);
};
resizableShellPanelWithDropdown.parameters = { chromatic: { delay: 0 } };
resizableShellPanelWithDropdown.args = { position: "not set" };

export const resizableShellPanelWithDropdownPositionAbsolute = (args: ShellStoryArgs): string =>
  resizableShellPanelWithDropdown(args);
resizableShellPanelWithDropdownPositionAbsolute.args = { position: "absolute" };
resizableShellPanelWithDropdownPositionAbsolute.play = resizableShellPanelWithDropdown.play;
resizableShellPanelWithDropdownPositionAbsolute.parameters = resizableShellPanelWithDropdown.parameters;

export const floatAllArrangementsStart = (args: ShellStoryArgs): string =>
  html` <calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel display-mode="float-all" slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
        <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end" heading="Configure popup" description="Popular Demographics in the United States (Beta) - County">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
        </calcite-action>
        <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
        <calcite-action text-enabled text="Tables" icon="table" slot="menu-actions"> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Tips" icon="lightbulb" slot="actions-end"> </calcite-action>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled display-mode="float-all" slot="panel-top" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-bottom" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action text="Save" icon="save" indicator> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Feedback" icon="speech-bubble-plus" slot="actions-end"></calcite-action>
        <calcite-action text="What's next" icon="mega-phone" slot="actions-end"></calcite-action>
      </calcite-action-bar>
       <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
  </calcite-shell>`;
floatAllArrangementsStart.args = { position: "not set" };

export const floatAllArrangementsStartPositionAbsolute = (args: ShellStoryArgs): string =>
  floatAllArrangementsStart(args);
floatAllArrangementsStartPositionAbsolute.args = { position: "absolute" };

export const panelsWithOverflowingContent = (args: ShellStoryArgs): string =>
  html` <calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
            width:100%;
            height:100%;
            background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
            linear-gradient(-45deg, #ccc 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #ccc 75%),
            linear-gradient(-45deg, transparent 75%, #ccc 75%);
            background-size: 20px 20px;
            background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Panel">
      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-start" heading="Panel">
      <calcite-action-bar overflow-actions-disabled slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01"> </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <p>
            Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus
            facilisis congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc
            hendrerit consequat ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum
            commodo. Congue accumsan magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam
            etiam mus turpis, curabitur nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra
            inceptos scelerisque. Morbi leo libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse
            enim.
          </p>
          <p>
            Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse
            blandit fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida
            fames. Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu
            curae; volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras.
            Bibendum litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis
            pellentesque. Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
          </p>
          <p>
            Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis
            vivamus primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis
            lacinia consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id
            imperdiet magna imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin
            adipiscing lacinia. Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa
            facilisis nibh congue at torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
          </p>
          <p>
            Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
            hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras
            consectetur et enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu
            sed gravida. Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
          </p>
          <p>
            Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique
            pellentesque rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue
            risus bibendum hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue
            consectetur vulputate, nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl
            nunc porttitor, dapibus purus semper. Aenean metus interdum nisl eget. Ipsum nulla.
          </p>
          <p>
            Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi
            ligula nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel
            quisque. Litora porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus
            sollicitudin integer vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem
            litora, feugiat velit habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus
            suscipit sed risus. Pretium non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet
            lacinia nullam ullamcorper egestas fermentum eros imperdiet consectetur? Faucibus fringilla?
          </p>
          <p>
            Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus
            ligula consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum
            eu lorem nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad
            suspendisse maecenas eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam
            himenaeos sem cras velit inceptos nisl metus? Dignissim.
          </p>
          <p>
            Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
            aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
            condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
            varius? Elementum imperdiet suscipit nulla! Primis a leo.
          </p>
          <p>
            Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
            maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien
            hendrerit metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor
            sollicitudin proin. Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit
            semper non. Eu arcu vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
          </p>
          <p>
            Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
            Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor
            posuere. Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor
            risus volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam
            pulvinar mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti
            sociosqu sociosqu magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est
            curabitur!
          </p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
  </calcite-shell>`;

panelsWithOverflowingContent.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 400,
        },
      },
    },
  },
};
panelsWithOverflowingContent.args = { position: "not set" };

export const panelsWithOverflowingContentPositionAbsolute = (args: ShellStoryArgs): string =>
  panelsWithOverflowingContent(args);
panelsWithOverflowingContentPositionAbsolute.args = { position: "absolute" };

export const panelsWithHeightsDefined = (args: ShellStoryArgs): string =>
  html`<style>
      #start,
      #end {
        border: 1px solid red;
      }

      #bottom {
        --calcite-shell-panel-height: 200px;
        --calcite-shell-panel-max-height: 200px;
        --calcite-shell-panel-min-height: 200px;
        border: 1px solid green;
      }

      #viewDiv {
        height: 100%;
        width: 100%;
        background-color: #c3e3cc;
      }</style
    ><calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
      <div id="viewDiv"></div>
      <calcite-shell-panel id="start" slot="panel-start" collapse-disabled>Start</calcite-shell-panel>
      <calcite-shell-panel collapse-disabled id="bottom" slot="panel-bottom">
        <div>The panel should fill the entire bottom half of the bounding box.</div>
      </calcite-shell-panel>
      <calcite-shell-panel id="end" slot="panel-end" collapse-disabled>End</calcite-shell-panel>
    </calcite-shell>`;

panelsWithHeightsDefined.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 1200,
        },
      },
    },
    cropToViewport: true,
  },
};
panelsWithHeightsDefined.args = { position: "not set" };

export const panelsWithHeightsDefinedPositionAbsolute = (args: ShellStoryArgs): string =>
  panelsWithHeightsDefined(args);
panelsWithHeightsDefinedPositionAbsolute.args = { position: "absolute" };

export const customPanelWithOverflowingContent = (args: ShellStoryArgs): string =>
  html` <calcite-shell content-behind ${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
              width:100%;
              height:100%;
              background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
              linear-gradient(-45deg, #ccc 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #ccc 75%),
              linear-gradient(-45deg, transparent 75%, #ccc 75%);
              background-size: 20px 20px;
              background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div
      slot="panel-bottom"
      style="height:66%; --calcite-shell-panel-max-height: auto;
    --calcite-shell-panel-min-height: auto;
    --calcite-shell-panel-height: auto;"
    >
      <calcite-shell-panel
        collapse-disabled
        display-mode="float-content"
        width="l"
        slot="panel-bottom"
        style="height: 100%;"
        heading="Panel"
      >
        <div style="display: flex; flex-direction: row; height: 100%; width:100%">
          <calcite-action-bar
            overflow-actions-disabled
            style="display: flex; flex-direction: column; height: 100%; border-right: 1px solid var(--calcite-color-border-2); overflow-x: hidden;"
            layout="vertical"
            overlay-positioning="absolute"
            scale="m"
          >
            <slot name="custom-action-top"></slot
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div><calcite-action icon="gear" id="editChart" appearance="solid" scale="m"></calcite-action></div>
              <div>
                <calcite-action id="legend" appearance="solid" disabled scale="m" aria-disabled="true"
                  ><calcite-icon icon="legend" scale="s" flip-rtl aria-hidden="true"></calcite-icon
                ></calcite-action>
              </div>
              <div>
                <calcite-action icon="rotate" id="rotateChart" appearance="solid" scale="m"></calcite-action>
              </div> </calcite-action-group
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div>
                <calcite-action
                  icon="selection-filter"
                  id="filterBySelection"
                  appearance="solid"
                  disabled
                  scale="m"
                  aria-disabled="true"
                ></calcite-action>
              </div>
              <div>
                <calcite-action
                  icon="extent-filter"
                  id="filterByExtent"
                  appearance="solid"
                  scale="m"
                  aria-describedby="calcite-tooltip-4ece6511-9e21-cf51-f2a2-5d94d7ce0b49"
                ></calcite-action>
              </div> </calcite-action-group
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div>
                <calcite-action
                  icon="erase"
                  id="clearSelection"
                  appearance="solid"
                  disabled
                  scale="m"
                  aria-disabled="true"
                ></calcite-action>
              </div>

              <div>
                <calcite-action
                  icon="arrow-right-left"
                  id="switchSelection"
                  appearance="solid"
                  scale="m"
                ></calcite-action>
              </div>
            </calcite-action-group>
            <slot name="custom-action-below"></slot>
          </calcite-action-bar>
          <div
            style="flex-grow: 1;
    overflow-y: hidden;"
          >
            <div style="width: 100%; height: 100%; position: static; left: 0.195313px; top: -0.5px;">
              <img
                alt="placeholder image"
                src="${placeholderImage({ width: 631, height: 297 })}"
                width="100%"
                height="100%"
              />
            </div>
          </div>
        </div>
      </calcite-shell-panel>
    </div>
    <calcite-shell-panel collapse-disabled display-mode="float-all" slot="panel-start" heading="Panel">
      <calcite-action-bar overflow-actions-disabled slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01"> </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <p>
            Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus
            facilisis congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc
            hendrerit consequat ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum
            commodo. Congue accumsan magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam
            etiam mus turpis, curabitur nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra
            inceptos scelerisque. Morbi leo libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse
            enim.
          </p>
          <p>
            Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse
            blandit fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida
            fames. Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu
            curae; volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras.
            Bibendum litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis
            pellentesque. Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
          </p>
          <p>
            Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis
            vivamus primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis
            lacinia consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id
            imperdiet magna imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin
            adipiscing lacinia. Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa
            facilisis nibh congue at torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
          </p>
          <p>
            Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
            hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras
            consectetur et enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu
            sed gravida. Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
          </p>
          <p>
            Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique
            pellentesque rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue
            risus bibendum hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue
            consectetur vulputate, nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl
            nunc porttitor, dapibus purus semper. Aenean metus interdum nisl eget. Ipsum nulla.
          </p>
          <p>
            Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi
            ligula nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel
            quisque. Litora porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus
            sollicitudin integer vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem
            litora, feugiat velit habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus
            suscipit sed risus. Pretium non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet
            lacinia nullam ullamcorper egestas fermentum eros imperdiet consectetur? Faucibus fringilla?
          </p>
          <p>
            Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus
            ligula consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum
            eu lorem nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad
            suspendisse maecenas eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam
            himenaeos sem cras velit inceptos nisl metus? Dignissim.
          </p>
          <p>
            Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
            aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
            condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
            varius? Elementum imperdiet suscipit nulla! Primis a leo.
          </p>
          <p>
            Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
            maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien
            hendrerit metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor
            sollicitudin proin. Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit
            semper non. Eu arcu vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
          </p>
          <p>
            Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
            Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor
            posuere. Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor
            risus volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam
            pulvinar mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti
            sociosqu sociosqu magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est
            curabitur!
          </p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
  </calcite-shell>`;

customPanelWithOverflowingContent.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 400,
        },
      },
    },
  },
};
customPanelWithOverflowingContent.args = { position: "not set" };

const embeddedSlotsShellDecorator: Decorator = (storyFn) => html`
  <style>
    calcite-shell {
      position: relative;
      width: 1200px;
      max-width: 90%;
      max-height: 90%;
      height: 600px;
      margin: 0 auto;
    }
    .padded-content {
      padding: 0.75rem;
    }
    .padded-content calcite-notice {
      margin-block-end: 0.75rem;
    }
  </style>
  <main>
    <p class="padded-content">
      <calcite-notice width="full" open>
        <span slot="title">Other page content outside of shell</span>
      </calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua...
    </p>
    ${storyFn()}
    <p class="padded-content">
      <calcite-notice width="full" open>
        <span slot="title">Notice outside of shell</span>
      </calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua...
    </p>
  </main>
`;

export const customPanelWithOverflowingContentPositionAbsolute = (args: ShellStoryArgs): string =>
  customPanelWithOverflowingContent(args);
customPanelWithOverflowingContentPositionAbsolute.args = { position: "absolute" };

export const embeddedSlots = (args: ShellStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <div slot="header">Header Example</div>
    <calcite-dialog open modal slot="dialogs"
      ><span slot="header-content">Dialog slotted in Shell</span></calcite-dialog
    >
    <calcite-alert open slot="alerts" placement="top-end"
      ><span slot="title">Alert slotted in Shell</span>
    </calcite-alert>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="overlay"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel collapse-disabled id="primary-panel" slot="panel-start" position="start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>

    <calcite-shell-panel slot="panel-end" position="end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>

    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`;

embeddedSlots.decorators = [embeddedSlotsShellDecorator];
embeddedSlots.args = { position: "not set" };

export const embeddedSlotsInteractive = (args: ShellSlottedElementsStoryArgs): string => html`
  <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
    <div slot="header">Header Example</div>
    <calcite-dialog
      slot="dialogs"
      modal
      open
      placement="${args.dialogPlacement}"
      style="--calcite-dialog-size-x: ${args.dialogWidth}; --calcite-dialog-size-y: ${args.dialogHeight}"
    >
      <h3 slot="header-content">Test custom dialog sizes in slotted dialog in shell</h3>
      Expected behavior: none: css var for height + width adhered to. Below width, goes to fullscreen. fullscreen:
      ignores css var for height + width. docked: css var for height + width adhered to. Below width, docks, with
      provided height
      <calcite-button slot="secondary" width="full" appearance="outline">Cancel</calcite-button>
    </calcite-dialog>
    <calcite-alert open slot="alerts" placement="top-end"
      ><span slot="title">Alert slotted in Shell</span>
    </calcite-alert>
    <calcite-shell-panel collapse-disabled slot="panel-start" position="start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>

    <calcite-shell-panel slot="panel-end" position="end" heading="Main content">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>

    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`;

export const floatAllHeights = (args: ShellStoryArgs): string => html`
  <h3>layout="vertical" & display-mode="float-all" & height="s"</h3>
  <div style="position:relative; height: 180px">
    <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
      <calcite-shell-panel layout="vertical" display-mode="float-all" height="s" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
  <br />
  <h3>layout="horizontal" & display-mode="float-all" & height="m"</h3>
  <div style="position:relative; height: 280px">
    <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
      <calcite-shell-panel layout="horizontal" display-mode="float-all" height="m" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
  <br/ >
  <h3>layout="vertical" & display-mode="float-all" & height="l"</h3>
  <div style="position:relative; height: 350px">
    <calcite-shell ${optionalAttribute("style", shellPositionStyle(args))}>
      <calcite-shell-panel layout="vertical" display-mode="float-all" height="l" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
`;
floatAllHeights.args = { position: "not set" };

export const floatAllHeightsPositionAbsolute = (args: ShellStoryArgs): string => floatAllHeights(args);
floatAllHeightsPositionAbsolute.args = { position: "absolute" };

export const cornerRadiusAndBoxShadow = (args: ShellStoryArgs): string => html`
  <style>
    .corner-radius-and-box-shadow {
      display: grid;
      gap: var(--calcite-space-3xl);
      padding: var(--calcite-space-3xl);
    }
    .corner-radius-and-box-shadow > calcite-shell {
      position: relative;
      inline-size: auto;
      block-size: auto;
    }
  </style>
  <div class="corner-radius-and-box-shadow">
    <calcite-shell style="${shellPositionStyle(args)}--calcite-shell-corner-radius: var(--calcite-size-xs);">
      ${headerHTML}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${leadingPanelHTML}</calcite-shell-panel
      >
      ${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${trailingPanelHTML}</calcite-shell-panel
      >
      ${footerHTML}
    </calcite-shell>
    <calcite-shell
      style="${shellPositionStyle(args)}--calcite-shell-corner-radius: var(--calcite-size-xs); overflow: hidden;"
    >
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${leadingPanelOverflowHiddenHTML}</calcite-shell-panel
      >
      ${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${trailingPanelHTML}</calcite-shell-panel
      >
    </calcite-shell>
    <calcite-shell style="${shellPositionStyle(args)}--calcite-shell-shadow: var(--calcite-shadow-md);">
      ${headerHTML}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${leadingPanelHTML}</calcite-shell-panel
      >
      ${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${trailingPanelHTML}</calcite-shell-panel
      >
      ${footerHTML}
    </calcite-shell>
    <calcite-shell style="${shellPositionStyle(args)}--calcite-shell-shadow: var(--calcite-shadow-md);">
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${leadingPanelHTML}</calcite-shell-panel
      >
      ${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${trailingPanelHTML}</calcite-shell-panel
      >
    </calcite-shell>
    <calcite-shell
      style="${shellPositionStyle(
        args,
      )}--calcite-shell-corner-radius: var(--calcite-size-xs); --calcite-shell-shadow: var(--calcite-shadow-md);"
    >
      ${headerHTML}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${leadingPanelHTML}</calcite-shell-panel
      >
      ${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${trailingPanelHTML}</calcite-shell-panel
      >
      ${footerHTML}
    </calcite-shell>
    <calcite-shell
      style="${shellPositionStyle(
        args,
      )}--calcite-shell-corner-radius: var(--calcite-size-xs); --calcite-shell-shadow: var(--calcite-shadow-md); overflow: hidden;"
    >
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${leadingPanelOverflowHiddenHTML}</calcite-shell-panel
      >
      ${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${trailingPanelHTML}</calcite-shell-panel
      >
    </calcite-shell>
  </div>
`;

export const panelBorders = (): string => html`
  <style>
    .panel-borders {
      display: grid;
      padding: var(--calcite-space-3xl);
    }
    .panel-borders > calcite-shell {
      position: relative;
      inline-size: auto;
      block-size: auto;
      --calcite-shell-border-color: var(--calcite-color-brand);
    }
  </style>
  <div class="panel-borders">
    <calcite-shell>
      <calcite-shell-panel collapse-disabled heading="Layers" slot="panel-start">
        ${actionBarStartHTML}
        <p>Population density</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled heading="Legend" resizable slot="panel-end">
        ${actionBarEndHTML}
        <p>People per square kilometer</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled display-mode="float-content" heading="Map tools" slot="panel-top">
        <calcite-action-bar slot="action-bar">
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-bar>
        <p>Distance and area</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled heading="Results" resizable slot="panel-bottom">
        <p>Selected features</p>
      </calcite-shell-panel>
      <calcite-panel heading="Map">
        <p>Map content</p>
      </calcite-panel>
    </calcite-shell>
  </div>
`;

embeddedSlotsInteractive.args = {
  position: "not set",
  dialogPlacement: "center",
  dialogHeight: "300px",
  dialogWidth: "800px",
};
embeddedSlotsInteractive.argTypes = {
  dialogPlacement: {
    control: { type: "select" },
    options: dialogPlacement.values,
  },
  dialogWidth: {
    control: "text",
  },
  dialogHeight: {
    control: "text",
  },
};
embeddedSlotsInteractive.decorators = [embeddedSlotsShellDecorator];

export const shellPanelWithActionBarPositionProp = (args: PanelWithActionBarPositionStoryArgs): string => {
  const isHorizontal = args.shellPanelSlot === "panel-top" || args.shellPanelSlot === "panel-bottom";
  const panelPosition = args.shellPanelSlot === "panel-end" || args.shellPanelSlot === "panel-bottom" ? "end" : "start";
  const panelContent =
    args.panelContent === "image"
      ? html`<img
          class="panel-image"
          alt="Bear"
          src="${new URL("../../demos/_assets/images/bears.jpg", import.meta.url).href}"
        />`
      : html`<div class="text">
          <div>ESRI</div>
          <div>ESRI</div>
          <div>ESRI</div>
          <div>ESRI</div>
        </div>`;

  return html`
    ${shellSampleContentStyles}
    <calcite-shell
      ${boolean("content-behind", args.contentBehind)}
      style="
        --calcite-shell-panel-height: 400px; 
        --calcite-shell-panel-min-height: 200px; 
        --calcite-shell-panel-max-height: 900px; 
        --calcite-shell-panel-min-width: 200px; 
        --calcite-shell-panel-max-width: 900px;
        ${args.applyShellBorderColor ? "--calcite-shell-border-color: red;" : ""}
        position: absolute;
        inset: 0;"
    >
      <calcite-shell-panel
        id="shellPanel"
        slot="${args.shellPanelSlot}"
        display-mode="${args.displayMode}"
        layout="${isHorizontal ? "horizontal" : "vertical"}"
        position="${panelPosition}"
        width="l"
        ${boolean("resizable", args.isResizable)}
      >
        ${args.includeActionBar ? renderActionBarHTML(undefined, args.actionBarSlot) : ""} ${panelHTML}
      </calcite-shell-panel>
      <calcite-panel
        >${panelContent}
        <div class="media"></div
      ></calcite-panel>
    </calcite-shell>
  `;
};

shellPanelWithActionBarPositionProp.args = {
  shellPanelSlot: "panel-start",
  actionBarSlot: "action-bar-start",
  contentBehind: false,
  displayMode: "dock",
  panelContent: "text",
  applyShellBorderColor: false,
  includeActionBar: true,
  isResizable: true,
};

shellPanelWithActionBarPositionProp.argTypes = {
  shellPanelSlot: {
    options: ["panel-start", "panel-end", "panel-top", "panel-bottom"],
    control: { type: "inline-radio" },
  },
  actionBarSlot: {
    name: "action bar slot",
    description: "Places the action bar in the slot.",
    options: ["action-bar-start", "action-bar-end", "action-bar-top", "action-bar-bottom"],
    control: { type: "inline-radio" },
  },
  contentBehind: {
    control: { type: "boolean" },
  },
  displayMode: {
    options: ["dock", "overlay", "float-content", "float-all"],
    control: { type: "inline-radio" },
  },
  panelContent: {
    options: ["text", "image"],
    control: { type: "inline-radio" },
  },
  includeActionBar: {
    control: { type: "boolean" },
  },
  applyShellBorderColor: {
    control: { type: "boolean" },
  },
  isResizable: {
    name: "resizable",
    control: { type: "boolean" },
  },
  resizable: {
    table: {
      disable: true,
    },
    control: false,
  },
};

shellPanelWithActionBarPositionProp.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 700,
        },
      },
    },
    cropToViewport: true,
  },
  controls: {
    include: [
      "shellPanelSlot",
      "action bar slot",
      "contentBehind",
      "displayMode",
      "panelContent",
      "applyShellBorderColor",
      "includeActionBar",
      "resizable",
    ],
    sort: "none",
  },
};

function renderActionBarPositionPanelSlotItem(config: ActionBarPositionPanelSlotItem): string {
  return html`
    <calcite-shell
      class="shell-set__item"
      id="${config.shellId}"
      style="
        --calcite-shell-panel-height: 400px;
        --calcite-shell-panel-min-height: 200px;
        --calcite-shell-panel-max-height: 900px;
        --calcite-shell-panel-min-width: 200px;
        --calcite-shell-panel-max-width: 900px;
        ${config.applyShellBorderColor ? "--calcite-shell-border-color: red;" : ""}
      "
    >
      <calcite-shell-panel
        id="${config.id}"
        slot="${config.slot}"
        display-mode="${config.displayMode}"
        layout="${config.layout}"
        position="${config.position}"
        ${config.sizeAttribute}
        ${boolean("resizable", config.resizable)}
      >
        ${renderActionBarHTML(undefined, `action-bar-${config.actionBarPosition}`)} ${panelHTML}
      </calcite-shell-panel>
      ${actionBarPositionPanelHTML}
    </calcite-shell>
  `;
}

const shellPanelActionBarPositions: Position[] = ["start", "end", "top", "bottom"];

const shellPanelDisplayModes: ShellPanel["displayMode"][] = ["dock", "float-all"];

const shellPanelWithActionBarPositionPanelSlotStoryParameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 12608, // 16 panels (16 * 750), 14 gaps (14 * 32), 2 h1 headings (2 * 80, estimated)
        },
      },
    },
    cropToViewport: true,
  },
  controls: {
    include: ["applyShellBorderColor"],
  },
};

function renderShellPanelWithActionBarPositionPanelSlotStory(
  slot: ShellPanelSlot,
  layout: "horizontal" | "vertical",
  position: Position,
  applyShellBorderColor = false,
): string {
  const panelItemConfigs: ActionBarPositionPanelSlotItem[] = shellPanelDisplayModes.flatMap((displayMode) =>
    shellPanelActionBarPositions.flatMap((actionBarPosition) =>
      [false, true].map((resizable) => {
        const itemId = `${slot}-${displayMode}-${actionBarPosition}-${resizable ? "resizable" : "fixed"}`;
        const sizeAttribute = layout === "horizontal" ? 'height-scale="m"' : 'width="l"';

        return {
          id: `shellPanel-${itemId}`,
          shellId: `shell-${itemId}`,
          slot,
          displayMode,
          actionBarPosition,
          applyShellBorderColor,
          layout,
          position,
          resizable,
          sizeAttribute,
        };
      }),
    ),
  );

  return html` ${shellSetStyles} ${shellSampleContentStyles}
  ${shellPanelDisplayModes
    .map(
      (displayMode) => html`
        <h1>display-mode="${displayMode}"${displayMode === "dock" ? " (default)" : ""}</h1>
        <div class="shell-set">
          ${panelItemConfigs
            .filter((itemConfig) => itemConfig.displayMode === displayMode)
            .map((itemConfig) => renderActionBarPositionPanelSlotItem(itemConfig))
            .join("")}
        </div>
      `,
    )
    .join("")}`;
}

function createShellPanelWithActionBarPositionPanelSlotStory(
  slot: ShellPanelSlot,
  layout: "horizontal" | "vertical",
  position: Position,
): ((args: ShellPanelWithActionBarPositionPanelSlotStoryArgs) => string) & {
  args?: ShellPanelWithActionBarPositionPanelSlotStoryArgs;
  argTypes?: {
    applyShellBorderColor: {
      control: {
        type: "boolean";
      };
    };
  };
  parameters?: typeof shellPanelWithActionBarPositionPanelSlotStoryParameters;
} {
  const story = (({ applyShellBorderColor }: ShellPanelWithActionBarPositionPanelSlotStoryArgs): string =>
    renderShellPanelWithActionBarPositionPanelSlotStory(slot, layout, position, applyShellBorderColor)) as ((
    args: ShellPanelWithActionBarPositionPanelSlotStoryArgs,
  ) => string) & {
    args?: ShellPanelWithActionBarPositionPanelSlotStoryArgs;
    argTypes?: {
      applyShellBorderColor: {
        control: {
          type: "boolean";
        };
      };
    };
    parameters?: typeof shellPanelWithActionBarPositionPanelSlotStoryParameters;
  };

  story.args = {
    applyShellBorderColor: false,
  };

  story.argTypes = {
    applyShellBorderColor: {
      control: { type: "boolean" },
    },
  };

  story.parameters = shellPanelWithActionBarPositionPanelSlotStoryParameters;

  return story;
}

export const shellPanelWithActionBarPositionAndPanelStart = createShellPanelWithActionBarPositionPanelSlotStory(
  "panel-start",
  "vertical",
  "start",
);

export const shellPanelWithActionBarPositionAndPanelEnd = createShellPanelWithActionBarPositionPanelSlotStory(
  "panel-end",
  "vertical",
  "end",
);

export const shellPanelWithActionBarPositionAndPanelTop = createShellPanelWithActionBarPositionPanelSlotStory(
  "panel-top",
  "horizontal",
  "start",
);

export const shellPanelWithActionBarPositionAndPanelBottom = createShellPanelWithActionBarPositionPanelSlotStory(
  "panel-bottom",
  "horizontal",
  "end",
);

export const shellPanelWithActionBarPositionOverflow = ({
  applyShellBorderColor,
}: ShellPanelWithActionBarPositionPanelSlotStoryArgs): string => {
  const items = (
    [
      ["panel-start", "start"],
      ["panel-end", "end"],
    ] as const
  ).flatMap(([slot, position]) =>
    (["top", "bottom"] as const).flatMap((actionBarPosition) =>
      [false, true].map((resizable) => {
        const itemId = `${slot}-${actionBarPosition}-${resizable ? "resizable" : "fixed"}`;

        return html`
          <calcite-shell
            class="shell-set__item"
            id="shell-${itemId}"
            style="
              --calcite-shell-panel-width: 300px;
              ${applyShellBorderColor ? "--calcite-shell-border-color: red;" : ""}
            "
          >
            <calcite-shell-panel
              id="shellPanel-${itemId}"
              slot="${slot}"
              layout="vertical"
              position="${position}"
              width="l"
              ${boolean("resizable", resizable)}
            >
              ${renderActionBarHTML(undefined, `action-bar-${actionBarPosition}`)} ${panelHTML}
            </calcite-shell-panel>
            ${actionBarPositionPanelHTML}
          </calcite-shell>
        `;
      }),
    ),
  );

  return html` ${shellSetStyles} ${shellSampleContentStyles}
    <div class="shell-set">${items.join("")}</div>`;
};

shellPanelWithActionBarPositionOverflow.args = {
  applyShellBorderColor: false,
};

shellPanelWithActionBarPositionOverflow.argTypes = {
  applyShellBorderColor: {
    control: { type: "boolean" },
  },
};

shellPanelWithActionBarPositionOverflow.parameters = {
  controls: {
    include: ["applyShellBorderColor"],
  },
};

export const shellPanelWithActionBarPositionPreservesActionBarLayout = (): string => {
  const items = (
    [
      ["panel-start", "vertical", "start", "top", "grid"],
      ["panel-end", "vertical", "end", "bottom", "grid"],
      ["panel-top", "horizontal", "start", "end", "grid"],
      ["panel-bottom", "horizontal", "end", "start", "grid"],
    ] as const
  ).map(([slot, layout, position, actionBarPosition, actionBarLayout]) => {
    const itemId = `${slot}-${actionBarPosition}-${actionBarLayout}`;

    return html`
      <calcite-shell
        class="shell-set__item"
        id="shell-${itemId}"
        style="--calcite-shell-panel-width: 300px; --calcite-shell-panel-max-height: 900px;"
        ><div style="padding: 1rem;">
          A <code>layout</code> set on the Action Bar takes precedence over the <code>layout</code> the
          <code>action-bar-${actionBarPosition}</code> slot would otherwise pick.
        </div>
        <calcite-shell-panel
          id="shellPanel-${itemId}"
          slot="${slot}"
          layout="${layout}"
          position="${position}"
          resizable
        >
          ${renderActionBarHTML(actionBarLayout, `action-bar-${actionBarPosition}`)} ${panelHTML}
        </calcite-shell-panel>
        ${actionBarPositionPanelHTML}
      </calcite-shell>
    `;
  });

  return html` ${shellSetStyles} ${shellSampleContentStyles}
    <div class="shell-set">${items.join("")}</div>`;
};

cornerRadiusAndBoxShadow.args = { position: "not set" };
