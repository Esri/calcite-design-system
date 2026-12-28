import { boolean, modesDarkDefault } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { ChipGroup } from "./chip-group";
import "./chip-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../chip/chip"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../avatar/avatar"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { selectionMode, scale } = ATTRIBUTES;

type ChipGroupStoryArgs = Pick<ChipGroup, "disabled" | "scale" | "selectionMode">;

export default {
  title: "Components/Chip Group",
  args: {
    disabled: false,
    selectionMode: selectionMode.defaultValue,
    scale: scale.defaultValue,
  },
  argTypes: {
    selectionMode: {
      options: selectionMode.values.filter(
        (option) => option !== "children" && option !== "multichildren" && option !== "ancestors",
      ),
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
};

export const simple = (args: ChipGroupStoryArgs): string => html`
  <calcite-chip-group
    ${boolean("disabled", args.disabled)}
    selection-mode="${args.selectionMode}"
    scale="${args.scale}"
  >
    <calcite-chip value="forest">Forest</calcite-chip>
    <calcite-chip value="tundra">Tundra</calcite-chip>
    <calcite-chip value="shore">Seashore</calcite-chip>
    <calcite-chip value="estuary">Estuary</calcite-chip>
  </calcite-chip-group>
`;

export const singleWithIcon = (): string => html`
  <calcite-chip-group selection-mode="single">
    <calcite-chip icon="layer" value="forest">Forest</calcite-chip>
    <calcite-chip icon="layer" value="tundra">Tundra</calcite-chip>
    <calcite-chip icon="layer" value="shore">Seashore</calcite-chip>
    <calcite-chip icon="layer" value="estuary">Estuary</calcite-chip>
  </calcite-chip-group>
`;

export const multipleClosable = (): string => html`
  <calcite-chip-group selection-mode="multiple">
    <calcite-chip value="forest" closable>Forest</calcite-chip>
    <calcite-chip selected value="tundra" closable>Tundra</calcite-chip>
    <calcite-chip value="shore" closable>Seashore</calcite-chip>
    <calcite-chip selected value="estuary" closable>Estuary</calcite-chip>
  </calcite-chip-group>
`;

export const multipleWithIcon = (): string => html`
  <calcite-chip-group selection-mode="multiple">
    <calcite-chip icon="layer" value="forest">Forest</calcite-chip>
    <calcite-chip selected icon="layer" value="tundra">Tundra</calcite-chip>
    <calcite-chip icon="layer" value="shore">Seashore</calcite-chip>
    <calcite-chip selected icon="layer" value="estuary">Estuary</calcite-chip>
  </calcite-chip-group>
`;

export const multipleClosableWithAvatar = (): string => html`
  <calcite-chip-group selection-mode="multiple">
    <calcite-chip icon="layer" value="forest" closable>
      <calcite-avatar slot="image" user-id="25684463a00c449585dbb32a065f6b74" full-name="user name"></calcite-avatar>
      Forest</calcite-chip
    >
    <calcite-chip icon="layer" value="tundra" closable>
      <calcite-avatar slot="image" user-id="25684463a00c449585dbb32a065f6b74" full-name="user name"></calcite-avatar>
      Tundra</calcite-chip
    >
    <calcite-chip icon="layer" value="shore" closable>
      <calcite-avatar slot="image" user-id="25684463a00c449585dbb32a065f6b74" full-name="user name"></calcite-avatar>
      Seashore</calcite-chip
    >
    <calcite-chip icon="layer" value="estuary" closable>
      <calcite-avatar slot="image" user-id="25684463a00c449585dbb32a065f6b74" full-name="user name"></calcite-avatar>
      Estuary</calcite-chip
    >
  </calcite-chip-group>
`;

export const multipleWithIconAndClosable = (): string => html`
  <calcite-chip-group selection-mode="multiple">
    <calcite-chip closable icon="layer" value="forest">Forest</calcite-chip>
    <calcite-chip closable icon="layer" value="tundra">Tundra</calcite-chip>
    <calcite-chip closable icon="layer" value="shore">Seashore</calcite-chip>
    <calcite-chip closable icon="layer" value="estuary">Estuary</calcite-chip>
  </calcite-chip-group>
  <calcite-chip-group label="Layers" scale="s" selection-mode="multiple">
    <calcite-chip closable icon="layer" label="Roads" selected>Roads</calcite-chip>
    <calcite-chip closable disabled label="Buildings">Buildings</calcite-chip>
  </calcite-chip-group>
  <calcite-chip-group label="Layers" scale="m" selection-mode="single">
    <calcite-chip closable icon="layer" label="Roads" selected>Roads</calcite-chip>
    <calcite-chip closable label="Buildings">Buildings</calcite-chip>
  </calcite-chip-group>
  <calcite-chip-group label="Layers" scale="l" selection-mode="none">
    <calcite-chip closable icon="layer" label="Roads">Roads</calcite-chip>
    <calcite-chip closable label="Buildings">Buildings</calcite-chip>
  </calcite-chip-group>
`;

export const darkThemeRTL = (): string => html`
  <div dir="rtl">
    <calcite-chip-group>
      <calcite-chip value="forest">Forest</calcite-chip>
      <calcite-chip value="tundra">Tundra</calcite-chip>
      <calcite-chip value="shore">Seashore</calcite-chip>
      <calcite-chip value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>
  </div>
`;

darkThemeRTL.parameters = { themes: modesDarkDefault };

export const interactivityStates = (): string => html`
  <div>
    <h2>appearance="solid" & kind="neutral"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="solid" kind="neutral" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="solid" kind="neutral" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="solid" kind="neutral" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="solid" kind="neutral" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="solid" & kind="inverse"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="solid" kind="inverse" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="solid" kind="inverse" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="solid" kind="inverse" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="solid" kind="inverse" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="solid" & kind="brand"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="solid" kind="brand" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="solid" kind="brand" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="solid" kind="brand" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="solid" kind="brand" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="outline-fill" & kind="neutral"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="outline-fill" kind="neutral" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="neutral" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="neutral" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="neutral" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="outline-fill" & kind="inverse"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="outline-fill" kind="inverse" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="inverse" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="inverse" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="inverse" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="outline-fill" & kind="brand"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="outline-fill" kind="brand" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="brand" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="brand" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="outline-fill" kind="brand" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="outline" & kind="neutral"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="outline" kind="neutral" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="outline" kind="neutral" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="outline" kind="neutral" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="outline" kind="neutral" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="outline" & kind="inverse"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="outline" kind="inverse" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="outline" kind="inverse" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="outline" kind="inverse" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="outline" kind="inverse" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>

    <h2>appearance="outline" & kind="brand"</h2>
    <calcite-chip-group selection-mode="single">
      <calcite-chip appearance="outline" kind="brand" value="forest">Forest</calcite-chip>
      <calcite-chip appearance="outline" kind="brand" value="tundra">Tundra</calcite-chip>
      <calcite-chip appearance="outline" kind="brand" value="shore">Seashore</calcite-chip>
      <calcite-chip appearance="outline" kind="brand" value="estuary">Estuary</calcite-chip>
    </calcite-chip-group>
  </div>
`;
