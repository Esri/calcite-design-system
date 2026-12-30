import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { defaultEndMenuPlacement } from "../../controllers/useFloatingUi";
import { Panel } from "./panel";
import { SLOTS } from "./resources";
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../action-bar/action-bar"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../action-group/action-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../alert/alert"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../button/button"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../fab/fab"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../link/link"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../list/list"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../list-item/list-item"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./panel"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tooltip/tooltip"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { collapseDirection, placement, scale } = ATTRIBUTES;

export const loadingNestedContent = (): string => html`
  <style>
    .loading-parent-panel {
      inline-size: 400px;
      block-size: 400px;
    }
    .loading-child-panel {
      block-size: 160px;
      flex: none;
    }
  </style>
  <calcite-panel class="loading-parent-panel" heading="Loading parent" loading>
    <calcite-button slot="header-actions-end" icon-start="gear" appearance="transparent">Settings</calcite-button>
    <calcite-panel class="loading-child-panel" heading="Loading child" loading> Nested content </calcite-panel>
    <p>Parent content below the loading child</p>
    <calcite-button slot="footer" width="full">Footer action</calcite-button>
  </calcite-panel>
`;

export const loaderTextAndSize = (): string => html`
  <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
    <section>
      <h3>Automatic scale</h3>
      <calcite-panel loading style="inline-size: 280px; block-size: 280px;"></calcite-panel>
    </section>
    <section>
      <h3>Custom size with text</h3>
      <calcite-panel
        loading
        loader-text="Loading layers"
        style="inline-size: 280px; block-size: 280px; --calcite-panel-loader-size: 96px;"
      ></calcite-panel>
    </section>
  </div>
`;

interface PanelStoryArgs extends Pick<
  Panel,
  | "closed"
  | "disabled"
  | "closable"
  | "collapsed"
  | "icon"
  | "iconFlipRtl"
  | "collapsible"
  | "collapseDirection"
  | "loading"
  | "scale"
  | "menuPlacement"
> {
  heightScale: string;
}

