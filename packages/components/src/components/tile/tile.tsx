import { LitElement, property, createEvent, h, method, state, JsxNode } from "@arcgis/lumina";
import { Alignment, Layout, Scale, SelectionAppearance, SelectionMode } from "../types";
import { slotChangeHasAssignedElement } from "../../utils/dom";
import { SelectableComponent } from "../../utils/selectableComponent";
import { IconName } from "../icon/types";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { Heading, HeadingLevel } from "../functional/Heading";
import { CSS, ICONS, SLOTS } from "./resources";
import { styles } from "./tile.scss";
import { isActivationKey } from "../../utils/key";

declare global {
  interface DeclareElements {
    "calcite-tile": Tile;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * When the parent `calcite-tile-group` has a `selectionMode` that is not `"none"`, specifies the color of the component's selection elements, such as the radio, checkbox, and border.
     *
     * @public
     */
    "--calcite-tile-accent-color-press": "*";
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-tile-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-tile-border-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-tile-corner-radius": "*";
    /**
     * Specifies the component's `heading` text color.
     *
     * @public
     */
    "--calcite-tile-heading-text-color": "*";
    /**
     * When `href` is present, specifies the component's link color.
     *
     * @public
     */
    "--calcite-tile-link-color": "*";
    /**
     * Specifies the shadow around the component.
     *
     * @public
     */
    "--calcite-tile-shadow": "*";
    /**
     * Specifies the component's `description` and `icon` text color, but not the `heading` text color.
     *
     * @public
     */
    "--calcite-tile-text-color": "*";
    /**
     * Specifies the component's link text color.
     *
     * @public
     */
    "--calcite-tile-link-text-color": "*";
  }
}

/** @public */
interface TileSlots {
  /**
   * A slot for adding non-actionable elements before the component's content.
   *
   * @public
   */
  "content-start": Node[];
  /**
   * A slot for adding non-actionable elements after the component's content.
   *
   * @public
   */
  "content-end": Node[];
  /**
   * A slot for adding non-actionable elements above the component's content.
   *
   * @deprecated in v6.0.0, removal target v7.0.0 - Use the `content-start` slot instead.
   * @public
   */
  "content-top": Node[];
  /**
   * A slot for adding non-actionable elements below the component's content.
   *
   * @deprecated in v6.0.0, removal target v7.0.0 - Use the `content-end` slot instead.
   * @public
   */
  "content-bottom": Node[];
}

/**
 * @public
 * @docGroup Tiles
 */
