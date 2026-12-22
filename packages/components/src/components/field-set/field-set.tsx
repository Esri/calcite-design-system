import { LitElement, h, JsxNode, property, state } from "@arcgis/lumina";
import { slotChangeHasAssignedElement } from "../../utils/dom";
import { CSS } from "./resources";
import { styles } from "./field-set.scss";

declare global {
  interface DeclareElements {
    "calcite-field-set": FieldSet;
  }
}

/** @public */
interface FieldSetSlots {
  /**
   * A slot for adding controls and `calcite-field-group`s.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding legend content.
   *
   * @public
   */
  legend: Node[];
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's gap between slotted elements.
     *
     * @public
     */
    "--calcite-field-set-gap": "*";
    /**
     * Specifies the legend's text color.
     *
     * @public
     */
    "--calcite-field-set-legend-text-color": "*";
  }
}

/**
 * @public
 * @docGroup Form Layout
 */
export class FieldSet extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: FieldSetSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region State Properties

  @state() private hasSlottedLegendElement = false;

  //#endregion

  //#region Public Properties

  /**
   * Specifies the component's legend text.
   *
   * @public
   */
  @property() legend?: string;

  //#endregion

  //#region Private Methods

  private handleLegendSlotChange(event: Event): void {
    this.hasSlottedLegendElement = slotChangeHasAssignedElement(event);
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    return (
      <fieldset class={CSS.container}>
        <legend class={CSS.legend} hidden={!this.legend && !this.hasSlottedLegendElement}>
          <slot name="legend" onSlotChange={this.handleLegendSlotChange}>
            {this.legend}
          </slot>
        </legend>
        <div class={CSS.fieldWrapper}>
          <slot />
        </div>
      </fieldset>
    );
  }

  //#endregion
}