export default {
  title: "Components/Panel",
  args: {
    menuPlacement: defaultEndMenuPlacement,
    closed: false,
    disabled: false,
    closable: false,
    collapsed: false,
    collapsible: false,
    collapseDirection: collapseDirection.defaultValue,
    heightScale: scale.defaultValue,
    icon: "",
    iconFlipRtl: false,
    scale: scale.defaultValue,
    loading: false,
  },
  argTypes: {
    menuPlacement: {
      options: placement.values,
      control: { type: "select" },
    },
    collapseDirection: {
      options: collapseDirection.values,
      control: { type: "select" },
    },
    heightScale: {
      options: scale.values,
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
};

const contentHTML = html`
  <p>
    Enim nascetur erat faucibus ornare varius arcu fames bibendum habitant felis elit ante. Nibh morbi massa curae; leo
    semper diam aenean congue taciti eu porta. Varius faucibus ridiculus donec. Montes sit ligula purus porta ante lacus
    habitasse libero cubilia purus! In quis congue arcu maecenas felis cursus pellentesque nascetur porta donec non.
    Quisque, rutrum ligula pharetra justo habitasse facilisis rutrum neque. Magnis nostra nec nulla dictumst taciti
    consectetur. Non porttitor tempor orci dictumst magna porta vitae.
  </p>
  <p>
    Ipsum nostra tempus etiam augue ullamcorper scelerisque sapien potenti erat nisi gravida. Vehicula sem tristique
    sed. Nullam, sociis imperdiet ullamcorper? Dapibus fames primis ridiculus vulputate, habitant inceptos! Nunc
    torquent lorem urna vehicula volutpat donec nec. Orci massa eu nec donec enim fames, faucibus quam aenean. Laoreet
    tellus tempor quisque ornare lobortis praesent erat senectus natoque consectetur donec imperdiet. Quis sem cum
    gravida dictumst a pretium purus aptent amet id. Orci habitasse, praesent facilisis condimentum. Nec elit turpis
    leo.
  </p>
  <p>
    Tempus per volutpat diam tempor mauris parturient vulputate leo id libero quisque. Mattis aliquam dictum venenatis
    fringilla. Taciti venenatis, ultrices sollicitudin consequat. Sapien fusce est iaculis potenti ut auctor potenti.
    Nisi malesuada feugiat vulputate vitae porttitor. Nullam nullam nullam accumsan quis magna in. Elementum, nascetur
    gravida cras scelerisque inceptos aenean inceptos potenti. Lobortis condimentum accumsan posuere curabitur fermentum
    diam, natoque quisque. Eget placerat sed aptent orci urna fusce magnis. Vel lacus magnis nunc.
  </p>
`;

const footerHTML = html`
  <calcite-button slot="${SLOTS.footerStart}" width="half" appearance="outline">Footer start</calcite-button>
  <calcite-button slot="${SLOTS.footerEnd}" width="half">Footer end</calcite-button>
`;

const panelContent = `
  <calcite-action text="Action" label="Action" slot="${SLOTS.headerActionsStart}" icon="bluetooth"></calcite-action>
  <calcite-action text="Action" label="Action" slot="${SLOTS.headerActionsEnd}" icon="attachment"></calcite-action>
  ${contentHTML}
  ${footerHTML}`;

export const simple = (args: PanelStoryArgs): string => html`
  <calcite-panel
    ${boolean("closed", args.closed)}
    ${boolean("disabled", args.disabled)}
    ${boolean("closable", args.closable)}
    ${boolean("collapsed", args.collapsed)}
    ${boolean("collapsible", args.collapsible)}
    collapseDirection="${args.collapseDirection}"
    heightScale="${args.heightScale}"
    scale="${args.scale}"
    ${optionalAttribute("icon", args.icon)}
    ${boolean("loading", args.loading)}
    menu-placement="${args.menuPlacement}"
    heading="Heading"
    description="A great panel description"
  >
    <calcite-action text="Action" label="Action" slot="${SLOTS.headerActionsStart}" icon="bluetooth"></calcite-action>
    <calcite-action text="Action" label="Action" slot="${SLOTS.headerActionsEnd}" icon="attachment"></calcite-action>
    ${contentHTML}
    <calcite-fab slot="fab"></calcite-fab>
    ${footerHTML}
  </calcite-panel>
`;

export const onlyProps = (): string => html`
  <div style="width: 300px;">
    <calcite-panel
      height-scale="s"
      heading-level="2"
      description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
      heading="Panel title lorem ipsum Tile title lorem ipsum Tile title lorem ipsum Tile title lorem ipsum Tile title lorem ipsum Tile title lorem ipsum"
    />
  </div>
`;

export const disabledWithStyledSlot = (): string => html`
  <calcite-panel style="height: 100%;" heading="Heading" disabled>
    <div id="content" style="height: 100%;">${contentHTML}</div>
  </calcite-panel>
`;

export const withIcon = (): string => html`
  <calcite-panel scale="s" icon="banana" heading="Banana"> Hello world! </calcite-panel>
  <calcite-panel scale="m" icon="banana" heading="Banana"> Hello world! </calcite-panel>
  <calcite-panel scale="l" icon="banana" heading="Banana"> Hello world! </calcite-panel>
`;

export const withDescriptionAndIcon = (): string => html`
  <calcite-panel scale="s" icon="banana" heading="Banana" description="This is bananas!"> Hello world! </calcite-panel>
  <calcite-panel scale="m" icon="banana" heading="Banana" description="This is bananas!"> Hello world! </calcite-panel>
  <calcite-panel scale="l" icon="banana" heading="Banana" description="This is bananas!"> Hello world! </calcite-panel>
`;

export const withRichHeaderSlots = (): string => html`
  <style>
    .rich-header-panel {
      width: 300px;
    }
  </style>
  <calcite-panel class="rich-header-panel" heading="Plain heading fallback" description="Plain description fallback">
    <span slot="heading"><strong>Rich heading</strong> with <calcite-link href="#">markup</calcite-link></span>
    <span slot="description">Description with <em>inline emphasis</em> and <code>HTML</code>.</span>
    <p>Slotted content!</p>
  </calcite-panel>
  <calcite-panel class="rich-header-panel" heading="Tools">
    <span slot="heading"></span>
    <p>Empty heading slot uses the heading property.</p>
  </calcite-panel>
`;

export const darkModeRTL = (): string => html`
  <calcite-panel
    collapse-direction="down"
    height-scale="m"
    dir="rtl"
    class="calcite-mode-dark"
    heading="Heading"
    icon="arrow-bold-left"
    icon-flip-rtl
  >
    ${panelContent}
  </calcite-panel>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const closableWithActions = (): string => html`
  <calcite-panel
    style="height: 100%;"
    closable
    heading="Closable with actions"
    description="A panel that can be closed"
  >
    <calcite-action text="information" text-enabled icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="banana" text-enabled icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" text-enabled icon="measure" slot="header-menu-actions"></calcite-action>
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>
`;

export const withHeaderTop = (): string => html`
  <calcite-panel closable heading="Panel heading" style="width: 300px;">
    <div slot="header-top">Header top content</div>
    <p>Panel content</p>
  </calcite-panel>
`;

export const withOnlyHeaderTop = (): string => html`
  <calcite-panel style="width: 300px;">
    <div slot="header-top">Header top content</div>
    <p>Panel content</p>
  </calcite-panel>
`;

export const withPaginationHeaderTop = (): string => html`
  <style>
    .header {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      background-color: var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1));
    }

    .pagination-menu-button {
      padding-inline: var(--calcite-space-2xs);
      border-inline-start: var(--calcite-border-width-sm) solid var(--calcite-color-border-3);
    }

    .pagination-action-bar {
      flex: 1;
    }
  </style>
  <calcite-panel closable heading="Header top demo" style="--calcite-panel-header-top-space: 0; width: 360px">
    <div class="header" slot="header-top">
      <calcite-action-bar
        class="pagination-action-bar"
        expand-toggle-disabled
        layout="horizontal"
        overflow-actions-disabled
        scale="s"
      >
        <calcite-action-group scale="s">
          <calcite-action
            class="pagination-previous"
            icon="chevron-left"
            icon-flip-rtl
            label="Previous page"
          ></calcite-action>
          <calcite-action icon="chevron-right" icon-flip-rtl label="Next page"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-action class="pagination-menu-button" icon="list" text="1 of 2" text-enabled></calcite-action>
    </div>
    <div style="padding: 16px">Content below the header-top slot.</div>
  </calcite-panel>
