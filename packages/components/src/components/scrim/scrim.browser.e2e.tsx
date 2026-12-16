import { h } from "@arcgis/lumina";
import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { mount } from "@arcgis/lumina-compiler/testing";
import { defaults, hidden, renders, t9n, accessible } from "../../tests/common";
import { mockConsole } from "../../tests/utils/logging";

mockConsole();

describe("accessible", () => {
  describe("default", () => {
    accessible(() => mount(<calcite-scrim>My content</calcite-scrim>));
  });

  describe("when loading", () => {
    accessible(() => mount(<calcite-scrim loading>My content</calcite-scrim>));
  });
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-scrim"),
    [
      {
        propertyName: "loading",
        defaultValue: false,
      },
    ],
  );
});

it("resumes automatic loader sizing when the scale override is removed", async () => {
  const { el } = await mount("calcite-scrim");
  el.style.width = "64px";
  el.style.height = "64px";
  el.loading = true;

  const loader = page.getBySelector("calcite-loader");
  await expect.element(loader).toHaveProperty("scale", "s");
  el.loaderScale = "l";
  await expect.element(loader).toHaveProperty("scale", "l");
  el.loaderScale = undefined;
  await expect.element(loader).toHaveProperty("scale", "s");
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-scrim"));
});

describe("renders", () => {
  renders(() => mount(<calcite-scrim />), { display: "flex" });
});

describe("translation support", () => {
  t9n(() => mount("calcite-scrim"));
});
