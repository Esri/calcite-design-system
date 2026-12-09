import { makeGenericController } from "@arcgis/lumina/controllers";
import type { LitElement } from "@arcgis/lumina";
import type { Action } from "../components/action/action";
import type { ActionGroup } from "../components/action-group/action-group";
import { getSlotAssignedElements } from "../utils/dom";

type ActionChild = Action["el"] | ActionGroup["el"];

const actionChildConnectedEvent = "calciteInternalActionChildConnected";
const actionContainerAvailableEvent = "calciteInternalActionContainerAvailable";
const pendingAvailability = new WeakSet<Window>();

interface ActionChildConnectedDetail {
  child: ActionChild;
  register: (parent: HTMLElement, unregister: () => void) => void;
}

/** Announces a child; only an ancestor handling its event can claim ownership. */
export const useActionRegistration = makeGenericController<void, Action | ActionGroup>((component, controller) => {
  let parent: HTMLElement | undefined;
  let unregister: (() => void) | undefined;
  let view: Window | null;

  const requestRegistration = (): void => {
    let claimed = false;

    component.el.dispatchEvent(
      new CustomEvent<ActionChildConnectedDetail>(actionChildConnectedEvent, {
        bubbles: true,
        composed: true,
        detail: {
          child: component.el,
          register: (nextParent, nextUnregister) => {
            claimed = true;
            if (parent === nextParent) {
              return;
            }

            unregister?.();
            parent = nextParent;
            unregister = nextUnregister;
          },
        },
      }),
    );

    if (!claimed) {
      unregister?.();
      parent = undefined;
      unregister = undefined;
    }
  };
  controller.onConnected(() => {
    view = component.el.ownerDocument.defaultView;
    view?.addEventListener(actionContainerAvailableEvent, requestRegistration);
    requestRegistration();
  });

  controller.onLoaded(requestRegistration);

  controller.onDisconnected(() => {
    view?.removeEventListener(actionContainerAvailableEvent, requestRegistration);
    unregister?.();
    parent = undefined;
    unregister = undefined;
  });
});

interface ActionChildren<T extends Element> {
  getChildren: (slot: HTMLSlotElement | undefined) => T[];
  /**
   * Forwarded slots can change ownership without reconnecting children, so they must re-register.
   */
  refresh: () => void;
}

/**
 * Tracks registered children through wrappers while keeping other Calcite
 * components' controls private. Direct slotted children retain their existing behavior.
 */
