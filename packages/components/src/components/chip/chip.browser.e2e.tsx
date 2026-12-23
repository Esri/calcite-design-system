import { h } from "@arcgis/lumina";
import { describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import type { Chip } from "./chip";
import type { ChipGroup } from "../chip-group/chip-group";

import {
  accessible,
  defaults,
  disabled,
  focusable,
  reflects,
  hidden,
  renders,
  scalePropagates,
  slots,
  t9n,
  themed,
} from "../../tests/common";
import { CSS, SLOTS } from "./resources";

describe("accessible with icon only", () => {
  accessible(() => mount(<calcite-chip icon="basemap" label="Gray basemap" />));
});

describe("accessible when closable", () => {
  accessible(() => mount(<calcite-chip closable icon="basemap" label="Gray basemap" />));

  it("preserves the accessible name of an icon-only chip", async () => {
    await mount(<calcite-chip closable icon="basemap" label="Gray basemap" />);

    await expect.element(page.getByRole("img")).toHaveAccessibleName("Gray basemap");
    await expect.element(page.getByRole("button", { name: "Close" })).toBeVisible();
  });
});

describe.each(["none", "multiple", "single", "single-persist"] as const)(
  "closable in a %s chip group",
  (selectionMode) => {
    accessible(() =>
      mount(
        <calcite-chip-group label="Layers" selection-mode={selectionMode}>
          <calcite-chip closable label="Roads">
            Roads
          </calcite-chip>
        </calcite-chip-group>,
      ),
    );

    it.each(["{Enter}", " "])("closes with %s without selecting", async (key) => {
      const { el: group } = await mount(
        <calcite-chip-group label="Layers" selection-mode={selectionMode}>
          <calcite-chip closable label="Roads">
            Roads
          </calcite-chip>
          <calcite-chip label="Buildings">Buildings</calcite-chip>
        </calcite-chip-group>,
      );
      const chip = group.querySelector("calcite-chip")!;
      const select = vi.fn();
      const groupSelect = vi.fn();
      const close = vi.fn();
      chip.addEventListener("calciteChipSelect", select);
      chip.addEventListener("calciteChipClose", close);
      group.addEventListener("calciteChipGroupSelect", groupSelect);

      const primary = page.getByRole(
        selectionMode === "none" ? "button" : selectionMode === "multiple" ? "checkbox" : "radio",
        { name: "Roads" },
      );
      const closeButton = page.getByRole("button", { name: "Close" });
      await userEvent.keyboard("{Tab}");
      await expect.element(primary).toHaveFocus();
      await userEvent.keyboard("{Tab}");
      await expect.element(closeButton).toHaveFocus();
      await userEvent.keyboard(key);

      expect(close).toHaveBeenCalledOnce();
      expect(select).not.toHaveBeenCalled();
      expect(groupSelect).not.toHaveBeenCalled();
      expect(chip.closed).toBe(true);
      expect(chip.selected).toBe(false);
    });

    it("keeps primary and close controls independent", async () => {
      const { el: group } = await mount(
        <calcite-chip-group label="Layers" selection-mode={selectionMode}>
          <calcite-chip closable label="Roads">
            Roads
          </calcite-chip>
        </calcite-chip-group>,
      );
      const chip = group.querySelector("calcite-chip")!;
      const close = vi.fn();
      chip.addEventListener("calciteChipClose", close);
      const primary = page.getByRole(
        selectionMode === "none" ? "button" : selectionMode === "multiple" ? "checkbox" : "radio",
        { name: "Roads" },
      );
      const closeButton = page.getByRole("button", { name: "Close" });
      const closeAction = chip.shadowRoot!.querySelector(`.${CSS.close}`)!;
      expect(primary.element().contains(closeAction)).toBe(false);
      expect(closeAction.contains(primary.element())).toBe(false);
      await expect.element(closeButton).toBeVisible();
      await userEvent.click(primary);
      expect(close).not.toHaveBeenCalled();
      expect(chip.selected).toBe(selectionMode !== "none");
    });

    it.each(["{Enter}", " "])("activates only the primary control with %s", async (key) => {
      const { el: group } = await mount(
        <calcite-chip-group label="Layers" selection-mode={selectionMode}>
          <calcite-chip closable label="Roads" selected={selectionMode === "single-persist"}>
            Roads
          </calcite-chip>
        </calcite-chip-group>,
      );
      const chip = group.querySelector("calcite-chip")!;
      const close = vi.fn();
      const select = vi.fn();
      chip.addEventListener("calciteChipClose", close);
      chip.addEventListener("calciteChipSelect", select);
      await userEvent.keyboard(`{Tab}${key}`);
      expect(close).not.toHaveBeenCalled();
      expect(select).toHaveBeenCalledOnce();
      expect(chip.selected).toBe(selectionMode !== "none");
    });
  },
);

describe("closable hit area", () => {
  it.each([
    ["s", "ltr"],
    ["m", "rtl"],
    ["l", "ltr"],
  ] as const)("reaches the edges at scale %s in %s", async (scale, dir) => {
    const { el: group } = await mount(
      <calcite-chip-group dir={dir} label="Layers" scale={scale} selection-mode="multiple">
        <calcite-chip closable icon="layer" label="Roads" selected>
          Roads
        </calcite-chip>
      </calcite-chip-group>,
    );
    const chip = group.querySelector("calcite-chip")!;
    const primary = chip.shadowRoot!.querySelector<HTMLElement>(`.${CSS.primary}`)!;
    const closeArea = chip.shadowRoot!.querySelector<HTMLElement>(`.${CSS.closeArea}`)!;
    const chipRect = chip.getBoundingClientRect();
    const primaryRect = primary.getBoundingClientRect();
    const closeRect = closeArea.getBoundingClientRect();
    const action = chip.shadowRoot!.querySelector<HTMLElement>(`.${CSS.close}`)!;
    const contentWidth = Array.from(primary.children).reduce(
      (width, child) => width + child.getBoundingClientRect().width,
      0,
    );
    const previousWidth =
      contentWidth +
      action.getBoundingClientRect().width +
      parseFloat(getComputedStyle(primary).paddingInlineStart) +
      parseFloat(getComputedStyle(closeArea).paddingInlineEnd);

    expect(closeRect.top).toBeCloseTo(chipRect.top);
    expect(closeRect.bottom).toBeCloseTo(chipRect.bottom);
    expect(chipRect.width).toBeCloseTo(previousWidth);
    expect(dir === "ltr" ? closeRect.right : closeRect.left).toBeCloseTo(
      dir === "ltr" ? chipRect.right : chipRect.left,
    );
    expect(dir === "ltr" ? primaryRect.right : primaryRect.left).toBeCloseTo(
      dir === "ltr" ? closeRect.left : closeRect.right,
    );

    const close = vi.fn();
    const select = vi.fn();
    chip.addEventListener("calciteChipClose", close);
    chip.addEventListener("calciteChipSelect", select);
    await userEvent.click(chip, {
      position: { x: dir === "ltr" ? chipRect.width - 0.5 : 0.5, y: 0.5 },
    });
    expect(close).toHaveBeenCalledOnce();
    expect(select).not.toHaveBeenCalled();
  });
});

it("updates the selected chips and restores focus after closing", async () => {
  const { el: group } = await mount<ChipGroup>(
    <calcite-chip-group label="Layers" selection-mode="multiple">
      <calcite-chip closable label="Roads" selected>
        Roads
      </calcite-chip>
      <calcite-chip closable label="Buildings">
        Buildings
      </calcite-chip>
    </calcite-chip-group>,
  );
  const first = group.querySelector("calcite-chip")!;
  await userEvent.keyboard("{Tab>2/}{Enter}");
  await expect.element(page.getByRole("checkbox", { name: "Buildings" })).toHaveFocus();
  expect(first.closed).toBe(true);
  expect(first.selected).toBe(false);
  expect(group.selectedItems).toHaveLength(0);
});

it("keeps the standalone close control as the only tab stop", async () => {
  await mount(
    <div>
      <calcite-chip closable label="Roads">
        Roads
      </calcite-chip>
      <button type="button">After</button>
    </div>,
  );
  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("button", { name: "Close" })).toHaveFocus();
  await userEvent.keyboard("{Tab}");
  await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
});

