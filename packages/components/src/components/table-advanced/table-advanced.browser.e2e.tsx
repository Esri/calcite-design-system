import { h } from "@arcgis/lumina";
import { describe } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { accessible, defaults, hidden, reflects, renders } from "../../tests/common";

describe("calcite-table-advanced", () => {
  describe("defaults", () => {
    defaults(
      () => mount("calcite-table-advanced"),
      [
        {
          propertyName: "scale",
          defaultValue: "m",
        },
      ],
    );
  });

  describe("reflects", () => {
    reflects(
      () => mount("calcite-table-advanced"),
      [
        {
          propertyName: "scale",
          value: "m",
        },
      ],
    );
  });

  describe("hidden", () => {
    hidden(() => mount("calcite-table-advanced"));
  });

  describe("renders", () => {
    renders(() => mount("calcite-table-advanced"), {
      display: "flex",
    });
  });

  describe("accessible", () => {
    describe("default", () => {
      accessible(() => mount(<calcite-table-advanced />));
    });
  });
});
