import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, JsxNode, state } from "@arcgis/lumina";
import { MAX_COLUMNS } from "../list-item/resources";
import { Scale } from "../types";
import { useInteractive } from "../../controllers/useInteractive";
import { CSS } from "./resources";
import { styles } from "./list-item-group.scss";
import { slotChangeHasAssignedElement } from "../../utils/dom";

declare global {
  interface DeclareElements {
    "calcite-list-item-group": ListItemGroup;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-list-background-color": "*";
    /**
     * Specifies the component's color.
     *
     * @public
     */
    "--calcite-list-color": "*";
  }
}

/** @public */
interface ListItemGroupSlots {
  /**
   * A slot for adding `calcite-list-item` and `calcite-list-item-group` elements.
   *
   * @public
   */
  "": Node[];
}
/**
 * @public
 * @docGroup List
 * @parent calcite-list
 */
export class ListItemGroup extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ListItemGroupSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  @state() hasSlottedHeading = false;

  //#endregion

  //#region Public Properties

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) disabled = false;

  /**
   * Hides the component when filtered.
   */
  @property({ reflect: true }) filterHidden = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) heading?: string;

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true }) scale: Scale = "m";

  //#endregion

  //#region Events

  /**
   * Fires when group property changes should notify parent lists.
   */
  calciteInternalListItemGroupChange = createEvent({ cancelable: false });

  /**
   * Fires when changes occur in the default slot, notifying parent lists of the changes.
   */
  calciteInternalListItemGroupDefaultSlotChange = createEvent({
    cancelable: false,
  });

  //#endregion

  //#region Lifecycle

  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has("heading")) {
      this.calciteInternalListItemGroupChange.emit();
    }
  }

  //#endregion

  //#region Private Methods

  private handleDefaultSlotChange(): void {
    this.calciteInternalListItemGroupDefaultSlotChange.emit();
  }

  private handleHeadingSlotChange(event: Event): void {
    this.hasSlottedHeading = slotChangeHasAssignedElement(event);
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { disabled, heading } = this;
    return (
      <this.interactiveContainer disabled={disabled}>
        <div class={CSS.container} role="row">
          <div
            ariaColSpan={MAX_COLUMNS}
            class={CSS.heading}
            hidden={!(heading || this.hasSlottedHeading)}
            role="cell"
          >
            {heading || <slot name="heading" onSlotChange={this.handleHeadingSlotChange} />}
          </div>
        </div>
        <slot onSlotChange={this.handleDefaultSlotChange} />
      </this.interactiveContainer>
    );
  }

  //#endregion
}