`;

export const collapsibleWithoutActions = (): string => html`
  <calcite-panel
    style="height: 100%;"
    collapsible
    heading="Collapsible without actions"
    description="A panel that can be collapsed"
  >
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>
`;

export const collapsibleWithActions = (): string => html`
  <calcite-panel
    style="height: 100%;"
    closable
    collapsible
    heading="Collapsible with actions"
    description="A panel that can be collapsed"
  >
    <calcite-action text="information" text-enabled icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="banana" text-enabled icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" text-enabled icon="measure" slot="header-menu-actions"></calcite-action>
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>
`;

export const collapseDirectionUp = (): string => html`
  <calcite-panel
    style="height: 100%;"
    closable
    collapsible
    collapse-direction="up"
    heading="Collapsible with actions"
    description="A panel that can be collapsed"
  >
    <calcite-action text="information" text-enabled icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="banana" text-enabled icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" text-enabled icon="measure" slot="header-menu-actions"></calcite-action>
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>
`;

export const collapseDirectionUpCollapsed = (): string => html`
  <calcite-panel
    style="height: 100%;"
    closable
    collapsible
    collapsed
    collapse-direction="up"
    heading="Collapsible with actions"
    description="A panel that can be collapsed"
  >
    <calcite-action text="information" text-enabled icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="banana" text-enabled icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" text-enabled icon="measure" slot="header-menu-actions"></calcite-action>
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>
`;

export const collapsedWithActions = (): string => html`
  <calcite-panel
    style="height: 100%;"
    closable
    collapsible
    collapsed
    heading="Collapsible with actions"
    description="A panel that can be collapsed"
  >
    <calcite-action text="information" text-enabled icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="3d-glasses" text-enabled icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="banana" text-enabled icon="information" slot="header-actions-end"></calcite-action>
    <calcite-action text="gear" text-enabled icon="information" slot="header-actions-end"></calcite-action>
    <calcite-action text="banana" text-enabled icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" text-enabled icon="measure" slot="header-menu-actions"></calcite-action>
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>

  <br />

  <calcite-panel
    style="height: 100%;"
    closable
    collapsible
    collapsed
    heading="Collapsible with actions"
    description="A panel that can be collapsed"
  >
    <calcite-action text="information" icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="3d-glasses" icon="information" slot="header-actions-start"></calcite-action>
    <calcite-action text="banana" icon="information" slot="header-actions-end"></calcite-action>
    <calcite-action text="gear" icon="information" slot="header-actions-end"></calcite-action>
    <calcite-action text="banana" icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" icon="measure" slot="header-menu-actions"></calcite-action>
    <div id="content" style="height: 100%;">${contentHTML}</div>
    ${footerHTML}
  </calcite-panel>
