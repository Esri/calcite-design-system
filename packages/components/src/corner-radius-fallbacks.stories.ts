import { html } from "../support/formatting";
import "./components/combobox-item/combobox-item";
import "./components/combobox/combobox";
import "./components/input-date-picker/input-date-picker";
import "./components/input-time-picker/input-time-picker";
import type { ColorPicker } from "./components/color-picker/color-picker";
import type { TabTitle } from "./components/tab-title/tab-title";
import { autocomplete } from "./custom-theme/autocomplete";
import { buttons } from "./custom-theme/button";
import { card } from "./custom-theme/card";
import { colorPicker, colorPickerFieldDisabled } from "./custom-theme/color-picker";
import { datePicker } from "./custom-theme/date-picker";
import { filter } from "./custom-theme/filter";
import { input } from "./custom-theme/input";
import { inputNumber, inputNumberWithPrefixAndSuffix } from "./custom-theme/input-number";
import { inputText } from "./custom-theme/input-text";
import { inputTimeZone } from "./custom-theme/input-time-zone";
import { panel } from "./custom-theme/panel";
import { progress } from "./custom-theme/progress";
import { select } from "./custom-theme/select";
import { segmentedControl } from "./custom-theme/segmented-control";
import { splitButton } from "./custom-theme/split-button";
import { table } from "./custom-theme/table";
import { textArea } from "./custom-theme/text-area";
import { tile } from "./custom-theme/tile";
import { timePicker } from "./custom-theme/time-picker";

const exposedInputCorners = html`
  <calcite-input type="search" value="Search"></calcite-input>
  <calcite-input type="number" number-button-type="vertical" read-only clearable value="1"></calcite-input>
  <calcite-input type="number" number-button-type="horizontal" read-only clearable value="1"></calcite-input>
  <calcite-input type="number" number-button-type="vertical" read-only value="1"></calcite-input>
  <calcite-input type="number" number-button-type="horizontal" read-only value="1"></calcite-input>
`;

const outlineSplitButton = html`<calcite-split-button appearance="outline" primary-text="Outline">
  <calcite-dropdown-group selection-mode="none">
    <calcite-dropdown-item>Option</calcite-dropdown-item>
  </calcite-dropdown-group>
</calcite-split-button>`;

