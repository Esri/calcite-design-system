import { describe, expect, it, vi } from "vitest";
import { h, JsxNode } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { Locator, page, userEvent } from "vitest/browser";
import { commands } from "../../tests/utils/commands";
import { afterNextFrame } from "../../tests/utils/timing";

import {
  accessible,
  defaults,
  disabled,
  formAssociated,
  hidden,
  internalLabel,
  labelable,
  reflects,
  renders,
  t9n,
  themed,
} from "../../tests/common";
import { defaultValidity } from "../../tests/common/defaults";
import type { Slider } from "./slider";
import { CSS } from "./resources";

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-slider", mountOptions));
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-slider"),
    [
      {
        propertyName: "mirrored",
        defaultValue: false,
      },
      {
        propertyName: "disabled",
        defaultValue: false,
      },
      {
        propertyName: "hasHistogram",
        defaultValue: false,
      },
      {
        propertyName: "fillPlacement",
        defaultValue: "start",
      },
      {
        propertyName: "labelFormatter",
        defaultValue: undefined,
      },
      {
        propertyName: "label",
        defaultValue: undefined,
      },
      {
        propertyName: "max",
        defaultValue: 100,
      },
      {
        propertyName: "min",
        defaultValue: 0,
      },
      {
        propertyName: "mirrored",
        defaultValue: false,
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "snap",
        defaultValue: false,
      },
      {
        propertyName: "step",
        defaultValue: 1,
      },
      {
        propertyName: "value",
        defaultValue: 0,
      },
      { propertyName: "status", defaultValue: "idle" },
      { propertyName: "validationIcon", defaultValue: undefined },
      { propertyName: "validationMessage", defaultValue: undefined },
      {
        propertyName: "validity",
        defaultValue: defaultValidity,
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-slider"),
    [
      {
        propertyName: "scale",
        value: "m",
      },
      {
        propertyName: "status",
        value: "invalid",
      },
      {
        propertyName: "validationIcon",
        value: true,
      },
    ],
  );
});

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-slider
        label="hello world"
        max-label="Maximum"
        max-value="75"
        min-label="Minimum"
        min-value="50"
      />,
    ),
  );

  it("applies min and max labels to the corresponding thumbs", async () => {
    await mount<Slider>(
      <calcite-slider
        label="Group label"
        max-label="Maximum"
        max-value="75"
        min-label="Minimum"
        min-value="50"
      />,
    );

    const container = page.getByLabelText("Group label");
    await expect.element(container).toHaveAttribute("aria-label", "Group label");

    const [minThumb, maxThumb] = page.getByRole("slider").all();

    await expect.element(minThumb).toHaveAttribute("aria-label", "Minimum");
    await expect.element(maxThumb).toHaveAttribute("aria-label", "Maximum");
  });

  it("uses label as fallback aria-label for single-value thumb", async () => {
    await mount(<calcite-slider label="Single fallback label" value={25} />);

    const thumb = page.getByRole("slider");

    await expect.element(thumb).toHaveAttribute("aria-label", "Single fallback label");
  });

  it("uses label as fallback aria-label for range thumbs and labels container as group", async () => {
    await mount(<calcite-slider label="Range fallback label" max-value="75" min-value="50" />);

    const container = page.getByRole("group", { name: "Range fallback label" });
    const [minThumb, maxThumb] = page.getByRole("slider").all();

    await expect.element(container).toHaveAttribute("aria-label", "Range fallback label");
    await expect.element(minThumb).toHaveAttribute("aria-label", "Range fallback label");
    await expect.element(maxThumb).toHaveAttribute("aria-label", "Range fallback label");
  });
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-slider"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-slider`));
});

describe("renders", () => {
  renders(() => mount("calcite-slider"), { display: "block" });
});

