import { isServer } from "lit";
import { LitElement } from "@arcgis/lumina";
import { makeGenericController } from "@arcgis/lumina/controllers";
import {
  arrow,
  autoPlacement,
  autoUpdate,
  computePosition,
  flip,
  hide,
  type Middleware,
  offset,
  Placement,
  platform,
  shift,
  type Side,
  type Strategy,
  type VirtualElement,
} from "@floating-ui/dom";
import { debounce, DebouncedFunction } from "es-toolkit";
import { offsetParent } from "composed-offset-position";
import type { Ref } from "lit/directives/ref.js";
import type { Layout } from "../components/types";
import type { Direction } from "../utils/dom";
import { logger } from "../utils/logger";
import { DEBOUNCE } from "../utils/resources";

(function setUpFloatingUiForShadowDomPositioning(): void {
  if (!isServer) {
    const originalGetOffsetParent = platform.getOffsetParent;
    platform.getOffsetParent = (element: Element) => originalGetOffsetParent(element, offsetParent);
  }
})();

function roundByDPR(value: number): number {
  const dpr = window.devicePixelRatio || 1;
  return Math.round(value * dpr) / dpr;
}

interface PositionFloatingUiOptions {
  /**
   * The associated arrow element used to point to the reference element, if applicable.
   */
  arrowEl?: SVGSVGElement;

  /**
   * The direction of the component, which determines the effective placement of variation placements (e.g., "leading" or "trailing").
   */
  direction: Direction;

  /**
   * The type of floating UI, which determines the default middleware used for positioning.
   */
  type: UIType;
}

/**
 * Positions the floating element relative to the reference element.
 *
 * **Note:** exported for testing purposes only
 */
export const positionFloatingUI =
  /* we export arrow function to allow us to spy on it during testing */
  async (
    component: FloatingUIComponent,
    options: PositionFloatingUiOptions,
    flipPlacements?: FlipPlacement[],
  ): Promise<void> => {
    const { arrowEl, direction, type } = options;
    const {
      flipDisabled,
      floatingEl,
      offsetDistance,
      offsetSkidding,
      overlayPositioning = "absolute",
      placement,
      referenceEl,
    } = component;
    if (!referenceEl || !floatingEl) {
      return;
    }

    const isRTL = direction === "rtl";

    const {
      x,
      y,
      placement: effectivePlacement,
      strategy: position,
      middlewareData,
    } = await computePosition(referenceEl, floatingEl, {
      strategy: overlayPositioning,
      placement:
        placement === "auto" || placement === "auto-start" || placement === "auto-end"
          ? undefined
          : getEffectivePlacement(placement, isRTL),
      middleware: getMiddleware({
        placement,
        flipDisabled,
        flipPlacements: flipPlacements?.map((placement) => getEffectivePlacement(placement, isRTL)),
        offsetDistance,
        offsetSkidding,
        arrowEl,
        type,
      }),
    });

    if (arrowEl && middlewareData.arrow) {
      const { x, y } = middlewareData.arrow;
      const side = effectivePlacement.split("-")[0] as Side;
      const alignment = x != null ? "left" : "top";
      const transform = ARROW_CSS_TRANSFORM[side];
      const reset = { left: "", top: "", bottom: "", right: "" };

      if ("floatingLayout" in component) {
        component.floatingLayout = side === "left" || side === "right" ? "horizontal" : "vertical";
      }

      Object.assign(arrowEl.style, {
        ...reset,
        [alignment]: `${alignment == "left" ? x : y}px`,
        [side]: "100%",
        transform,
      });
    }

    const referenceHidden = middlewareData.hide?.referenceHidden;
    const visibility = referenceHidden ? "hidden" : null;
    const pointerEvents = visibility ? "none" : null;

    floatingEl.setAttribute(placementDataAttribute, effectivePlacement);

    Object.assign(floatingEl.style, {
      pointerEvents,
      position,
      transform: `translate(${roundByDPR(x)}px,${roundByDPR(y)}px)`,
      visibility,
    });
  };

/** Exported for testing purposes only */
export const placementDataAttribute = "data-placement";

/** @public */
export type ReferenceElement = VirtualElement | Element;

type UIType = "menu" | "tooltip" | "popover";
/** @public */
export type OverlayPositioning = Strategy;