const kitchenSink = () =>
  html`<div style="--calcite-corner-radius: 24px; padding: 1rem;">
    <style>
      .fallback-grid {
        display: grid;
        gap: 2rem;
      }

      .fallback-row {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 2rem;
      }

      .fallback-row + .fallback-row {
        margin-block-start: 2rem;
      }

      .fallback-rtl-inputs {
        display: contents;
      }

      .fallback-input-numbers calcite-input-number {
        flex: 1 1 200px;
        min-inline-size: 0;
      }

      .fallback-range-picker {
        inline-size: 340px;
        max-inline-size: 100%;
      }
    </style>

    <div class="fallback-grid">
      <section>
        <h2>Autocomplete</h2>
        <div class="fallback-row">${autocomplete}</div>
      </section>

      <section>
        <h2>Button</h2>
        <div class="fallback-row">${buttons}</div>
      </section>

      <section>
        <h2>Card</h2>
        <div class="fallback-row">${card}</div>
      </section>

      <section>
        <h2>Color Picker</h2>
        <div class="fallback-row">
          <calcite-color-picker></calcite-color-picker>
          <calcite-color-picker dir="rtl"></calcite-color-picker>
          ${colorPicker} <calcite-color-picker alpha-channel dir="rtl"></calcite-color-picker>
          ${colorPickerFieldDisabled}
        </div>
        <div class="fallback-row">
          <calcite-color-picker class="fallback-color-picker-hsv"></calcite-color-picker>
          <calcite-color-picker class="fallback-color-picker-hsv" dir="rtl"></calcite-color-picker>
          <calcite-color-picker class="fallback-color-picker-hsv" alpha-channel></calcite-color-picker>
          <calcite-color-picker class="fallback-color-picker-hsv" alpha-channel dir="rtl"></calcite-color-picker>
        </div>
      </section>

      <section>
        <h2>Combobox</h2>
        <div class="fallback-row">
          <calcite-combobox label-text="Combobox">
            <calcite-combobox-item value="Pine" heading="Pine"></calcite-combobox-item>
          </calcite-combobox>
        </div>
      </section>

      <section>
        <h2>Date Picker</h2>
        <div class="fallback-row">${datePicker}</div>
      </section>

      <section>
        <h2>Filter</h2>
        <div class="fallback-row">${filter}</div>
      </section>

      <section>
        <h2>Input</h2>
        <div class="fallback-row">
          ${input} ${exposedInputCorners}
          <div class="fallback-rtl-inputs" dir="rtl">${exposedInputCorners}</div>
        </div>
      </section>

      <section>
        <h2>Input Date Picker</h2>
        <div class="fallback-row">
          <calcite-input-date-picker label-text="Input Date Picker"></calcite-input-date-picker>
          <calcite-input-date-picker
            class="fallback-range-picker"
            label-text="Horizontal range"
            layout="horizontal"
            range
          ></calcite-input-date-picker>
          <calcite-input-date-picker
            class="fallback-range-picker"
            dir="rtl"
            label-text="Horizontal range RTL"
            layout="horizontal"
            range
          ></calcite-input-date-picker>
          <calcite-input-date-picker
            class="fallback-range-picker"
            label-text="Vertical range"
            layout="vertical"
            range
          ></calcite-input-date-picker>
          <calcite-input-date-picker
            class="fallback-range-picker"
            dir="rtl"
            label-text="Vertical range RTL"
            layout="vertical"
            range
          ></calcite-input-date-picker>
          <calcite-input-date-picker
            class="fallback-range-picker"
            label-text="Read-only vertical range"
            layout="vertical"
            range
            read-only
          ></calcite-input-date-picker>
          <calcite-input-date-picker
            class="fallback-range-picker"
            dir="rtl"
            label-text="Read-only vertical range RTL"
            layout="vertical"
            range
            read-only
          ></calcite-input-date-picker>
        </div>
      </section>

      <section>
        <h2>Input Number</h2>
        <div class="fallback-row fallback-input-numbers">
          ${inputNumber}
          <calcite-input-number number-button-type="none" clearable value="1"></calcite-input-number>
          <div class="fallback-rtl-inputs" dir="rtl">
            <calcite-input-number number-button-type="none" clearable value="1"></calcite-input-number>
          </div>
          ${inputNumberWithPrefixAndSuffix}
          <div class="fallback-rtl-inputs" dir="rtl">${inputNumberWithPrefixAndSuffix}</div>
        </div>
      </section>

      <section>
        <h2>Input Text</h2>
        <div class="fallback-row">${inputText}</div>
      </section>

      <section>
        <h2>Input Time Picker</h2>
        <div class="fallback-row">
          <calcite-input-time-picker label-text="Input Time Picker"></calcite-input-time-picker>
        </div>
      </section>

      <section>
        <h2>Input Time Zone</h2>
        <div class="fallback-row">${inputTimeZone}</div>
      </section>

      <section>
        <h2>Panel</h2>
        <div class="fallback-row">${panel}</div>
      </section>

      <section>
        <h2>Progress</h2>
        <div class="fallback-row">${progress}</div>
      </section>

      <section>
        <h2>Segmented Control</h2>
        <div class="fallback-row">
          ${segmentedControl}
          <calcite-segmented-control appearance="outline" layout="vertical">
            <calcite-segmented-control-item value="day" checked>Day</calcite-segmented-control-item>
            <calcite-segmented-control-item value="week">Week</calcite-segmented-control-item>
            <calcite-segmented-control-item value="month">Month</calcite-segmented-control-item>
          </calcite-segmented-control>
        </div>
      </section>

      <section>
        <h2>Select</h2>
        <div class="fallback-row">
          ${select}
          <div dir="rtl">${select}</div>
        </div>
      </section>

      <section>
        <h2>Slider</h2>
        <div class="fallback-row"><calcite-slider min="0" max="100" value="50"></calcite-slider></div>
      </section>

      <section>
        <h2>Split Button</h2>
        <div class="fallback-row">
          ${splitButton}
          <div dir="rtl">${splitButton}</div>
          ${outlineSplitButton}
          <div dir="rtl">${outlineSplitButton}</div>
        </div>
      </section>

      <section>
        <h2>Swatch</h2>
        <div class="fallback-row">
          <calcite-swatch label="Empty"></calcite-swatch>
          <calcite-swatch color="#007ac2" label="Solid"></calcite-swatch>
          <calcite-swatch color="rgba(0, 122, 194, 0.4)" label="Transparent"></calcite-swatch>
          <calcite-swatch color="#007ac2" label="Selected" selected></calcite-swatch>
          <calcite-swatch color="#007ac2" label="Disabled" disabled></calcite-swatch>
        </div>
      </section>

      <section>
        <h2>Table</h2>
        <div class="fallback-row">${table}</div>
      </section>

      <section>
        <h2>Text Area</h2>
        <div class="fallback-row">${textArea}</div>
      </section>

      <section>
        <h2>Tile</h2>
        <div class="fallback-row">${tile}</div>
      </section>

      <section>
        <h2>Time Picker</h2>
        <div class="fallback-row">${timePicker}</div>
      </section>
    </div>
  </div>`;

export default {
  title: "Theming/Corner Radius Fallbacks",
};

export const cornerRadiusFallbacks = (): string => {
  return kitchenSink();
};

cornerRadiusFallbacks.play = async ({ canvasElement }: { canvasElement: HTMLElement }): Promise<void> => {
  await Promise.all(
    Array.from(canvasElement.querySelectorAll<ColorPicker["el"]>(".fallback-color-picker-hsv"), async (picker) => {
      await picker.componentOnReady();
      const tab = picker.shadowRoot!.querySelector<TabTitle["el"]>('calcite-tab-title[data-color-mode="hsv"]')!;
      await tab.componentOnReady();
      await Promise.all([
        new Promise<void>((resolve) => tab.addEventListener("calciteTabsActivate", () => resolve(), { once: true })),
        tab.activateTab(),
      ]);
    }),
  );
};