describe("tick label alignment", () => {
  describe.each(["s", "m", "l"] as const)("scale=%s", (scale) => {
    it.each([
      ["ltr", false, false],
      ["rtl", false, false],
      ["ltr", true, false],
      ["rtl", true, false],
      ["ltr", true, true],
      ["rtl", true, true],
    ] as const)(
      "nudges endpoint labels outward from the track edges (dir=%s, mirrored=%s, hasHistogram=%s)",
      async (dir, mirrored, hasHistogram) => {
        const { el } = await mount<Slider>(
          <calcite-slider
            dir={dir}
            hasHistogram={hasHistogram}
            labelTicks
            mirrored={mirrored}
            scale={scale}
            style={{ inlineSize: "400px" }}
            ticks={50}
            value={[25, 75]}
          />,
        );

        const min = page.getBySelector(`.${CSS.tickMin}`);
        const max = page.getBySelector(`.${CSS.tickMax}`);
        await expect.element(min).toBeVisible();
        await expect.element(max).toBeVisible();
        const minLabel = min.element().getBoundingClientRect();
        const maxLabel = max.element().getBoundingClientRect();
        const middleLabel = page
          .getBySelector(`.${CSS.tickLabel}`)
          .nth(1)
          .element()
          .getBoundingClientRect();
        const middleTick = page
          .getBySelector(`.${CSS.tick}`)
          .nth(1)
          .element()
          .getBoundingClientRect();
        const bounds = page.getBySelector(`.${CSS.track}`).element().getBoundingClientRect();
        const mirror = mirrored && !hasHistogram;

        for (const [index, tick] of page.getBySelector(`.${CSS.tick}`).all().entries()) {
          const tickBounds = tick.element().getBoundingClientRect();
          expect(tickBounds.left + tickBounds.width / 2).toBeCloseTo(
            bounds.left + bounds.width * (mirror ? 1 - index / 2 : index / 2),
            1,
          );
        }
        const minOutwardOffset = mirror
          ? minLabel.right - bounds.right
          : bounds.left - minLabel.left;
        const outwardOffset = mirror ? bounds.left - maxLabel.left : maxLabel.right - bounds.right;
        expect(outwardOffset).toBeGreaterThan(0);
        expect(outwardOffset).toBeLessThan(3);
        expect(minOutwardOffset).toBeCloseTo(outwardOffset, 1);
        const hostBounds = el.getBoundingClientRect();
        expect(minLabel.left).toBeGreaterThanOrEqual(hostBounds.left);
        expect(maxLabel.right).toBeLessThanOrEqual(hostBounds.right);
        expect(middleLabel.left + middleLabel.width / 2).toBeCloseTo(
          middleTick.left + middleTick.width / 2,
        );
        expect(minLabel.top).toBeCloseTo(middleLabel.top);
        expect(maxLabel.top).toBeCloseTo(middleLabel.top);
      },
    );
  });

  it.each([
    ["percent", (value: number) => `${value}%`],
    ["custom", (value: number) => (value === 0 ? "Minimum" : "Maximum")],
  ] as const)("nudges %s labels outward consistently", async (_format, labelFormatter) => {
    await mount(
      <calcite-slider
        labelFormatter={labelFormatter}
        labelTicks
        style={{ inlineSize: "400px" }}
        ticks={100}
        value={50}
      />,
    );
    const min = page.getBySelector(`.${CSS.tickMin}`);
    const max = page.getBySelector(`.${CSS.tickMax}`);
    await expect.element(min).toBeVisible();
    await expect.element(max).toBeVisible();
    const track = page.getBySelector(`.${CSS.track}`).element().getBoundingClientRect();
    const leftOffset = track.left - min.element().getBoundingClientRect().left;
    const rightOffset = max.element().getBoundingClientRect().right - track.right;

    expect(leftOffset).toBeGreaterThan(0);
    expect(leftOffset).toBeLessThan(3);
    expect(rightOffset).toBeCloseTo(leftOffset, 1);
  });

  it("preserves edge alignment when scale and formatted width change", async () => {
    const { el } = await mount<Slider>(
      <calcite-slider
        labelFormatter={() => "-5"}
        labelTicks
        scale="s"
        style={{ inlineSize: "400px" }}
        ticks={100}
        value={50}
      />,
    );
    const min = page.getBySelector(`.${CSS.tickMin}`);
    const track = page.getBySelector(`.${CSS.track}`);
    const outwardOffset = () =>
      track.element().getBoundingClientRect().left - min.element().getBoundingClientRect().left;
    await expect.element(min).toBeVisible();
    const smallOffset = outwardOffset();
    expect(smallOffset).toBeGreaterThan(0);
    expect(smallOffset).toBeLessThan(3);

    el.scale = "l";
    await expect.poll(outwardOffset).toBeGreaterThan(smallOffset);
    const largeOffset = outwardOffset();
    expect(largeOffset).toBeLessThan(3);

    el.labelFormatter = () => "Long formatted endpoint";
    await expect.element(min).toHaveTextContent("Long formatted endpoint");
    await expect.poll(outwardOffset).toBeCloseTo(largeOffset, 1);

    el.labelFormatter = () => "";
    await expect.element(min).toBeEmptyDOMElement();
    await expect.element(min).not.toBeVisible();

    el.labelFormatter = undefined;
    await expect.element(min).toHaveTextContent("0");
    await expect.element(min).toBeVisible();
    await expect.poll(outwardOffset).toBeCloseTo(largeOffset, 1);
  });

  it("preserves physical tick anchors when direction and mirroring change", async () => {
    const { el } = await mount<Slider>(
      <calcite-slider labelTicks style={{ inlineSize: "400px" }} ticks={50} value={50} />,
    );
    const track = page.getBySelector(`.${CSS.track}`);
    const largestTickOffset = () => {
      const bounds = track.element().getBoundingClientRect();
      const mirrored = el.mirrored && !el.hasHistogram;
      return Math.max(
        ...page
          .getBySelector(`.${CSS.tick}`)
          .all()
          .map((tick, index) => {
            const tickBounds = tick.element().getBoundingClientRect();
            const expected = bounds.left + bounds.width * (mirrored ? 1 - index / 2 : index / 2);
            return Math.abs(tickBounds.left + tickBounds.width / 2 - expected);
          }),
      );
    };

    for (const [dir, mirrored, hasHistogram] of [
      ["ltr", false, false],
      ["rtl", false, false],
      ["rtl", true, false],
      ["ltr", true, false],
      ["ltr", true, true],
      ["rtl", true, true],
    ] as const) {
      el.dir = dir;
      el.mirrored = mirrored;
      el.hasHistogram = hasHistogram;
      await expect.poll(largestTickOffset).toBeLessThan(0.02);
    }
  });

  it("allows omitting neighboring tick labels without changing default formatting", async () => {
    await mount(
      <calcite-slider
        labelFormatter={(value, type) =>
          type === "tick" && (value === 25 || value === 75) ? "" : undefined
        }
        labelHandles
        labelTicks
        ticks={25}
        value={50}
      />,
    );

    const labels = page.getBySelector(`.${CSS.tickLabel}`);
    await expect.element(labels.nth(0)).toHaveTextContent("0");
    await expect.element(labels.nth(1)).toBeEmptyDOMElement();
    await expect.element(labels.nth(2)).toHaveTextContent("50");
    await expect.element(labels.nth(3)).toBeEmptyDOMElement();
    await expect.element(labels.nth(4)).toHaveTextContent("100");
    await expect.element(page.getBySelector(`.${CSS.handleLabelValue}`)).toHaveTextContent("50");
  });
});