it.each(["{Delete}", "{Backspace}"])("honors closeOnDelete for %s", async (key) => {
  const { el } = await mount<Chip>(
    <calcite-chip closable label="Roads">
      Roads
    </calcite-chip>,
  );
  await userEvent.keyboard(`{Tab}${key}`);
  expect(el.closed).toBe(false);
  el.closeOnDelete = true;
  await userEvent.keyboard(key);
  expect(el.closed).toBe(true);
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-chip"),
    [
      { propertyName: "appearance", defaultValue: "solid" },
      { propertyName: "closable", defaultValue: false },
      { propertyName: "closed", defaultValue: false },
      { propertyName: "closeOnDelete", defaultValue: false },
      { propertyName: "disabled", defaultValue: false },
      { propertyName: "icon", defaultValue: undefined },
      { propertyName: "iconFlipRtl", defaultValue: false },
      { propertyName: "kind", defaultValue: "neutral" },
      { propertyName: "label", defaultValue: undefined },
      { propertyName: "messageOverrides", defaultValue: undefined },
      { propertyName: "scale", defaultValue: "m" },
      { propertyName: "selected", defaultValue: false },
      { propertyName: "value", defaultValue: undefined },
    ],
  );
});

describe("is focusable", () => {
  focusable(() => mount(<calcite-chip interactive>doritos</calcite-chip>));
});

