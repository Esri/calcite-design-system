import { PropertyValues, isServer } from "lit";
import { createRef } from "lit/directives/ref.js";
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  state,
  JsxNode,
} from "@arcgis/lumina";
import { focusElement, slotChangeHasAssignedElement } from "../../utils/dom";
import { Appearance, Kind, Scale, SelectionMode } from "../types";
import { isActivationKey } from "../../utils/key";
import { getIconScale } from "../../utils/component";
import { IconName } from "../icon/types";
import { useT9n } from "../../controllers/useT9n";
import type { ChipGroup } from "../chip-group/chip-group";
import type { Action } from "../action/action";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, SLOTS, ICONS } from "./resources";
import { styles } from "./chip.scss";

declare global {
  interface DeclareElements {
    "calcite-chip": Chip;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-chip-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-chip-border-color": "*";
    /**
     * Specifies the component's close element icon color.
     *
     * @public
     */
    "--calcite-chip-close-icon-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-chip-corner-radius": "*";
    /**
     * Specifies the component's icon color.
     *
     * @public
     */
    "--calcite-chip-icon-color": "*";
    /**
     * Specifies the component's selection element icon color when active.
     *
     * @public
     */
    "--calcite-chip-select-icon-color-press": "*";
    /**
     * Specifies the component's selection element icon color.
     *
     * @public
     */
    "--calcite-chip-select-icon-color": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-chip-text-color": "*";
  }
}

/** @public */
interface ChipSlots {
  /**
   * A slot for adding text.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding an image.
   *
   * @public
   */
  image: Node[];
}

/**
 * @public
 * @docGroup Chips
 */
