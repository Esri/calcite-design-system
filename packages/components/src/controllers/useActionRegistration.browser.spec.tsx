import { h, JsxNode, LitElement, state } from "@arcgis/lumina";
import { mount } from "@arcgis/lumina-compiler/testing";
import { html } from "lit";
import { createRef } from "lit/directives/ref.js";
import { describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { isAction } from "../components/action/resources";
import { useActionChildren } from "./useActionRegistration";

class ActionContainer extends LitElement {
  static tagName = "test-action-container";

  private slotRef = createRef<HTMLSlotElement>();

  private actionChildren = useActionChildren({
    isChild: isAction,
    onChange: () => {
      this.actionNames = this.actionChildren
        .getChildren(this.slotRef.value)
        .map((action) => action.text)
        .join(", ");
    },
  })(this);

  @state() actionNames = "";

  override render(): JsxNode {
    return (
      <div>
        <slot ref={this.slotRef} />
        <output id={`${this.el.id}-actions`}>{this.actionNames}</output>
      </div>
    );
  }
}

class LateActionContainer extends ActionContainer {
  static override tagName = "test-late-action-container";
}

describe("action registration lifecycle", () => {
  it("transfers existing children to a later-upgraded parent without reconnecting them", async () => {
    const { el } = await mount(
      html`
        <test-action-container id="outer">
          <test-late-action-container id="inner">
            <calcite-action text="Existing action"></calcite-action>
          </test-late-action-container>
        </test-action-container>
      `,
      { dynamicComponents: [ActionContainer] },
    );
    const action = el.querySelector("calcite-action");
    await expect.element(page.getBySelector("#outer-actions")).toHaveTextContent("Existing action");

    await mount(LateActionContainer);

    await expect.element(page.getBySelector("#inner-actions")).toHaveTextContent("Existing action");
    await expect.element(page.getBySelector("#outer-actions")).toBeEmptyDOMElement();
    expect(el.querySelector("calcite-action")).toBe(action);
  });
});
