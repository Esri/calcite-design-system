import type { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, JsxNode } from "@arcgis/lumina";
import {
  associateExplicitLabelToUnlabeledComponent,
  labelConnectedEvent,
  labelDisconnectedEvent,
} from "../../controllers/useLabel";
import type { Alignment, Scale } from "../types";
import { CSS } from "./resources";
import { styles } from "./label.scss";

declare global {
  interface DeclareElements {
    "calcite-label": Label;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's bottom spacing.
     *
     * @public
     */
    "--calcite-label-margin-bottom": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-label-text-color": "*";
  }
}

/** @public */
interface LabelSlots {
  /**
   * A slot for adding text and a component that can be labeled.
   *
   * @public
   */
  "": Node[];
}

/** @public */
export class Label extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: LabelSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Public Properties

  /**
   * Specifies the component's text alignment.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) alignment: Alignment = "start";

  /**
   * Specifies the `id` of the component the label is bound to. Use when the component the label is bound to does not reside within the component.
   *
   * @public
   */
  @property({ reflect: true }) for?: string;

  /**
   * Defines the component's layout in relation to the slotted component. Use `"inline"` positions to wrap the label and slotted component on the same line.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) layout:
    | "block"
    | "inline"
    | "inline-space-between" = "block";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  //#endregion

  //#region Events

  calciteInternalLabelClick = createEvent<{
    sourceEvent: MouseEvent;
  }>({ bubbles: false, cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("click", this.labelClickHandler);
  }

  override connectedCallback(): void {
    document.dispatchEvent(new CustomEvent(labelConnectedEvent));
  }

  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has("for")) {
      associateExplicitLabelToUnlabeledComponent(this.el);
    }
  }

  override disconnectedCallback(): void {
    document.dispatchEvent(new CustomEvent(labelDisconnectedEvent));
  }

  //#endregion

  //#region Private Methods

  private labelClickHandler(event: MouseEvent): void {
    if (window.getSelection()?.type === "Range" || event.defaultPrevented) {
      return;
    }

    this.calciteInternalLabelClick.emit({
      sourceEvent: event,
    });
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    return (
      <div class={CSS.container}>
        <slot />
      </div>
    );
  }

  //#endregion
}
