import interact from "interactjs";
import type { Interactable, ResizeEvent } from "@interactjs/types";
import { type PropertyValues } from "lit";
import {
  createEvent,
  h,
  JsxNode,
  LitElement,
  method,
  property,
  state,
  ToEvents,
} from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { useDirection } from "@arcgis/lumina/controllers";
import {
  getStylePixelValue,
  slotChangeGetAssignedElements,
  slotChangeHasAssignedElement,
} from "../../utils/dom";
import { createObserver } from "../../utils/observers";
import { getDimensionClass } from "../../utils/dynamicClasses";
import type { Height, Layout, Position, ResizeValues, Scale, Width } from "../types";
import { CSS_UTILITY, resizeShiftStep, resizeStep } from "../../utils/resources";
import { ariaValueFromSize } from "../../utils/aria";
import { useT9n } from "../../controllers/useT9n";
import { useSizeOverride } from "../../controllers/useSizeOverride";
import type { ActionBar } from "../action-bar/action-bar";
import { isActionBar } from "../action-bar/resources";
import type { IconName } from "../icon/types";
import { styles as animationStyles } from "../../styles/component/animation.scss";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, ICONS, SLOTS } from "./resources";
import type { DisplayMode } from "./types";
import { styles } from "./shell-panel.scss";

export type ShellPanelSizingData = {
  availableSize: number;
};

type ShellSizingDataProvider = (axis: "inline" | "block") => ShellPanelSizingData | null;

declare global {
  interface DeclareElements {
    "calcite-shell-panel": ShellPanel;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-shell-panel-background-color": "*";
    /**
     * When `displayMode` is `"float-all"`, specifies the component's border color.
     *
     * @public
     */
    "--calcite-shell-panel-border-color": "*";
    /**
     * When `displayMode` is `"float-all"`, specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-shell-panel-corner-radius": "*";
    /**
     * When `layout` is `horizontal`, or `layout` is `vertical` and `displayMode` is `float-content` or `float-all`, specifies the component's height.
     *
     * @public
     */
    "--calcite-shell-panel-height": "*";
    /**
     * When `layout` is `horizontal`, or `layout` is `vertical` and `displayMode` is `float-content`, specifies the component's maximum height.
     *
     * @public
     */
    "--calcite-shell-panel-max-height": "*";
    /**
     * When `layout` is `horizontal`, or `layout` is `vertical` and `displayMode` is `float-content`, specifies the component's minimum height.
     *
     * @public
     */
    "--calcite-shell-panel-min-height": "*";
    /**
     * Specifies the component's maximum width.
     *
     * @public
     */
    "--calcite-shell-panel-max-width": "*";
    /**
     * Specifies the resize handle's text color.
     *
     * @public
     */
    "--calcite-shell-panel-resize-icon-color": "*";
    /**
     * When `displayMode` is `float-all`, `float-content`, or `overlay`, specifies the component's shadow.
     *
     * @public
     */
    "--calcite-shell-panel-shadow": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-shell-panel-text-color": "*";
    /**
     * Specifies the component's width.
     *
     * @public
     */
    "--calcite-shell-panel-width": "*";
    /**
     * Specifies the component's z-index value.
     *
     * @public
     */
    "--calcite-shell-panel-z-index": "*";
  }
}

/** @public */
interface ShellPanelSlots {
  /**
   * A slot for adding custom content.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding a `calcite-action-bar` to the component.
   *
   * @public
   */
  "action-bar": Node[];
}

/**
 * @public
 * @docGroup Shell
 * @parent calcite-shell
 */
