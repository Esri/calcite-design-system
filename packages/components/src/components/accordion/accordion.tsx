import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, JsxNode } from "@arcgis/lumina";
import { Appearance, Position, IconType, Scale, SelectionMode } from "../types";
import { createObserver } from "../../utils/observers";
import { RequestedItem } from "./types";
import { CSS } from "./resources";
import { styles } from "./accordion.scss";

declare global {
  interface DeclareElements {
    "calcite-accordion": Accordion;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-accordion-border-color": "*";
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-accordion-background-color": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-accordion-text-color": "*";
    /**
     * Specifies the component's main text color on hover.
     *
     * @public
     */
    "--calcite-accordion-text-color-hover": "*";
    /**
     * Specifies the component's main text color when pressed.
     *
     * @public
     */
    "--calcite-accordion-text-color-press": "*";
  }
}

/** @public */
interface AccordionSlots {
  /**
   * A slot for adding `calcite-accordion-item`s. `calcite-accordion` cannot be nested, however `calcite-accordion-item`s can.
   *
   * @public
   */
  "": Node[];
}

/**
 * @public
 * @docGroup Accordion
 * @deprecated in v5.2.0, removal target v7.0.0 - Use the `calcite-block-group` component instead.
 */
export class Accordion extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: AccordionSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private mutationObserver = createObserver("mutation", () => this.updateAccordionItems());

  //#endregion

  //#region Public Properties

  /**
   * Specifies the appearance of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) appearance: Extract<
    "solid" | "transparent",
    Appearance
  > = "solid";

  /**
   * Specifies the position of the expand and collapse icons within `calcite-accordion-item`s
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) iconPosition: Extract<"start" | "end", Position> =
    "end";

  /**
   * Specifies the type of the icon in the header.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) iconType: Extract<
    "chevron" | "caret" | "plus-minus",
    IconType
  > = "chevron";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the selection mode of the component.
   *
   * - `"multiple"` allows any number of selections.
   * - `"single"` allows only one selection.
   * - `"single-persist"` allows one selection and prevents de-selection.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionMode: Extract<
    "single" | "single-persist" | "multiple",
    SelectionMode
  > = "multiple";

  //#endregion

  //#region Events

  private calciteInternalAccordionChange = createEvent<RequestedItem>({
    cancelable: false,
  });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("calciteInternalAccordionItemSelect", this.updateActiveItemOnChange);
  }

  override connectedCallback(): void {
    this.mutationObserver?.observe(this.el, { childList: true });
    this.updateAccordionItems();
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("appearance") && (this.hasUpdated || this.appearance !== "solid")) ||
      (changes.has("iconPosition") && (this.hasUpdated || this.iconPosition !== "end")) ||
      (changes.has("iconType") && (this.hasUpdated || this.iconType !== "chevron")) ||
      (changes.has("scale") && (this.hasUpdated || this.scale !== "m")) ||
      (changes.has("selectionMode") && (this.hasUpdated || this.selectionMode !== "multiple"))
    ) {
      this.updateAccordionItems();
    }
  }

  loaded(): void {
    this.dispatchAccordionItemsSync();
  }

  override disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
  }

  //#endregion

  //#region Private Methods

  private updateActiveItemOnChange(event: CustomEvent): void {
    this.calciteInternalAccordionChange.emit({
      requestedAccordionItem: event.detail.requestedAccordionItem,
    });
    event.stopPropagation();
  }

  private updateAccordionItems(): void {
    this.el.querySelectorAll("calcite-accordion-item").forEach((item) => {
      item.appearance = this.appearance;
      item.iconPosition = this.iconPosition;
      item.iconType = this.iconType;
      item.scale = this.scale;
    });

    if (this.manager.loadedCalled) {
      this.dispatchAccordionItemsSync();
    }
  }

  private dispatchAccordionItemsSync(): void {
    // sync props on items across shadow DOM
    document.dispatchEvent(new CustomEvent("calciteInternalAccordionItemsSync"));
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const transparent = this.appearance === "transparent";
    return (
      <div
        class={{
          [CSS.transparent]: transparent,
          [CSS.accordion]: !transparent,
        }}
      >
        <slot />
      </div>
    );
  }

  //#endregion
}