`;

export const withActionBar = (): string =>
  html`<style>
      .action-bar-example {
        inline-size: 300px;
      }
      .action-bar-example-panel {
        --calcite-panel-content-top-space: 0;
      }
    </style>
    ${["Header!", ""]
      .map(
        (heading) => html`
          <div class="action-bar-example">
            <calcite-panel class="action-bar-example-panel" height-scale="s">
              <calcite-action-bar slot="content-top" layout="horizontal">
                <calcite-action-group>
                  <calcite-action text="Add" icon="plus"> </calcite-action>
                  <calcite-action text="Save" icon="save"> </calcite-action>
                  <calcite-action text="Layers" icon="layers"> </calcite-action>
                </calcite-action-group>
              </calcite-action-bar>
              ${heading ? html`<div slot="header-content">${heading}</div>` : ""}
              <p>Slotted content!</p>
            </calcite-panel>
          </div>
        `,
      )
      .join("")}`;

export const genericContentTopWithoutHeader = (): string => html`
  <calcite-panel style="width: 300px; height: 200px; --calcite-panel-content-top-space: 0;">
    <div slot="content-top">Content top</div>
    <p>Panel content</p>
  </calcite-panel>
`;

export const footerPadding = (): string =>
  html`<div style="width: 300px;">
    <calcite-panel height-scale="s" style="--calcite-panel-footer-space: 20px;">
      <div slot="header-content">Header!</div>
      <p>Slotted content!</p>
      <calcite-button type="button" slot="footer">1</calcite-button>
      <calcite-button type="button" slot="footer">2</calcite-button>
      <calcite-button type="button" slot="footer-start">3</calcite-button>
      <calcite-button type="button" slot="footer-start">4</calcite-button>
      <calcite-button type="button" slot="footer-end">5</calcite-button>
      <calcite-button type="button" slot="footer-end">6</calcite-button>
    </calcite-panel>
  </div>`;

export const footerVariations = (): string =>
  html`<h2>footer</h2>
    <div style="width: 300px;">
      <calcite-panel height-scale="s">
        <div slot="header-content">Header!</div>
        <p>Slotted content!</p>
        <calcite-button width="full" type="button" slot="footer">1</calcite-button>
        <calcite-button width="full" type="button" slot="footer">2</calcite-button>
      </calcite-panel>
    </div>
    <h2>footer-start only</h2>
    <div style="width: 300px;">
      <calcite-panel height-scale="s">
        <div slot="header-content">Header!</div>
        <p>Slotted content!</p>
        <calcite-button type="button" slot="footer-start">1</calcite-button>
        <calcite-button type="button" slot="footer-start">2</calcite-button>
      </calcite-panel>
    </div>
    <h2>footer-end only</h2>
    <div style="width: 300px;">
      <calcite-panel height-scale="s">
        <div slot="header-content">Header!</div>
        <p>Slotted content!</p>
        <calcite-button type="button" slot="footer-end">1</calcite-button>
        <calcite-button type="button" slot="footer-end">2</calcite-button>
      </calcite-panel>
    </div>
    <h2>footer-start and footer-end auto width</h2>
    <div style="width: 300px;">
      <calcite-panel height-scale="s">
        <div slot="header-content">Header!</div>
        <p>Slotted content!</p>
        <calcite-button type="button" slot="footer-start">1</calcite-button>
        <calcite-button type="button" slot="footer-start">2</calcite-button>
        <calcite-button type="button" slot="footer-end">3</calcite-button>
        <calcite-button type="button" slot="footer-end">4</calcite-button>
      </calcite-panel>
    </div>
    <h2>footer-start and footer-end full width single</h2>
    <div style="width: 300px;">
      <calcite-panel height-scale="s">
        <div slot="header-content">Header!</div>
        <p>Slotted content!</p>
        <calcite-button width="full" type="button" slot="footer-start">1</calcite-button>
        <calcite-button width="full" type="button" slot="footer-end">2</calcite-button>
      </calcite-panel>
    </div>
    <h2>footer-start and footer-end full width multiple</h2>
    <div style="width: 300px;">
      <calcite-panel height-scale="s">
        <div slot="header-content">Header!</div>
        <p>Slotted content!</p>
        <calcite-button width="full" type="button" slot="footer-start">1</calcite-button>
        <calcite-button width="full" type="button" slot="footer-start">2</calcite-button>
        <calcite-button width="full" type="button" slot="footer-end">3</calcite-button>
        <calcite-button width="full" type="button" slot="footer-end">4</calcite-button>
      </calcite-panel>
    </div>`;

export const actionBarBackgroundColor = (): string =>
  html`<calcite-panel height-scale="s" style="width: 300px;">
    <calcite-action-bar slot="action-bar" expand-toggle-disabled>
      <calcite-action-group>
        <calcite-action text="Add" icon="plus"> </calcite-action>
        <calcite-action text="Save" icon="save"> </calcite-action>
        <calcite-action text="Layers" icon="layers"> </calcite-action>
      </calcite-action-group>
    </calcite-action-bar>
    <div slot="header-content">Header!</div>
    <p>Slotted content!</p>
    <p style="height: 400px">Hello world!</p>
    <p style="height: 400px">Hello world!</p>
    <p style="height: 400px">Hello world!</p>
    <p slot="footer">Footer!</p>
  </calcite-panel>`;

export const footerWithoutContent = (): string =>
  html`<calcite-panel
    height-scale="s"
    heading="Header!"
    style="width: 300px; height:auto; --calcite-panel-border-color:transparent;"
  >
    <p slot="footer">Footer!</p>
  </calcite-panel>`;

export const actionBarWithoutContent = (): string =>
  html`<calcite-panel
    height-scale="s"
    heading="Header!"
    style="width: 300px; height:auto; --calcite-panel-border-color:transparent;"
  >
    <calcite-action-bar slot="action-bar">
      <calcite-action-group>
        <calcite-action text="Add" icon="plus"> </calcite-action>
        <calcite-action text="Save" icon="save"> </calcite-action>
        <calcite-action text="Layers" icon="layers"> </calcite-action>
      </calcite-action-group>
    </calcite-action-bar>
  </calcite-panel>`;

export const actionBarZIndex = (): string =>
  html`<calcite-panel style="width: 400px;" height-scale="s" menu-open>
    <calcite-action text="banana" text-enabled icon="banana" slot="header-menu-actions"></calcite-action>
    <calcite-action text="measure" text-enabled icon="measure" slot="header-menu-actions"></calcite-action>
    <calcite-action-bar slot="action-bar">
      <calcite-action-group>
        <calcite-action text="Add" icon="plus"> </calcite-action>
        <calcite-action id="save-action" text="Save" icon="save"> </calcite-action>
        <calcite-tooltip open overlay-positioning="fixed" placement="top" reference-element="save-action"
          >test</calcite-tooltip
        >
        <calcite-action text="Layers" icon="layers"> </calcite-action>
      </calcite-action-group>
    </calcite-action-bar>
    <p>Some content</p></calcite-panel
  >`;

export const footerAndActionBarWithoutContent = (): string =>
  html`<calcite-panel
    height-scale="s"
    heading="Header!"
    style="width: 300px; height:auto; --calcite-panel-border-color:transparent;"
  >
    <calcite-action-bar slot="action-bar">
      <calcite-action-group>
        <calcite-action text="Add" icon="plus"> </calcite-action>
        <calcite-action text="Save" icon="save"> </calcite-action>
        <calcite-action text="Layers" icon="layers"> </calcite-action>
      </calcite-action-group>
    </calcite-action-bar>
    <p slot="footer">Footer!</p>
  </calcite-panel>`;

export const flexContent = (): string =>
  html`<calcite-panel style="height: 300px; width: 500px" heading="My Panel"
    ><div
      style="display: flex; flex-direction: column; height: 100%; width: 100%; background-size: 16px 16px; background-color: gray; background-image: radial-gradient(
    circle,
    white 1px,
    transparent 1px
  );"
    ></div
  ></calcite-panel>`;

export const flexContentWithFAB = (): string =>
  html`<calcite-panel style="height: 300px; width: 500px" heading="My Panel"
    ><div
      style="display: flex; flex-direction: column; height: 100%; width: 100%; background-size: 16px 16px; background-color: gray; background-image: radial-gradient(
  circle,
  white 1px,
  transparent 1px
);"
    ></div>
    <calcite-fab slot="fab"></calcite-fab
  ></calcite-panel>`;

export const overflowContent = (): string =>
  html` <style>
      .container {
        max-height: 300px;
        width: 300px;
      }
    </style>
    <div class="container">
      <calcite-panel heading="My Panel">
        <calcite-list>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
          <calcite-list-item label="My list item" description="My description"></calcite-list-item>
        </calcite-list>
      </calcite-panel>
    </div>`;

export const overflowContentWithFab = (): string =>
  html` <calcite-panel style="max-height: 300px; height: 300px; width: 500px" heading="My Panel"
    ><div style="min-height: 500px">My Content</div>
    <calcite-fab slot="fab"></calcite-fab
  ></calcite-panel>`;

export const noOverflowContentWithFab = (): string =>
  html` <calcite-panel style="max-height: 300px; height: 300px; width: 500px" heading="My Panel"
    ><div>My Content</div>
    <calcite-fab slot="fab"></calcite-fab
  ></calcite-panel>`;

export const withTextContentOnly = (): string =>
  html`<calcite-panel height-scale="s" heading="My Panel">Slotted content!</calcite-panel>`;

export const withNoHeaderBorderBlockEnd = (): string =>
  html`<calcite-panel style="--calcite-panel-border-color:transparent;" height-scale="s" heading="My Panel"
    >Slotted content!</calcite-panel
  >`;

export const footerAndContentTopBottomSlots = (): string => html`
  <div style="height: 350px; width: 400px; display: flex">
    <calcite-panel height-scale="s">
      <div slot="header-content">Header!</div>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div slot="content-top">Slot for a content-top.</div>
      <p>Slotted content!</p>
      <p>Hello world!</p>
      <p>Hello world!</p>
      <p>Hello world!</p>
      <div slot="content-bottom">Slot for a content-bottom.</div>
      <p slot="footer">Footer!</p>
    </calcite-panel>
  </div>