export class ShellPanel extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ShellPanelSlots;

  //#endregion

  //#region Static Members

  static override styles = [styles, animationStyles];

  //#endregion

  //#region Private Properties

  direction = useDirection();

  private resizeHandleRef = createRef<HTMLDivElement>();

  private interaction?: Interactable;

  private actionBars: ActionBar["el"][] = [];

  private actionBar?: ActionBar["el"];

  /** The layout last derived for the slotted action bar, so it isn't mistaken for a developer-set layout. */
  private derivedActionBarLayout?: ActionBar["layout"];

  private actionBarContainerEl?: HTMLDivElement;

  private actionBarResizeObserver = createObserver("resize", () => this.updateActionBarSize());

  private handleActionBarExpand = (): void => {
    this.isActionBarExpanded = true;
  };

  private handleActionBarCollapse = (): void => {
    this.isActionBarExpanded = false;
  };

  private contentRef = createRef<HTMLDivElement>();

  private containerRef = createRef<HTMLDivElement>();

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  private sizeOverride = useSizeOverride({
    targetElement: this.contentRef,
    getBounds: () => ({
      inline: {
        min: this.resizeValues.minInlineSize,
        max: this.getMaxInlineSize(),
      },
      block: {
        min: this.resizeValues.minBlockSize,
        max: this.getMaxBlockSize(),
      },
    }),
    onResize: (resizeValues) => {
      this.resizeValues = resizeValues;
    },
  });

  //#endregion

  //#region State Properties

  @state() resizeValues: ResizeValues = {
    inlineSize: null,
    blockSize: null,
    minInlineSize: null,
    minBlockSize: null,
    maxInlineSize: null,
    maxBlockSize: null,
  };

  @state() isActionBarExpanded = false;

  @state() hasHeader = false;

  //#endregion

  //#region Public Properties

  /**
   * Specifies the placement of the `calcite-action-bar` (when slotted).
   *
   * When set, the `calcite-action-bar`'s `layout` is derived from this value: `"top"` and `"bottom"` use `"horizontal"`, while `"start"` and `"end"` use `"vertical"`.
   * A `"horizontal"` or `"grid"` `layout` set on the `calcite-action-bar` takes precedence. Since `"vertical"` is the `calcite-action-bar`'s default, it is always derived.
   *
   * @public
   */
  @property({ reflect: true }) actionBarPosition?: Position;

  /**
   * When `true`, hides the component's content area.
   *
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) collapsed = false;

  /**
   * Specifies the component's display mode.
   *
   * - `"dock"` displays at full height adjacent to center content.
   * - `"overlay"` displays at full height on top of center content.
   * - `"float-content"` does not display at full height with content separately detached from `calcite-action-bar` on top of center content.
   * - `"float-all"` detaches the `calcite-panel` and `calcite-action-bar` on top of center content.
   *
   * @public
   */
  @property({ reflect: true }) displayMode: DisplayMode = "dock";

  /**
   * Specifies the component's direction.
   *
   * @public
   * @deprecated in v5.0.0, removal target v7.0.0 - No longer necessary.
   */
  @property({ reflect: true }) layout: Extract<"horizontal" | "vertical", Layout> = "vertical";

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * Specifies the component's position. Will be flipped when the element direction is right-to-left (`"rtl"`).
   *
   * @public
   * @deprecated in v5.0.0, removal target v7.0.0 - No longer necessary.
   */
  @property({ reflect: true }) position: Extract<"start" | "end", Position> = "start";

  /**
   * When `true` and `displayMode` is `"dock"` or `"overlay"`, the component's content area is resizable.
   *
   * @public
   */
  @property({ reflect: true }) resizable = false;

  @property() shellSizingDataProvider?: ShellSizingDataProvider;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) height?: Height;

  /**
   * Specifies the component's width.
   *
   * @public
   */
  @property({ reflect: true }) width: Extract<Width, Scale> = "m";

  //#endregion

  //#region Public Methods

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

  calciteInternalShellPanelActionBarPositionChange = createEvent({ cancelable: false });

  calciteInternalShellPanelResizableChange = createEvent({ cancelable: false });

  calciteInternalShellPanelResizeEnd = createEvent({ cancelable: false });

  calciteInternalShellPanelResizeStart = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is collapsed.
   *
   * @public
   */
  calciteShellPanelCollapse = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is expanded.
   *
   * @public
   */
  calciteShellPanelExpand = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen<ToEvents<ActionBar>["calciteActionBarExpand"]>(
      "calciteActionBarExpand",
      this.handleActionBarExpandEvent,
    );
    this.listen<ToEvents<ActionBar>["calciteActionBarCollapse"]>(
      "calciteActionBarCollapse",
      this.handleActionBarCollapseEvent,
    );
  }

  override connectedCallback(): void {
    if (this.hasUpdated) {
      this.refreshResize();
      this.syncActionBarExpandedState();
    }
  }

  load(): void {
    this.listenOn(window, "resize", this.handleWindowResize);
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    let shouldRefreshResize = false;

    if (changes.has("layout") && (this.hasUpdated || this.layout !== "vertical")) {
      this.setActionBarLayout(this.actionBar);
      this.updateSizeInternal({ inline: null, block: null }); // we clear sizing as it won't be applicable across axes
      shouldRefreshResize = true;
    }

    if (
      (changes.has("direction") && this.hasUpdated) ||
      (changes.has("displayMode") && this.hasUpdated) ||
      (changes.has("position") && (this.hasUpdated || this.position !== "start"))
    ) {
      shouldRefreshResize = true;
    }

    if (
      (changes.has("collapsed") && (this.hasUpdated || this.collapsed !== false)) ||
      (changes.has("resizable") && (this.hasUpdated || this.resizable !== false))
    ) {
      shouldRefreshResize = this.resizable && !this.collapsed;

      if (!shouldRefreshResize) {
        this.cleanUpInteractions();
      }
    }

    if (shouldRefreshResize) {
      this.refreshResize();
    }
    if ((changes.has("actionBarPosition") || changes.has("position")) && this.hasUpdated) {
      this.setActionBarLayout(this.actionBar);
    }
    if (changes.has("resizable") && this.hasUpdated) {
      this.calciteInternalShellPanelResizableChange.emit();
    }
    if (changes.has("collapsed") && this.hasUpdated) {
      if (this.collapsed) {
        this.calciteShellPanelCollapse.emit();
      } else {
        this.calciteShellPanelExpand.emit();
      }
    }
  }

  override updated(changes: PropertyValues<this>): void {
    if (changes.has("actionBarPosition")) {
      this.calciteInternalShellPanelActionBarPositionChange.emit();
    }
  }

  override disconnectedCallback(): void {
    this.cleanUpInteractions();

    if (this.actionBarContainerEl) {
      this.actionBarResizeObserver?.unobserve(this.actionBarContainerEl);
    }
    if (this.actionBar) {
      this.actionBarResizeObserver?.unobserve(this.actionBar);
    }
  }

  //#endregion

  //#region Private Methods

  private handleWindowResize(): void {
    if (this.resizable && !this.collapsed) {
      this.refreshResize();
    }
  }

  /** Internal synchronous size-override update — calls the controller directly to avoid promise wrapping. */
  private updateSizeInternal(size: { inline?: number | null; block?: number | null }): void {
    if (!this.contentRef.value) {
      return;
    }
    const { block } = this.sizeOverride.resize(size);

    if (size.block === undefined) {
      return;
    }

    if (typeof block === "number") {
      this.el.style.setProperty("--calcite-internal-shell-panel-resized-block-size", `${block}px`);
    } else {
      this.el.style.removeProperty("--calcite-internal-shell-panel-resized-block-size");
    }
  }

  private handleKeyDown(event: KeyboardEvent): void {
    const { key, defaultPrevented, shiftKey } = event;
    const {
      position,
      layout,
      resizable,
      contentRef,
      resizeValues: { maxBlockSize, maxInlineSize, minBlockSize, minInlineSize },
    } = this;

    const arrowKeys =
      layout === "horizontal" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];

    const keys = [...arrowKeys, "Home", "End"];

    if (!resizable || !contentRef.value || defaultPrevented || !keys.includes(key)) {
      return;
    }

    const rect = contentRef.value.getBoundingClientRect();
    const invertRTL = this.direction === "rtl" ? -1 : 1;
    const stepValue = shiftKey ? resizeShiftStep : resizeStep;

    switch (key) {
      case "ArrowUp":
        this.updateSizeInternal({
          block:
            rect.height + (layout === "horizontal" && position === "end" ? stepValue : -stepValue),
        });
        event.preventDefault();
        break;
      case "ArrowDown":
        this.updateSizeInternal({
          block:
            rect.height + (layout === "horizontal" && position === "end" ? -stepValue : stepValue),
        });
        event.preventDefault();
        break;
      case "ArrowLeft":
        this.updateSizeInternal({
          inline:
            rect.width +
            (layout === "vertical" && position === "end" ? stepValue : -stepValue) * invertRTL,
        });
        event.preventDefault();
        break;
      case "ArrowRight":
        this.updateSizeInternal({
          inline:
            rect.width +
            (layout === "vertical" && position === "end" ? -stepValue : stepValue) * invertRTL,
        });
        event.preventDefault();
        break;
      case "Home":
        this.updateSizeInternal(
          layout === "horizontal" ? { block: minBlockSize } : { inline: minInlineSize },
        );
        event.preventDefault();
        break;
      case "End":
        this.updateSizeInternal(
          layout === "horizontal" ? { block: maxBlockSize } : { inline: maxInlineSize },
        );
        event.preventDefault();
        break;
    }
  }

  private cleanUpInteractions(): void {
    this.interaction?.unset();
  }

  private updateResizeValues(): void {
    const { contentRef, layout } = this;

    if (!contentRef.value) {
      return;
    }

    const computedStyle = window.getComputedStyle(contentRef.value);
    const computedMaxInlineSize =
      getStylePixelValue(computedStyle.maxInlineSize) || window.innerWidth;
    const availableInlineSize = layout === "vertical" ? this.getAvailableInlineSize() : null;
    const availableBlockSize = layout === "horizontal" ? this.getAvailableBlockSize() : null;

    const blockBounds = this.getBlockBounds(contentRef.value);

    this.resizeValues = {
      inlineSize: getStylePixelValue(computedStyle.inlineSize),
      blockSize: getStylePixelValue(computedStyle.blockSize),
      minInlineSize: getStylePixelValue(computedStyle.minInlineSize),
      minBlockSize: blockBounds.min,
      maxInlineSize:
        availableInlineSize === null
          ? computedMaxInlineSize
          : Math.min(computedMaxInlineSize, availableInlineSize),
      maxBlockSize:
        availableBlockSize === null
          ? blockBounds.max
          : Math.min(blockBounds.max, availableBlockSize),
    };
  }

  private getBlockBounds(content: HTMLElement): { min: number; max: number } {
    const { actionBarPosition, containerRef, displayMode, layout } = this;
    const boundsContainer =
      layout === "horizontal" && actionBarPosition && displayMode !== "overlay"
        ? containerRef.value
        : undefined;
    const computedStyle = window.getComputedStyle(boundsContainer ?? content);
    const nonContentSize = boundsContainer
      ? this.getContainerSpacingSize("block") +
        (computedStyle.flexDirection.startsWith("column")
          ? this.getStackedActionBarSize("height")
          : 0)
      : 0;

    return {
      min: Math.max(getStylePixelValue(computedStyle.minBlockSize) - nonContentSize, 0),
      max: (getStylePixelValue(computedStyle.maxBlockSize) || window.innerHeight) - nonContentSize,
    };
  }

  private getStackedActionBarSize(dimension: "width" | "height"): number {
    return Math.max(
      this.actionBarContainerEl?.getBoundingClientRect()[dimension] ?? 0,
      this.actionBars.reduce(
        (total, actionBar) => total + actionBar.getBoundingClientRect()[dimension],
        0,
      ),
    );
  }

  private getAvailableBlockSize(): number | null {
    return this.getAvailableSize("block");
  }

  private getAvailableInlineSize(): number | null {
    return this.getAvailableSize("inline");
  }

  private getAvailableSize(axis: "inline" | "block"): number | null {
    const dimension = axis === "inline" ? "width" : "height";
    const shellSizingData = this.shellSizingDataProvider?.(axis);

    if (!shellSizingData) {
      return null;
    }

    const container = this.containerRef.value;
    const stackAxis =
      container && window.getComputedStyle(container).flexDirection.startsWith("column")
        ? "block"
        : "inline";
    const actionBarSize = stackAxis === axis ? this.getStackedActionBarSize(dimension) : 0;

    const { availableSize } = shellSizingData;
    const containerSpacingSize = this.getContainerSpacingSize(axis);
    const contentSpacingSize = this.getContentSpacingSize(axis);
    const resizeHandleOverhangSize = this.getResizeHandleOverhangSize(axis);

    return Math.max(
      Math.floor(availableSize) -
        Math.ceil(actionBarSize) -
        Math.ceil(containerSpacingSize) -
        Math.ceil(contentSpacingSize) -
        Math.ceil(resizeHandleOverhangSize),
      0,
    );
  }

  private getContentSpacingSize(axis: "inline" | "block"): number {
    const content = this.contentRef.value;

    if (!content) {
      return 0;
    }

    const computedStyle = window.getComputedStyle(content);

    return axis === "inline"
      ? getStylePixelValue(computedStyle.marginInlineStart) +
          getStylePixelValue(computedStyle.marginInlineEnd) +
          getStylePixelValue(computedStyle.borderInlineStartWidth) +
          getStylePixelValue(computedStyle.borderInlineEndWidth)
      : getStylePixelValue(computedStyle.marginBlockStart) +
          getStylePixelValue(computedStyle.marginBlockEnd) +
          getStylePixelValue(computedStyle.borderBlockStartWidth) +
          getStylePixelValue(computedStyle.borderBlockEndWidth);
  }

  private getContainerSpacingSize(axis: "inline" | "block"): number {
    const container = this.containerRef.value;

    if (!container) {
      return 0;
    }

    const computedStyle = window.getComputedStyle(container);

    return axis === "inline"
      ? getStylePixelValue(computedStyle.marginInlineStart) +
          getStylePixelValue(computedStyle.marginInlineEnd) +
          getStylePixelValue(computedStyle.borderInlineStartWidth) +
          getStylePixelValue(computedStyle.borderInlineEndWidth) +
          getStylePixelValue(computedStyle.paddingInlineStart) +
          getStylePixelValue(computedStyle.paddingInlineEnd)
      : getStylePixelValue(computedStyle.marginBlockStart) +
          getStylePixelValue(computedStyle.marginBlockEnd) +
          getStylePixelValue(computedStyle.borderBlockStartWidth) +
          getStylePixelValue(computedStyle.borderBlockEndWidth) +
          getStylePixelValue(computedStyle.paddingBlockStart) +
          getStylePixelValue(computedStyle.paddingBlockEnd);
  }

  private getResizeHandleOverhangSize(axis: "inline" | "block"): number {
    const { containerRef, resizeHandleRef, displayMode } = this;
    const container = containerRef.value;
    const handle = resizeHandleRef.value;

    if (!container || !handle || displayMode !== "dock") {
      return 0;
    }

    const containerRect = container.getBoundingClientRect();
    const handleRect = handle.getBoundingClientRect();

    return axis === "inline"
      ? Math.max(0, handleRect.right - containerRect.right, containerRect.left - handleRect.left)
      : Math.max(0, handleRect.bottom - containerRect.bottom, containerRect.top - handleRect.top);
  }

  private getMaxBlockSize(): number | null {
    const { layout, contentRef } = this;

    if (layout !== "horizontal" || !contentRef.value) {
      return this.resizeValues.maxBlockSize;
    }

    const cssMax = this.getBlockBounds(contentRef.value).max;
    const availableBlockSize = this.getAvailableBlockSize();

    return availableBlockSize === null ? cssMax : Math.min(cssMax, availableBlockSize);
  }

  private getMaxInlineSize(): number | null {
    const { layout, contentRef } = this;

    if (layout !== "vertical") {
      return this.resizeValues.maxInlineSize;
    }

    if (!contentRef.value) {
      return this.resizeValues.maxInlineSize;
    }

    const computedStyle = window.getComputedStyle(contentRef.value);
    const cssMax = getStylePixelValue(computedStyle.maxInlineSize) || window.innerWidth;
    const availableInlineSize = this.getAvailableInlineSize();

    return availableInlineSize === null ? cssMax : Math.min(cssMax, availableInlineSize);
  }

  private async refreshResize(): Promise<void> {
    await this.componentOnReady();
    await this.updateComplete;
    this.updateResizeValues();
    this.setUpResizeInteractions();
  }

  private setUpResizeInteractions(): void {
    this.cleanUpInteractions();

    const { el, contentRef, resizable, position, collapsed, resizeHandleRef, layout } = this;
    const resizeHandle = resizeHandleRef.value;

    if (!contentRef.value || collapsed || !resizable || !resizeHandle) {
      return;
    }

    const content = contentRef.value;
    const rtl = this.direction === "rtl";
    const isBlock = layout === "horizontal";
    let startContentSize = 0;
    let startHandleSize = 0;

    this.interaction = interact(resizeHandle, { context: el.ownerDocument }).resizable({
      edges: {
        top: position === "end" && layout === "horizontal" ? resizeHandle : false,
        right: position === (rtl ? "end" : "start") && layout === "vertical" ? resizeHandle : false,
        bottom: position === "start" && layout === "horizontal" ? resizeHandle : false,
        left: position === (rtl ? "start" : "end") && layout === "vertical" ? resizeHandle : false,
      },
      invert: "negate",
      listeners: {
        start: ({ rect }: ResizeEvent) => {
          const { height, width } = content.getBoundingClientRect();

          startContentSize = isBlock ? height : width;
          startHandleSize = isBlock ? rect.height : rect.width;
          this.calciteInternalShellPanelResizeStart.emit();
        },
        end: () => {
          this.calciteInternalShellPanelResizeEnd.emit();
        },
        move: ({ rect }: ResizeEvent) => {
          const handleDelta = (isBlock ? rect.height : rect.width) - startHandleSize;
          const size = startContentSize + handleDelta;

          this.updateSize(isBlock ? { block: size } : { inline: size });
        },
      },
    });
  }

  private setActionBarContainerEl(el: HTMLDivElement): void {
    if (this.actionBarContainerEl) {
      this.actionBarResizeObserver?.unobserve(this.actionBarContainerEl);
    }

    this.actionBarContainerEl = el;

    if (el) {
      this.actionBarResizeObserver?.observe(el);
      this.updateActionBarSize();
    }
  }

  private updateActionBarSize(): void {
    if (!this.actionBarContainerEl) {
      return;
    }
    const rect = this.actionBarContainerEl.getBoundingClientRect();
    const width = rect.width;
    const height = this.actionBar?.getBoundingClientRect().height ?? 0;
    this.el.style.setProperty("--calcite-internal-shell-panel-action-bar-width", `${width}px`);
    this.el.style.setProperty("--calcite-internal-shell-panel-action-bar-height", `${height}px`);
  }

  private setActionBarLayout(actionBar?: ActionBar["el"]): void {
    if (!actionBar) {
      return;
    }

    actionBar.position =
      this.layout === "vertical"
        ? this.position
        : this.actionBarPosition === "end"
          ? "end"
          : "start";

    if (this.actionBarPosition) {
      const { layout } = actionBar;
      const isDeveloperSetLayout =
        (layout === "horizontal" || layout === "grid") && layout !== this.derivedActionBarLayout;

      if (isDeveloperSetLayout) {
        return;
      }

      this.derivedActionBarLayout =
        this.actionBarPosition === "top" || this.actionBarPosition === "bottom"
          ? "horizontal"
          : "vertical";
      actionBar.layout = this.derivedActionBarLayout;
      return;
    }

    this.derivedActionBarLayout = this.layout;
    actionBar.layout = this.layout;
  }

  private handleActionBarSlotChange(event: Event): void {
    const actionBar = slotChangeGetAssignedElements(event).find(isActionBar);

    if (this.actionBar) {
      this.actionBarResizeObserver?.unobserve(this.actionBar);
    }
    if (actionBar !== this.actionBar) {
      this.derivedActionBarLayout = undefined;
    }
    this.actionBar = actionBar;
    if (actionBar) {
      this.actionBarResizeObserver?.observe(actionBar);
    }
    this.setActionBarLayout(actionBar);
    this.syncActionBarExpandedState(actionBar);
    this.updateActionBarSize();
  }

  private handleActionBarExpandEvent(event: CustomEvent<void>): void {
    if (event.target !== this.actionBar) {
      return;
    }

    this.handleActionBarExpand();
  }

  private handleActionBarCollapseEvent(event: CustomEvent<void>): void {
    if (event.target !== this.actionBar) {
      return;
    }

    this.handleActionBarCollapse();
  }

  private handleHeaderSlotChange(event: Event): void {
    this.hasHeader = slotChangeHasAssignedElement(event);
  }

  private getResizeIcon(): IconName {
    const { layout } = this;

    return layout === "horizontal" ? ICONS.dragVertical : ICONS.dragHorizontal;
  }

  private syncActionBarExpandedState(actionBar = this.actionBar): void {
    this.isActionBarExpanded = !!actionBar?.expanded;
  }

  //#endregion

  //#region Rendering

  private renderHeader(): JsxNode {
    return (
      <div class={CSS.contentHeader} hidden={!this.hasHeader} key="header">
        <slot name={SLOTS.header} onSlotChange={this.handleHeaderSlotChange} />
      </div>
    );
  }

  override render(): JsxNode {
    const { collapsed, position, resizable, layout, displayMode, resizeValues } = this;

    const dir = this.direction;
    const isBlockPosition = layout === "horizontal";

    const separatorNode =
      !collapsed && resizable ? (
        <div
          ariaLabel={this.messages.resize}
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
          ref={this.resizeHandleRef}
          role="separator"
          tabIndex={0}
        >
          <div class={CSS.resizeHandleBar}>
            <calcite-icon icon={this.getResizeIcon()} scale="s" />
          </div>
        </div>
      ) : null;

    const getAnimationDir = (): string => {
      if (layout === "horizontal") {
        return position === "start"
          ? CSS_UTILITY.calciteAnimateInDown
          : CSS_UTILITY.calciteAnimateInUp;
      } else {
        const isStart =
          (dir === "ltr" && position === "end") || (dir === "rtl" && position === "start");
        return isStart ? CSS_UTILITY.calciteAnimateInLeft : CSS_UTILITY.calciteAnimateInRight;
      }
    };

    const renderSeparatorInContent = displayMode === "overlay" || displayMode === "float-content";

    const contentNode = (
      <div class={CSS.contentContainer}>
        <div
          class={{
            [CSS_UTILITY.rtl]: dir === "rtl",
            [CSS.content]: true,
            [CSS.contentActionBarExpanded]: this.isActionBarExpanded,
            [CSS.contentOverlay]: displayMode === "overlay",
            [CSS.floatContent]: displayMode === "float-content",
            [CSS_UTILITY.calciteAnimate]: displayMode === "overlay",
            [getAnimationDir()]: displayMode === "overlay",
            [getDimensionClass("width", this.width)]: true,
            [getDimensionClass("height", this.height)]: !!this.height,
          }}
          hidden={collapsed}
          key="content"
          ref={this.contentRef}
        >
          {this.renderHeader()}
          <div class={CSS.contentBody}>
            <slot />
          </div>
          {renderSeparatorInContent ? separatorNode : null}
        </div>
      </div>
    );

    const actionBarNode = (
      <div
        class={CSS.actionBarContainer}
        key="action-bar-container"
        ref={this.setActionBarContainerEl}
      >
        <slot name={SLOTS.actionBar} onSlotChange={this.handleActionBarSlotChange} />
      </div>
    );

    const effectivePosition = this.actionBarPosition || position;
    const mainNodes = [actionBarNode, contentNode];

    if (effectivePosition === "end" || effectivePosition === "bottom") {
      mainNodes.reverse();
    }

    return (
      <div
        class={{
          [CSS.container]: true,
          [CSS.floatAll]: displayMode === "float-all",
          [getDimensionClass("height", this.height)]: !!this.height,
        }}
        ref={this.containerRef}
      >
        {mainNodes}
        {renderSeparatorInContent ? null : separatorNode}
      </div>
    );
  }

  //#endregion
}