describe("handle label layout", () => {
  const visibleLabel = `.${CSS.handleLabel}`;

  it.each([
    ["ltr", false, "s"],
    ["rtl", false, "m"],
    ["ltr", true, "l"],
    ["rtl", true, "m"],
  ] as const)(
    "joins and separates unequal labels at the center and edges (dir=%s, mirrored=%s, scale=%s)",
    async (dir, mirrored, scale) => {
      const { el, reRender } = await mount<Slider>(
        <calcite-slider
          dir={dir}
          labelFormatter={(value, type) =>
            type === "min" ? `Low ${value}` : `Upper value ${value}`
          }
          labelHandles
          mirrored={mirrored}
          scale={scale}
          style={{ inlineSize: "400px" }}
          value={[20, 80]}
        />,
      );
      const labels = page.getBySelector(visibleLabel);
      const left = labels.nth(mirrored ? 1 : 0);
      const right = labels.nth(mirrored ? 0 : 1);
      await expect.element(left).not.toHaveClass(CSS.hyphen);

      for (const value of [
        [49, 50],
        [0, 0],
        [100, 100],
      ] as const) {
        el.value = [...value];
        await reRender();
        await expect.element(left).toHaveClass(CSS.hyphen);
        await expect
          .poll(() =>
            Math.abs(
              left.element().getBoundingClientRect().right -
                right.element().getBoundingClientRect().left,
            ),
          )
          .toBeLessThan(0.05);
        await expect
          .poll(() => left.element().getBoundingClientRect().left - el.getBoundingClientRect().left)
          .toBeGreaterThanOrEqual(-0.02);
        await expect
          .poll(
            () => right.element().getBoundingClientRect().right - el.getBoundingClientRect().right,
          )
          .toBeLessThanOrEqual(0.02);
      }

      el.value = [20, 80];
      await reRender();
      await expect.element(left).not.toHaveClass(CSS.hyphen);
      await expect.element(right).not.toHaveClass(CSS.hyphen);
      await expect.element(left).toHaveStyle({ transform: "translateX(0px)" });
      await expect.element(right).toHaveStyle({ transform: "translateX(0px)" });
    },
  );

  it("joins labels only when there is less than one font-size of space between them", async () => {
    const { el, reRender } = await mount<Slider>(
      <calcite-slider
        labelFormatter={() => "Label"}
        labelHandles
        style={{ inlineSize: "400px" }}
        value={[20, 80]}
      />,
    );
    const left = page.getBySelector(visibleLabel).nth(0);
    const labelWidth = left.element().getBoundingClientRect().width;
    const fontSize = Number.parseInt(getComputedStyle(left.element()).fontSize, 10);
    const trackWidth = page.getBySelector(`.${CSS.track}`).element().getBoundingClientRect().width;
    const joined = expect.stringContaining(CSS.hyphen);
    const separated = expect.not.stringContaining(CSS.hyphen);

    for (const extraSpace of [1, -1, 1]) {
      el.value = [40, 40 + ((labelWidth + fontSize + extraSpace) / trackWidth) * 100];
      await reRender();
      await expect.element(left).toHaveAttribute("class", extraSpace < 0 ? joined : separated);
    }
  });

  it.each([
    [true, false, false],
    [false, true, true],
    [true, true, true],
  ] as const)(
    "preserves joining for precise=%s and histogram=%s",
    async (precise, histogram, joined) => {
      await mount(
        <calcite-slider
          histogram={
            histogram
              ? [
                  [0, 0],
                  [50, 1],
                  [100, 0],
                ]
              : undefined
          }
          labelHandles
          precise={precise}
          value={[50, 50]}
        />,
      );
      const left = page.getBySelector(visibleLabel).nth(0);
      const joinedClasses = expect.stringContaining(CSS.hyphen);
      const separatedClasses = expect.not.stringContaining(CSS.hyphen);
      await expect
        .element(left)
        .toHaveAttribute("class", joined ? joinedClasses : separatedClasses);
    },
  );

  it("keeps the left label anchored when the joined labels cannot fit within the host", async () => {
    const { el } = await mount(
      <calcite-slider
        labelFormatter={(value) => `Long formatted value ${value}`}
        labelHandles
        style={{ inlineSize: "80px" }}
        value={[50, 50]}
      />,
    );
    const labels = page.getBySelector(visibleLabel);
    await expect.element(labels.nth(0)).toHaveClass(CSS.hyphen);
    await expect
      .poll(() =>
        Math.abs(
          labels.nth(0).element().getBoundingClientRect().left - el.getBoundingClientRect().left,
        ),
      )
      .toBeLessThan(0.02);
    await expect
      .poll(
        () =>
          labels.nth(1).element().getBoundingClientRect().right - el.getBoundingClientRect().right,
      )
      .toBeGreaterThan(0);
  });
});

