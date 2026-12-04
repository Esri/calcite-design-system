import interact from "interactjs";
import type { Interactable, ResizeEvent } from "@interactjs/types";
import { PropertyValues } from "lit";
import {
  createEvent,
  h,
  JsxNode,
  LitElement,
  method,
  property,
  setAttribute,
  state,
} from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { useDirection } from "@arcgis/lumina/controllers";
import { SLOTS as PANEL_SLOTS } from "../panel/resources";
import { getStylePixelValue } from "../../utils/dom";
import { createObserver } from "../../utils/observers";
import { toggleOpenClose } from "../../utils/openCloseComponent";
import { getDimensionClass } from "../../utils/dynamicClasses";
import { Height, LogicalFlowPosition, ResizeValues, Scale, Width } from "../types";
import { CSS_UTILITY, resizeShiftStep, resizeStep } from "../../utils/resources";
import { ariaValueFromSize } from "../../utils/aria";
import { useT9n } from "../../controllers/useT9n";
import { usePreventDocumentScroll } from "../../controllers/usePreventDocumentScroll";
import { FocusTrapOptions, useFocusTrap } from "../../controllers/useFocusTrap";
import { useSizeOverride } from "../../controllers/useSizeOverride";
import { useFocusable } from "../../controllers/useFocusable";
import { IconName } from "../icon/types";
import { Panel } from "../panel/panel";
import { HeadingLevel } from "../functional/Heading";
import {
  defaultEndMenuPlacement,
  FlipPlacement,
  LogicalPlacement,
  OverlayPositioning,
} from "../../utils/floating-ui";
import { useTopLayer } from "../../controllers/useTopLayer";
import { CSS, ICONS, IDS, SLOTS } from "./resources";
import { DisplayMode } from "./types";
import T9nStrings from "./assets/t9n/messages.en.json";
import { styles } from "./sheet.scss";

declare global {
  interface DeclareElements {
    "calcite-sheet": Sheet;
  }
}

/**
 * @slot - A slot for adding content.
 * @slot custom-content - A slot for displaying custom content in place of the built-in panel.
 * @slot alerts - A slot for adding `calcite-alert`s to the component.
 * @slot content-bottom - A slot for adding content below the unnamed (default) slot and - if populated - the `footer` slot.
 * @slot content-top - A slot for adding content above the unnamed (default) slot.
 * @slot header-actions-start - A slot for adding actions or content to the starting side of the component's header.
 * @slot header-actions-end - A slot for adding actions or content to the ending side of the component's header.
 * @slot header-top - A slot for adding custom content above the header actions and content.
 * @slot heading - A slot for adding content to the heading area of the default header. Takes precedence over the `heading` property.
 * @slot description - A slot for adding content to the description area of the default header. Takes precedence over the `description` property.
 * @slot header-content - A slot for adding custom content to the component's header.
 * @slot header-menu-actions - A slot for adding an overflow menu with actions inside a `calcite-dropdown`.
 * @slot fab - A slot for adding a `calcite-fab` (floating action button) to perform an action.
 * @slot footer - A slot for adding custom content to the component's footer. Should not be used with the `"footer-start"` or `"footer-end"` slots.
 * @slot footer-end - A slot for adding a trailing footer custom content. Should not be used with the `"footer"` slot.
 * @slot footer-start - A slot for adding a leading footer custom content. Should not be used with the `"footer"` slot.
 */
declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-sheet-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-sheet-border-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-sheet-corner-radius": "*";
    /**
     * Specifies the border color of the component's action menu and slotted popovers.
     *
     * @public
     */
    "--calcite-sheet-action-menu-border-color": "*";
    /**
     * Specifies the padding of the component's `content-top` slot.
     *
     * @public
     */
    "--calcite-sheet-content-top-space": "*";
    /**
     * Specifies the padding of the component's `content-bottom` slot.
     *
     * @public
     */
    "--calcite-sheet-content-bottom-space": "*";
    /**
     * Specifies the text color of the component's `description`.
     *
     * @public
     */
    "--calcite-sheet-description-text-color": "*";
    /**
     * Specifies the background color of the component's footer.
     *
     * @public
     */
    "--calcite-sheet-footer-background-color": "*";
    /**
     * Specifies the padding of the component's footer.
     *
     * @public
     */
    "--calcite-sheet-footer-space": "*";
    /**
     * Specifies the background color of the component's header actions.
     *
     * @public
     */
    "--calcite-sheet-header-action-background-color": "*";
    /**
     * Specifies the background color of the component's header actions when hovered.
     *
     * @public
     */
    "--calcite-sheet-header-action-background-color-hover": "*";
    /**
     * Specifies the background color of the component's header actions when pressed.
     *
     * @public
     */
    "--calcite-sheet-header-action-background-color-press": "*";
    /**
     * Specifies the text color of the component's header actions.
     *
     * @public
     */
    "--calcite-sheet-header-action-text-color": "*";
    /**
     * Specifies the text color of the component's header actions when pressed or hovered.
     *
     * @public
     */
    "--calcite-sheet-header-action-text-color-press": "*";
    /**
     * Specifies the background color of the component's header.
     *
     * @public
     */
    "--calcite-sheet-header-background-color": "*";
    /**
     * Specifies the padding of the component's `header-content` slot.
     *
     * @public
     */
    "--calcite-sheet-header-content-space": "*";
    /**
     * Specifies the padding of the component's `header-top` slot.
     *
     * @public
     */
    "--calcite-sheet-header-top-space": "*";
    /**
     * Specifies the text color of the component's `heading`.
     *
     * @public
     */
    "--calcite-sheet-heading-text-color": "*";
    /**
     * Specifies the color of the component's icon.
     *
     * @public
     */
    "--calcite-sheet-icon-color": "*";
    /**
     * Specifies the padding of the component's unnamed (default) slot.
     *
     * @public
     */
    "--calcite-sheet-space": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-sheet-shadow": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-sheet-text-color": "*";
    /**
     * Specifies the resize handle's background color.
     *
     * @public
     */
    "--calcite-sheet-resize-background-color": "*";
    /**
     * Specifies the resize handle's text color.
     *
     * @public
     */
    "--calcite-sheet-resize-icon-color": "*";
    /**
     * Specifies the background color of the component's scrim.
     *
     * @public
     */
    "--calcite-sheet-scrim-background": "*";
    /**
     * When `position` is `"inline-start"` or `"inline-end"`, specifies the component's width.
     *
     * @public
     */
    "--calcite-sheet-width": "*";
    /**
     * When `position` is `"inline-start"` or `"inline-end"`, specifies the component's maximum width.
     *
     * @public
     */
    "--calcite-sheet-max-width": "*";
    /**
     * When `position` is `"inline-start"` or `"inline-end"`, specifies the component's minimum width.
     *
     * @public
     */
    "--calcite-sheet-min-width": "*";
    /**
     * When `position` is `"block-start"` or `"block-end"`, specifies the component's height.
     *
     * @public
     */
    "--calcite-sheet-height": "*";
    /**
     * When `position` is `"block-start"` or `"block-end"`, specifies the component's maximum height.
     *
     * @public
     */
    "--calcite-sheet-max-height": "*";
    /**
     * When `position` is `"block-start"` or `"block-end"`, specifies the component's minimum height.
     *
     * @public
     */
    "--calcite-sheet-min-height": "*";
  }
}

/** @public */
interface SheetSlots {
  /**
   * A slot for adding custom content.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for displaying custom content in place of the built-in panel.
   *
   * @public
   */
  "custom-content": Node[];
  /**
   * A slot for adding `calcite-alert`s to the component.
   *
   * @public
   */
  alerts: Node[];
  /**
   * A slot for adding content below the unnamed (default) slot and - if populated - the `footer` slot.
   *
   * @public
   */
  "content-bottom": Node[];
  /**
   * A slot for adding content above the unnamed (default) slot.
   *
   * @public
   */
  "content-top": Node[];
  /**
   * A slot for adding actions or content to the starting side of the component's header.
   *
   * @public
   */
  "header-actions-start": Node[];
  /**
   * A slot for adding actions or content to the ending side of the component's header.
   *
   * @public
   */
  "header-actions-end": Node[];
  /**
   * A slot for adding custom content to the component's header.
   *
   * @public
   */
  "header-content": Node[];
  /**
   * A slot for adding custom content above the header actions and content.
   *
   * @public
   */
  "header-top": Node[];
  /**
   * A slot for adding an overflow menu with actions inside a `calcite-dropdown`.
   *
   * @public
   */
  "header-menu-actions": Node[];
  /**
   * A slot for adding a `calcite-fab` (floating action button) to perform an action.
   *
   * @public
   */
  fab: Node[];
  /**
   * A slot for adding content to the heading area of the default header. Takes precedence over the `heading` property.
   *
   * @public
   */
  heading: Node[];
  /**
   * A slot for adding content to the description area of the default header. Takes precedence over the `description` property.
   *
   * @public
   */
  description: Node[];
  /**
   * A slot for adding custom content to the component's footer. Should not be used with the `"footer-start"` or `"footer-end"` slots.
   *
   * @public
   */
  footer: Node[];
  /**
   * A slot for adding a trailing footer custom content. Should not be used with the `"footer"` slot.
   *
   * @public
   */
  "footer-end": Node[];
  /**
   * A slot for adding a leading footer custom content. Should not be used with the `"footer"` slot.
   *
   * @public
   */
  "footer-start": Node[];
}