`;

export const contentTopAndActionBarSlotsNoHeader = (): string => html`
  <div style="height: 350px; width: 400px; display: flex">
    <calcite-panel height-scale="s">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div slot="content-top">Slot for a content-top.</div>
      <p>Slotted content!</p>
      <p>Hello world!</p>
      <p>Hello world!</p>
      <p>Hello world!</p>
      <div slot="content-bottom">Slot for a content-bottom.</div>
      <p slot="footer">Footer!</p>
    </calcite-panel>
  </div>
`;

export const footerStartAndEndSlots = (): string => html`
  <calcite-panel style="height: 200px; width: 300px;">
    <div slot="header-content">header-content slot</div>
    <p>Slotted content!</p>
    <div slot="content-bottom">Slot for a content-bottom.</div>
    <calcite-button type="button" slot="footer-start" kind="neutral" scale="s" id="card-icon-test-1" icon-start="check"
      >Footer start</calcite-button
    >
    <calcite-button type="button" slot="footer-end" kind="neutral" scale="s" id="card-icon-test-1" icon-start="check"
      >Footer end</calcite-button
    >
  </calcite-panel>
`;

export const withSlottedAlert = (): string => html`
  <calcite-panel style="height: 500px; width: 800px;">
    <calcite-alert slot="alerts" open label="this is a default alert" scale="s">
      <div slot="title">Hello there!</div>
      <div slot="message">This is an alert with a general piece of information. Cool, innit?</div>
    </calcite-alert>
    <div slot="header-content">header-content slot</div>
    <p>Slotted content!</p>
    <div slot="content-bottom">Slot for a content-bottom.</div>
    <calcite-button type="button" slot="footer-start" kind="neutral" scale="s" id="card-icon-test-1" icon-start="check"
      >Footer start</calcite-button
    >
    <calcite-button type="button" slot="footer-end" kind="neutral" scale="s" id="card-icon-test-1" icon-start="check"
      >Footer end</calcite-button
    >
  </calcite-panel>