export const useActionChildren = <T extends Element>({
  isChild,
  onChange,
}: {
  isChild: (element: Element) => element is T;
  onChange: () => void;
}): ReturnType<typeof makeGenericController<ActionChildren<T>, LitElement>> =>
  makeGenericController<ActionChildren<T>, LitElement>((component, controller) => {
    const children = new Map<ActionChild, Element[]>();
    let changeQueued = false;

    const queueChange = (): void => {
      if (changeQueued) {
        return;
      }

      changeQueued = true;
      queueMicrotask(() => {
        changeQueued = false;
        if (component.el.isConnected && component.hasUpdated) {
          onChange();
        }
      });
    };

    const handleChildConnected = (event: CustomEvent<ActionChildConnectedDetail>): void => {
      const { child, register } = event.detail;
      if (child === component.el) {
        return;
      }

      const root = component.el.getRootNode();
      if (
        component.el.localName === "calcite-action-group" &&
        root instanceof ShadowRoot &&
        root.host.localName === "calcite-action-bar"
      ) {
        return;
      }

      // Groups pass other groups to the bar, but never adopt their actions.
      if (!isChild(child)) {
        return;
      }

      event.stopPropagation();
      const eventPath = event.composedPath();
      const path = eventPath
        .slice(0, eventPath.indexOf(component.el))
        .filter((element): element is Element => element instanceof Element);

      if (
        child.getRootNode() === component.el.shadowRoot ||
        path.some((ancestor) => {
          if (ancestor === child || !ancestor.localName.startsWith("calcite-")) {
            return false;
          }

          const isOwnLayoutContainer =
            (ancestor.localName === "calcite-action-group" || ancestor.localName === "calcite-popover") &&
            ancestor.getRootNode() === component.el.shadowRoot;

          return !isOwnLayoutContainer;
        })
      ) {
        return;
      }

      // The child releases its previous owner unless this announcement is claimed.
      register(component.el, () => {
        if (children.delete(child)) {
          queueChange();
        }
      });

      const previousPath = children.get(child);
      if (previousPath?.length === path.length && previousPath.every((element, index) => element === path[index])) {
        return;
      }

      children.set(child, path);
      queueChange();
    };

    const refresh = (): void => {
      const view = component.el.ownerDocument.defaultView;
      if (!view || pendingAvailability.has(view)) {
        return;
      }

      pendingAvailability.add(view);
      queueMicrotask(() => {
        pendingAvailability.delete(view);
        view.dispatchEvent(new CustomEvent(actionContainerAvailableEvent));
      });
    };

    component.listen<CustomEvent<ActionChildConnectedDetail>>(actionChildConnectedEvent, handleChildConnected);

    controller.onConnected(() => {
      refresh();
    });

    controller.onLoaded(refresh);

    controller.onDisconnected(() => {
      children.clear();
      refresh();
    });

    return {
      refresh,
      getChildren: (slot) => {
        if (!slot) {
          return [];
        }

        const result: T[] = [];

        for (const assigned of getSlotAssignedElements(slot)) {
          if (isChild(assigned)) {
            result.push(assigned);
            continue;
          }

          const wrappedChildren: T[] = [];
          for (const [child, path] of children) {
            if (child.isConnected && path.includes(assigned) && isChild(child)) {
              wrappedChildren.push(child);
            }
          }

          wrappedChildren.sort(compareActionOrder);
          result.push(...wrappedChildren);
        }

        return result;
      },
    };
  });

/** Finds a re-slottable child without moving an action out of its owning tree. */
export function getActionSlottedElement(action: Element, container: Element): HTMLElement | undefined {
  let element: Element | null = action;
  while (element && element !== container) {
    if (element.parentElement === container) {
      return element instanceof HTMLElement && !(element instanceof HTMLSlotElement) ? element : undefined;
    }
    const root = element.getRootNode();
    element = element.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
  }
  return undefined;
}

/** Compares controls in different shadow roots using their composed ancestors. */
export function compareActionOrder(a: Element, b: Element): number {
  const aPath = getComposedAncestors(a);
  const bPath = getComposedAncestors(b);
  const index = aPath.findIndex((element, index) => element !== bPath[index]);
  if (index === -1 || !bPath[index]) {
    return aPath.length - bPath.length;
  }

  return aPath[index].compareDocumentPosition(bPath[index]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

/** Includes hidden and inert ancestors, inactive fallback, and unassigned light DOM, stopping before an optional boundary. */
export function isActionHidden(element: Element, boundary?: Element): boolean {
  return getComposedAncestors(element, boundary).some((ancestor) => {
    if (ancestor instanceof HTMLElement && (ancestor.hidden || ancestor.inert)) {
      return true;
    }
    if (ancestor.assignedSlot) {
      return false;
    }

    const parent = ancestor.parentElement;
    return !!parent?.shadowRoot || (parent instanceof HTMLSlotElement && parent.assignedNodes().length > 0);
  });
}

/** Includes the slot assignment on a wrapper rather than only the action itself. */
export function isActionOverflowed(element: Element): boolean {
  return getComposedAncestors(element).some((ancestor) => ancestor.slot === "menu-actions");
}

function getComposedAncestors(element: Element, boundary?: Element): Element[] {
  const path = [element];
  while (true) {
    const root = element.getRootNode();
    const parent = element.assignedSlot ?? element.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
    if (!parent || parent === boundary) {
      return path.reverse();
    }
    path.push(parent);
    element = parent;
  }
}
