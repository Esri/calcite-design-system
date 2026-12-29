import { boolean, modesDarkDefault } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import type { Navigation } from "./navigation";
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../menu/menu"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../menu-item/menu-item"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./navigation"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../navigation-logo/navigation-logo"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../navigation-user/navigation-user"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
const { scale } = ATTRIBUTES;

type NavigationStoryArgs = Pick<Navigation, "label" | "navigationAction" | "scale">;

export default {
  title: "Components/Navigation/Navigation",
  args: {
    label: "Label",
    navigationAction: false,
    scale: scale.defaultValue,
  },
  argTypes: {
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
};

export const simple = (args: NavigationStoryArgs): string => html`
  <calcite-navigation
    label="${args.label}"
    ${boolean("navigation-action", args.navigationAction)}
    scale="${args.scale}"
  >
    <calcite-navigation-logo slot="logo" heading="Walt's Chips"></calcite-navigation-logo>
    <calcite-menu slot="content-end">
      <calcite-menu-item text="Support"></calcite-menu-item>
      <calcite-menu-item icon-start="services" text="Sales"></calcite-menu-item>
    </calcite-menu>
    <calcite-menu slot="content-start">
      <calcite-menu-item text="Groups"></calcite-menu-item>
      <calcite-menu-item active icon-start="gallery" text="Gallery" text-enabled></calcite-menu-item>
      <calcite-menu-item icon-end="map" text="Map"></calcite-menu-item>
      <calcite-menu-item icon-start="superimpose" text="Sample Name"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation-user slot="user" full-name="Allen Iverson"></calcite-navigation-user>
  </calcite-navigation>
`;

export const primarySlots = (): string => html`
  <calcite-navigation>
    <calcite-navigation-logo slot="logo" heading="Walt's Chips"></calcite-navigation-logo>
    <calcite-menu slot="content-end">
      <calcite-menu-item text="Support"></calcite-menu-item>
      <calcite-menu-item icon-start="services" text="Sales"></calcite-menu-item>
    </calcite-menu>
    <calcite-menu slot="content-start">
      <calcite-menu-item text="Groups"></calcite-menu-item>
      <calcite-menu-item active icon-start="gallery" text="Gallery" text-enabled></calcite-menu-item>
      <calcite-menu-item icon-end="map" text="Map"></calcite-menu-item>
      <calcite-menu-item icon-start="superimpose" text="Sample Name"></calcite-menu-item>
    </calcite-menu>
    <calcite-menu slot="content-center">
      <calcite-menu-item text="Contact"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation-user slot="user" full-name="Allen Iverson"></calcite-navigation-user>
  </calcite-navigation>
`;

export const primaryAndSecondarySlots = (): string => html`
  <calcite-navigation style="--calcite-color-brand: #bf390f">
    <calcite-navigation-logo heading="Walt's Chips" description="Eastern Potato Chip Company" slot="logo">
    </calcite-navigation-logo>
    <calcite-menu slot="content-start">
      <calcite-menu-item text="Potatoes"></calcite-menu-item>
      <calcite-menu-item active text="Chips"></calcite-menu-item>
      <calcite-menu-item text="Employees"></calcite-menu-item>
      <calcite-menu-item text="Suppliers"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation-user slot="user" text-enabled full-name="Walt McChipson"></calcite-navigation-user>
    <calcite-menu slot="content-end">
      <calcite-menu-item text="Support"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation slot="navigation-secondary">
      <calcite-menu slot="content-start">
        <calcite-menu-item icon-start="dashboard" text="Dashboard"></calcite-menu-item>
        <calcite-menu-item icon-start="utility-network-trace" text="Distributors"></calcite-menu-item>
        <calcite-menu-item icon-start="legend" text="Stockists"></calcite-menu-item>
        <calcite-menu-item active icon-start="credit-card" text="Sales"></calcite-menu-item>
      </calcite-menu>
      <calcite-menu slot="content-end">
        <calcite-menu-item text="US Sales"></calcite-menu-item>
        <calcite-menu-item active text-enabled text="International Sales"></calcite-menu-item>
      </calcite-menu>
    </calcite-navigation>
  </calcite-navigation>
`;

export const primaryWithAllLogoAndUserSlots = (): string =>
  html`
      <calcite-navigation style="--calcite-color-brand: #bf390f">
        <calcite-navigation-logo heading="Walt's Chips" description="Eastern Potato Chip Company" slot="logo">
        </calcite-navigation-logo>
        <calcite-menu slot="content-start">
          <calcite-menu-item text="Potatoes"></calcite-menu-item>
          <calcite-menu-item active text="Chips"></calcite-menu-item>
          <calcite-menu-item text="Employees"></calcite-menu-item>
          <calcite-menu-item text="Suppliers"></calcite-menu-item>
        </calcite-menu>
        <calcite-navigation-user slot="user" full-name="Walt McChipson" username="m_chipson></calcite-navigation-user>
      </calcite-navigation>
    `;

export const allSlots = (): string => html`
  <calcite-navigation style="--calcite-color-brand: #bf390f">
    <calcite-navigation-logo heading="Walt's Chips" description="Eastern Potato Chip Company" slot="logo">
    </calcite-navigation-logo>
    <calcite-menu slot="content-start">
      <calcite-menu-item text="Potatoes"></calcite-menu-item>
      <calcite-menu-item active text="Chips"></calcite-menu-item>
      <calcite-menu-item text="Employees"></calcite-menu-item>
      <calcite-menu-item text="Suppliers"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation-user slot="user" full-name="Walt McChipson"></calcite-navigation-user>
    <calcite-menu slot="content-end">
      <calcite-menu-item text="Support"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation slot="navigation-secondary">
      <calcite-menu slot="content-start">
        <calcite-menu-item icon-start="app-launcher" text="All" breadcrumb></calcite-menu-item>
        <calcite-menu-item icon-start="apps" text="Testing Flavors" breadcrumb></calcite-menu-item>
        <calcite-menu-item active text="Sorel Pesto"></calcite-menu-item>
      </calcite-menu>
      <calcite-menu slot="content-end">
        <calcite-menu-item icon-start="book" text="Tasting Notes"></calcite-menu-item>
        <calcite-menu-item icon-start="legend" text="Ingredients"></calcite-menu-item>
        <calcite-menu-item active icon-start="activity-monitor" text="Health Benefits"></calcite-menu-item>
      </calcite-menu>
    </calcite-navigation>
    <calcite-navigation slot="navigation-tertiary">
      <calcite-menu slot="content-start">
        <calcite-menu-item text="Vitamins"></calcite-menu-item>
        <calcite-menu-item active text-enabled text="Minerals"></calcite-menu-item>
      </calcite-menu>
      <calcite-menu slot="content-end">
        <calcite-menu-item text="Vitamins"></calcite-menu-item>
        <calcite-menu-item active text-enabled text="Minerals"></calcite-menu-item>
      </calcite-menu>
    </calcite-navigation>
  </calcite-navigation>
`;

export const allSlots_darkModeRTL = (): string => html`
  <div class="calcite-mode-dark" dir="rtl">
    <calcite-navigation style="--calcite-color-brand: #bf390f">
      <calcite-navigation-logo heading="Walt's Chips" description="Eastern Potato Chip Company" slot="logo">
      </calcite-navigation-logo>
      <calcite-menu slot="content-start">
        <calcite-menu-item text="Potatoes"></calcite-menu-item>
        <calcite-menu-item active text="Chips"></calcite-menu-item>
        <calcite-menu-item text="Employees"></calcite-menu-item>
        <calcite-menu-item text="Suppliers"></calcite-menu-item>
      </calcite-menu>
      <calcite-navigation-user slot="user" full-name="Walt McChipson"></calcite-navigation-user>
      <calcite-menu slot="content-end">
        <calcite-menu-item text="Support"></calcite-menu-item>
      </calcite-menu>
      <calcite-navigation slot="navigation-secondary">
        <calcite-menu slot="content-start">
          <calcite-menu-item icon-start="app-launcher" text="All" breadcrumb></calcite-menu-item>
          <calcite-menu-item icon-start="apps" text="Testing Flavors" breadcrumb></calcite-menu-item>
          <calcite-menu-item active text="Sorel Pesto"> </calcite-menu-item>
        </calcite-menu>
        <calcite-menu slot="content-end">
          <calcite-menu-item icon-start="book" text="Tasting Notes"></calcite-menu-item>
          <calcite-menu-item icon-start="legend" text="Ingredients"></calcite-menu-item>
          <calcite-menu-item active icon-start="activity-monitor" text="Health Benefits"></calcite-menu-item>
        </calcite-menu>
      </calcite-navigation>
      <calcite-navigation slot="navigation-tertiary">
        <calcite-menu slot="content-start">
          <calcite-menu-item text="Vitamins"></calcite-menu-item>
          <calcite-menu-item active text-enabled text="Minerals"></calcite-menu-item>
        </calcite-menu>
        <calcite-menu slot="content-end">
          <calcite-menu-item text="Vitamins"></calcite-menu-item>
          <calcite-menu-item active text-enabled text="Minerals"></calcite-menu-item>
        </calcite-menu>
      </calcite-navigation>
    </calcite-navigation>
  </div>
`;

allSlots_darkModeRTL.parameters = { themes: modesDarkDefault };

export const withNavActionSlot = (): string => html`
  <calcite-navigation>
    <calcite-action icon="layers" appearance="solid" slot="navigation-action" text="anvesh" scale="m"></calcite-action>
    <calcite-navigation-logo slot="logo" heading="Walt's Chips"></calcite-navigation-logo>
    <calcite-menu slot="content-end">
      <calcite-menu-item text="Support"></calcite-menu-item>
      <calcite-menu-item icon-start="services" text="Sales"></calcite-menu-item>
    </calcite-menu>
    <calcite-menu slot="content-start">
      <calcite-menu-item text="Groups"></calcite-menu-item>
      <calcite-menu-item active icon-start="gallery" text="Gallery" text-enabled></calcite-menu-item>
      <calcite-menu-item icon-end="map" text="Map"></calcite-menu-item>
      <calcite-menu-item icon-start="superimpose" text="Sample Name"></calcite-menu-item>
    </calcite-menu>
    <calcite-navigation-user slot="user" full-name="Allen Iverson"></calcite-navigation-user>
  </calcite-navigation>
`;

export const WithNoSlottedContent = (): string => html`<calcite-navigation></calcite-navigation>`;
