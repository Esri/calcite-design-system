import { makeGenericController } from "@arcgis/lumina/controllers";
import { createFocusTrap, type FocusTrap, type Options } from "focus-trap";
import { LitElement } from "@arcgis/lumina";
import { SetReturnType } from "type-fest";
import { FocusableElement, focusElement, tabbableOptions } from "../utils/dom";
import { getConfig } from "../utils/config";
import { logger } from "../utils/logger";

export { type FocusTrap } from "focus-trap";

export interface UseFocusTrap {
  /**
   * The underlying FocusTrap instance.
   *
   * Note: this is only exposed in test environments.
   *
   * @internal
   */
  readonly _instance?: FocusTrap;

  /**
   * Activates the focus trap after pending host renders, then runs any
   * `checkCanFocusTrap` configured for the underlying trap. Callers are still
   * responsible for descendant readiness, visibility, and transitions.
   * If a pending render fails, the controller logs the error and cancels activation.
   */
  activate: () => void;

  /**
   * Deactivates the focus trap.
   */
  deactivate: () => void;

  /**
   * By default, the host element will be used as the focus-trap element, but if the focus-trap element needs to be a different element, use this method prior to activating to set the focus-trap element.
   */
  overrideFocusTrapEl: (el: HTMLElement) => void;

  /**
   * Sets the extra containers to be used in the focus trap.
   *
   * @see [focus-trap trapUpdateContainerElements](https://github.com/focus-trap/focus-trap#trapupdatecontainerelements)
   */
  setExtraContainers: (extraContainers?: FocusTrapOptions["extraContainers"]) => void;

  /**
   * Updates focusable elements within the trap.
   */
  updateContainerElements: () => void;
}

export interface UseFocusTrapOptions<T extends LitElement = LitElement> {
  /**
   * The name of the prop that will trigger the focus trap to activate.
   *
   * When omitted, activation is controlled only through controller methods.
   */
  triggerProp?: keyof T;

  /**
   * Options to pass to the focus-trap library.
   */
  focusTrapOptions?: Options;
}

export interface FocusTrapComponent extends LitElement {
  /*
   * When `true` prevents focus trapping.
   */
  focusTrapDisabled?: boolean;

  /**
   * When defined, provides a condition to disable focus trapping. When `true`, prevents focus trapping.
   */
  focusTrapDisabledOverride?: () => boolean;

  /**
   * @copyDoc
   */
  focusTrapOptions?: Partial<FocusTrapOptions>;
}

/** @public */
export type FocusTrapOptions =
  /**
   * @see [focus-trap createOptions](https://github.com/focus-trap/focus-trap#createoptions)
   */
  Pick<Options, "allowOutsideClick" | "initialFocus" | "returnFocusOnDeactivate"> & {
    /**
     * Additional elements to include in the focus trap. This is useful for including elements that may have related parts rendered outside the main focus-trap element.
     *
     * @public
     */
    extraContainers: Parameters<FocusTrap["updateContainerElements"]>[0];

    /**
     * By default, when the focus trap is deactivated, focus will return to the element that was focused before the trap was activated. This option allows customizing that behavior.
     *
     * Returning undefined will use the default behavior of returning focus to the element focused before activation.
     *
     * @public
     */
    setReturnFocus?:
      | Options["setReturnFocus"]
      | undefined
      | SetReturnType<
          // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type -- we only want this for function types regardless of signature
          Extract<Options["setReturnFocus"], Function>,
          undefined
        >;
  };

function getEffectiveContainerElements(
  targetEl: HTMLElement,
  { focusTrapOptions }: FocusTrapComponent,
  extraContainers?: FocusTrapOptions["extraContainers"],
) {
  if (!focusTrapOptions?.extraContainers && !extraContainers) {
    return targetEl;
  }

  return [targetEl, ...toContainerArray(focusTrapOptions?.extraContainers), ...toContainerArray(extraContainers)];
}

function toContainerArray(containers: FocusTrapOptions["extraContainers"] = []) {
  return Array.isArray(containers) ? containers : [containers];
}

const outsideClickDeactivated = new WeakSet<HTMLElement | SVGElement>();

/**
 * Default behavior for returning focus when the FocusTrap is deactivated.
 *
 * @see [focus-trap setReturnFocus](https://github.com/focus-trap/focus-trap#setreturnfocus)
 */
function defaultSetReturnFocus(hostEl: HTMLElement, el: HTMLElement | SVGElement): false {
  const hasPreviousRelatedFocusedEl = el && el !== document.body && el !== document.documentElement; // see https://developer.mozilla.org/en-US/docs/Web/API/Document/activeElement#value

  if (!outsideClickDeactivated.has(hostEl) && hasPreviousRelatedFocusedEl) {
    focusElement(el as FocusableElement);
  }

  return false;
}

/**
 * Helper to create the FocusTrap options.
 */
