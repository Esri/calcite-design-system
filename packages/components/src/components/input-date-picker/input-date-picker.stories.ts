import { defaultLocale, supportedLocales } from "@arcgis/toolkit/intl";
import type { StoryContext } from "@storybook/web-components-vite";
import { boolean, createBreakpointStories, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../../support/formatting";
import { iconNames } from "../../../.storybook/helpers";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { allModes } from "../../../.storybook/modes";
import { InputDatePicker } from "./input-date-picker";
import "./input-date-picker"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { calendarCount, horizontalVerticalLayout, menuPlacement, scale, status, supportedNlsLocale } = ATTRIBUTES;

interface InputDatePickerStoryArgs extends Pick<
  InputDatePicker,
  | "calendars"
  | "clearable"
  | "disabled"
  | "labelText"
  | "layout"
  | "max"
  | "min"
  | "open"
  | "placeholder"
  | "placement"
  | "range"
  | "readOnly"
  | "required"
  | "scale"
  | "status"
  | "validationIcon"
  | "validationMessage"
  | "value"
> {
  lang: string;
}

export default {
  title: "Components/Controls/InputDatePicker",
  args: {
    calendars: calendarCount.defaultValue,
    disabled: false,
    labelText: "Label text",
    layout: horizontalVerticalLayout.defaultValue,
    scale: scale.defaultValue,
    status: status.defaultValue,
    clearable: false,
    value: "2020-12-12",
    min: "2016-08-09",
    max: "2023-12-18",
    lang: defaultLocale,
    open: true,
    placeholder: "Enter a date",
    placement: menuPlacement.defaultValue,
    range: false,
    readOnly: false,
    required: false,
    validationMessage: "",
    validationIcon: "",
  },
  argTypes: {
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    status: {
      options: status.values,
      control: { type: "select" },
    },
    lang: {
      options: supportedNlsLocale.values,
      control: { type: "select" },
    },
    placement: {
      options: menuPlacement.values,
      control: { type: "select" },
    },
    calendars: {
      options: calendarCount.values,
      control: { type: "select" },
    },
    layout: {
      options: horizontalVerticalLayout.values,
      control: { type: "select" },
    },
    validationIcon: {
      options: iconNames,
      control: { type: "select" },
    },
  },
};

export const simple = (args: InputDatePickerStoryArgs): string => html`
  <style>
    .container {
      width: 400px;
      height: 400px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker
      scale="${args.scale}"
      status="${args.status}"
      ${boolean("clearable", args.clearable)}
      value="${args.value}"
      calendars="${args.calendars}"
      ${boolean("disabled", args.disabled)}
      ${optionalAttribute("label-text", args.labelText)}
      lang="${args.lang}"
      layout="${args.layout}"
      min="${args.min}"
      max="${args.max}"
      ${boolean("open", args.open)}
      placeholder="${args.placeholder}"
      placement="${args.placement}"
      ${boolean("range", args.range)}
      ${boolean("read-only", args.readOnly)}
      ${boolean("required", args.required)}
      validation-message="${args.validationMessage}"
      ${optionalAttribute("validation-icon", args.validationIcon)}
    ></calcite-input-date-picker>
  </div>
`;

export const withMinMax = (): string =>
  html` <style>
      .container {
        width: 400px;
        height: 400px;
      }
    </style>
    <div class="container">
      <calcite-input-date-picker min="2016-08-09" max="2023-12-18" open></calcite-input-date-picker>
    </div>`;

export const withMinAsDateAndMaxAsDate = (): string =>
  html`<style>
      .container {
        width: 400px;
        height: 400px;
      }
    </style>
    <div class="container">
      <calcite-input-date-picker open></calcite-input-date-picker>
    </div>
    <script>
      const datePicker = document.querySelector("calcite-input-date-picker");
      const offsetTime = "T07:00:00.000Z";
      datePicker.minAsDate = new Date("2020-01-01T07:00:00.000Z");
      datePicker.maxAsDate = new Date("2020-12-31T07:00:00.000Z");
    </script>`;

export const rangeWithMinMax = (): string => html`
  <style>
    .container {
      width: 650px;
      height: 400px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker
      scale="m"
      status="idle"
      min="2016-08-09"
      max="2023-12-18"
      lang="en"
      next-month-label="Next month"
      prev-month-label="Previous month"
      range
      layout="horizontal"
      open
    ></calcite-input-date-picker>
  </div>
`;

export const disabled = (): string => html`<calcite-input-date-picker disabled></calcite-input-date-picker>`;

export const flipPlacements = (): string => html`
  <style>
    .my-input-date-picker-div {
      margin-top: 50px;
    }

    .my-input-date-picker {
      position: unset;
    }
  </style>
  <div style="height: 100px; overflow:scroll;">
    <div class="my-input-date-picker-div">
      <calcite-input-date-picker open class="my-input-date-picker" value="2020-02-12"></calcite-input-date-picker>
    </div>
  </div>
  <script>
    document.querySelector(".my-input-date-picker").flipPlacements = ["right"];
  </script>
`;

export const readOnlyHasNoDropdownAffordance = (): string => html`
  <calcite-input-date-picker read-only value="2020-12-12"></calcite-input-date-picker>
`;

export const readOnlyVerticalRangeHasNoDropdownAffordance = (): string => html`
  <calcite-input-date-picker
    id="read-only-vertical-range"
    layout="vertical"
    range
    read-only
  ></calcite-input-date-picker>
  <script>
    document.querySelector("#read-only-vertical-range").value = ["2020-12-12", "2020-12-14"];
  </script>
`;

export const validationMessageAllScales = (): string => html`
  <style>
    .container {
      display: flex;
      flex-direction: column;
      width: 400px;
      height: 200px;
      gap: 20px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker
      scale="s"
      status="invalid"
      value="2020-12-12"
      validation-message="Choose a more recent date"
      validation-icon
    ></calcite-input-date-picker>
    <calcite-input-date-picker
      scale="m"
      status="invalid"
      value="2020-12-12"
      validation-message="Choose a more recent date"
      validation-icon
    ></calcite-input-date-picker>
    <calcite-input-date-picker
      scale="l"
      status="invalid"
      value="2020-12-12"
      validation-message="Choose a more recent date"
      validation-icon
    ></calcite-input-date-picker>
  </div>
`;

const allScalesTemplate = (layout: "horizontal" | "vertical", range = false, calendars = 2): string => {
  const scales = scale.values;
  return html`<style>
      .container {
        block-size: 500px;
        display: flex;
        gap: 100px;
      }
      .range--horizontal {
        inline-size: 2400px;
      }
    </style>
    <div class="container ${range && layout === "horizontal" ? "range--horizontal" : ""}">
      ${scales
        .map(
          (scale) => html`
            <calcite-input-date-picker
              scale="${scale}"
              open
              value="2020-12-12"
              min="2020-12-12"
              max="2020-12-16"
              layout="${layout}"
              calendars="${calendars}"
              ${boolean("range", range)}
            ></calcite-input-date-picker>
          `,
        )
        .join("")}
    </div>`;
};

export const allScalesHorizontal = (): string => allScalesTemplate("horizontal");

export const allScalesVertical = (): string => allScalesTemplate("vertical");

export const allScalesRangeHorizontal = (): string => allScalesTemplate("horizontal", true);

allScalesRangeHorizontal.parameters = {
  chromatic: {
    modes: {
      extraWide: allModes.landscapeLarge,
    },
    cropToViewport: true,
  },
};

export const allScalesRangeVertical = (): string => allScalesTemplate("vertical", true);

export const allScalesRangeOneCalendarHorizontal = (): string => allScalesTemplate("horizontal", true, 1);

export const allScalesRangeOneCalendarVertical = (): string => allScalesTemplate("vertical", true, 1);

export const arabicLocaleDarkModeRTL = (): string => html`
  <style>
    .container {
      display: flex;
      gap: 20px;
    }
    .picker-group {
      width: 650px;
      height: 1200px;
      display: flex;
      flex-direction: column;
      gap: 370px;
    }
  </style>
  <div class="container">
    <div class="picker-group">
      <calcite-input-date-picker
        class="calcite-mode-dark"
        dir="rtl"
        value="2020-12-12"
        numbering-system="arab"
        lang="ar"
        open
        placement="bottom-start"
        validation-message="This should not appear because the status is not 'invalid'"
      ></calcite-input-date-picker>

      <calcite-input-date-picker
        class="calcite-mode-dark"
        dir="rtl"
        value="2020-12-12"
        numbering-system="arab"
        lang="ar"
        open
        placement="bottom-start"
        range
        validation-message="This should not appear because the status is not 'invalid'"
      ></calcite-input-date-picker>
    </div>
    <div class="picker-group">
      <calcite-input-date-picker
        class="calcite-mode-dark"
        dir="rtl"
        value="2020-12-12"
        numbering-system="arab"
        lang="ar"
        layout="vertical"
        open
        placement="bottom-start"
        validation-message="This should not appear because the status is not 'invalid'"
      ></calcite-input-date-picker>

      <calcite-input-date-picker
        class="calcite-mode-dark"
        dir="rtl"
        value="2020-12-12"
        numbering-system="arab"
        lang="ar"
        layout="vertical"
        open
        placement="bottom-start"
        range
        validation-message="This should not appear because the status is not 'invalid'"
      ></calcite-input-date-picker>
    </div>
  </div>
`;
arabicLocaleDarkModeRTL.parameters = { themes: modesDarkDefault };

export const widthSetToBreakpoints = (): string =>
  createBreakpointStories(
    html`<calcite-input-date-picker scale="{scale}" value="2020-12-12"></calcite-input-date-picker>`,
  );

export const rangeWithValueAsDate = (): string => html`
  <style>
    .container {
      width: 650px;
      height: 400px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker range open></calcite-input-date-picker>
  </div>
  <script>
    const datePicker = document.querySelector("calcite-input-date-picker");
    datePicker.valueAsDate = [new Date("2025-09-08"), new Date("2025-12-10")];
  </script>
`;

export const rangeWithValue = (): string => html`
  <style>
    .container {
      width: 650px;
      height: 400px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker range open></calcite-input-date-picker>
  </div>
  <script>
    const datePicker = document.querySelector("calcite-input-date-picker");
    datePicker.value = ["2025-09-08", "2026-12-10"];
  </script>
`;

export const rangeWithMinAfterCurrentDate = (): string => html`
  <style>
    .container {
      width: 650px;
      height: 400px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker range open min="2050-08-09"></calcite-input-date-picker>
  </div>
`;

export const rangeWithMaxBeforeCurrentDate = (): string => html`
  <style>
    .container {
      width: 650px;
      height: 400px;
    }
  </style>
  <div class="container">
    <calcite-input-date-picker range open max="2016-08-09"></calcite-input-date-picker>
  </div>
`;

export const Focus = (): string =>
  html`<calcite-input-date-picker></calcite-input-date-picker>
    <script>
      (async () => {
        await customElements.whenDefined("calcite-input-date-picker");
        const inputDatePicker = await document.querySelector("calcite-input-date-picker").componentOnReady();
        await inputDatePicker.setFocus();
      })();
    </script>`;

export const localized = (): string => html`
  <style>
    .localized-input-calendars {
      display: grid;
      grid-template-columns: repeat(4, 300px);
      gap: 24px;
    }

    .localized-input-calendar {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .localized-input-calendar calcite-input-date-picker {
      width: 300px;
    }
  </style>
  <div class="localized-input-calendars">
    ${[...supportedLocales]
      .map(
        (locale) => html`
          <div class="localized-input-calendar">
            <strong>${locale}</strong>
            <calcite-input-date-picker lang="${locale}" value="2020-12-12"></calcite-input-date-picker>
          </div>
        `,
      )
      .join("")}
  </div>
`;
localized.parameters = {
  chromatic: {
    delay: 2000,
    cropToViewport: false,
  },
};

const supportedCalendarInput = {
  render: ({ lang, dir, value }: { lang: string; dir: string; value: string }): string => html`
    <style>
      .supported-calendar-inputs {
        display: flex;
        flex-direction: column;
        gap: var(--calcite-spacing-md);
      }
    </style>
    <div class="supported-calendar-inputs">
      <calcite-input-date-picker dir="${dir}" lang="${lang}"></calcite-input-date-picker>
      <calcite-input-date-picker dir="${dir}" lang="${lang}" value="${value}"></calcite-input-date-picker>
    </div>
  `,
  play: async ({ canvasElement }: StoryContext): Promise<void> => {
    const inputs = Array.from(canvasElement.querySelectorAll<InputDatePicker["el"]>("calcite-input-date-picker"));
    await Promise.all(inputs.map((el) => el.componentOnReady()));
    const fontFamily = getComputedStyle(canvasElement).fontFamily;
    const fontText = [
      "0123456789",
      ...inputs.map((el) => new Intl.DateTimeFormat(el.lang, { dateStyle: "full" }).format(new Date(2024, 4, 23))),
    ].join(" ");

    // Request localized font subsets explicitly before capturing input text.
    await Promise.all(
      [400, 500, 600, 700].map((weight) => document.fonts.load(`${weight} 1em ${fontFamily}`, fontText)),
    );
    await document.fonts.ready;
  },
  parameters: {
    chromatic: { delay: 2000, cropToViewport: false },
  },
};

export const buddhistCalendar = {
  ...supportedCalendarInput,
  args: { lang: "th", dir: "ltr", value: "2024-05-23" },
};
export const gregorianCalendar = {
  ...supportedCalendarInput,
  parameters: {
    chromatic: {
      ...supportedCalendarInput.parameters.chromatic,
      modes: { square: allModes.square },
    },
  },
  render: (): string => html`
    <style>
      .supported-gregorian-inputs {
        display: grid;
        grid-template-columns: repeat(3, 300px);
        gap: var(--calcite-spacing-lg);
      }

      .supported-gregorian-input {
        display: flex;
        flex-direction: column;
        gap: var(--calcite-spacing-md);
      }
    </style>
    <div class="supported-gregorian-inputs">
      ${[
        { lang: "ja-JP", dir: "ltr" },
        { lang: "ko-KR", dir: "ltr" },
        { lang: "zh-HK", dir: "ltr" },
        { lang: "zh-TW", dir: "ltr" },
        { lang: "he-IL", dir: "rtl" },
        { lang: "en-US", dir: "ltr" },
        { lang: "ar", dir: "rtl" },
      ]
        .map(
          ({ lang, dir }) => html`
            <div class="supported-gregorian-input">
              <strong>${lang}</strong>
              <calcite-input-date-picker dir="${dir}" lang="${lang}"></calcite-input-date-picker>
              <calcite-input-date-picker dir="${dir}" lang="${lang}" value="2024-05-23"></calcite-input-date-picker>
            </div>
          `,
        )
        .join("")}
    </div>
  `,
};

export const clearableSingle = (): string => html`
  <div>
    <calcite-input-date-picker clearable value="2020-12-12" open></calcite-input-date-picker>
  </div>
`;

export const clearableRangeHorizontalAndVertical = (): string => html`
  <style>
    .container {
      display: flex;
      gap: 32px;
      width: 1200px;
      height: 500px;
    }

    .picker {
      width: 660px;
      height: 460px;
    }
  </style>
  <div class="container">
    <div class="picker">
      <calcite-input-date-picker
        id="clearable-range-horizontal"
        clearable
        range
        layout="horizontal"
        open
      ></calcite-input-date-picker>
    </div>
    <div class="picker">
      <calcite-input-date-picker
        id="clearable-range-vertical"
        clearable
        range
        layout="vertical"
        open
      ></calcite-input-date-picker>
    </div>
  </div>
  <script>
    document.querySelector("#clearable-range-horizontal").value = ["2020-12-12", "2020-12-14"];
    document.querySelector("#clearable-range-vertical").value = ["2020-12-12", "2020-12-14"];
  </script>
`;