/**
 * Variation Placements change based on element direction.
 *
 * These variation placements will automatically flip "left"/"right" depending on LTR/RTL direction.
 *
 * Floating-ui has no plans to offer this functionality out of the box at this time.
 *
 * see: https://github.com/floating-ui/floating-ui/issues/1563 and https://github.com/floating-ui/floating-ui/discussions/1549
 */
export type EffectivePlacement = Placement;

/** @public */
export const placements = [
  // auto placements
  "auto",
  "auto-start",
  "auto-end",
  // placements
  "top",
  "top-start",
  "top-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "right",
  "right-start",
  "right-end",
  "left",
  "left-start",
  "left-end",
  // variation placements
  "leading-start",
  "leading",
  "leading-end",
  "trailing-end",
  "trailing",
  "trailing-start",
] as const;

/** @public */
export type LogicalPlacement = (typeof placements)[number];

export const effectivePlacements: EffectivePlacement[] = [
  "top",
  "bottom",
  "right",
  "left",
  "top-start",
  "top-end",
  "bottom-start",
  "bottom-end",
  "right-start",
  "right-end",
  "left-start",
  "left-end",
];

export const menuPlacements: MenuPlacement[] = ["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"];

export const menuEffectivePlacements: EffectivePlacement[] = [
  "top-start",
  "top",
  "top-end",
  "bottom-start",
  "bottom",
  "bottom-end",
];

/** @public */
export type FlipPlacement = Exclude<LogicalPlacement, "auto" | "auto-start" | "auto-end">;

export const flipPlacements: FlipPlacement[] = [
  "top",
  "bottom",
  "right",
  "left",
  "top-start",
  "top-end",
  "bottom-start",
  "bottom-end",
  "right-start",
  "right-end",
  "left-start",
  "left-end",
  "leading",
  "trailing",
  "leading-start",
  "leading-end",
  "trailing-start",
  "trailing-end",
];

/** @public */
export type MenuPlacement = Extract<
  LogicalPlacement,
  "top-start" | "top" | "top-end" | "bottom-start" | "bottom" | "bottom-end"
>;

export const defaultMenuPlacement: MenuPlacement = "bottom-start";
export const defaultEndMenuPlacement: MenuPlacement = "bottom-end";

export interface FloatingUIComponent {
  /**
   * The direction used to resolve logical placements.
   */
  direction: Direction;

  /**
   * Prevents flipping the component's placement when overlapping its `referenceElement`.
   */
  flipDisabled?: boolean;

  /**
   * Defines the available placements that can be used when a flip occurs.
   */
  flipPlacements?: FlipPlacement[];

  /**
   * Whether the component is opened.
   */
  open: boolean;

  /**
   * Offsets the position of the popover away from the `referenceElement`.
   */
  offsetDistance?: number;

  /**
   * Offsets the position of the component along the `referenceElement`.
   */
  offsetSkidding?: number;

  /**
   * Describes the type of positioning to use for the overlaid content. If your element is in a fixed container, use the 'fixed' value.
   */
  overlayPositioning: OverlayPositioning;

  /**
   * Determines where the component will be positioned relative to the referenceElement.
   *
   * Possible values: "auto", "auto-start", "auto-end", "top", "right", "bottom", "left", "top-start", "top-end", "right-start", "right-end", "bottom-start", "bottom-end", "left-start", "left-end", "leading-start", "leading", "leading-end", "trailing-end", "trailing",  or "trailing-start".
   */
  placement: LogicalPlacement;

  /**
   * Used to store the effective floating layout for components that use arrows.
   *
   * This is an internal property and should:
   *
   * - only be used for components that support arrows
   * - use the `@State` decorator
   * - be initialized to "vertical"
   *
   * Possible values: "vertical" or "horizontal".
   *
   * See [FloatingArrow](https://github.com/Esri/calcite-design-system/blob/dev/src/components/functional/FloatingArrow.tsx)
   */
  floatingLayout?: FloatingLayout;

  /**
   * The `floatingElement` containing the floating ui.
   */
  floatingEl?: HTMLElement;

  /**
   * The `referenceElement` used to position the component according to its `placement` value.
   */
  referenceEl?: ReferenceElement;
}