describe("overlapping tick labels", () => {
  function visibleValues(): number[] {
    return page
      .getBySelector(`.${CSS.tickLabelVisible}`)
      .all()
      .map((label) => Number(label.element().getAttribute("data-tick")));
  }

  function textBounds(element: Element): DOMRect {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  }

  function expectNoOverlappingText(): void {
    const bounds = page
      .getBySelector(`.${CSS.tickLabelVisible}`)
      .all()
      .map((label) => textBounds(label.element()))
      .sort((first, second) => first.left - second.left);

    for (let index = 1; index < bounds.length; index++) {
      expect(bounds[index].left).toBeGreaterThan(bounds[index - 1].right);
    }
  }

  it.each([
    ["ltr", false],
    ["rtl", false],
    ["ltr", true],
    ["rtl", true],
  ] as const)("prioritizes long endpoint labels (dir=%s, mirrored=%s)", async (dir, mirrored) => {
    await mount(
      <calcite-slider
        dir={dir}
        labelFormatter={(value, type, defaultFormatter) =>
          type === "tick" && (value === 0 || value === 100)
            ? `Selectable value ${value}`
            : defaultFormatter(value)
        }
        labelTicks
        mirrored={mirrored}
        style={{ inlineSize: "320px" }}
        ticks={10}
        value={50}
      />,
    );

    const minLabel = page.getBySelector(`.${CSS.tickMin}`);
    const maxLabel = page.getBySelector(`.${CSS.tickMax}`);
    await expect.element(minLabel).toBeVisible();
    await expect.element(maxLabel).toBeVisible();
    expect(visibleValues().length).toBeLessThan(11);
    expectNoOverlappingText();

    const suppressed = page
      .getBySelector(`.${CSS.tickLabel}:not(.${CSS.tickLabelVisible})`)
      .first();
    await expect.element(suppressed).not.toBeVisible();
    expect(textBounds(suppressed.element()).width).toBeGreaterThan(0);
  });

  it("keeps min when the endpoint labels themselves overlap", async () => {
    await mount(
      <calcite-slider
        labelFormatter={(value) => `Long endpoint label ${value}`}
        labelTicks
        style={{ inlineSize: "100px" }}
        ticks={100}
      />,
    );

    await expect.element(page.getBySelector(`.${CSS.tickMin}`)).toBeVisible();
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).not.toBeVisible();
    expect(visibleValues()).toEqual([0]);
  });

  it("restores labels when more space becomes available, including after reconnecting", async () => {
    const { el, container } = await mount(
      <calcite-slider labelTicks style={{ inlineSize: "600px" }} ticks={10} value={50} />,
    );

    await expect.poll(() => visibleValues().length).toBe(11);
    el.remove();
    container.append(el);
    el.style.inlineSize = "90px";

    await expect.poll(() => visibleValues().length).toBeLessThan(11);
    expect(visibleValues()).toContain(0);
    expect(visibleValues()).toContain(100);
    expectNoOverlappingText();

    el.style.inlineSize = "600px";
    await expect.poll(() => visibleValues().length).toBe(11);
    expectNoOverlappingText();
  });

  it("recovers after starting in a hidden container", async () => {
    const { el } = await mount(
      <calcite-slider hidden labelTicks style={{ inlineSize: "90px" }} ticks={10} />,
    );

    el.hidden = false;
    await expect.element(page.getBySelector(`.${CSS.tickMin}`)).toBeVisible();
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toBeVisible();
    expectNoOverlappingText();
  });

  it("remeasures changed formatter text and preserves explicit omissions", async () => {
    let longLabels = false;
    const formatter: Slider["labelFormatter"] = (value, _type, defaultFormatter) =>
      longLabels ? (value === 50 ? "" : `Long tick label ${value}`) : defaultFormatter(value);
    const { el } = await mount<Slider>(
      <calcite-slider
        labelFormatter={formatter}
        labelTicks
        style={{ inlineSize: "320px" }}
        ticks={10}
        value={50}
      />,
    );
    await expect.poll(() => visibleValues().length).toBe(11);

    longLabels = true;
    el.value = 60;

    await expect.poll(() => visibleValues().length).toBeLessThan(11);
    await expect.element(page.getBySelector(`.${CSS.tickMin}`)).toBeVisible();
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toBeVisible();
    expect(visibleValues()).not.toContain(50);
    expectNoOverlappingText();

    el.labelFormatter = undefined;
    await expect.poll(() => visibleValues().length).toBe(11);
  });

  it("remeasures after scale and locale changes", async () => {
    const { el } = await mount<Slider>(
      <calcite-slider
        labelTicks
        max={10000}
        min={1000}
        scale="s"
        style={{ inlineSize: "320px" }}
        ticks={1000}
      />,
    );
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toBeVisible();
    const measurements = vi.spyOn(Range.prototype, "getBoundingClientRect");

    el.scale = "l";
    await expect.poll(() => measurements.mock.calls.length).toBeGreaterThan(0);
    expectNoOverlappingText();
    measurements.mockClear();

    el.numberingSystem = "arab";
    await expect.poll(() => measurements.mock.calls.length).toBeGreaterThan(0);
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toHaveTextContent("١٠٠٠٠");
    expectNoOverlappingText();

    el.min = 2000;
    el.max = 11000;
    await expect.element(page.getBySelector(`.${CSS.tickMin}`)).toHaveTextContent("٢٠٠٠");
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toHaveTextContent("١١٠٠٠");
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toBeVisible();
    expectNoOverlappingText();
  });

  it("keeps tick labels hidden behind handles when variants and values change", async () => {
    const { el } = await mount<Slider>(
      <calcite-slider
        labelHandles
        labelTicks
        precise
        style={{ inlineSize: "400px" }}
        ticks={10}
        value={[0, 75]}
      />,
    );
    const minLabel = page.getBySelector(`.${CSS.tickMin}`);
    const maxLabel = page.getBySelector(`.${CSS.tickMax}`);
    await expect.element(minLabel).not.toBeVisible();
    await expect.element(maxLabel).toBeVisible();
    await expect.element(minLabel).toHaveStyle({ opacity: "0" });

    el.value = [25, 75];
    await expect.element(minLabel).toBeVisible();
    expect(visibleValues()).toEqual([0, 100]);

    el.precise = false;
    await expect.poll(() => visibleValues().length).toBeGreaterThan(2);
    expectNoOverlappingText();
  });

  it.each(["precise range", "labeled histogram"] as const)(
    "refreshes tick label coverage when a %s shrinks and expands",
    async (variant) => {
      const { el } = await mount<Slider>(
        <calcite-slider
          histogram={
            variant === "labeled histogram"
              ? [
                  [0, 0],
                  [50, 1],
                  [100, 0],
                ]
              : undefined
          }
          labelHandles
          labelTicks
          precise={variant === "precise range"}
          style={{ inlineSize: "600px" }}
          ticks={10}
          value={[5, 95]}
        />,
      );
      const minLabel = page.getBySelector(`.${CSS.tickMin}`);
      await expect.element(minLabel).toBeVisible();
      await expect.element(minLabel).toHaveStyle({ opacity: "1" });

      el.style.inlineSize = "80px";
      await expect.element(minLabel).toHaveStyle({ opacity: "0" });
      await expect.element(minLabel).not.toBeVisible();

      el.style.inlineSize = "600px";
      await expect.element(minLabel).toHaveStyle({ opacity: "1" });
      await expect.element(minLabel).toBeVisible();
    },
  );

  it("restores tick labels when labeling is re-enabled", async () => {
    const { el } = await mount<Slider>(
      <calcite-slider labelTicks style={{ inlineSize: "600px" }} ticks={10} />,
    );
    await expect.poll(() => visibleValues().length).toBe(11);

    el.labelTicks = false;
    await expect.element(page.getBySelector(`.${CSS.tickLabel}`)).not.toBeInTheDocument();

    el.ticks = 25;
    el.labelTicks = true;
    await expect.poll(visibleValues).toEqual([0, 25, 50, 75, 100]);
    expectNoOverlappingText();
  });

  it("does not remeasure ticks while dragging labeled range handles and coalesces resizing", async () => {
    const { el } = await mount<Slider>(
      <calcite-slider
        labelHandles
        labelTicks
        max={250}
        style={{ inlineSize: "800px" }}
        ticks={1}
        value={[125, 200]}
      />,
    );
    await expect.element(page.getBySelector(`.${CSS.tickMax}`)).toBeVisible();
    await document.fonts.ready;
    await afterNextFrame();
    const measurements = vi.fn();
    const getTextBounds = Range.prototype.getBoundingClientRect;
    vi.spyOn(Range.prototype, "getBoundingClientRect").mockImplementation(function (this: Range) {
      const container = this.commonAncestorContainer;
      if (container instanceof Element && container.classList.contains(CSS.tickLabel)) {
        measurements();
      }
      return getTextBounds.call(this);
    });
    const track = page.getBySelector(`.${CSS.track}`).element().getBoundingClientRect();

    await commands.mouseMove(track.left + track.width / 2, track.top);
    await commands.mouseDown();
    await commands.mouseMove(track.left + track.width * 0.6, track.top);
    await commands.mouseMove(track.left + track.width * 0.7, track.top);
    await commands.mouseUp();
    await afterNextFrame();

    await expect.poll(() => el.minValue).toBeGreaterThan(125);
    expect(measurements).not.toHaveBeenCalled();

    el.style.inlineSize = "700px";
    el.style.inlineSize = "600px";
    el.style.inlineSize = "500px";
    await expect.poll(() => measurements.mock.calls.length).toBe(251);
    await afterNextFrame();
    expect(measurements).toHaveBeenCalledTimes(251);
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-slider"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-slider"));
});

describe("is form-associated", () => {
  describe("single value", () => {
    formAssociated(() => mount("calcite-slider"), { testValue: 5 });
  });

  describe("range", () => {
    formAssociated(() => mount("calcite-slider"), { testValue: [5, 10] });
  });
});

