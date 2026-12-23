import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, JsxNode } from "@arcgis/lumina";
import { MAX_COLUMNS } from "../list-item/resources";
import { Scale } from "../types";
import { useInteractive } from "../../controllers/useInteractive";
import { CSS, SLOTS } from "./resources";
import { styles } from "./list-item-group.scss";
import { slotChangeGetAssignedElements } from "../../utils/dom";
import { createObserver } from "../../utils/observers";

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
  /**
   * A slot for the heading.
   *
   * @public
   */
  heading: Node[];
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

  private headingSlotElements: Element[] = [];

  private headingSlotObserver = createObserver("mutation", () =>
    this.updateHeading(this.headingSlotElements),
  );

  //#endregion

  //#region Public Properties

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * Hides the component when filtered.
   */
  @property({ reflect: true, useDefault: true }) filterHidden = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) heading?: string;

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * @internal
   */
  @property() slottedHeading?: string;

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

  connectedCallback(): void {
    if (this.headingSlotElements.length > 0) {
      this.updateHeading(this.headingSlotElements);
      this.observeHeadingSlot(this.headingSlotElements);
    }
  }

  override willUpdate(changes: PropertyValues<this>): void {
    if (changes.has("heading") || changes.has("slottedHeading")) {
      this.calciteInternalListItemGroupChange.emit();
    }
  }

  disconnectedCallback() {
    this.headingSlotObserver?.disconnect();
  }

  //#endregion

  //#region Private Methods

  private handleDefaultSlotChange(): void {
    this.calciteInternalListItemGroupDefaultSlotChange.emit();
  }

  private handleHeadingSlotChange(event: Event): void {
    this.headingSlotElements = slotChangeGetAssignedElements(event);
    this.updateHeading(this.headingSlotElements);
    this.headingSlotObserver?.disconnect();
    if (this.headingSlotElements.length > 0) {
      this.observeHeadingSlot(this.headingSlotElements);
    }
  }

  private observeHeadingSlot(assignedElements: Element[]): void {
    assignedElements.forEach((element) =>
      this.headingSlotObserver?.observe(element, {
        characterData: true,
        childList: true,
        subtree: true,
      }),
    );
  }

  private updateHeading(elements: Element[]): void {
    this.slottedHeading = elements?.map((el) => el.textContent?.trim()).join(" ");
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { disabled, heading } = this;
    return (
      <this.interactiveContainer disabled={disabled}>
        <div class={CSS.container} role="row">
          <div ariaColSpan={MAX_COLUMNS} class={CSS.heading} role="cell">
            <slot name={SLOTS.heading} onSlotChange={this.handleHeadingSlotChange}>
              {heading}
            </slot>
          </div>
        </div>
        <slot onSlotChange={this.handleDefaultSlotChange} />
      </this.interactiveContainer>
    );
  }

  //#endregion
}