`;

export const footerSlotPrecedence = (): string => html`
  <calcite-panel style="height: 200px">
    <p>Slotted content!</p>
    <div slot="header-content">header-content slot</div>
    <div slot="content-bottom">Slot for a content-bottom.</div>
    <calcite-button
      type="button"
      slot="footer"
      kind="neutral"
      scale="s"
      id="card-icon-test-1"
      icon-start="check"
      width="full"
    ></calcite-button>
    ${footerHTML}
  </calcite-panel>
`;

export const scalesFontAndPadding = (): string => html`
  <calcite-panel
    heading="This is a heading"
    description="And that's a description"
    scale="s"
    style="height: 220px; margin: 50px;"
  >
    <div slot="content-top">Content Top</div>
    <div>Instead of the mahi-mahi, may I just get the one mahi because I’m not that hungry?</div>
    <div slot="content-bottom">Content Bottom</div>
    ${footerHTML}
  </calcite-panel>
  <calcite-panel
    heading="This is a heading"
    description="And that's a description"
    scale="m"
    style="height: 250px; margin: 50px;"
  >
    <div slot="content-top">Content Top</div>
    <div>Instead of the mahi-mahi, may I just get the one mahi because I’m not that hungry?</div>
    <div slot="content-bottom">Content Bottom</div>
    ${footerHTML}
  </calcite-panel>
  <calcite-panel
    heading="This is a heading"
    description="And that's a description"
    scale="l"
    style="height: 260px; margin: 50px;"
  >
    <div slot="content-top">Content Top</div>
    <div>Instead of the mahi-mahi, may I just get the one mahi because I’m not that hungry?</div>
    <div slot="content-bottom">Content Bottom</div>
    ${footerHTML}
  </calcite-panel>
`;