describe("interactions", () => {
  function assertSliderValues(el: Slider["el"]) {
    expect(el.value).toEqual([el.minValue, el.maxValue]);
  }

  describe("slider taking the precision of the provided step", () => {
    it("step floating point precision", async () => {
      const { el } = await mount<Slider>(
        <calcite-slider label-handles max={10} min={0.1} snap step={0.1} value={1.4} />,
      );
      const thumb = page.getByRole("slider");

      expect(el.value.toString()).toBe("1.4");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "1.4");

      await thumb.click();
      await userEvent.keyboard("{ArrowRight}");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "1.5");
      expect(el.value).toBe(1.5);
      await userEvent.keyboard("{ArrowLeft}");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "1.4");
      expect(el.value).toBe(1.4);
    });

    it.each([
      { min: 0.1, step: 0.1, value: 1.45, expected: 1.4 },
      { min: 0, step: 0.01, value: 0.049999999999999996, expected: 0.04 },
      { min: -0.1, step: 0.01, value: -0.05000000000000001, expected: -0.06 },
      { min: 0.1, step: 0.1, value: -1, expected: 0.1 },
    ])(
      "floors fractional values between snap steps ($value)",
      async ({ min, step, value, expected }) => {
        const { el } = await mount<Slider>(
          <calcite-slider label-handles max={10} min={min} snap step={step} value={value} />,
        );

        expect(el.value).toBe(expected);
        await expect
          .element(page.getByRole("slider"))
          .toHaveAttribute("aria-valuenow", `${expected}`);
      },
    );

    it("takes the precision of the decimal step when controlled through keyboard", async () => {
      await mount(<calcite-slider max={100} min={0} step={1.12} value={30} />);
      const thumb = page.getByRole("slider");

      await userEvent.click(thumb);
      await userEvent.keyboard("{ArrowRight}");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "31.12");
      await userEvent.keyboard("{ArrowLeft}");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "30");
      await userEvent.keyboard("{ArrowUp}");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "31.12");
      await userEvent.keyboard("{ArrowDown}");
      await expect.element(thumb).toHaveAttribute("aria-valuenow", "30");
    });

    it("takes the precision of the decimal step when clicking and dragging the track", async () => {
      const { el } = await mount<Slider>(<calcite-slider snap step={1.12} />);
      const track = page.getBySelector(`.${CSS.track}`);
      const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
      const targetValue = 5;
      const targetX = trackX + ((targetValue - el.min) / (el.max - el.min)) * trackWidth;

      await commands.mouseMove(trackX, trackY);
      await commands.mouseDown();
      await commands.mouseMove(targetX, trackY);
      await commands.mouseUp();

      await expect.element(el).toHaveValue(4.48);
    });
  });

  async function clickTrackAtValue(
    el: Slider["el"],
    value: number,
    trackX: number,
    trackY: number,
    trackWidth: number,
  ): Promise<void> {
    const x = trackX + ((value - el.min) / (el.max - el.min)) * trackWidth;

    await commands.mouseMove(x, trackY);
    await commands.mouseDown();
    await commands.mouseUp();
  }

  describe("thumb focus", () => {
    describe("for single value", () => {
      it("focuses the single-value thumb when clicked near", async () => {
        const { el } = await mount<Slider>(
          <calcite-slider max={100} min={0} snap ticks={10} value={50} />,
        );
        const thumb = page.getByRole("slider");
        const track = page.getBySelector(`.${CSS.track}`);
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();

        await clickTrackAtValue(el, 50, trackX, trackY, trackWidth);
        await expect.element(thumb).toHaveFocus();
        await expect.element(el).toHaveValue(50);

        await clickTrackAtValue(el, 40, trackX, trackY, trackWidth);
        await expect.element(thumb).toHaveFocus();
        await expect.element(el).toHaveValue(40);

        await clickTrackAtValue(el, 60, trackX, trackY, trackWidth);
        await expect.element(thumb).toHaveFocus();
        await expect.element(el).toHaveValue(60);
      });
    });

    describe("in range", () => {
      it("focuses the min thumb when clicking closer to minValue", async () => {
        const { el } = await mount<Slider>(
          <calcite-slider max={100} max-value="100" min={0} min-value="0" ticks={10} />,
        );
        const [minThumb] = page.getByRole("slider").all();
        const track = page.getBySelector(`.${CSS.track}`);
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();

        await clickTrackAtValue(el, 30, trackX, trackY, trackWidth);

        await expect.element(minThumb).toHaveFocus();
        await expect.element(el).toHaveProperty("minValue", 0);
        await expect.element(el).toHaveProperty("maxValue", 100);
      });

      it("focuses the max thumb when clicking closer to maxValue", async () => {
        const { el } = await mount<Slider>(
          <calcite-slider max={100} max-value="100" min={0} min-value="0" ticks={10} />,
        );
        const [, maxThumb] = page.getByRole("slider").all();
        const track = page.getBySelector(`.${CSS.track}`);
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();

        await clickTrackAtValue(el, 60, trackX, trackY, trackWidth);

        await expect.element(maxThumb).toHaveFocus();
        await expect.element(el).toHaveProperty("minValue", 0);
        await expect.element(el).toHaveProperty("maxValue", 100);
      });

      it("focuses the max thumb when clicking in the middle of the track", async () => {
        const { el } = await mount<Slider>(
          <calcite-slider max={100} max-value="100" min={0} min-value="0" ticks={10} />,
        );
        const [, maxThumb] = page.getByRole("slider").all();
        const track = page.getBySelector(`.${CSS.track}`);
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();

        await clickTrackAtValue(el, 50, trackX, trackY, trackWidth);

        await expect.element(maxThumb).toHaveFocus();
        await expect.element(el).toHaveProperty("minValue", 0);
        await expect.element(el).toHaveProperty("maxValue", 100);
      });
    });
  });

  describe("mouse interaction", () => {
    describe("single handle", () => {
      it("clicking the track changes value on mousedown, emits on mouseup", async () => {
        const inputEvent = vi.fn();
        const changeEvent = vi.fn();
        const { el } = await mount<Slider>(
          <calcite-slider
            oncalciteSliderChange={changeEvent}
            oncalciteSliderInput={inputEvent}
            snap
          />,
        );
        const track = page.getBySelector(`.${CSS.track}`);
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await expect.element(el).toHaveValue(0);

        await commands.mouseMove(trackX + pixelsPerValue * 50, trackY);
        await commands.mouseDown();

        await expect.element(el).toHaveValue(50);
        expect(inputEvent).toHaveBeenCalledTimes(1);
        expect(changeEvent).not.toHaveBeenCalled();

        await commands.mouseUp();

        expect(inputEvent).toHaveBeenCalledTimes(1);
        expect(changeEvent).toHaveBeenCalledTimes(1);
      });

      it("clicking and dragging the track changes and emits the value", async () => {
        const inputEvent = vi.fn();
        const changeEvent = vi.fn();
        const { el } = await mount<Slider>(
          <calcite-slider
            oncalciteSliderChange={changeEvent}
            oncalciteSliderInput={inputEvent}
            snap
          />,
        );
        const track = page.getBySelector(`.${CSS.track}`);
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await expect.element(el).toHaveValue(0);

        await commands.mouseMove(trackX, trackY);
        await commands.mouseDown();
        await commands.mouseMove(trackX + pixelsPerValue * 1, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 2, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 3, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 4, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 5, trackY);

        await expect.element(el).toHaveValue(5);
        expect(inputEvent).toHaveBeenCalledTimes(5);
        expect(changeEvent).not.toHaveBeenCalled();

        await commands.mouseUp();

        expect(inputEvent).toHaveBeenCalledTimes(5);
        expect(changeEvent).toHaveBeenCalledTimes(1);
      });
    });

    describe("range", () => {
      it("clicking the track to the left of the min handle changes value on mousedown", async () => {
        const inputHandler = vi.fn(() => assertSliderValues(el));
        const changeHandler = vi.fn(() => assertSliderValues(el));
        const { el } = await mount<Slider>(
          <calcite-slider
            max-value="75"
            min-value="50"
            oncalciteSliderChange={changeHandler}
            oncalciteSliderInput={inputHandler}
          />,
        );
        const track = page.getBySelector(".track");
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await commands.mouseMove(trackX + pixelsPerValue * 25, trackY);
        await commands.mouseDown();

        await expect.element(el).toHaveProperty("minValue", 25);
        await expect.element(el).toHaveProperty("maxValue", 75);
        expect(inputHandler).toHaveBeenCalledTimes(1);
        expect(changeHandler).toHaveBeenCalledTimes(0);

        await commands.mouseUp();

        expect(changeHandler).toHaveBeenCalledTimes(1);
      });

      it("clicking the track to the right of the max handle changes value on mousedown", async () => {
        const inputHandler = vi.fn(() => assertSliderValues(el));
        const changeHandler = vi.fn(() => assertSliderValues(el));
        const { el } = await mount<Slider>(
          <calcite-slider
            max-value="75"
            min-value="50"
            oncalciteSliderChange={changeHandler}
            oncalciteSliderInput={inputHandler}
          />,
        );
        const track = page.getBySelector(".track");
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await commands.mouseMove(trackX + pixelsPerValue * 85, trackY);
        await commands.mouseDown();

        await expect.element(el).toHaveProperty("minValue", 50);
        await expect.element(el).toHaveProperty("maxValue", 85);
        expect(inputHandler).toHaveBeenCalledTimes(1);
        expect(changeHandler).toHaveBeenCalledTimes(0);

        await commands.mouseUp();

        expect(changeHandler).toHaveBeenCalledTimes(1);
      });

      it("clicking and dragging the track to the right of the max handle changes value", async () => {
        const inputHandler = vi.fn(() => assertSliderValues(el));
        const changeHandler = vi.fn(() => assertSliderValues(el));
        const { el } = await mount<Slider>(
          <calcite-slider
            max-value="75"
            min-value="50"
            oncalciteSliderChange={changeHandler}
            oncalciteSliderInput={inputHandler}
          />,
        );
        const track = page.getBySelector(".track");
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await commands.mouseMove(pixelsPerValue * 85 + trackX, trackY);
        await commands.mouseDown();
        await commands.mouseMove(trackX + pixelsPerValue * 86, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 87, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 88, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 89, trackY);

        expect(inputHandler).toHaveBeenCalledTimes(5);
        expect(changeHandler).toHaveBeenCalledTimes(0);

        await commands.mouseUp();

        await expect.element(el).toHaveProperty("minValue", 50);
        await expect.element(el).toHaveProperty("maxValue", 89);
        expect(changeHandler).toHaveBeenCalledTimes(1);
      });

      it("clicking and dragging the track to the left of the min handle changes value", async () => {
        const inputHandler = vi.fn(() => assertSliderValues(el));
        const changeHandler = vi.fn(() => assertSliderValues(el));
        const { el } = await mount<Slider>(
          <calcite-slider
            max-value="75"
            min-value="50"
            oncalciteSliderChange={changeHandler}
            oncalciteSliderInput={inputHandler}
          />,
        );
        const track = page.getBySelector(".track");
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await commands.mouseMove(trackX + pixelsPerValue * 25, trackY);
        await commands.mouseDown();
        await commands.mouseMove(trackX + pixelsPerValue * 26, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 27, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 28, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 29, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 30, trackY);

        expect(inputHandler).toHaveBeenCalledTimes(6);
        expect(changeHandler).toHaveBeenCalledTimes(0);

        await commands.mouseUp();

        await expect.element(el).toHaveProperty("minValue", 30);
        await expect.element(el).toHaveProperty("maxValue", 75);
        expect(changeHandler).toHaveBeenCalledTimes(1);
      });

      it("clicking between handles and dragging changes value", async () => {
        const inputHandler = vi.fn(() => assertSliderValues(el));
        const changeHandler = vi.fn(() => assertSliderValues(el));
        const { el } = await mount<Slider>(
          <calcite-slider
            max-value="50"
            min-value="0"
            oncalciteSliderChange={changeHandler}
            oncalciteSliderInput={inputHandler}
            snap
          />,
        );
        const track = page.getBySelector(".track");
        const { x: trackX, y: trackY, width: trackWidth } = track.element().getBoundingClientRect();
        const pixelsPerValue = trackWidth / (el.max - el.min);

        await commands.mouseMove(trackX + pixelsPerValue * 25, trackY);
        await commands.mouseDown();
        await commands.mouseMove(trackX + pixelsPerValue * 26, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 27, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 28, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 29, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 30, trackY);
        await commands.mouseMove(trackX + pixelsPerValue * 31, trackY);

        expect(inputHandler).toHaveBeenCalledTimes(6);
        expect(changeHandler).toHaveBeenCalledTimes(0);

        await commands.mouseUp();

        await expect.element(el).toHaveProperty("minValue", 5);
        await expect.element(el).toHaveProperty("maxValue", 55);
        expect(changeHandler).toHaveBeenCalledTimes(1);
      });
    });

    it("does not allow text selection when slider is used", async () => {
      await mount(
        <calcite-slider
          label-handles
          label-ticks
          max={100}
          max-label="100"
          min={0}
          step={1}
          ticks={10}
          value={50}
        />,
      );
      const thumb = page.getBySelector(`.${CSS.thumb}`);
      const thumbRect = thumb.element().getBoundingClientRect();

      await commands.mouseMove(thumbRect.x, thumbRect.y);
      await commands.mouseDown();
      await commands.mouseMove(thumbRect.x + 500, thumbRect.y + 200);
      await commands.mouseUp();

      expect(window.getSelection()).toHaveProperty("type", "None");
    });
  });

  describe("keyboard interaction", () => {
    it.each([
      { key: "ArrowRight", value: 24 },
      { key: "ArrowLeft", value: 22 },
      { key: "ArrowUp", value: 24 },
      { key: "ArrowDown", value: 22 },
      { key: "Home", value: 0 },
      { key: "End", value: 100 },
      { key: "PageUp", value: 33 },
      { key: "PageDown", value: 13 },
    ])("emits input before change with the updated value on $key", async ({ key, value }) => {
      const events: [string, Slider["value"]][] = [];
      const eventSpy = vi.fn((event: Event) => events.push([event.type, el.value]));
      const { el } = await mount<Slider>(
        <calcite-slider
          oncalciteSliderChange={eventSpy}
          oncalciteSliderInput={eventSpy}
          pageStep={10}
          ticks={10}
          value={23}
        />,
      );

      expect(eventSpy).not.toHaveBeenCalled();

      await userEvent.tab();
      await userEvent.keyboard(`{${key}}`);

      await expect.element(el).toHaveProperty("value", value);
      expect(events).toEqual([
        ["calciteSliderInput", value],
        ["calciteSliderChange", value],
      ]);
    });

    it.each(["value", "minValue/maxValue"])(
      "emits input before change for each repeated arrow key on both range thumbs (%s)",
      async (valueProperty) => {
        const events: [string, Slider["value"]][] = [];
        const eventSpy = vi.fn((event: Event) => {
          assertSliderValues(el);
          events.push([event.type, el.value]);
        });
        const { el } = await mount<Slider>(
          valueProperty === "value" ? (
            <calcite-slider
              oncalciteSliderChange={eventSpy}
              oncalciteSliderInput={eventSpy}
              value={[50, 75]}
            />
          ) : (
            <calcite-slider
              maxValue={75}
              minValue={50}
              oncalciteSliderChange={eventSpy}
              oncalciteSliderInput={eventSpy}
            />
          ),
        );

        await userEvent.tab();
        await userEvent.keyboard("{ArrowLeft>3}");

        await expect.element(el).toHaveProperty("value", [47, 75]);
        expect(eventSpy).toHaveBeenCalledTimes(6);

        await userEvent.tab();
        await userEvent.keyboard("{ArrowRight>3}");

        await expect.element(el).toHaveProperty("value", [47, 78]);
        expect(events).toEqual(
          [
            [49, 75],
            [48, 75],
            [47, 75],
            [47, 76],
            [47, 77],
            [47, 78],
          ].flatMap((value) => [
            ["calciteSliderInput", value],
            ["calciteSliderChange", value],
          ]),
        );
      },
    );

    it("does not emit input or change when an arrow key cannot change the value", async () => {
      const eventSpy = vi.fn();
      const { el } = await mount<Slider>(
        <calcite-slider
          oncalciteSliderChange={eventSpy}
          oncalciteSliderInput={eventSpy}
          value={100}
        />,
      );

      await userEvent.tab();
      await userEvent.keyboard("{ArrowRight}");

      await expect.element(el).toHaveProperty("value", 100);
      expect(eventSpy).not.toHaveBeenCalled();
    });
  });
});

describe("resetting value", () => {
  it("single value", async () => {
    const { el } = await mount("calcite-slider");
    const initialValue = el.value;

    // @ts-expect-error -- assigning unsupported type; will be fixed by https://github.com/Esri/calcite-design-system/issues/14582
    el.value = undefined;
    await expect.element(el).toHaveProperty("value", initialValue);

    el.value = 0;
    // @ts-expect-error -- assigning unsupported type; will be fixed by https://github.com/Esri/calcite-design-system/issues/14582
    el.value = null;
    await expect.element(el).toHaveProperty("value", initialValue);
  });

  it("range", async () => {
    const { el } = await mount<Slider>(<calcite-slider maxValue={100} minValue={0} />);
    const initialValue = el.value;

    // @ts-expect-error -- assigning unsupported type; will be fixed by https://github.com/Esri/calcite-design-system/issues/14582
    el.value = undefined;
    await expect.element(el).toHaveProperty("value", initialValue);

    el.value = [20, 80];
    // @ts-expect-error -- assigning unsupported type; will be fixed by https://github.com/Esri/calcite-design-system/issues/14582
    el.value = null;
    await expect.element(el).toHaveProperty("value", initialValue);
  });
});

describe("number locale support", () => {
  const expectedNotSeparatedValueArray = {
    en: ["2500", "500000.5", "1000", "1000000.5"],
    fr: ["2500", "500000,5", "1000", "1000000,5"],
  };

  const formattedValuesPerLanguageObject = {
    "de-CH": ["2'500", "500'000.5", "1'000", "1'000'000.5"],
    en: ["2,500", "500,000.5", "1,000", "1,000,000.5"],
    es: ["2.500", "500.000,5", "1.000", "1.000.000,5"],
    fr: ["2 500", "500 000,5", "1 000", "1 000 000,5"],
    hi: ["2,500", "5,00,000.5", "1,000", "10,00,000.5"],
  };

  function renderSlider(): JsxNode {
    return (
      <calcite-slider
        group-separator
        label-handles
        label-ticks
        lang="en"
        max={1000000.5}
        max-value="500000.50"
        min={1000}
        min-value="2500"
        step={1000}
        ticks={1000}
      />
    );
  }

  async function getValueDisplayElements(): Promise<{
    labelMinVal: Locator;
    labelVal: Locator;
    tickMin: Locator;
    tickMax: Locator;
  }> {
    const labelMinVal = page.getBySelector(`calcite-slider .${CSS.handleLabelMinValue}`).first();
    const labelVal = page.getBySelector(`calcite-slider .${CSS.handleLabelValue}`).first();

    const tickMin = page.getBySelector(`calcite-slider .${CSS.tickMin}`).first();
    const tickMax = page.getBySelector(`calcite-slider .${CSS.tickMax}`).first();

    return {
      labelMinVal,
      labelVal,
      tickMin,
      tickMax,
    };
  }

  it("does not render separated when groupSeparator prop is false", async () => {
    const { el } = await mount<Slider>(renderSlider);
    el.groupSeparator = false;
    const valueDisplayEls = await getValueDisplayElements();

    await expect.element(el).toHaveProperty("groupSeparator", false);

    await expect
      .element(valueDisplayEls.labelMinVal)
      .toHaveTextContent(expectedNotSeparatedValueArray.en[0]);
    await expect
      .element(valueDisplayEls.labelVal)
      .toHaveTextContent(expectedNotSeparatedValueArray.en[1]);
    await expect
      .element(valueDisplayEls.tickMin)
      .toHaveTextContent(expectedNotSeparatedValueArray.en[2]);
    await expect
      .element(valueDisplayEls.tickMax)
      .toHaveTextContent(expectedNotSeparatedValueArray.en[3]);

    el.lang = "fr";

    await expect
      .element(valueDisplayEls.labelMinVal)
      .toHaveTextContent(expectedNotSeparatedValueArray.fr[0]);
    await expect
      .element(valueDisplayEls.labelVal)
      .toHaveTextContent(expectedNotSeparatedValueArray.fr[1]);
    await expect
      .element(valueDisplayEls.tickMin)
      .toHaveTextContent(expectedNotSeparatedValueArray.fr[2]);
    await expect
      .element(valueDisplayEls.tickMax)
      .toHaveTextContent(expectedNotSeparatedValueArray.fr[3]);
  });

  it("displays group separator for multiple locales", async () => {
    const { el, reRender } = await mount<Slider>(renderSlider);
    const valueDisplayEls = await getValueDisplayElements();

    for (const [lang, formattedValues] of Object.entries(formattedValuesPerLanguageObject)) {
      el.lang = lang;
      await reRender();

      await expect.element(valueDisplayEls.labelMinVal).toHaveTextContent(formattedValues[0]);
      await expect.element(valueDisplayEls.labelVal).toHaveTextContent(formattedValues[1]);
      await expect.element(valueDisplayEls.tickMin).toHaveTextContent(formattedValues[2]);
      await expect.element(valueDisplayEls.tickMax).toHaveTextContent(formattedValues[3]);
    }
  });

  it("preserves negative sign placement in RTL handle and tick labels with the default locale", async () => {
    await mount<Slider>(
      <calcite-slider
        dir="rtl"
        label-handles
        label-ticks
        max={10}
        maxValue={-5}
        min={-10}
        minValue={-10}
        numberingSystem="arab"
        ticks={5}
      />,
    );

    const handleLabels = page.getBySelector(`calcite-slider .${CSS.handleLabel}`);
    const tickLabels = page.getBySelector(`calcite-slider .${CSS.tickLabel}`);

    await expect.element(handleLabels.nth(0)).toHaveTextContent("\u061C-١٠");
    await expect.element(handleLabels.nth(1)).toHaveTextContent("\u061C-٥");
    await expect.element(tickLabels.nth(0)).toHaveTextContent("\u061C-١٠");
    await expect.element(tickLabels.nth(1)).toHaveTextContent("\u061C-٥");
  });

  it("preserves negative sign placement in RTL handle and tick labels with Latin digits", async () => {
    await mount<Slider>(
      <calcite-slider
        dir="rtl"
        label-handles
        label-ticks
        max={10}
        maxValue={-5}
        min={-10}
        minValue={-10}
        numberingSystem="latn"
        ticks={5}
      />,
    );

    const handleLabels = page.getBySelector(`calcite-slider .${CSS.handleLabel}`);
    const tickLabels = page.getBySelector(`calcite-slider .${CSS.tickLabel}`);

    await expect.element(handleLabels.nth(0)).toHaveTextContent("\u200E-10");
    await expect.element(handleLabels.nth(1)).toHaveTextContent("\u200E-5");
    await expect.element(tickLabels.nth(0)).toHaveTextContent("\u200E-10");
    await expect.element(tickLabels.nth(1)).toHaveTextContent("\u200E-5");
  });
});

