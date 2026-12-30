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

it("overrides loader size and resumes automatic sizing when the token is removed", async () => {
  const { el } = await mount("calcite-scrim");
  el.style.width = "64px";
  el.style.height = "64px";
  el.loading = true;

  const loader = page.getBySelector("calcite-loader");
  await expect.element(loader).toHaveProperty("scale", "s");
  const rings = loader.getBySelector(".rings");
  await expect.element(rings).toBeVisible();
  const automaticSize = rings.element().getBoundingClientRect().width;

  el.style.setProperty("--calcite-loader-size", "42px");
  await expect.element(rings).toHaveStyle({ width: "42px", height: "42px" });
  el.style.setProperty("--calcite-scrim-loader-size", "48px");
  await expect.element(rings).toHaveStyle({ width: "48px", height: "48px" });
  el.style.setProperty("--calcite-scrim-loader-size", "36px");
  await expect.element(rings).toHaveStyle({ width: "36px", height: "36px" });
  el.style.removeProperty("--calcite-scrim-loader-size");
  await expect.element(rings).toHaveStyle({ width: "42px", height: "42px" });
  el.style.removeProperty("--calcite-loader-size");
  await expect.poll(() => rings.element().getBoundingClientRect().width).toBe(automaticSize);

  el.style.width = "240px";
  el.style.height = "240px";
  await expect.element(loader).toHaveProperty("scale", "m");
  await expect
    .poll(() => rings.element().getBoundingClientRect().width)
    .toBeGreaterThan(automaticSize);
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
