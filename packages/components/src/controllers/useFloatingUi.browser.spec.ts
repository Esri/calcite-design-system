import { beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { html } from "lit";
import { createRef, ref } from "lit/directives/ref.js";
import { LitElement } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { DEBOUNCE } from "../utils/resources";
import { logger } from "../utils/logger";
import {
  defaultOffsetDistance,
  getEffectivePlacement,
  getMiddleware,
  type FlipPlacement,
  type LogicalPlacement,
  type OverlayPositioning,
  type ReferenceElement,
  placementDataAttribute,
  useFloatingUi,
} from "./useFloatingUi";
import type { Dir } from "../components/types";

let initialFlipPlacements: FlipPlacement[] | undefined;
let flipPlacementsAfterConnect: FlipPlacement[] | undefined;

class TestFloatingUi extends LitElement {
  arrowRef = createRef<SVGSVGElement>();

  direction: Dir = "ltr";

  floatingEl?: HTMLElement;

  flipPlacements = initialFlipPlacements;

  open = false;

  overlayPositioning: OverlayPositioning = "absolute";

  placement: LogicalPlacement = "top";

  referenceEl?: ReferenceElement;

  showArrow = false;

  floatingUi = useFloatingUi<this>({
    arrowEl: this.arrowRef,
    type: "menu",
  })(this);

  override connectedCallback(): void {
    super.connectedCallback();

    if (flipPlacementsAfterConnect) {
      const previousFlipPlacements = this.flipPlacements;
      this.flipPlacements = flipPlacementsAfterConnect;
      this.requestUpdate("flipPlacements", previousFlipPlacements);
    }
  }

  async reposition(delayed = false): Promise<void> {
    return this.floatingUi.reposition(delayed);
  }

  override render() {
    return this.showArrow ? html`<svg ${ref(this.arrowRef)}></svg>` : null;
  }
}

beforeEach(() => {
  flipPlacementsAfterConnect = undefined;
  initialFlipPlacements = undefined;
});

async function mountFloatingUi(direction: Dir = "ltr"): Promise<{
  component: TestFloatingUi;
  container: HTMLElement;
  el: TestFloatingUi["el"];
  floatingEl: HTMLElement;
  referenceEl: HTMLElement;
}> {
  const { component, container, el } = await mount(TestFloatingUi);
  const referenceEl = document.createElement("button");
  const floatingEl = document.createElement("div");

  referenceEl.style.position = "absolute";
  referenceEl.style.inset = "100px auto auto 100px";
  floatingEl.style.inlineSize = "20px";
  floatingEl.style.blockSize = "20px";
  container.append(referenceEl, floatingEl);
  onTestFinished(() => {
    referenceEl.remove();
    floatingEl.remove();
  });

  component.direction = direction;
  component.referenceEl = referenceEl;
  component.floatingEl = floatingEl;

  return { component, container, el, floatingEl, referenceEl };
}

function assertClosedPositioning(floatingEl: HTMLElement): void {
  expect(floatingEl).toHaveStyle({
    display: "block",
    left: "auto",
    pointerEvents: "auto",
    position: "static",
    top: "auto",
    transform: "none",
    visibility: "visible",
  });
}

async function assertPreOpenPositioning(floatingEl: HTMLElement, strategy: OverlayPositioning): Promise<void> {
  await expect.element(floatingEl).toHaveStyle({
    display: "block",
    left: "0px",
    position: strategy,
    top: "0px",
  });
}

async function assertOpenPositioning(floatingEl: HTMLElement, strategy: OverlayPositioning): Promise<void> {
  await assertPreOpenPositioning(floatingEl, strategy);
  expect(floatingEl.style.transform).not.toBe("");
  await expect.element(floatingEl).toHaveStyle({ visibility: "visible" });
}

it("converts logical placements to effective placements", () => {
  expect(getEffectivePlacement("leading")).toBe("left");
  expect(getEffectivePlacement("leading-start")).toBe("left-start");
  expect(getEffectivePlacement("leading-end")).toBe("left-end");
  expect(getEffectivePlacement("trailing")).toBe("right");
  expect(getEffectivePlacement("trailing-start")).toBe("right-start");
  expect(getEffectivePlacement("trailing-end")).toBe("right-end");

  expect(getEffectivePlacement("leading", true)).toBe("right");
  expect(getEffectivePlacement("leading-start", true)).toBe("right-start");
  expect(getEffectivePlacement("leading-end", true)).toBe("right-end");
  expect(getEffectivePlacement("trailing", true)).toBe("left");
  expect(getEffectivePlacement("trailing-start", true)).toBe("left-start");
  expect(getEffectivePlacement("trailing-end", true)).toBe("left-end");
});

describe.each(["ltr", "rtl"] as const)("repositioning (%s)", (direction) => {
  it("repositions only while open", async () => {
    const { component, floatingEl } = await mountFloatingUi(direction);

    await component.floatingUi.reposition();
    assertClosedPositioning(floatingEl);

    component.open = true;
    await component.floatingUi.reposition();
    await assertOpenPositioning(floatingEl, "absolute");
  });

  it("sets initial positioning synchronously and positions immediately by default", async () => {
    const { component, floatingEl } = await mountFloatingUi(direction);
    component.open = true;

    const repositioning = component.floatingUi.reposition();

    await assertPreOpenPositioning(floatingEl, "absolute");
    await repositioning;
    await assertOpenPositioning(floatingEl, "absolute");
  });

  it("supports delayed trailing repositioning", async () => {
    const { component, floatingEl, referenceEl } = await mountFloatingUi(direction);
    component.open = true;
    await component.floatingUi.connect();

    const initialTransform = floatingEl.style.transform;

    referenceEl.style.insetInlineStart = "160px";
    void component.floatingUi.reposition(true);

    await expect.element(floatingEl).toHaveStyle({ transform: initialTransform });

    await expect.element(floatingEl).not.toHaveStyle({ transform: initialTransform });
  });
});

it.each(["absolute", "fixed"] as const)("sets up %s positioning", async (strategy) => {
  const { component, floatingEl } = await mountFloatingUi();
  component.open = true;
  component.overlayPositioning = strategy;

  await component.floatingUi.connect();

  await assertOpenPositioning(floatingEl, strategy);
});

it("debounces positioning per controller instance", async () => {
  const first = await mountFloatingUi();
  const second = await mountFloatingUi();
  first.component.open = true;
  second.component.open = true;
  await first.component.floatingUi.connect();
  await second.component.floatingUi.connect();
  const firstTransform = first.floatingEl.style.transform;
  const secondTransform = second.floatingEl.style.transform;

  first.component.placement = "bottom";
  second.component.placement = "right";

  void first.component.floatingUi.reposition(true);
  void second.component.floatingUi.reposition(true);

  await expect.element(first.floatingEl).not.toHaveStyle({ transform: firstTransform });
  await expect.element(second.floatingEl).not.toHaveStyle({ transform: secondTransform });
  expect(second.floatingEl.style.transform).not.toBe(firstTransform);
});

it("cleans up auto-update and pending repositioning when disconnected", async () => {
  const { component, container, el, floatingEl, referenceEl } = await mountFloatingUi();
  component.open = true;
  await component.floatingUi.connect();
  component.placement = "right";
  void component.floatingUi.reposition(true);
  await expect.element(floatingEl).toHaveAttribute(placementDataAttribute, "right");
  const initialTransform = floatingEl.style.transform;

  container.style.blockSize = "200vh";

  component.placement = "bottom";
  void component.floatingUi.reposition(true);
  el.remove();
  referenceEl.style.insetInlineStart = "240px";
  await userEvent.wheel(document.body, { direction: "down" });

  await new Promise<void>((resolve) => setTimeout(resolve, DEBOUNCE.reposition));
  await expect.element(floatingEl).toHaveStyle({ transform: initialTransform });
});

it("restores auto-update when reconnected", async () => {
  const { component, container, el, floatingEl, referenceEl } = await mountFloatingUi();
  component.open = true;
  await component.floatingUi.connect();
  const initialTransform = floatingEl.style.transform;

  el.remove();
  referenceEl.style.insetInlineStart = "160px";
  container.append(el);

  await expect.poll(() => floatingEl.style.transform).not.toBe(initialTransform);
  const reconnectedTransform = floatingEl.style.transform;

  container.style.blockSize = "200vh";

  referenceEl.style.insetInlineStart = "240px";
  await userEvent.wheel(document.body, { direction: "down" });

  await expect.poll(() => floatingEl.style.transform).not.toBe(reconnectedTransform);
});

it("clears positioning styles when hidden", async () => {
  const { component, floatingEl } = await mountFloatingUi();
  component.open = true;
  await component.floatingUi.connect();

  component.floatingUi.hide();

  assertClosedPositioning(floatingEl);
});

it("repositions when the arrow ref is set", async () => {
  const { component } = await mountFloatingUi();
  component.open = true;
  await component.floatingUi.connect();

  component.showArrow = true;
  component.requestUpdate();
  await component.updateComplete;

  await expect.element(component.arrowRef.value!).toHaveStyle({ top: "100%" });
});

it("uses the expected default offset distance", () => {
  expect(defaultOffsetDistance).toBe(6);
});

it("uses the layout viewport boundary in viewport-aware middleware", () => {
  const middleware = getMiddleware({
    placement: "auto",
    type: "menu",
  });
  const viewportAwareMiddleware = middleware.filter(({ name }) =>
    ["shift", "flip", "autoPlacement", "hide"].includes(name),
  );

  expect(viewportAwareMiddleware).toHaveLength(4);
  viewportAwareMiddleware.forEach((middleware) => {
    expect(middleware.options?.rootBoundary).toBe("layoutViewport");
  });
});

it("uses the layout viewport boundary in non-auto flip middleware", () => {
  const middleware = getMiddleware({
    placement: "top",
    type: "popover",
  });
  const viewportAwareMiddleware = middleware.filter(({ name }) => ["shift", "flip", "hide"].includes(name));

  expect(viewportAwareMiddleware).toHaveLength(3);
  viewportAwareMiddleware.forEach((middleware) => {
    expect(middleware.options?.rootBoundary).toBe("layoutViewport");
  });
});

it("adds one flip middleware for non-auto menu placements", () => {
  const middleware = getMiddleware({
    placement: "top",
    type: "menu",
  });

  expect(middleware.filter(({ name }) => name === "flip")).toHaveLength(1);
});

it.each(["top", "auto"] as const)("does not add flip middleware for disabled %s placement", (placement) => {
  const middleware = getMiddleware({
    flipDisabled: true,
    placement,
    type: "menu",
  });

  expect(middleware.filter(({ name }) => name === "flip")).toHaveLength(0);
});

describe("flip placements", () => {
  it("filters initial placements once and uses the component element in warnings", async () => {
    using warnSpy = vi.spyOn(logger, "warn");
    initialFlipPlacements = ["invalid" as FlipPlacement, "bottom"];
    const { component, el, floatingEl, referenceEl } = await mountFloatingUi();
    referenceEl.style.insetBlockStart = "0";
    component.open = true;

    await component.floatingUi.connect();
    await component.floatingUi.reposition();

    expect(floatingEl.getAttribute(placementDataAttribute)).toBe("bottom");
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining(`${el.tagName}: Invalid value found in: flipPlacements.`),
      { el },
    );
  });

  it("filters placements assigned after connection and before the first update", async () => {
    using warnSpy = vi.spyOn(logger, "warn");
    flipPlacementsAfterConnect = ["invalid" as FlipPlacement, "right"];
    const { component, floatingEl, referenceEl } = await mountFloatingUi();
    referenceEl.style.insetBlockStart = "0";
    component.open = true;

    await component.floatingUi.connect();

    expect(floatingEl.getAttribute(placementDataAttribute)).toBe("right");
    expect(warnSpy).toHaveBeenCalledTimes(1);
  });

  it("refreshes filtered placements and repositions when the property changes", async () => {
    using warnSpy = vi.spyOn(logger, "warn");
    const { component, floatingEl, referenceEl } = await mountFloatingUi();
    referenceEl.style.insetBlockStart = "0";
    component.open = true;
    await component.floatingUi.connect();

    const previousFlipPlacements = component.flipPlacements;
    component.flipPlacements = ["invalid" as FlipPlacement, "right"];
    component.requestUpdate("flipPlacements", previousFlipPlacements);
    await component.updateComplete;

    await expect.element(floatingEl).toHaveAttribute(placementDataAttribute, "right");
    expect(warnSpy).toHaveBeenCalledTimes(1);
  });
});
