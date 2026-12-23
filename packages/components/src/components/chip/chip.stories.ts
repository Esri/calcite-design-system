import { iconNames } from "../../../.storybook/helpers";
import { placeholderImage } from "../../../.storybook/placeholder-image";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { Chip } from "./chip";
import type { ChipGroup } from "../chip-group/chip-group";
import "./chip"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../avatar/avatar"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../chip-group/chip-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { scale, appearance, kind } = ATTRIBUTES;

type ChipStoryArgs = Pick<
  Chip,
  "appearance" | "closable" | "disabled" | "icon" | "kind" | "label" | "scale" | "selected"
>;

export default {
  title: "Components/Chip",
  args: {
    scale: scale.defaultValue,
    appearance: appearance.defaultValue,
    icon: "",
    kind: kind.values[4],
    closable: false,
    disabled: false,
    selected: false,
    label: "My great chip",
  },
  argTypes: {
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    appearance: {
      options: appearance.values.filter((option) => option !== "transparent"),
      control: { type: "select" },
    },
    kind: {
      options: kind.values.filter(
        (option) => option !== "danger" && option !== "info" && option !== "warning" && option !== "success",
      ),
      control: { type: "select" },
    },
    label: {
      control: { type: "text" },
    },
    icon: {
      options: ["", ...iconNames],
      control: { type: "select" },
    },
  },
};

export const simple = (args: ChipStoryArgs): string => html`
  <div style="background-color:white;padding:100px">
    <calcite-chip
      scale="${args.scale}"
      appearance="${args.appearance}"
      kind="${args.kind}"
      ${optionalAttribute("icon", args.icon)}
      label="${args.label}"
      ${boolean("closable", args.closable)}
      ${boolean("disabled", args.disabled)}
      ${boolean("selected", args.selected)}
      >My great chip</calcite-chip
    >
  </div>
`;

export const withIcon = (args: ChipStoryArgs): string => html`
  <div style="background-color:white;padding:100px">
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="solid" kind="neutral" label="${args.label}">
      My great chip</calcite-chip
    >
  </div>
`;

export const withImage = (args: ChipStoryArgs): string => html`
  <div style="background-color:white;padding:100px">
    <calcite-chip scale="m" appearance="solid" kind="neutral" label="${args.label}">
      <img slot="image" src="${placeholderImage({ width: 50, height: 50 })}" />
      My great chip</calcite-chip
    >
  </div>
`;

export const withAvatar = (): string => {
  return html`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" label="Username">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  `;
};

export const withAvatarAndIcon = (): string => {
  return html`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" icon="layer" label="Username">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  `;
};

export const withClosable = (args: ChipStoryArgs): string => html`
  <div
    style="display: grid; background-color:var(--calcite-color-surface-highlight); padding: 50px; gap:var(--calcite-space-2xs);"
  >
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="solid" kind="neutral" label="${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="solid" kind="brand" label="${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="solid" kind="inverse" label="${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="outline" kind="neutral" label="${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="outline" kind="brand" label="${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${iconNames[0]}" scale="m" appearance="outline" kind="inverse" label="${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="${iconNames[0]}"
      scale="m"
      appearance="outline-fill"
      kind="neutral"
      label="${args.label}"
      closable
    >
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="${iconNames[0]}"
      scale="m"
      appearance="outline-fill"
      kind="brand"
      label="${args.label}"
      closable
    >
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="${iconNames[0]}"
      scale="m"
      appearance="outline-fill"
      kind="inverse"
      label="${args.label}"
      closable
    >
      My great chip</calcite-chip
    >
  </div>
`;

export const withAvatarAndIconAndClosable = (): string => {
  return html`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" label="Username" closable icon="layer">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  `;
};

export const closablePrimaryFocus = (): string => html`
  <calcite-chip-group label="Layers" selection-mode="multiple">
    <calcite-chip closable label="Roads">Roads</calcite-chip>
  </calcite-chip-group>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-chip-group");
      await document.querySelector("calcite-chip-group").setFocus();
    })();
  </script>
`;
closablePrimaryFocus.parameters = { chromatic: { delay: 1000 } };

export const closableCloseFocus = (): string => html`
  <calcite-chip-group label="Layers" selection-mode="multiple">
    <calcite-chip closable label="Roads">Roads</calcite-chip>
  </calcite-chip-group>
`;
closableCloseFocus.play = async ({ canvasElement }: { canvasElement: HTMLElement }): Promise<void> => {
  const group = canvasElement.querySelector<ChipGroup["el"]>("calcite-chip-group")!;
  await group.componentOnReady();
  await group.setFocus();
  const chip = group.querySelector("calcite-chip")!;
  await chip.componentOnReady();
  // Storybook's simulated Tab navigation does not traverse shadow roots.
  await chip.shadowRoot!.querySelector("calcite-action")!.setFocus();
};
closableCloseFocus.parameters = { chromatic: { delay: 1000 } };

export const overriddenIconColor = (): string =>
  html`<calcite-chip icon="banana" style="--calcite-icon-color: #ac9f42" label="Banana" closable>Banana</calcite-chip>`;

export const darkModeRTL = (args: ChipStoryArgs): string => html`
  <div style="background-color:#2b2b2b;padding:100px" dir="rtl">
    <calcite-chip class="calcite-mode-dark" label="${args.label}">My great chip</calcite-chip>
  </div>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };
