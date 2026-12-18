import type { JsxNode } from "@arcgis/lumina";
import { render } from "lit";

/**
 * Creates a shadow-root wrapper for JSX. Existing elements are replaced in place and
 * moved into the wrapper, preserving identity but reconnecting connected elements.
 */
export function wrapActionContent(content: JsxNode): HTMLElement {
  const tagName = "test-action-content-wrapper";
  if (!customElements.get(tagName)) {
    customElements.define(tagName, class extends HTMLElement {});
  }
  const wrapper = document.createElement(tagName);
  if (content instanceof HTMLElement) {
    // The wrapper replaces the slotted element, so it must keep the same slot assignment.
    wrapper.slot = content.slot;
    content.replaceWith(wrapper);
  }
  render(content, wrapper.attachShadow({ mode: "open" }));
  return wrapper;
}

/**
 * Determines whether the given element is placed in the top layer.
 */
export function isInTopLayer(el: Element | undefined): boolean {
  return !!el?.hasAttribute("popover") && el.matches(":popover-open");
}
