import { boolean } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import type { SortHandle } from "./sort-handle";
import "./sort-handle"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { scale, sortHandlePlacement } = ATTRIBUTES;

type SortHandleStoryArgs = Pick<SortHandle, "disabled" | "open" | "placement" | "scale" | "sortDisabled">;

export default {
  title: "Components/SortHandle",
  args: {
    disabled: false,
    open: false,
    placement: "leading-start",
    scale: scale.defaultValue,
    sortDisabled: false,
  },
  argTypes: {
    placement: {
      options: sortHandlePlacement.values,
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
  parameters: {
    chromatic: {
      delay: 500,
    },
  },
};

export const simple = (args: SortHandleStoryArgs): string => html`
  <calcite-sort-handle
    label="test"
    set-position="4"
    set-size="10"
    placement="${args.placement}"
    scale="${args.scale}"
    ${boolean("open", args.open)}
    ${boolean("disabled", args.disabled)}
    ${boolean("sort-disabled", args.sortDisabled)}
  ></calcite-sort-handle>
`;

export const closed = (): string => html`
  <calcite-sort-handle
    label="test"
    set-position="4"
    set-size="10"
    placement="leading-start"
    scale="m"
  ></calcite-sort-handle>
`;

export const open = (): string => html`
  <calcite-sort-handle
    label="test"
    set-position="4"
    set-size="10"
    placement="bottom-start"
    scale="m"
    open
  ></calcite-sort-handle>
`;

export const logicalPlacement = (): string =>
  html`<calcite-sort-handle
    label="test"
    placement="leading-start"
    set-position="4"
    set-size="10"
    open
  ></calcite-sort-handle>`;

export const positions = (): string => html`
  <style>
    .wrapper {
      display: grid;
      grid-template-columns: 300px 300px;
      grid-gap: 50px;
    }
    .box {
      height: 200px;
    }
  </style>
  <div class="wrapper">
    <div class="box">
      <strong>First Position</strong>
      <calcite-sort-handle label="test" set-position="1" set-size="10" open></calcite-sort-handle>
    </div>
    <div class="box">
      <strong>Second Position</strong>
      <calcite-sort-handle label="test" set-position="2" set-size="10" open></calcite-sort-handle>
    </div>
    <div class="box">
      <strong>Second to Last Position</strong>
      <calcite-sort-handle label="test" set-position="9" set-size="10" open></calcite-sort-handle>
    </div>
    <div class="box">
      <strong>Last Position</strong>
      <calcite-sort-handle label="test" set-position="10" set-size="10" open></calcite-sort-handle>
    </div>
  </div>
`;

export const withMoveToItems = (): string => html`
  <div style="height:600px; width:600px;">
    <calcite-sort-handle id="move-to-story-handle" label="test" set-position="4" set-size="10"></calcite-sort-handle>
  </div>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-sort-handle");

      const sortHandle = document.querySelector("#move-to-story-handle");
      await sortHandle.componentOnReady();

      sortHandle.moveToItems = [
        { element: document.createElement("div"), id: "1", label: "Group 1" },
        { element: document.createElement("div"), id: "2", label: "Group 2" },
      ];

      sortHandle.open = true;
    })();
  </script>
`;

export const withAddToItems = (): string => html`
  <div style="height:600px; width:600px;">
    <calcite-sort-handle id="add-to-story-handle" label="test" set-position="4" set-size="10"></calcite-sort-handle>
  </div>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-sort-handle");

      const sortHandle = document.querySelector("#add-to-story-handle");
      await sortHandle.componentOnReady();

      sortHandle.addToItems = [
        { element: document.createElement("div"), id: "1", label: "Group 1" },
        { element: document.createElement("div"), id: "2", label: "Group 2" },
      ];

      sortHandle.open = true;
    })();
  </script>
`;

export const disabled = (): string => html`
  <calcite-sort-handle label="test" set-position="4" set-size="10" disabled></calcite-sort-handle>
`;
