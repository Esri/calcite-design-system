import { BlockSection } from "../block-section/block-section";
import { iconNames } from "../../../.storybook/helpers";
import { boolean, optionalAttribute, modesDarkDefault } from "../../../.storybook/utils";
import { placeholderImage } from "../../../.storybook/placeholder-image";
import { html } from "../../../support/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { defaultEndMenuPlacement } from "../../controllers/useFloatingUi";
import { Scale } from "../types";
import { Block } from "./block";
import "./block"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../block-section/block-section"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../panel/panel"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../notice/notice"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../icon/icon"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../label/label"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { headingLevelWithNone, placement, toggleDisplay, scale } = ATTRIBUTES;

interface BlockStoryArgs
  extends
    Pick<
      Block,
      | "heading"
      | "description"
      | "expanded"
      | "expandable"
      | "iconEnd"
      | "iconStart"
      | "loading"
      | "disabled"
      | "headingLevel"
      | "menuPlacement"
      | "dragDisabled"
      | "sortHandleOpen"
      | "scale"
    >,
    Pick<BlockSection, "toggleDisplay"> {
  text: string;
  sectionExpanded: BlockSection["expanded"];
}

export default {
  title: "Components/Block",
  args: {
    menuPlacement: defaultEndMenuPlacement,
    heading: "Heading",
    description: "description",
    expanded: true,
    expandable: true,
    loading: false,
    disabled: false,
    dragDisabled: false,
    sortHandleOpen: false,
    headingLevel: "",
    iconEnd: "",
    iconStart: "",
    text: "Animals",
    sectionExpanded: true,
    toggleDisplay: toggleDisplay.defaultValue,
    scale: scale.defaultValue,
  },
  argTypes: {
    menuPlacement: {
      options: placement.values,
      control: { type: "select" },
    },
    headingLevel: {
      options: headingLevelWithNone.values,
      control: { type: "select" },
    },
    iconStart: {
      options: ["", ...iconNames],
      control: { type: "select" },
    },
    iconEnd: {
      options: ["", ...iconNames],
      control: { type: "select" },
    },
    toggleDisplay: {
      options: toggleDisplay.values,
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
};

export const simple = (args: BlockStoryArgs): string => html`
  <calcite-block
    heading="${args.heading}"
    description="${args.description}"
    ${optionalAttribute("icon-start", args.iconStart)}
    ${optionalAttribute("icon-end", args.iconEnd)}
    menu-placement="${args.menuPlacement}"
    ${boolean("expanded", args.expanded)}
    ${boolean("expandable", args.expandable)}
    ${boolean("loading", args.loading)}
    ${boolean("disabled", args.disabled)}
    ${boolean("drag-disabled", args.dragDisabled)}
    ${boolean("sort-handle-open", args.sortHandleOpen)}
    ${optionalAttribute("heading-level", args.headingLevel)}
    scale="${args.scale}"
  >
    <calcite-block-section
      text="${args.text}"
      ${boolean("expanded", args.sectionExpanded)}
      toggle-display="${args.toggleDisplay}"
    >
      <img alt="demo" src="${placeholderImage({ width: 320, height: 240 })}" />
    </calcite-block-section>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="${placeholderImage({ width: 320, height: 240 })}" />
    </calcite-block-section>
  </calcite-block>
`;

export const collapsed = (args: BlockStoryArgs): string => simple(args);
collapsed.args = { expanded: false };

export const disabled = (): string => html`
  <calcite-block heading="heading" description="description" expanded expandable disabled>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="${placeholderImage({ width: 320, height: 240 })}" />
    </calcite-block-section>
  </calcite-block>
`;

export const paddingDisabled = (): string =>
  html` <calcite-panel heading="Properties">
    <calcite-block
      heading="Example block heading"
      description="example summary heading"
      expandable
      expanded
      style="--calcite-block-content-space: 0;"
    >
      <div>calcite components ninja</div>
    </calcite-block>
  </calcite-panel>`;

export const darkModeRTL = (): string => html`
  <calcite-block
    heading="Heading"
    description="description"
    expanded
    expandable
    heading-level="2"
    class="calcite-mode-dark"
    dir="rtl"
  >
    <calcite-block-section text="Animals" expanded toggle-display="button">
      <img alt="demo" src="${placeholderImage({ width: 320, height: 240 })}" />
    </calcite-block-section>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="${placeholderImage({ width: 320, height: 240 })}" />
    </calcite-block-section>
  </calcite-block>
`;
darkModeRTL.parameters = { themes: modesDarkDefault };

export const transparentAppearance = (): string => html`
  <style>
    calcite-block {
      --calcite-block-background-color: var(--calcite-color-transparent);
      --calcite-block-border-color: var(--calcite-color-transparent);
      --calcite-block-header-background-color-hover: var(--calcite-color-transparent-hover);
      --calcite-block-header-background-color-press: var(--calcite-color-transparent-press);
    }
  </style>
  <calcite-block-group>
    <calcite-block heading="Heading" description="Description" expandable> Block content </calcite-block>
    <calcite-block heading="Heading" description="Description" expandable expanded> Block content </calcite-block>
  </calcite-block-group>
`;

export const contentCanTakeFullHeight = (): string =>
  html`<calcite-block expanded heading="Heading" description="description" style="height: 250px">
    <div style="background: red; height: 100%;">should take full width of the content area</div>
  </calcite-block>`;

export const alignment = (): string => html`
  <calcite-block heading="Heading"></calcite-block>
  <br />
  <calcite-block description="description"></calcite-block>
  <br />
  <calcite-block heading="Heading" description="description"></calcite-block>
`;

export const contentSpacing = (): string => html`
  <calcite-block heading="Block heading" expanded>
    <div>Some text that has padding built in</div>
  </calcite-block>
`;

export const loading = (): string => html`
  <style>
    .valid-status {
      --calcite-block-icon-start-color: var(--calcite-color-status-success);
    }

    .invalid-status {
      --calcite-block-icon-start-color: var(--calcite-color-status-danger);
    }
  </style>
  <calcite-block expandable expanded loading heading="Layer effects" description="Adjust blur">
    With no status
    <calcite-block slot="children" expandable expanded heading="Nested Block" description="Child content">
      Nested default slot content
      <calcite-block
        slot="children"
        heading="Nested child"
        description="Another level of child content"
      ></calcite-block>
    </calcite-block>
    <calcite-block-group slot="children">
      <calcite-block heading="Grouped child" description="Block Group child content"></calcite-block>
    </calcite-block-group>
  </calcite-block>
  <br />
  <calcite-block
    class="valid-status"
    loading
    heading="Valid status"
    description="summary"
    expandable
    icon-start="check-circle"
  >
    With valid status
  </calcite-block>
  <br />
  <calcite-block
    class="invalid-status"
    heading="Invalid status"
    description="summary"
    icon-start="exclamation-mark-triangle"
  >
    With invalid status
  </calcite-block>
`;

export const loadingNestedContent = (): string => html`
  <style>
    .loading-blocks {
      display: flex;
      align-items: flex-start;
      gap: var(--calcite-spacing-lg);
    }
    .loading-block {
      inline-size: 240px;
    }
    .loading-block-content {
      block-size: 80px;
    }
  </style>
  <div class="loading-blocks">
    ${(["s", "m", "l"] as const)
      .map(
        (scale) => html`
          <calcite-block
            class="loading-block"
            heading="Parent heading wraps onto multiple lines"
            description="Parent header remains uncovered"
            expandable
            expanded
            loading
            scale="${scale}"
          >
            <div class="loading-block-content">Default slot content</div>
            <calcite-block heading="Loading child" slot="children" expandable expanded loading scale="${scale}">
              <div class="loading-block-content">Nested loading content</div>
              <calcite-block heading="Grandchild" slot="children" scale="${scale}"></calcite-block>
            </calcite-block>
            <calcite-block-group slot="children" scale="${scale}">
              <calcite-block heading="Grouped child" scale="${scale}"></calcite-block>
            </calcite-block-group>
          </calcite-block>
        `,
      )
      .join("")}
  </div>
`;

export const longWrappingTextInBlockAndBlockSection = (): string => html`
  <calcite-panel style="width:250px">
    <calcite-block
      expandable
      expanded
      heading="Planes, trains, and automobiles are some examples of modes of transportation"
      description="Planes, trains, and automobiles are some examples of modes of transportation"
    >
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
    </calcite-block>
    <calcite-block
      expandable
      heading="Planes, trains, and automobiles are some examples of modes of transportation"
      description="Planes, trains, and automobiles are some examples of modes of transportation"
    >
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
    </calcite-block>
  </calcite-panel>
`;

export const scrollingContainerSetup = (): string =>
  html`<style>
      calcite-block {
        height: 250px;
        overflow: hidden;
      }

      .scroll-container {
        height: 100%;
        overflow-y: scroll;
      }

      p {
        background: linear-gradient(to bottom, red, transparent);
        height: 500px;
        margin: 0;
      }
    </style>
    <calcite-block heading="Should scroll to the gradient at the bottom" expanded>
      <div class="scroll-container">
        <p></p>
      </div>
    </calcite-block>
    <script>
      (async () => {
        const block = document.querySelector("calcite-block");
        await customElements.whenDefined("calcite-block");
        await block.componentOnReady();

        const scrollContainer = document.querySelector(".scroll-container");
        scrollContainer.scrollTo(0, 500);
      })();
    </script>`;

scrollingContainerSetup.parameters = { chromatic: { delay: 500 } };

export const toggleDisplayWithLongText = (): string =>
  html`<calcite-block expanded heading="Calcite block" style="width:150px">
    <calcite-block-section id="block-section" expanded text="Calcite block's super long text" toggle-display="switch">
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
    </calcite-block-section>
  </calcite-block>`;

export const icons = (): string => html`
  <calcite-block heading="Heading" description="summary" expandable expanded>
    <calcite-block-section
      text="Planes, trains, and automobiles are some examples of modes of transportation"
      expanded
      icon-end="pen"
      icon-start="pen"
      toggle-display="switch"
    >
      <p>Block section content</p>
    </calcite-block-section>

    <calcite-block-section
      text="Planes, trains, and automobiles are some examples of modes of transportation"
      expanded
      icon-end="pen"
      icon-start="pen"
      toggle-display="button"
    >
      <p>Block section content</p>
    </calcite-block-section>
  </calcite-block>
`;

export const iconStartEnd = (): string => html`
  <h1>content-start, content-end and actions-end</h1>

  <calcite-block
    heading="Valid status"
    description="summary"
    expandable
    icon-start="pen"
    icon-end="pen"
    style="width: 500px"
  >
    <calcite-icon
      icon="compass"
      slot="content-start"
      style="color: var(--calcite-color-status-success)"
      scale="s"
    ></calcite-icon>

    <calcite-icon
      icon="compass"
      slot="content-end"
      style="color: var(--calcite-color-status-success)"
      scale="s"
    ></calcite-icon>

    <calcite-action appearance="transparent" icon="ellipsis" text="menu" label="menu" slot="actions-end" />
  </calcite-block>

  <h1>loading and actions-end</h1>

  <calcite-block heading="Valid status" expandable icon-start="pen" icon-end="pen" loading style="width: 500px">
    <calcite-action appearance="transparent" icon="ellipsis" text="menu" label="menu" slot="actions-end" />
  </calcite-block>
`;

const blockHTML = (scale: Scale): string => html`
  <calcite-block
    heading="Heading"
    description="description"
    expanded
    expandable
    scale="${scale}"
    icon-start="layers"
    icon-end="layers"
  >
    <calcite-action
      label="Add"
      icon="plus"
      text="Add item"
      text-enabled
      slot="header-menu-actions"
      scale="${scale}"
    ></calcite-action>
    <calcite-action
      label="Add"
      icon="plus"
      text="Add item"
      text-enabled
      slot="actions-end"
      scale="${scale}"
    ></calcite-action>
    <calcite-block-section text="block-section"> </calcite-block-section>
  </calcite-block>
`;

export const allScales = (): string =>
  html` <style>
      .container {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
    </style>
    <div class="container">${blockHTML("s")} ${blockHTML("m")} ${blockHTML("l")}</div>`;

export const nonCollapsible = (): string =>
  html` <calcite-block-group drag-enabled label="Layer effects">
    <calcite-block
      icon-end="3d-building"
      heading="Layer effects"
      description="Adjust blur, highlight, and more"
      icon-start="effects"
      loading
    >
      <div slot="content-start">
        <calcite-action icon="information"></calcite-action>
      </div>
      <div slot="content-end">
        <calcite-action icon="information"></calcite-action>
      </div>
      <calcite-action icon="layers" slot="actions-end"></calcite-action>
      <div slot="header-menu-actions">
        <calcite-action text="Information" icon="information" text-enabled></calcite-action>
      </div>
      <p>Block content</p>
    </calcite-block>
  </calcite-block-group>`;

export const emptyHeader = (): string => html`
  <calcite-block expanded calcite-hydrated>
    <calcite-label layout="inline-space-between">
      <div>Favorite vegetable</div>
      <calcite-icon icon="information" />
    </calcite-label>
  </calcite-block>
`;

export const toggleDisplaySwitch = (): string => html`
  <calcite-block heading="Heading" description="description" toggle-display="switch" expandable> </calcite-block>
`;

const nestedBlockHTML = (slottedAsChildren = true): string => html`
  <calcite-block
    heading="Road network"
    description="Highways, arterials, and local streets"
    ${slottedAsChildren ? 'slot="children"' : ""}
    expandable
    expanded
  >
    <calcite-block heading="County roads" description="County roads" slot="children"></calcite-block>
    <calcite-block heading="Local Streets" description="Local streets" slot="children"></calcite-block>
  </calcite-block>
`;

export const nestedBlockInChildrenSlot = (): string => html`
  <calcite-block heading="Transportation" description="Roads, rail, and transit overlays" expandable expanded>
    ${nestedBlockHTML()}
  </calcite-block>
  <calcite-block heading="Hydrology" description="Rivers, lakes, and watershed boundaries"></calcite-block>
`;

export const nestedBlockGroupInChildrenSlot = (): string => html`
  <calcite-block heading="Transportation" description="Roads, rail, and transit overlays" expandable expanded>
    <calcite-block-group slot="children"> ${nestedBlockHTML(false)} </calcite-block-group>
  </calcite-block>
`;

export const slottedTextInDescription = (): string => html`
  <style>
    calcite-block {
      width: 400px;
    }
  </style>
  <p>Slotted calcite-text in heading & description with truncate-position="end"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" truncate-position="end">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" truncate-position="end">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
  <br />
  <p>Slotted calcite-text in heading & description with truncate-position="middle"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" truncate-position="middle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" truncate-position="middle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
  <br />
  <p>Slotted calcite-text in heading & description with max-lines="2"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" max-lines="2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" max-lines="2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
`;

export const slottedHeadingWithoutDescription = (): string => html`
  <calcite-block>
    <div slot="heading">Slotted Heading</div>
  </calcite-block>
`;

export const slottedDescriptionWithoutHeading = (): string => html`
  <calcite-block>
    <div slot="description">Slotted Description</div>
  </calcite-block>
`;