export function createFocusTrapOptions(
  hostEl: HTMLElement,
  options?: Omit<Options, "setReturnFocus"> & {
    setReturnFocus?: FocusTrapOptions["setReturnFocus"];
  },
): Options {
  const fallbackFocus = options?.fallbackFocus || hostEl;
  const clickOutsideDeactivates = options?.clickOutsideDeactivates ?? true;
  let abortController: AbortController | undefined;

  return {
    fallbackFocus,
    ...options,

    // the following options are not overridable
    document: hostEl.ownerDocument,
    tabbableOptions,
    trapStack: getConfig().focusTrapStack,
    clickOutsideDeactivates: (event) => {
      if (!outsideClickDeactivated.has(hostEl)) {
        outsideClickDeactivated.add(hostEl);
      }
      return typeof clickOutsideDeactivates === "function" ? clickOutsideDeactivates(event) : clickOutsideDeactivates;
    },
    onActivate: (params) => {
      if (options?.escapeDeactivates) {
        abortController = new AbortController();
        hostEl.addEventListener(
          "keydown",
          (event) => {
            // we check for Escape at each focus-trap host as the event bubbles
            // in case non-focus-trapping elements in between handle (e.g., cancel) it
            // before it reaches the focus-trap document-level listener
            if (event.key === "Escape") {
              const escapeDeactivates = options?.escapeDeactivates;
              const deactivate =
                typeof escapeDeactivates === "function" ? escapeDeactivates(event) : (escapeDeactivates ?? true);

              if (deactivate) {
                params.trap.deactivate();
              }
            }
          },
          { signal: abortController.signal },
        );
      }

      options?.onActivate?.(params);
    },
    onDeactivate: (params) => {
      abortController?.abort();
      abortController = undefined;
      options?.onDeactivate?.(params);
    },
    onPostDeactivate: () => {
      outsideClickDeactivated.delete(hostEl);
    },
    setReturnFocus: (el) => {
      const returnFocusTarget =
        typeof options?.setReturnFocus === "function" ? options.setReturnFocus(el) : options?.setReturnFocus;

      return returnFocusTarget === undefined ? defaultSetReturnFocus(hostEl, el) : returnFocusTarget;
    },
  };
}

/**
 * A controller for managing focus traps.
 *
 * Note: traps will be deactivated automatically when the component is disconnected.
 *
 * @param options
 */
export const useFocusTrap = <T extends FocusTrapComponent>(
  options: UseFocusTrapOptions<T> = {},
): ReturnType<typeof makeGenericController<UseFocusTrap, T>> => {
  return makeGenericController<UseFocusTrap, T>((component, controller) => {
    let focusTrap: FocusTrap;
    let focusTrapEl: HTMLElement;
    let effectiveContainers: FocusTrapOptions["extraContainers"];
    let requestedActive = false;
    let pendingActivation: symbol | undefined;
    const internalFocusTrapOptions = options.focusTrapOptions;
    const isTriggerActive = (): boolean => (options.triggerProp ? Boolean(component[options.triggerProp]) : true);
    const shouldAutoActivate = (): boolean => (options.triggerProp ? isTriggerActive() : requestedActive);
    const canActivateTrap = (): boolean =>
      typeof component.focusTrapDisabledOverride === "function"
        ? !component.focusTrapDisabledOverride()
        : !component.focusTrapDisabled;

    const activateTrap = (): void => {
      const targetEl = focusTrapEl || component.el;
      pendingActivation = undefined;

      if (!component.el.isConnected || !targetEl.isConnected) {
        return;
      }

      if (!focusTrap) {
        effectiveContainers ||= getEffectiveContainerElements(targetEl, component);

        focusTrap = createFocusTrap(
          effectiveContainers,
          createFocusTrapOptions(targetEl, {
            ...internalFocusTrapOptions,
            ...component.focusTrapOptions,
          }),
        );
      }

      if (!canActivateTrap()) {
        return;
      }

      if (focusTrap.active || !component.isUpdatePending) {
        focusTrap.activate();
        return;
      }

      // Container updates can scan for tabbable elements once the library considers the trap active.
      pendingActivation = Symbol();
      void activateAfterRender(pendingActivation, targetEl);
    };

    const activateAfterRender = async (activation: symbol, targetEl: HTMLElement): Promise<void> => {
      try {
        while (pendingActivation === activation && component.isUpdatePending) {
          await component.updateComplete;
        }
      } catch (error) {
        if (pendingActivation === activation) {
          pendingActivation = undefined;
          logger.error(`[${component.el.localName}] Focus trap activation canceled because rendering failed.`, error);
        }
        return;
      }

      if (pendingActivation !== activation) {
        return;
      }

      pendingActivation = undefined;
      if (component.el.isConnected && targetEl.isConnected && canActivateTrap()) {
        focusTrap.activate();
      }
    };

    const deactivateTrap = (): void => {
      pendingActivation = undefined;
      focusTrap?.deactivate();
    };

    controller.onConnected(() => {
      if (focusTrap && shouldAutoActivate()) {
        activateTrap();
      }
    });

    controller.onUpdate((changes) => {
      if (!component.hasUpdated || !changes.has("focusTrapDisabled")) {
        return;
      }

      if (component.focusTrapDisabled || !isTriggerActive()) {
        deactivateTrap();
        return;
      }

      if (shouldAutoActivate()) {
        activateTrap();
      }
    });

    controller.onDisconnected(() => deactivateTrap());

    const utils: UseFocusTrap = {
      get _instance() {
        if (process.env.NODE_ENV === "test") {
          return focusTrap;
        }

        return undefined;
      },

      activate: () => {
        requestedActive = true;
        activateTrap();
      },
      deactivate: () => {
        requestedActive = false;
        deactivateTrap();
      },
      overrideFocusTrapEl: (el: HTMLElement) => {
        if (focusTrap) {
          throw new Error("Focus trap already created");
        }

        focusTrapEl = el;
      },
      setExtraContainers: (extraContainers?: FocusTrapOptions["extraContainers"]) => {
        const targetEl = focusTrapEl || component.el;
        effectiveContainers = getEffectiveContainerElements(targetEl, component, extraContainers);
      },
      updateContainerElements: () => {
        return focusTrap?.updateContainerElements(effectiveContainers);
      },
    };

    return utils;
  });
};