export class Tile extends LitElement implements SelectableComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: TileSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private containerEl?: HTMLDivElement;

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  @state() hasContentBottom = false;

  @state() hasContentEnd = false;

  @state() hasContentStart = false;

  @state() hasContentTop = false;

  //#endregion

  //#region Public Properties

  /**
   * Specifies alignment of the component's content.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) alignment: Exclude<Alignment, "end"> = "start";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) description?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) heading?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ type: Number, reflect: true }) headingLevel?: HeadingLevel;

  /**
   * Specifies the URL for the component.
   *
   * @public
   */
  @property({ reflect: true }) href?: string;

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
   * When `true`, enables the tile to be focused, and allows the `calciteTileSelect` to emit.
   * This is set to `true` by a parent Tile Group component.
   */
  @property({ useDefault: true }) interactive = false;

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * Specifies the layout of the component's content.
   *
   * Use `"vertical"` to stack the `icon` above the `heading` and `description`, and `"horizontal"` to place the `icon` beside them.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) layout: Extract<
    Layout,
    "horizontal" | "vertical"
  > = "horizontal";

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
   * Specifies the component's selection appearance.
   *
   * - `"icon"` displays a checkmark or dot.
   * - `"highlight"` changes the background color.
   *
   * This property is set by the parent tile-group.
   */
  @property({ reflect: true, useDefault: true }) selectionAppearance: Extract<
    "icon" | "highlight",
    SelectionAppearance
  > = "icon";

  /**
   * Specifies the selection mode.
   *
   * - `"multiple"` allows any number of selected items.
   * - `"single"` allows only one selected item.
   * - `"single-persist"` allows only one selected item and prevents de-selection.
   * - `"none"` allows no selected items.
   *
   * This property is set by the parent tile-group.
   */
  @property({ reflect: true, useDefault: true }) selectionMode: Extract<
    "multiple" | "none" | "single" | "single-persist",
    SelectionMode
  > = "none";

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
    return this.focusSetter(() => (this.interactive ? this.containerEl : undefined), options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the selected state of the component changes.
   *
   * @public
   */
  calciteTileSelect = createEvent();

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("keydown", this.keyDownHandler);
  }

  //#endregion

  //#region Private Methods

  private clickHandler(): void {
    if (this.interactive) {
      this.setFocus();
      this.handleSelectEvent();
    }
  }

  private handleSelectEvent(): void {
    if (
      this.disabled ||
      !this.interactive ||
      (this.selectionMode === "single-persist" && this.selected === true)
    ) {
      return;
    }
    this.calciteTileSelect.emit();
  }

  private handleSlotChange(event: Event): void {
    const hasAssignedElement = slotChangeHasAssignedElement(event);
    const slotName = (event.target as HTMLSlotElement).name;

    if (slotName === SLOTS.contentEnd) {
      this.hasContentEnd = hasAssignedElement;
    } else if (slotName === SLOTS.contentStart) {
      this.hasContentStart = hasAssignedElement;
    } else if (slotName === SLOTS.contentBottom) {
      this.hasContentBottom = hasAssignedElement;
    } else if (slotName === SLOTS.contentTop) {
      this.hasContentTop = hasAssignedElement;
    }
  }

  private setContainerEl(el: HTMLDivElement): void {
    this.containerEl = el;
  }

  private keyDownHandler(event: KeyboardEvent): void {
    if (!this.href && event.target === this.el && isActivationKey(event.key)) {
      this.handleSelectEvent();
      event.preventDefault();
    }
  }

  //#endregion

  //#region Rendering

  private renderSelectionIcon(): JsxNode {
    const { selected, selectionAppearance, selectionMode } = this;
    if (selectionAppearance === "icon" && selectionMode !== "none") {
      return (
        <calcite-icon
          class={CSS.selectionIcon}
          icon={
            selected
              ? selectionMode === "multiple"
                ? ICONS.selectedMultiple
                : ICONS.selectedSingle
              : selectionMode === "multiple"
                ? ICONS.unselectedMultiple
                : ICONS.unselectedSingle
          }
          scale="s"
        />
      );
    }
    return;
  }

  private renderTile(): JsxNode {
    const {
      description,
      disabled,
      hasContentBottom,
      hasContentEnd,
      hasContentStart,
      hasContentTop,
      heading,
      headingLevel,
      icon,
      iconFlipRtl,
      interactive,
      selectionMode,
    } = this;
    const disableInteraction = Boolean(this.href) || !interactive;
    const role =
      selectionMode === "multiple" && interactive
        ? "checkbox"
        : selectionMode !== "none" && interactive
          ? "radio"
          : interactive
            ? "button"
            : undefined;
    const hasContent = !!(description || heading || icon);
    const hasOnlyContentStartAndEnd =
      !hasContent && (hasContentStart || hasContentTop) && (hasContentEnd || hasContentBottom);
    return (
      <div
        ariaChecked={selectionMode !== "none" && interactive ? this.selected : undefined}
        ariaDisabled={disableInteraction ? disabled : undefined}
        ariaLabel={role && this.label}
        class={{
          [CSS.container]: true,
          [CSS.interactive]: interactive,
          [CSS.row]: true,
          [CSS.selected]: this.selected,
        }}
        onClick={this.clickHandler}
        ref={this.setContainerEl}
        role={role}
        tabIndex={disableInteraction ? undefined : 0}
      >
        {this.renderSelectionIcon()}
        <div
          class={{
            [CSS.contentContainer]: true,
            [CSS.contentContainerHasContent]: hasContent,
            [CSS.contentContainerHasOnlyContentStartAndEnd]: hasOnlyContentStartAndEnd,
          }}
        >
          <slot name={SLOTS.contentStart} onSlotChange={this.handleSlotChange} />
          <slot name={SLOTS.contentTop} onSlotChange={this.handleSlotChange} />
          {icon && <calcite-icon class={CSS.icon} flipRtl={iconFlipRtl} icon={icon} scale="l" />}
          <div class={{ [CSS.textContentContainer]: true, [CSS.row]: true }}>
            <div class={CSS.textContent}>
              {heading && (
                <Heading class={CSS.heading} level={headingLevel}>
                  {heading}
                </Heading>
              )}
              {description && <div class={CSS.description}>{description}</div>}
            </div>
          </div>
          <slot name={SLOTS.contentEnd} onSlotChange={this.handleSlotChange} />
          <slot name={SLOTS.contentBottom} onSlotChange={this.handleSlotChange} />
        </div>
      </div>
    );
  }

  override render(): JsxNode {
    const { disabled } = this;

    return (
      <this.interactiveContainer disabled={disabled}>
        {this.href ? (
          <calcite-link disabled={disabled} href={this.href}>
            {this.renderTile()}
          </calcite-link>
        ) : (
          this.renderTile()
        )}
      </this.interactiveContainer>
    );
  }

  //#endregion
}