/** @public */
export class Sheet extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: SheetSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private panelRef = createRef<Panel["el"]>();

  private contentRef = createRef<HTMLDivElement>();

  direction = useDirection();

  focusTrap = useFocusTrap<this>({
    triggerProp: "open",
    focusTrapOptions: {
      // scrim closes on click, so we let it take over
      clickOutsideDeactivates: () => !this.modal || this.embedded,
      escapeDeactivates: (event) => {
        if (!event.defaultPrevented && !this.disabled && !this.escapeDisabled) {
          this.open = false;
          event.preventDefault();
        }

        return false;
      },
    },
  })(this);

  usePreventDocumentScroll = usePreventDocumentScroll()(this);

  private interaction?: Interactable;

  messages = useT9n<typeof T9nStrings>();

  private mutationObserver = createObserver("mutation", () => this.handleMutationObserver());

  private _open = false;

  openProp = "opened" as const;

  transitionProp = "opacity" as const;

  private resizeHandleEl?: HTMLDivElement;

  transitionRef = createRef<HTMLDivElement>();

  private focusSetter = useFocusable<this>()(this).setFocus;

  private keyDownHandler = (event: KeyboardEvent): void => {
    const { defaultPrevented, key } = event;

    if (
      !defaultPrevented &&
      !this.disabled &&
      !this.escapeDisabled &&
      this.open &&
      key === "Escape"
    ) {
      event.preventDefault();
      this.open = false;
    }
  };

  private sizeOverride = useSizeOverride({
    targetElement: this.contentRef,
    getBounds: () => ({
      inline: {
        min: this.resizeValues.minInlineSize,
        max: this.resizeValues.maxInlineSize,
      },
      block: {
        min: this.resizeValues.minBlockSize,
        max: this.resizeValues.maxBlockSize,
      },
    }),
    onResize: () => this.updateResizeValues(),
  });

  private topLayer = useTopLayer<this>({
    disabledOverride: () => this.embedded,
    target: this.transitionRef,
  })(this);

  get preventDocumentScroll(): boolean {
    return !this.embedded && this.modal;
  }

  //#endregion

  //#region State Properties

  @state() private panelClosing = false;

  @state() resizeValues: ResizeValues = {
    inlineSize: null,
    blockSize: null,
    minInlineSize: null,
    minBlockSize: null,
    maxInlineSize: null,
    maxBlockSize: null,
  };

  //#endregion

  //#region Public Properties

  /**
   * @public
   * @copyDoc
   */
  @property() beforeClose?: (el: Sheet["el"]) => Promise<void>;

  /**
   * When `true`, disables the component's close button.
   *
   * @public
   */
  @property({ reflect: true }) closeDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property() description?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) disabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property() heading?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ type: Number, reflect: true }) headingLevel?: HeadingLevel;

  /**
   * Specifies an icon to display.
   *
   * @public
   */
  @property({ reflect: true, type: String }) icon?: IconName;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconFlipRtl = false;

  /**
   * When `true`, a busy indicator is displayed.
   *
   * @public
   */
  @property({ reflect: true }) loading = false;

  /**
   * @public
   * @copyDoc
   */
  @property() menuFlipPlacements?: FlipPlacement[];

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) menuOpen = false;

  /**
   * Determines where the action menu will be positioned.
   *
   * @public
   */
  @property({ reflect: true }) menuPlacement: LogicalPlacement = defaultEndMenuPlacement;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) overlayPositioning: OverlayPositioning = "absolute";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) scale: Scale = "m";

  /**
   * Specifies the component's display mode.
   *
   * - `"float"` separates content from main layout.
   * - `"overlay"` displays on top of center content.
   *
   * @public
   */
  @property({ reflect: true }) displayMode: DisplayMode = "overlay";

  /**
   * This internal property, managed by a containing calcite-shell, is used
   * to inform the component if special configuration or styles are needed
   */
  @property({ reflect: true }) embedded = false;

  /**
   * When `true`, disables the default close on escape behavior.
   *
   * @public
   */
  @property({ reflect: true }) escapeDisabled = false;

  /**
   * When `true` and `modal` is `false`, prevents focus trapping.
   *
   * @public
   */
  @property({ reflect: true }) focusTrapDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property() focusTrapOptions?: Partial<FocusTrapOptions>;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) height: Height = "m";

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

  /**
   * When `true`, displays a scrim blocking interaction underneath the component.
   *
   * @public
   */
  @property({ reflect: true }) modal = false;

  /**
   * When `true`, displays and positions the component.
   *
   * @public
   */
  @property({ reflect: true })
  get open(): boolean {
    return this._open;
  }
  set open(value: boolean) {
    const oldValue = this._open;
    if (value !== oldValue) {
      this.setOpenState(value);
    }
  }

  /**
   * Tracks the component's rendered open state and preserves its styles while `beforeClose` is pending.
   */
  @property({ reflect: true }) opened = false;

  /**
   * When `true` and `modal` is `true`, disables the closing of the component when clicked outside.
   *
   * @public
   */
  @property({ reflect: true }) outsideCloseDisabled = false;

  /**
   * Determines where the component will be positioned.
   *
   * @public
   */
  @property({ reflect: true }) position: LogicalFlowPosition = "inline-start";

  /**
   * When `true`, the component is resizable.
   *
   * @public
   */
  @property({ reflect: true }) resizable = false;

  /**
   * @public
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true }) topLayerDisabled = false;

  /**
   * Specifies the component's width.
   *
   * @public
   */
  @property({ reflect: true }) width: Extract<Width, Scale> = "m";

  //#endregion

  //#region Public Methods

  /**
   * @public
   * @copyDoc
   * @param options
   */
  @method()
  async scrollContentTo(options?: ScrollToOptions): Promise<void> {
    await this.panelRef.value?.scrollContentTo(options);
  }

  /**
   * Sets focus on the component's first focusable element.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => this.el, options);
  }

  /**
   * Updates the element(s) that are included in the component's focus-trap.
   *
   * @public
   * @param extraContainers - Additional elements to include in the focus trap. This is useful for including elements that may have related parts rendered outside the main focus trapping element.
   */
  @method()
  async updateFocusTrapElements(
    extraContainers?: FocusTrapOptions["extraContainers"],
  ): Promise<void> {
    this.focusTrap.setExtraContainers(extraContainers);
    this.focusTrap.updateContainerElements();
  }

  /**
   * Updates the component's size by setting its inline and/or block dimensions.
   *
   * Use this method to programmatically override the component's width (inline) and/or height (block).
   * Pass `null` to clear the override and revert to the default or CSS variable size.
   *
   * @public
   * @param size
   */
  @method()
  async updateSize(size: { inline?: number | null; block?: number | null }): Promise<void> {
    this.updateSizeInternal(size);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component is requested to be closed and before the closing transition begins.
   *
   * @public
   */
  calciteSheetBeforeClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is added to the DOM but not rendered, and before the opening transition begins.
   *
   * @public
   */
  calciteSheetBeforeOpen = createEvent({ cancelable: false });

  /**
   * Fires when the component is closed and animation is complete.
   *
   * @public
   */
  calciteSheetClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is open and animation is complete.
   *
   * @public
   */
  calciteSheetOpen = createEvent({ cancelable: false });

  /**
   * Fires when the content is scrolled.
   *
   * @public
   */
  calciteSheetScroll = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("keydown", this.keyDownHandler);
  }

  override connectedCallback(): void {
    this.mutationObserver?.observe(this.el, { childList: true, subtree: true });

    if (this.hasUpdated) {
      this.refreshResize();
    }
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      changes.has("opened") &&
      (this.hasUpdated || this.opened !== false) &&
      this.transitionRef.value
    ) {
      toggleOpenClose(this);
    }

    if (changes.has("modal") && this.hasUpdated) {
      this.requestUpdate("preventDocumentScroll", !this.embedded && changes.get("modal"));
    }

    if (
      (changes.has("open") && (this.hasUpdated || this.open !== false)) ||
      (changes.has("position") && (this.hasUpdated || this.position !== "inline-start")) ||
      (changes.has("resizable") && (this.hasUpdated || this.resizable !== false)) ||
      changes.has("disabled") ||
      changes.has("direction")
    ) {
      this.refreshResize();
    }
  }

  override updated(changes: PropertyValues<this>): void {
    if (
      !changes.has("open") &&
      (changes.has("focusTrapDisabled") || changes.has("modal")) &&
      this.open
    ) {
      if (this.focusTrapDisabledOverride()) {
        this.focusTrap.deactivate();
      } else {
        this.focusTrap.activate();
      }
    }
  }

  override disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
    this.embedded = false;
    this.cleanUpInteractions();
  }

  //#endregion

  //#region Private Methods

  private handleInternalPanelCloseClick(event: CustomEvent<void>): void {
    if (event.target !== this.panelRef.value) {
      return;
    }

    if (event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    this.open = false;
  }

  private handleInternalPanelScroll(event: CustomEvent<void>): void {
    if (event.target !== this.panelRef.value) {
      return;
    }

    event.stopPropagation();
    this.calciteSheetScroll.emit();
  }

  private handlePanelKeyDown(event: KeyboardEvent): void {
    if (this.escapeDisabled && event.key === "Escape") {
      event.preventDefault();
    }
  }

  private async setOpenState(value: boolean): Promise<void> {
    if (this.beforeClose && !value) {
      try {
        await this.beforeClose?.(this.el);
      } catch {
        return;
      }
    }

    const oldValue = this._open;
    this._open = value;
    this.requestUpdate("open", oldValue);

    if (value) {
      await this.componentOnReady();
    }

    this.opened = value;
  }

  private getResizeIcon(): IconName {
    const { position } = this;

    return position === "block-start" || position === "block-end"
      ? ICONS.dragVertical
      : ICONS.dragHorizontal;
  }

  private handleKeyDown(event: KeyboardEvent): void {
    const { key, defaultPrevented, shiftKey } = event;
    const {
      contentRef,
      position,
      resizable,
      resizeValues: { maxBlockSize, maxInlineSize, minBlockSize, minInlineSize },
    } = this;

    const arrowKeys =
      position === "block-end" || position === "block-start"
        ? ["ArrowUp", "ArrowDown"]
        : ["ArrowLeft", "ArrowRight"];

    const keys = [...arrowKeys, "Home", "End"];

    if (
      this.disabled ||
      !resizable ||
      !contentRef.value ||
      defaultPrevented ||
      !keys.includes(key)
    ) {
      return;
    }

    const rect = contentRef.value.getBoundingClientRect();
    const invertRTL = this.direction === "rtl" ? -1 : 1;
    const stepValue = shiftKey ? resizeShiftStep : resizeStep;

    switch (key) {
      case "ArrowUp":
        this.updateSizeInternal({
          block: rect.height + (position === "block-end" ? stepValue : -stepValue),
        });
        event.preventDefault();
        break;
      case "ArrowDown":
        this.updateSizeInternal({
          block: rect.height + (position === "block-end" ? -stepValue : stepValue),
        });
        event.preventDefault();
        break;
      case "ArrowLeft":
        this.updateSizeInternal({
          inline: rect.width + (position === "inline-end" ? stepValue : -stepValue) * invertRTL,
        });
        event.preventDefault();
        break;
      case "ArrowRight":
        this.updateSizeInternal({
          inline: rect.width + (position === "inline-end" ? -stepValue : stepValue) * invertRTL,
        });
        event.preventDefault();
        break;
      case "Home":
        this.updateSizeInternal(
          position === "block-start" || position === "block-end"
            ? { block: minBlockSize }
            : { inline: minInlineSize },
        );
        event.preventDefault();
        break;
      case "End":
        this.updateSizeInternal(
          position === "block-start" || position === "block-end"
            ? { block: maxBlockSize }
            : { inline: maxInlineSize },
        );
        event.preventDefault();
        break;
    }
  }

  /** Internal synchronous size-override update — calls the controller directly to avoid promise wrapping. */
  private updateSizeInternal(size: { inline?: number | null; block?: number | null }): void {
    if (!this.contentRef.value) {
      return;
    }

    this.sizeOverride.resize(size);
  }

  private cleanUpInteractions(): void {
    this.interaction?.unset();
  }

  private updateResizeValues(): void {
    const { contentRef } = this;
    if (!contentRef.value) {
      return;
    }

    const computedStyle = window.getComputedStyle(contentRef.value);

    this.resizeValues = {
      inlineSize: getStylePixelValue(computedStyle.inlineSize),
      blockSize: getStylePixelValue(computedStyle.blockSize),
      minInlineSize: getStylePixelValue(computedStyle.minInlineSize),
      minBlockSize: getStylePixelValue(computedStyle.minBlockSize),
      maxInlineSize: getStylePixelValue(computedStyle.maxInlineSize) || window.innerWidth,
      maxBlockSize: getStylePixelValue(computedStyle.maxBlockSize) || window.innerHeight,
    };
  }

  private refreshResize(): void {
    this.updateResizeValues();
    this.setUpResizeInteractions();
  }

  private setUpResizeInteractions(): void {
    this.cleanUpInteractions();

    const { contentRef, el, resizable, position, open, resizeHandleEl, disabled } = this;

    if (!contentRef.value || !open || !resizable || disabled || !resizeHandleEl) {
      return;
    }

    const rtl = this.direction === "rtl";

    const restrictSizeMin =
      this.resizeValues.minInlineSize === null || this.resizeValues.minBlockSize === null
        ? undefined
        : {
            width: this.resizeValues.minInlineSize,
            height: this.resizeValues.minBlockSize,
          };

    const restrictSizeMax =
      this.resizeValues.maxInlineSize === null || this.resizeValues.maxBlockSize === null
        ? undefined
        : {
            width: this.resizeValues.maxInlineSize,
            height: this.resizeValues.maxBlockSize,
          };

    this.interaction = interact(contentRef.value, {
      context: el.ownerDocument,
    }).resizable({
      edges: {
        top: position === "block-end" ? resizeHandleEl : false,
        right: position === (rtl ? "inline-end" : "inline-start") ? resizeHandleEl : false,
        bottom: position === "block-start" ? resizeHandleEl : false,
        left: position === (rtl ? "inline-start" : "inline-end") ? resizeHandleEl : false,
      },
      modifiers: [
        interact.modifiers.restrictSize({
          min: restrictSizeMin,
          max: restrictSizeMax,
        }),
      ],
      listeners: {
        move: ({ rect }: ResizeEvent) => {
          const isBlock = position === "block-start" || position === "block-end";
          this.updateSizeInternal(isBlock ? { block: rect.height } : { inline: rect.width });
        },
      },
    });
  }

  onBeforeOpen(): void {
    this.panelClosing = false;
    this.el.removeAttribute("data-closing");
    this.calciteSheetBeforeOpen.emit();
    this.topLayer.show();
  }

  onOpen(): void {
    if (this.focusTrapDisabled) {
      this.setFocus();
    }
    this.focusTrap.activate();
    this.calciteSheetOpen.emit();
  }

  onBeforeClose(): void {
    this.panelClosing = true;
    this.el.setAttribute("data-closing", "");
    this.calciteSheetBeforeClose.emit();
  }

  onClose(): void {
    this.panelClosing = false;
    this.el.removeAttribute("data-closing");
    this.calciteSheetClose.emit();
    this.focusTrap.deactivate();
    this.topLayer.hide();
  }

  private setResizeHandleEl(el: HTMLDivElement): void {
    this.resizeHandleEl = el;
    this.refreshResize();
  }

  private handleOutsideClose(): void {
    if (this.disabled || this.outsideCloseDisabled) {
      return;
    }

    this.open = false;
  }

  private handleMutationObserver(): void {
    this.focusTrap.updateContainerElements();
  }

  /** When `true`, prevents focus trapping for non-modal sheets. */
  focusTrapDisabledOverride(): boolean {
    return !this.modal && this.focusTrapDisabled;
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { resizable, position, resizeValues } = this;
    const dir = this.direction;
    const isBlockPosition = position === "block-start" || position === "block-end";
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, add a check for this.el.hasAttribute() before calling setAttribute() here */
    setAttribute(this.el, "aria-describedby", IDS.sheetContent);
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, replace "=" here with "??=" */
    this.el.ariaLabel = this.label;
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, replace "=" here with "??=" */
    this.el.ariaModal = this.modal ? "true" : "false";
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, replace "=" here with "??=" */
    this.el.role = "dialog";

    return (
      <div
        class={{
          [CSS.container]: true,
          [CSS.containerOpen]: this.opened,
          [CSS.containerEmbedded]: this.embedded,
          [CSS_UTILITY.rtl]: dir === "rtl",
          [getDimensionClass("width", this.width)]: true,
          [getDimensionClass("height", this.height)]: true,
        }}
        popover={!this.embedded ? "manual" : undefined}
        ref={this.transitionRef}
      >
        {this.modal ? <calcite-scrim class={CSS.scrim} onClick={this.handleOutsideClose} /> : null}
        <div class={CSS.content} id={IDS.sheetContent} inert={this.disabled} ref={this.contentRef}>
          <div class={CSS.contentContainer}>
            <slot name={SLOTS.customContent}>
              <calcite-panel
                class={CSS.panel}
                closable={!this.closeDisabled}
                closed={!this.opened && !this.panelClosing}
                description={this.description}
                disabled={this.disabled}
                focusTrapDisabled={true}
                heading={this.heading}
                headingLevel={this.headingLevel}
                icon={this.icon}
                iconFlipRtl={this.iconFlipRtl}
                loading={this.loading}
                menuFlipPlacements={this.menuFlipPlacements}
                menuOpen={this.menuOpen}
                menuPlacement={this.menuPlacement}
                messageOverrides={this.messageOverrides}
                oncalcitePanelClose={this.handleInternalPanelCloseClick}
                oncalcitePanelScroll={this.handleInternalPanelScroll}
                onKeyDown={this.handlePanelKeyDown}
                overlayPositioning={this.overlayPositioning}
                ref={this.panelRef}
                scale={this.scale}
                topLayerDisabled={this.topLayerDisabled}
              >
                <slot name={SLOTS.alerts} slot={PANEL_SLOTS.alerts} />
                <slot name={SLOTS.headerActionsStart} slot={PANEL_SLOTS.headerActionsStart} />
                <slot name={SLOTS.headerActionsEnd} slot={PANEL_SLOTS.headerActionsEnd} />
                <slot name={SLOTS.headerTop} slot={PANEL_SLOTS.headerTop} />
                <slot name={SLOTS.description} slot={PANEL_SLOTS.description} />
                <slot name={SLOTS.heading} slot={PANEL_SLOTS.heading} />
                <slot name={SLOTS.headerContent} slot={PANEL_SLOTS.headerContent} />
                <slot name={SLOTS.headerMenuActions} slot={PANEL_SLOTS.headerMenuActions} />
                <slot name={SLOTS.fab} slot={PANEL_SLOTS.fab} />
                <slot name={SLOTS.contentTop} slot={PANEL_SLOTS.contentTop} />
                <slot name={SLOTS.contentBottom} slot={PANEL_SLOTS.contentBottom} />
                <slot name={SLOTS.footerStart} slot={PANEL_SLOTS.footerStart} />
                <slot name={SLOTS.footer} slot={PANEL_SLOTS.footer} />
                <slot name={SLOTS.footerEnd} slot={PANEL_SLOTS.footerEnd} />
                <slot />
              </calcite-panel>
            </slot>
          </div>
          {resizable ? (
            <div
              ariaDisabled={this.disabled}
              ariaLabel={this.messages.resizeEnabled}
              ariaOrientation={isBlockPosition ? "vertical" : "horizontal"}
              ariaValueMax={ariaValueFromSize(
                isBlockPosition ? "block" : "inline",
                resizeValues.maxBlockSize,
                resizeValues.maxInlineSize,
              )}
              ariaValueMin={ariaValueFromSize(
                isBlockPosition ? "block" : "inline",
                resizeValues.minBlockSize,
                resizeValues.minInlineSize,
              )}
              ariaValueNow={ariaValueFromSize(
                isBlockPosition ? "block" : "inline",
                resizeValues.blockSize,
                resizeValues.inlineSize,
              )}
              class={CSS.resizeHandle}
              key="resize-handle"
              onKeyDown={this.handleKeyDown}
              ref={this.setResizeHandleEl}
              role="separator"
              tabIndex={this.disabled ? -1 : 0}
              touch-action="none"
            >
              <div class={CSS.resizeHandleBar}>
                <calcite-icon icon={this.getResizeIcon()} scale="s" />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  //#endregion
}