export type FloatingLayout = Extract<Layout, "vertical" | "horizontal">;

type FloatingUIHost = LitElement & FloatingUIComponent;

type AutoUpdateState = { state: "pending" } | { state: "active"; cleanup: () => void };

type FlipPlacementsState = {
  filtered: FlipPlacement[] | undefined;
  source: FlipPlacement[] | undefined;
};

export const FloatingCSS = {
  animation: "calcite-floating-ui-anim",
  animationActive: "calcite-floating-ui-anim--active",
  arrow: "calcite-floating-ui-arrow",
  arrowStroke: "calcite-floating-ui-arrow__stroke",
};

/**
 * Exported for testing purposes only
 */
export function getMiddleware({
  placement,
  flipDisabled,
  flipPlacements,
  offsetDistance,
  offsetSkidding,
  arrowEl,
  type,
}: {
  placement: LogicalPlacement;
  flipDisabled?: boolean;
  flipPlacements?: EffectivePlacement[];
  offsetDistance?: number;
  offsetSkidding?: number;
  arrowEl?: SVGSVGElement;
  type: UIType;
}): Middleware[] {
  const rootBoundary = "layoutViewport";
  const isAutoPlacement = placement === "auto" || placement === "auto-start" || placement === "auto-end";

  const middleware = [
    shift({
      rootBoundary,
    }),
  ];

  middleware.push(
    offset({
      mainAxis: typeof offsetDistance === "number" ? offsetDistance : 0,
      crossAxis: typeof offsetSkidding === "number" ? offsetSkidding : 0,
    }),
  );

  if (isAutoPlacement) {
    middleware.push(
      autoPlacement({
        alignment: placement === "auto-start" ? "start" : placement === "auto-end" ? "end" : null,
        rootBoundary,
      }),
    );
  }

  const shouldAddFlip = !flipDisabled && (!isAutoPlacement || type === "menu");

  if (shouldAddFlip) {
    const fallbackPlacements =
      type === "menu"
        ? flipPlacements || ["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"]
        : flipPlacements;

    middleware.push(flip(fallbackPlacements ? { fallbackPlacements, rootBoundary } : { rootBoundary }));
  }

  if (arrowEl) {
    middleware.push(
      arrow({
        element: arrowEl,
      }),
    );
  }

  middleware.push(
    hide({
      rootBoundary,
    }),
  );

  return middleware;
}

function isFlipPlacement(placement: string): placement is FlipPlacement {
  return flipPlacements.includes(placement as FlipPlacement);
}

export function filterValidFlipPlacements(placements: string[], el: HTMLElement): FlipPlacement[] {
  const filteredPlacements = placements.filter(isFlipPlacement);

  if (filteredPlacements.length !== placements.length) {
    logger.warn(
      `${el.tagName}: Invalid value found in: flipPlacements. Try any of these: ${flipPlacements
        .map((placement) => `"${placement}"`)
        .join(", ")
        .trim()}`,
      { el },
    );
  }

  return filteredPlacements;
}

export function getEffectivePlacement(placement: LogicalPlacement, isRTL = false): EffectivePlacement {
  const placements = ["left", "right"];

  if (isRTL) {
    placements.reverse();
  }

  return placement.replace(/leading/gi, placements[0]).replace(/trailing/gi, placements[1]) as EffectivePlacement;
}

const ARROW_CSS_TRANSFORM = {
  top: "",
  left: "rotate(-90deg)",
  bottom: "rotate(180deg)",
  right: "rotate(90deg)",
};

export interface UseFloatingUi {
  /**
   * Sets up automatic positioning using the current reference and floating elements.
   */
  connect: () => Promise<void>;

  /**
   * Clears positioning styles when the floating element closes.
   */
  hide: () => void;

  /**
   * Updates the position of the floating element.
   *
   * @param delayed - When true, positions after the shared reposition delay.
   */
  reposition: (delayed?: boolean) => Promise<void>;
}

type UseFloatingUiOptions = {
  arrowEl?: Ref<SVGSVGElement>;
  type: UIType;
};

/**
 * Creates a controller for positioning floating content.
 *
 * Automatic positioning and pending delayed work are cleaned up when the host disconnects.
 */
