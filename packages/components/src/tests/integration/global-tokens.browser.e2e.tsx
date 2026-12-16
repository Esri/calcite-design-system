import { h } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { themed } from "../common";

describe("--calcite-icon-color", () => {
  describe("accordion-item", () => {
    themed(
      () =>
        mount(
          <calcite-accordion-item
            appearance="solid"
            description="Description"
            expanded
            heading="Heading"
            icon-end="home"
            icon-start="home"
          >
            content
          </calcite-accordion-item>,
        ),
      {
        "--calcite-icon-color": [
          {
            shadowSelector: `.icon--start`,
            targetProp: "color",
          },
          {
            shadowSelector: `.icon--end`,
            targetProp: "color",
          },
        ],
      },
    );
  });

  describe("button", () => {
    themed(() => mount(<calcite-button icon-end="layer" icon-start="layer" />), {
      "--calcite-icon-color": [
        {
          shadowSelector: `.icon--start`,
          targetProp: "color",
        },
        {
          shadowSelector: `.icon--end`,
          targetProp: "color",
        },
      ],
    });
  });

  describe("chip", () => {
    themed(() => mount(<calcite-chip icon="layer">Layers</calcite-chip>), {
      "--calcite-icon-color": {
        shadowSelector: `.chip-icon`,
        targetProp: "color",
      },
    });
  });

  describe("input-message", () => {
    describe("status='idle'", () => {
      themed(
        () =>
          mount(
            <calcite-input-message icon status="idle">
              Message
            </calcite-input-message>,
          ),
        {
          "--calcite-icon-color": {
            shadowSelector: `.calcite-input-message-icon`,
            targetProp: "color",
          },
        },
      );
    });

    describe("status='valid'", () => {
      themed(
        () =>
          mount(
            <calcite-input-message icon status="valid">
              Message
            </calcite-input-message>,
          ),
        {
          "--calcite-icon-color": {
            shadowSelector: `.calcite-input-message-icon`,
            targetProp: "color",
          },
        },
      );
    });

    describe("status='invalid'", () => {
      themed(
        () =>
          mount(
            <calcite-input-message icon status="invalid">
              Message
            </calcite-input-message>,
          ),
        {
          "--calcite-icon-color": {
            shadowSelector: `.calcite-input-message-icon`,
            targetProp: "color",
          },
        },
      );
    });
  });

  describe("input-time-picker", () => {
    themed(() => mount(<calcite-input-time-picker />), {
      "--calcite-icon-color": {
        shadowSelector: `.clock-icon`,
        targetProp: "color",
      },
    });
  });

  describe("navigation-logo", () => {
    themed(() => mount(<calcite-navigation-logo heading="Walt's Chips" icon="layers" />), {
      "--calcite-icon-color": {
        shadowSelector: `.icon`,
        targetProp: "color",
      },
    });
  });

  describe("panel", () => {
    themed(() => mount(<calcite-panel heading="Panel heading" icon="banana" />), {
      "--calcite-icon-color": {
        shadowSelector: `.icon`,
        targetProp: "color",
      },
    });
  });

  describe("tab-title", () => {
    themed(
      () =>
        mount(
          <calcite-tab-title icon-end="3d-glasses" icon-start="banana">
            close me
          </calcite-tab-title>,
        ),
      {
        "--calcite-icon-color": [
          {
            shadowSelector: `.icon-start`,
            targetProp: "color",
          },
          {
            shadowSelector: `.icon-end`,
            targetProp: "color",
          },
          {
            shadowSelector: `.icon-start`,
            targetProp: "color",
            state: "hover",
          },
          {
            shadowSelector: `.icon-end`,
            targetProp: "color",
            state: "hover",
          },
          {
            shadowSelector: `.icon-start`,
            targetProp: "color",
            state: { press: `calcite-tab-title >>> .container` },
          },
          {
            shadowSelector: `.icon-end`,
            targetProp: "color",
            state: { press: `calcite-tab-title >>> .container` },
          },
        ],
      },
    );
  });
});