export class Chip extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ChipSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private closeButtonRef = createRef<Action["el"]>();

  private containerRef = createRef<HTMLDivElement>();

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  @state() private hasImage = false;

  @state() private hasText = false;

  //#endregion

  //#region Public Properties

  /**
   * Specifies the appearance style of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) appearance: Extract<
    "outline" | "outline-fill" | "solid",
    Appearance
  > = "solid";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) closable = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) closed = false;

  /**
   * When `true`, the component closes when the Delete or Backspace key is pressed while focused.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) closeOnDelete = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) icon?: IconName;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) iconFlipRtl = false;

  /**
   * When true, enables the chip to be focused, and allows the `calciteChipSelect` to emit.
   * This is set to `true` by a parent Chip Group component.
   */
  @property({ useDefault: true }) interactive = false;

  /**
   * Specifies the component's kind, which determines border and background styling, if applicable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) kind: Extract<
    "brand" | "inverse" | "neutral",
    Kind
  > = "neutral";

  /**
   * @public
   * @copyDoc
   * @required
   */
  @property() label!: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  @property() parentChipGroup?: ChipGroup["el"];

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) selected = false;

  /**
   * This internal property, managed by a containing `calcite-chip-group`, is
   * conditionally set based on the `selectionMode` of the parent
   */
  @property({ useDefault: true }) selectionMode: Extract<
    "multiple" | "single" | "single-persist" | "none",
    SelectionMode
  > = "none";

  /**
   * Specifies the component's value.
   *
   * @public
   */
  @property() value: any;

  //#endregion

  //#region Public Methods

  /**
   * Sets focus on the component.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => {
      if (this.interactive) {
        return this.containerRef.value;
      } else if (this.closable) {
        return this.closeButtonRef.value;
      }
      return;
    }, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component's close button is selected.
   *
   * @public
   */
  calciteChipClose = createEvent({ cancelable: false });

  /**
   * Fires when the selected state of the component changes.
   *
   * @public
   */
  calciteChipSelect = createEvent({ cancelable: false });

  calciteInternalChipSelect = createEvent({ cancelable: false });

  calciteInternalSyncSelectedChips = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("keydown", this.keyDownHandler);
    this.listen("click", this.clickHandler);
  }

  async load(): Promise<void> {
    if (!isServer) {
      this.updateHasText();
    }
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (changes.has("selected") && this.hasUpdated) {
      this.watchSelected(this.selected);
    }
  }

  loaded(): void {
    if (this.selectionMode !== "none" && this.interactive && this.selected) {
      this.handleSelectionPropertyChange(this.selected);
    }
  }

  //#endregion

  //#region Private Methods

  private watchSelected(selected: boolean): void {
    if (this.selectionMode === "none") {
      return;
    }
    this.handleSelectionPropertyChange(selected);
  }

  private keyDownHandler(event: KeyboardEvent): void {
    if (event.target === this.el) {
      switch (event.key) {
        case " ":
        case "Enter":
          if (!event.defaultPrevented) {
            this.handleEmittingEvent();
            event.preventDefault();
          }
          break;
        case "Backspace":
        case "Delete":
          if (this.closable && !this.closed && this.closeOnDelete) {
            event.preventDefault();
            this.close();
          }
          break;
      }
    }
  }

  private clickHandler(): void {
    if (!this.interactive && this.closable) {
      focusElement(this.closeButtonRef.value);
    }
  }

  private handleDefaultSlotChange(): void {
    this.updateHasText();
  }

  private close(): void {
    this.calciteChipClose.emit();
    this.selected = false;
    this.closed = true;
  }

  private closeButtonKeyDownHandler(event: KeyboardEvent): void {
    if (isActivationKey(event.key)) {
      event.preventDefault();
      this.close();
    }
  }

  private updateHasText() {
    this.hasText = this.el.textContent.trim().length > 0;
  }

  private handleSlotImageChange(event: Event): void {
    this.hasImage = slotChangeHasAssignedElement(event);
  }

  private handleEmittingEvent(): void {
    if (this.interactive) {
      this.calciteChipSelect.emit();
    }
  }

  private handleSelectionPropertyChange(selected: boolean): void {
    if (this.selectionMode === "single") {
      this.calciteInternalSyncSelectedChips.emit();
    }
    const selectedInParent = this.parentChipGroup?.selectedItems.includes(this.el);

    if (!selectedInParent && selected && this.selectionMode !== "multiple") {
      this.calciteInternalChipSelect.emit();
    }
    if (this.selectionMode !== "single") {
      this.calciteInternalSyncSelectedChips.emit();
    }
  }

  //#endregion

  //#region Rendering

  private renderChipImage(): JsxNode {
    return (
      <div class={CSS.imageContainer}>
        <slot name={SLOTS.image} onSlotChange={this.handleSlotImageChange} />
      </div>
    );
  }

  private renderSelectionIcon(): JsxNode {
    const icon =
      this.selectionMode === "multiple"
        ? this.selected
          ? ICONS.checkedMultiple
          : ICONS.uncheckedMultiple
        : this.selected
          ? ICONS.checkedSingle
          : undefined;

    return (
      <div
        class={{
          [CSS.selectIcon]: true,
          [CSS.selectIconActive]: this.selectionMode === "multiple" || this.selected,
        }}
      >
        {icon ? <calcite-icon icon={icon} scale={getIconScale(this.scale)} /> : null}
      </div>
    );
  }

  private renderCloseButton(): JsxNode {
    return (
      <div class={CSS.closeArea} onClick={this.close}>
        <calcite-action
          class={CSS.close}
          icon={ICONS.close}
          onKeyDown={this.closeButtonKeyDownHandler}
          ref={this.closeButtonRef}
          scale={this.scale}
          text={this.messages.dismissLabel}
        />
      </div>
    );
  }

  private renderIcon(): JsxNode {
    return (
      <calcite-icon
        class={CSS.chipIcon}
        flipRtl={this.iconFlipRtl}
        icon={this.icon}
        scale={getIconScale(this.scale)}
      />
    );
  }

  override render(): JsxNode {
    const { disabled } = this;
    const disableInteraction = disabled || (!disabled && !this.interactive);
    const role =
      this.selectionMode === "multiple" && this.interactive
        ? "checkbox"
        : this.selectionMode !== "none" && this.interactive
          ? "radio"
          : this.interactive
            ? "button"
            : "img";
    const ariaChecked =
      this.selectionMode !== "none" && this.interactive ? this.selected : undefined;
    const content = (
      <>
        {this.selectionMode !== "none" && this.renderSelectionIcon()}
        {this.renderChipImage()}
        {this.icon && this.renderIcon()}
        <span class={CSS.title}>
          <slot onSlotChange={this.handleDefaultSlotChange} />
        </span>
      </>
    );
    return (
      <this.interactiveContainer disabled={disabled}>
        <div
          ariaChecked={this.closable ? undefined : ariaChecked}
          ariaLabel={this.closable ? undefined : this.label}
          class={{
            [CSS.container]: true,
            [CSS.textSlotted]: this.hasText,
            [CSS.imageSlotted]: this.hasImage,
            [CSS.selectable]: this.selectionMode !== "none",
            [CSS.multiple]: this.selectionMode === "multiple",
            [CSS.single]:
              this.selectionMode === "single" || this.selectionMode === "single-persist",
            [CSS.selected]: this.selected,
            [CSS.closable]: this.closable,
            [CSS.nonInteractive]: !this.interactive,
            [CSS.isCircle]:
              !this.closable &&
              !this.hasText &&
              (!this.icon || !this.hasImage) &&
              (this.selectionMode === "none" ||
                (!!this.selectionMode && this.selectionMode !== "multiple" && !this.selected)),
          }}
          onClick={this.closable ? undefined : this.handleEmittingEvent}
          ref={this.closable ? undefined : this.containerRef}
          role={this.closable ? undefined : role}
          tabIndex={this.closable ? undefined : disableInteraction ? -1 : 0}
        >
          {this.closable ? (
            <div
              ariaChecked={ariaChecked}
              ariaLabel={this.label}
              class={CSS.primary}
              onClick={this.handleEmittingEvent}
              ref={this.containerRef}
              role={role}
              tabIndex={disableInteraction ? -1 : 0}
            >
              {content}
            </div>
          ) : (
            content
          )}
          {this.closable && this.renderCloseButton()}
        </div>
      </this.interactiveContainer>
    );
  }

  //#endregion
}