export const useFloatingUi = <T extends FloatingUIHost>(
  options: UseFloatingUiOptions,
): ReturnType<typeof makeGenericController<UseFloatingUi, T>> =>
  makeGenericController<UseFloatingUi, T>((component, controller) => {
    let autoUpdateState: AutoUpdateState | undefined;
    let arrowEl: SVGSVGElement | undefined;
    let flipPlacementsState: FlipPlacementsState = {
      filtered: undefined,
      source: undefined,
    };

    const position = (component: FloatingUIComponent, options: PositionFloatingUiOptions): Promise<void> =>
      positionFloatingUI(component, options, flipPlacementsState.filtered);

    const debouncedReposition: DebouncedFunction<typeof position> = debounce(position, DEBOUNCE.reposition, {
      edges: ["leading", "trailing"],
    });

    const updateFlipPlacements = (): void => {
      const { flipPlacements } = component;

      flipPlacementsState = {
        filtered: flipPlacements ? filterValidFlipPlacements(flipPlacements, component.el) : undefined,
        source: flipPlacements,
      };
    };

    const disconnect = (): void => {
      if (autoUpdateState?.state === "active") {
        autoUpdateState.cleanup();
      }

      autoUpdateState = undefined;
      // eslint-disable-next-line no-restricted-properties -- this controller manages cancel calls
      debouncedReposition.cancel();
    };

    const hide = (): void => {
      const { floatingEl } = component;

      if (!floatingEl) {
        return;
      }

      Object.assign(floatingEl.style, {
        display: "",
        left: "",
        pointerEvents: "",
        position: "",
        top: "",
        transform: "",
        visibility: "",
      });
    };

    const reposition = async (delayed = false): Promise<void> => {
      const { floatingEl, open, overlayPositioning, referenceEl } = component;

      if (!open || !floatingEl || !referenceEl) {
        return;
      }

      Object.assign(floatingEl.style, {
        display: "block",
        inset: "unset",
        // initial positioning based on https://floating-ui.com/docs/computePosition#initial-layout
        left: "0",
        position: overlayPositioning ?? "absolute",
        top: "0",
      });

      if (!autoUpdateState) {
        return runAutoUpdate();
      }

      const positionFunction = delayed ? debouncedReposition : position;

      await positionFunction(component, {
        arrowEl: options.arrowEl?.value,
        direction: component.direction,
        type: options.type,
      });
    };

    const runAutoUpdate = async (): Promise<void> => {
      const { floatingEl, referenceEl } = component;

      if (!floatingEl?.isConnected || !referenceEl) {
        return;
      }

      const effectiveAutoUpdate = !isServer
        ? autoUpdate
        : (_refEl: ReferenceElement, _floatingEl: HTMLElement, updateCallback: () => void): (() => void) => {
            updateCallback();
            return () => {
              /* noop */
            };
          };

      autoUpdateState = { state: "pending" };

      let repositionPromise: Promise<void>;

      const cleanup = effectiveAutoUpdate(
        referenceEl,
        floatingEl,
        // callback is invoked immediately
        () => {
          const promise = reposition();

          if (!repositionPromise) {
            repositionPromise = promise;
          }
        },
      );

      autoUpdateState = { cleanup, state: "active" };

      return repositionPromise!;
    };

    const connect = async (): Promise<void> => {
      const { floatingEl, open, referenceEl } = component;

      hide();
      disconnect();

      if (!floatingEl || !referenceEl || !open) {
        return;
      }

      return runAutoUpdate();
    };

    controller.onConnected(() => {
      updateFlipPlacements();
      void connect();
    });
    controller.onUpdate((changes) => {
      if (!changes.has("flipPlacements") || component.flipPlacements === flipPlacementsState.source) {
        return;
      }

      updateFlipPlacements();
      void reposition(true);
    });
    controller.onUpdated(() => {
      const currentArrowEl = options.arrowEl?.value;

      if (currentArrowEl === arrowEl) {
        return;
      }

      arrowEl = currentArrowEl;
      void reposition(true);
    });
    controller.onDisconnected(disconnect);

    return {
      connect,
      hide,
      reposition,
    };
  });

const visiblePointerSize = 4;

/**
 * Default offset the position of the floating element away from the reference element.
 */
export const defaultOffsetDistance = Math.ceil(Math.hypot(visiblePointerSize, visiblePointerSize));