describe("themed", () => {
  describe("default", () => {
    themed(() => mount(<calcite-slider value={30} />), {
      "--calcite-slider-track-color": {
        shadowSelector: `.${CSS.track}`,
        targetProp: "backgroundColor",
      },
      "--calcite-slider-track-fill-color": {
        shadowSelector: `.${CSS.trackRange}`,
        targetProp: "backgroundColor",
      },
      "--calcite-slider-handle-fill-color": {
        shadowSelector: `.${CSS.handle}`,
        targetProp: "backgroundColor",
      },
    });
  });

  describe("text color", () => {
    describe("should apply handle label", () => {
      themed(
        () => mount(<calcite-slider label-handles max-label="100" min-label="0" value={30} />),
        {
          "--calcite-slider-text-color": {
            shadowSelector: `.${CSS.handleLabel}`,
            targetProp: "color",
          },
        },
      );
    });
    describe("should apply tick labels", () => {
      themed(
        () =>
          mount(<calcite-slider label-ticks max-label="100" min-label="0" ticks={20} value={30} />),
        {
          "--calcite-slider-text-color": {
            shadowSelector: `.${CSS.tickLabel}`,
            targetProp: "color",
          },
        },
      );
    });
  });

  describe("handle extension", () => {
    describe("should apply handle extension", () => {
      themed(() => mount(<calcite-slider precise value={30} />), {
        "--calcite-slider-handle-extension-color": {
          shadowSelector: `.${CSS.handleExtension}`,
          targetProp: "backgroundColor",
        },
      });
    });
  });

  describe("ticks", () => {
    describe("should apply ticks", () => {
      themed(
        () =>
          mount(<calcite-slider label-ticks max-label="100" min-label="0" ticks={20} value={30} />),
        {
          "--calcite-slider-tick-color": {
            shadowSelector: `.${CSS.tick}:not(.${CSS.tickActive})`,
            targetProp: "backgroundColor",
          },
        },
      );
    });
    describe("should apply ticks border", () => {
      themed(
        () =>
          mount(<calcite-slider label-ticks max-label="100" min-label="0" ticks={20} value={30} />),
        {
          "--calcite-slider-tick-border-color": {
            shadowSelector: `.${CSS.tick}`,
            targetProp: "borderColor",
          },
        },
      );
    });
    describe("should apply ticks in selected range", () => {
      themed(
        () =>
          mount(<calcite-slider label-ticks max-label="100" min-label="0" ticks={20} value={30} />),
        {
          "--calcite-slider-tick-selected-color": {
            shadowSelector: `.${CSS.tickActive}`,
            targetProp: "backgroundColor",
          },
        },
      );
    });
  });

  describe("--calcite-slider-graph-color", () => {
    describe("should apply graph", () => {
      themed(
        () =>
          mount(
            <calcite-slider
              histogram={[
                [0, 0],
                [20, 12],
                [40, 35],
                [60, 65],
                [80, 25],
                [90, 10],
                [100, 0],
              ]}
              id="basicHistogram"
              label-handles
              max={100}
              min={0}
              scale="m"
              step={1}
              value={60}
            />,
          ),
        {
          "--calcite-slider-graph-color": {
            shadowSelector: `.${CSS.graph}`,
            targetProp: "color",
          },
        },
      );
    });
  });
});