describe("disabled", () => {
  disabled(() => mount(<calcite-chip interactive>doritos</calcite-chip>));
});

describe("disabled when closable", () => {
  disabled(() =>
    mount(
      <calcite-chip closable interactive>
        doritos
      </calcite-chip>,
    ),
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-chip"),
    [
      { propertyName: "appearance", value: "solid" },
      { propertyName: "closable", value: true },
      { propertyName: "closed", value: true },
      { propertyName: "closeOnDelete", value: true },
      { propertyName: "disabled", value: true },
      { propertyName: "icon", value: "banana" },
      { propertyName: "iconFlipRtl", value: true },
      { propertyName: "kind", value: "neutral" },
      { propertyName: "scale", value: "m" },
      { propertyName: "selected", value: true },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-chip"));
});

describe("renders", () => {
  renders(() => mount(<calcite-chip>doritos</calcite-chip>), { display: "inline-flex" });
});

describe("propagates", () => {
  scalePropagates((mountOptions) => mount(<calcite-chip closable />, mountOptions), {
    targetSelector: "calcite-action",
  });
});

describe("slots", () => {
  slots(() => mount("calcite-chip"), SLOTS);
});

describe("translation support", () => {
  t9n(() => mount("calcite-chip"));
});

describe("themed", () => {
  describe("default", () => {
    themed(() => mount("calcite-chip"), {
      "--calcite-chip-background-color": {
        shadowSelector: `.${CSS.container}`,
        targetProp: "backgroundColor",
      },
      "--calcite-chip-text-color": {
        shadowSelector: `.${CSS.container}`,
        targetProp: "color",
      },
      "--calcite-chip-corner-radius": {
        shadowSelector: `.${CSS.container}`,
        targetProp: "borderRadius",
      },
    });
  });

  describe("appearance='outline'", () => {
    themed(() => mount(<calcite-chip appearance="outline">Layers</calcite-chip>), {
      "--calcite-chip-border-color": {
        shadowSelector: `.${CSS.container}`,
        targetProp: "borderColor",
      },
    });
  });

  describe("closable", () => {
    themed(() => mount(<calcite-chip closable>Layers</calcite-chip>), {
      "--calcite-chip-close-icon-color": {
        shadowSelector: `.${CSS.close}`,
        targetProp: "--calcite-action-text-color",
      },
    });
  });

  describe("selectable", () => {
    describe("default", () => {
      themed(() => mount(<calcite-chip selection-mode="single">Layers</calcite-chip>), {
        "--calcite-chip-select-icon-color": {
          shadowSelector: `.${CSS.selectIcon}`,
          targetProp: "color",
        },
      });
    });
    describe("selected", () => {
      themed(
        () =>
          mount(
            <calcite-chip selected selection-mode="single">
              Layers
            </calcite-chip>,
          ),
        {
          "--calcite-chip-select-icon-color-press": {
            shadowSelector: `.${CSS.selectIcon}`,
            targetProp: "color",
          },
        },
      );
    });
  });

  describe("icon", () => {
    themed(() => mount(<calcite-chip icon="layer">Layers</calcite-chip>), {
      "--calcite-chip-icon-color": {
        shadowSelector: `.${CSS.chipIcon}`,
        targetProp: "color",
      },
    });
  });
});
