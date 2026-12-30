import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, JsxNode, method } from "@arcgis/lumina";
import { FlipContext, Scale } from "../types";
import { getIconScale } from "../../utils/component";
import { IconName } from "../icon/types";
import { guid } from "../../utils/guid";
import { highlightText } from "../../utils/text";
import { useInteractive } from "../../controllers/useInteractive";
import { CSS, SLOTS, IDS } from "./resources";
import { styles } from "./autocomplete-item.scss";
import { createObserver } from "../../utils/observers";
import { getTextContentFromElements, slotChangeGetAssignedElements } from "../../utils/dom";
import { logger } from "../../utils/logger";

declare global {
  interface DeclareElements {
    "calcite-autocomplete-item": AutocompleteItem;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-autocomplete-background-color": "*";
    /**
     * Specifies the text color of the component's `description`.
     *
     * @public
     */
    "--calcite-autocomplete-description-text-color": "*";
    /**
     * Specifies the text color of the component's `heading`.
     *
     * @public
     */
    "--calcite-autocomplete-heading-text-color": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-autocomplete-text-color": "*";
  }
}

/** @public */
interface AutocompleteItemSlots {
  /**
   * A slot for adding non-actionable elements after content of the component.
   *
   * @public
   */
  "content-end": Node[];
  /**
   * A slot for adding non-actionable elements before content of the component.
   *
   * @public
   */
  "content-start": Node[];
}

/**
 * @public
 * @docGroup Autocomplete
 * @parent calcite-autocomplete
 */
export class AutocompleteItem extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: AutocompleteItemSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private descriptionSlotElements: Element[] = [];

  private headingSlotElements: Element[] = [];

  private headingAndDescriptionSlotObserver = createObserver("mutation", (entries) => {
    const isHeadingUpdated = entries.some((entry) =>
      this.headingSlotElements.some((element) => element.contains(entry.target)),
    );
    const isDescriptionUpdated = entries.some((entry) =>
      this.descriptionSlotElements.some((element) => element.contains(entry.target)),
    );

    if (isDescriptionUpdated) {
      this.updateDescription();
    }
    if (isHeadingUpdated) {
      this.updateHeading();
    }
  });

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region Public Properties

  /**
   * True when the item is highlighted from keyboard interaction.
   */
  @property({ useDefault: true }) active = false;

  /**
   * @public
   * @copyDoc
   */
  @property() description?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * The `id` attribute of the component
   */
  @property({ useDefault: true }) guid = IDS.host(guid());

  /**
   * @public
   * @copyDoc
   * @required
   */
  @property() heading?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconEnd?: IconName;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconFlipRtl?: FlipContext;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconStart?: IconName;

  /**
   * Pattern for highlighting text matches.
   */
  @property({ reflect: true }) inputValueMatchPattern?: RegExp;

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * @copyDoc
   */
  @property({ useDefault: true }) scale: Scale = "m";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) selected = false;

  /**
   * Specifies the component's value.
   *
   * @public
   */
  @property() value!: string;

  /**
   * The description text content provided via slot='description'.
   * @internal
   */
  @property() slottedDescription?: string;

  /**
   * The heading text content provided via slot='heading'.
   *
   * @readonly
   */
  @property() slottedHeading?: string;

  //#endregion

  //#region Public Methods

  /**
   * Requests selection by emitting the `calciteAutocompleteItemSelect` event. Selection state is managed by the parent `calcite-autocomplete`.
   */
  @method()
  requestSelection(): void {
    this.calciteAutocompleteItemSelect.emit();
  }

  //#endregion

  //#region Events

  /**
   * Fires when selection is requested.
   *
   * @public
   */
  calciteAutocompleteItemSelect = createEvent({ cancelable: false });

  /**
   * Fires whenever a property the parent autocomplete needs to know about is changed.
   */
  calciteInternalAutocompleteItemChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  connectedCallback(): void {
    if (this.headingSlotElements.length > 0) {
      this.updateHeading();
    }
    if (this.descriptionSlotElements.length > 0) {
      this.updateDescription();
    }
    this.headingAndDescriptionSlotObserver?.observe(this.el, {
      characterData: true,
      childList: true,
      subtree: true,
    });
  }

  override willUpdate(changes: PropertyValues<this>): void {
    if (
      this.hasUpdated &&
      (changes.has("description") ||
        changes.has("disabled") ||
        changes.has("heading") ||
        changes.has("label") ||
        changes.has("selected") ||
        changes.has("value") ||
        changes.has("slottedHeading") ||
        changes.has("slottedDescription"))
    ) {
      this.calciteInternalAutocompleteItemChange.emit();
    }
  }

  override disconnectedCallback(): void {
    this.headingAndDescriptionSlotObserver?.disconnect();
  }

  loaded(): void {
    if (!this.heading && !this.slottedHeading) {
      logger.warn(
        `${this.el.tagName} is missing heading. Please provide a heading as property or slot for the component to be accessible.`,
      );
    }
  }

  //#endregion

  //#region Private Methods

  private handleClick(event: MouseEvent): void {
    event.preventDefault();

    if (this.disabled) {
      return;
    }

    this.requestSelection();
  }

  private handleDescriptionSlotChange(event: Event): void {
    this.descriptionSlotElements = slotChangeGetAssignedElements(event);
    this.updateDescription();
  }

  private handleHeadingSlotChange(event: Event): void {
    this.headingSlotElements = slotChangeGetAssignedElements(event);
    this.updateHeading();
  }

  private updateDescription(): void {
    this.slottedDescription = getTextContentFromElements(this.descriptionSlotElements);
  }

  private updateHeading(): void {
    this.slottedHeading = getTextContentFromElements(this.headingSlotElements);
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const {
      active,
      description,
      heading,
      disabled,
      inputValueMatchPattern,
      slottedDescription,
      slottedHeading,
    } = this;
    return (
      <this.interactiveContainer disabled={disabled}>
        <div
          class={{
            [CSS.container]: true,
            [CSS.containerActive]: active && !disabled,
            [CSS.scale(this.scale)]: true,
          }}
          onClick={this.handleClick}
        >
          {this.renderIcon("start")}
          <slot name={SLOTS.contentStart} />
          <div class={CSS.contentCenter}>
            <div class={CSS.heading}>
              <slot name={SLOTS.heading} onSlotChange={this.handleHeadingSlotChange}>
                {highlightText({
                  text: slottedHeading || heading,
                  pattern: inputValueMatchPattern,
                })}
              </slot>
            </div>
            <div class={CSS.description}>
              <slot name={SLOTS.description} onSlotChange={this.handleDescriptionSlotChange}>
                {highlightText({
                  text: slottedDescription || description,
                  pattern: inputValueMatchPattern,
                })}
              </slot>
            </div>
          </div>
          <slot name={SLOTS.contentEnd} />
          {this.renderIcon("end")}
        </div>
      </this.interactiveContainer>
    );
  }

  private renderIcon(position: "start" | "end"): JsxNode {
    const { iconFlipRtl } = this;

    const icon = position === "start" ? this.iconStart : this.iconEnd;

    return icon ? (
      <calcite-icon
        class={position === "start" ? CSS.iconStart : CSS.iconEnd}
        flipRtl={iconFlipRtl === position || iconFlipRtl === "both"}
        icon={icon}
        scale={getIconScale(this.scale)}
      />
    ) : null;
  }

  //#endregion
}
