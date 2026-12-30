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
import { Panel } from "../panel/panel";
import { HeadingLevel } from "../functional/Heading";
import { CSS_UTILITY, resizeShiftStep, resizeStep } from "../../utils/resources";
import {
  defaultEndMenuPlacement,
  type FlipPlacement,
  type LogicalPlacement,
  type OverlayPositioning,
} from "../../controllers/useFloatingUi";
import { SLOTS as PANEL_SLOTS } from "../panel/resources";
import { getHost, getRootNode, getSlotAssignedElements, getStylePixelValue } from "../../utils/dom";
import { createObserver } from "../../utils/observers";
import { getDimensionClass } from "../../utils/dynamicClasses";
import { useInteractive } from "../../controllers/useInteractive";
import type { Height, Layout, Position, ResizeValues, Scale, Width } from "../types";
import { ariaValueFromSize } from "../../utils/aria";
import { useT9n } from "../../controllers/useT9n";
import { useSizeOverride } from "../../controllers/useSizeOverride";
import { type FocusTrapOptions, useFocusTrap } from "../../controllers/useFocusTrap";
import { useFocusable } from "../../controllers/useFocusable";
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
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-shell-panel-border-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-shell-panel-corner-radius": "*";
    /**
     * Specifies the border color of the component's action menu and slotted `calcite-popover`s.
     *
     * @public
     */
    "--calcite-shell-panel-action-menu-border-color": "*";
    /**
     * Specifies the padding of the component's `"content-top"` slot.
     *
     * @public
     */
    "--calcite-shell-panel-content-top-space": "*";
    /**
     * Specifies the padding of the component's `"content-bottom"` slot.
     *
     * @public
     */
    "--calcite-shell-panel-content-bottom-space": "*";
    /**
     * Specifies the text color of the component's `description`.
     *
     * @public
     */
    "--calcite-shell-panel-description-text-color": "*";
    /**
     * Specifies the background color of the component's footer.
     *
     * @public
     */
    "--calcite-shell-panel-footer-background-color": "*";
    /**
     * Specifies the padding of the component's footer.
     *
     * @public
     */
    "--calcite-shell-panel-footer-space": "*";
    /**
     * Specifies the background color of the component's header actions.
     *
     * @public
     */
    "--calcite-shell-panel-header-action-background-color": "*";
    /**
     * Specifies the background color of the component's header actions when hovered.
     *
     * @public
     */
    "--calcite-shell-panel-header-action-background-color-hover": "*";
    /**
     * Specifies the background color of the component's header actions when pressed.
     *
     * @public
     */
    "--calcite-shell-panel-header-action-background-color-press": "*";
    /**
     * Specifies the text color of the component's header actions.
     *
     * @public
     */
    "--calcite-shell-panel-header-action-text-color": "*";
    /**
     * Specifies the text color of the component's header actions when pressed or hovered.
     *
     * @public
     */
    "--calcite-shell-panel-header-action-text-color-press": "*";
    /**
     * Specifies the background color of the component's header.
     *
     * @public
     */
    "--calcite-shell-panel-header-background-color": "*";
    /**
     * Specifies the padding of the component's `"header-content"` slot.
     *
     * @public
     */
    "--calcite-shell-panel-header-content-space": "*";
    /**
     * Specifies the padding of the component's `"header-top"` slot.
     *
     * @public
     */
    "--calcite-shell-panel-header-top-space": "*";
    /**
     * Specifies the text color of the component's `heading`.
     *
     * @public
     */
    "--calcite-shell-panel-heading-text-color": "*";
    /**
     * Specifies the component's icon color.
     *
     * @public
     */
    "--calcite-shell-panel-icon-color": "*";
    /**
     * Specifies the padding of the component's unnamed (default) slot.
     *
     * @public
     */
    "--calcite-shell-panel-space": "*";
    /**
     * When `layout` is `"horizontal"`, or `layout` is `"vertical"` and `displayMode` is `"float-content"` or `"float-all"`, specifies the component's height.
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

const ACTION_BAR_SLOT_POSITIONS: Partial<Record<string, Position>> = {
  [SLOTS.actionBarStart]: "start",
  [SLOTS.actionBarEnd]: "end",
  [SLOTS.actionBarTop]: "top",
  [SLOTS.actionBarBottom]: "bottom",
};

/** Returns the placement of a `calcite-action-bar` from the position-specific slot it's assigned to. */
function getActionBarPosition(actionBar: ActionBar["el"]): Position | undefined {
  return ACTION_BAR_SLOT_POSITIONS[actionBar.slot];
}

function isSlottedActionBar(element: Element): element is ActionBar["el"] {
  return (
    isActionBar(element) && (element.slot === SLOTS.actionBar || !!getActionBarPosition(element))
  );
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
  /**
   * A slot for adding a `calcite-action-bar` to the start of the component's content, with its `layout` derived from the placement.
   *
   * @public
   */
  "action-bar-start": Node[];
  /**
   * A slot for adding a `calcite-action-bar` to the end of the component's content, with its `layout` derived from the placement.
   *
   * @public
   */
  "action-bar-end": Node[];
  /**
   * A slot for adding a `calcite-action-bar` above the component's content, with its `layout` set to `"horizontal"`.
   *
   * @public
   */
  "action-bar-top": Node[];
  /**
   * A slot for adding a `calcite-action-bar` below the component's content, with its `layout` set to `"horizontal"`.
   *
   * @public
   */
  "action-bar-bottom": Node[];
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
   * A slot for adding content below the unnamed (default) slot and, if populated, the `"footer"` slot.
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
   * A slot for adding an overflow menu with `calcite-action`s within a `calcite-dropdown`.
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

  private interactiveContainer = useInteractive(this);

  private actionBars: ActionBar["el"][] = [];

  /** The layout last derived for each slotted action bar, so it isn't mistaken for a developer-set layout. */
  private derivedActionBarLayouts = new WeakMap<ActionBar["el"], ActionBar["layout"]>();

  private actionBarContainerEl?: HTMLDivElement;

  private actionBarResizeObserver = createObserver("resize", () => this.updateActionBarSize());

  private handleActionBarExpand = (): void => {
    this.isActionBarExpanded = true;
  };

  private handleActionBarCollapse = (): void => {
    this.isActionBarExpanded = false;
  };

  private contentRef = createRef<HTMLDivElement>();

  private panelRef = createRef<Panel["el"]>();

  private containerRef = createRef<HTMLDivElement>();

  private focusTrapVisible = false;

  private focusTrapExtraContainers?: (HTMLElement | SVGElement | string)[];

  private focusTrapContainers?: (HTMLElement | SVGElement)[];

  private visibilityResizeObserver = createObserver("resize", () =>
    this.updateFocusTrapVisibility(),
  );

  private visibilityMutationObserver?: MutationObserver;

  private headingSlotRef = createRef<HTMLSlotElement>();

  private focusTrap = useFocusTrap<this>({
    focusTrapOptions: {
      fallbackFocus: () => this.containerRef.value!,
      checkCanFocusTrap: async () => {
        await this.updateComplete;
      },
      clickOutsideDeactivates: (event) => {
        const path = event.composedPath();
        const target = path[0] ?? event.target;

        for (const panel of activeShellPanels) {
          if (
            panel.el !== this.el &&
            !panel.focusTrapContainers!.some(
              (container) =>
                path.includes(container) || (target instanceof Node && container.contains(target)),
            )
          ) {
            panel.focusTrap.deactivateTrap({ returnFocus: false });
          }
        }

        return true;
      },
      onActivate: () => {
        this.focusTrapContainers ??= this.resolveFocusTrapContainers();
        activeShellPanels.add(this);
      },
      onDeactivate: () => {
        activeShellPanels.delete(this);
      },
      escapeDeactivates: (event) => {
        this.keyDownHandler(event);
        return false;
      },
    },
  })(this);

  private focusSetter = useFocusable<this>()(this).setFocus;

  private keyDownHandler = (event: KeyboardEvent): void => {
    if (
      event.key !== "Escape" ||
      event.defaultPrevented ||
      this.collapsed ||
      this.collapseDisabled ||
      this.disabled
    ) {
      return;
    }

    event.preventDefault();
    void this.collapseContent();
  };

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
    onResize: () => this.updateResizeValues(),
  });

  private get focusTrapDisabledByProps(): boolean {
    return this.collapsed || this.collapseDisabled || this.disabled || this.focusTrapDisabled;
  }

  private observeFocusTrapVisibility = (): void => {
    this.visibilityMutationObserver?.disconnect();
    this.visibilityMutationObserver = createObserver("mutation", (records) => {
      if (
        records.some(({ attributeName }) => attributeName === "slot" || attributeName === "name")
      ) {
        this.observeFocusTrapVisibility();
      } else {
        this.updateFocusTrapVisibility();
      }
    });

    for (
      let element: Element | null = this.containerRef.value!;
      element;
      element =
        (element instanceof HTMLElement ? element.assignedSlot : null) ||
        element.parentElement ||
        getHost(getRootNode(element))
    ) {
      this.visibilityMutationObserver?.observe(element, { attributes: true });
    }

    this.visibilityResizeObserver?.observe(this.containerRef.value!);
    this.updateFocusTrapVisibility();
  };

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

  /** The placement of the first slotted action bar, which determines the panel's action bar position. */
  @state() actionBarPlacement?: Position;

  @state() headingSlotElements: HTMLElement[] = [];

  //#endregion

  //#region Public Properties

  /**
   * When `true`, disables focus trapping and the internal panel's close button, which collapses the component's content area.
   *
   * @public
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) collapseDisabled = false;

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
   * When `true`, prevents focus trapping.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) focusTrapDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property() focusTrapOptions?: Partial<FocusTrapOptions>;

  /**
   * @public
   * @copyDoc
   * @remarks A non-empty value provides the dialog's accessible name and takes precedence over a slotted heading for accessible naming. When this property is blank or omitted, ensure slotted headings have meaningful accessible names.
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
  @property({ reflect: true, useDefault: true }) iconFlipRtl = false;

  /**
   * When `true`, a busy indicator is displayed.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) loading = false;

  /**
   * @public
   * @copyDoc
   */
  @property() menuFlipPlacements?: FlipPlacement[];

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) menuOpen = false;

  /**
   * Determines where the action menu will be positioned.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) menuPlacement: LogicalPlacement =
    defaultEndMenuPlacement;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) overlayPositioning: OverlayPositioning =
    "absolute";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * @public
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true, useDefault: true }) topLayerDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) collapsed = false;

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
  @property({ reflect: true, useDefault: true }) displayMode: DisplayMode = "dock";

  /**
   * Specifies the component's direction.
   *
   * @public
   * @deprecated in v5.0.0, removal target v7.0.0 - No longer necessary.
   */
  @property({ reflect: true, useDefault: true }) layout: Extract<
    "horizontal" | "vertical",
    Layout
  > = "vertical";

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
  @property({ reflect: true, useDefault: true }) position: Extract<"start" | "end", Position> =
    "start";

  /**
   * When `true` and `displayMode` is `"dock"` or `"overlay"`, the component's content area is resizable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) resizable = false;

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
  @property({ reflect: true, useDefault: true }) width: Extract<Width, Scale> = "m";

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
   * @public
   * @copyDoc
   * @param extraContainers
   */
  @method()
  async updateFocusTrapElements(
    extraContainers?: FocusTrapOptions["extraContainers"],
  ): Promise<void> {
    this.focusTrap.setExtraContainers(extraContainers);
    this.focusTrap.updateContainerElements();
    this.focusTrapExtraContainers = [
      this.focusTrapOptions?.extraContainers ?? [],
      extraContainers ?? [],
    ].flat();
    if (this.focusTrapContainers) {
      this.focusTrapContainers = this.resolveFocusTrapContainers();
    }
  }

  /**
   * @public
   * @copyDoc
   * @param size
   */
  @method()
  async updateSize(size: { inline?: number | null; block?: number | null }): Promise<void> {
    this.updateSizeInternal(size);
  }

  //#endregion

  //#region Events

  calciteInternalShellPanelActionBarSlotChange = createEvent({ cancelable: false });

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

  /**
   * Fires when the content is scrolled.
   *
   * @public
   */
  calciteShellPanelScroll = createEvent({ cancelable: false });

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
    this.listen("keydown", this.keyDownHandler);
  }

  override connectedCallback(): void {
    if (this.hasUpdated) {
      this.refreshResize();
      this.syncActionBarExpandedState();
      this.handleHeadingSlotChange();
      this.observeFocusTrapVisibility();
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
      this.setActionBarLayouts();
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
      (changes.has("resizable") && (this.hasUpdated || this.resizable !== false)) ||
      (changes.has("disabled") && changes.get("disabled") !== this.disabled)
    ) {
      shouldRefreshResize = !this.disabled && this.resizable && !this.collapsed;

      if (!shouldRefreshResize) {
        this.cleanUpInteractions();
      }
    }

    if (shouldRefreshResize) {
      this.refreshResize();
    }
    if (changes.has("position") && this.hasUpdated) {
      this.setActionBarLayouts();
    }
    if (changes.has("resizable") && this.hasUpdated) {
      this.calciteInternalShellPanelResizableChange.emit();
    }
    if (
      changes.has("collapsed") &&
      changes.get("collapsed") !== this.collapsed &&
      this.hasUpdated
    ) {
      if (this.collapsed) {
        this.calciteShellPanelCollapse.emit();
      } else {
        this.calciteShellPanelExpand.emit();
      }
    }
  }

  override firstUpdated(): void {
    this.observeFocusTrapVisibility();
  }

  override updated(changes: PropertyValues<this>): void {
    if (
      (changes.has("collapsed") && changes.get("collapsed") !== this.collapsed) ||
      (changes.has("collapseDisabled") &&
        changes.get("collapseDisabled") !== this.collapseDisabled) ||
      (changes.has("disabled") && changes.get("disabled") !== this.disabled)
    ) {
      this.updateFocusTrap();
    }
  }

  override disconnectedCallback(): void {
    this.cleanUpInteractions();

    if (this.actionBarContainerEl) {
      this.actionBarResizeObserver?.unobserve(this.actionBarContainerEl);
    }
    this.actionBars.forEach((actionBar) => this.actionBarResizeObserver?.unobserve(actionBar));
    this.visibilityResizeObserver?.disconnect();
    this.visibilityMutationObserver?.disconnect();
    this.visibilityMutationObserver = undefined;
    this.focusTrapVisible = false;
  }

  //#endregion

  //#region Private Methods

  focusTrapDisabledOverride(): boolean {
    return this.focusTrapDisabledByProps || !this.focusTrapVisible;
  }

  private resolveFocusTrapContainers(): (HTMLElement | SVGElement)[] {
    const extraContainers =
      this.focusTrapExtraContainers ?? [this.focusTrapOptions?.extraContainers ?? []].flat();

    return [this.el, ...extraContainers].map((container) =>
      typeof container === "string"
        ? this.el.ownerDocument.querySelector<HTMLElement | SVGElement>(container)!
        : container,
    );
  }

  private updateFocusTrapVisibility(): void {
    let visible = this.containerRef.value!.checkVisibility({ visibilityProperty: true });

    for (
      let element: Element | null = this.containerRef.value!;
      visible && element;
      element =
        (element instanceof HTMLElement ? element.assignedSlot : null) ||
        element.parentElement ||
        getHost(getRootNode(element))
    ) {
      visible = !element.hasAttribute("inert");
    }

    if (visible !== this.focusTrapVisible) {
      this.focusTrapVisible = visible;
      this.updateFocusTrap();
    }
  }

  private updateFocusTrap(): void {
    // Leave focusTrapDisabled to the controller so it can resume a requested trap.
    if (this.collapsed || this.collapseDisabled || this.disabled || !this.focusTrapVisible) {
      this.focusTrap.deactivate();
    } else {
      this.focusTrap.activate();
    }
  }

  private handleHeadingSlotChange(): void {
    const headingSlot = this.headingSlotRef.value;

    if (!headingSlot) {
      this.headingSlotElements = [];
      return;
    }

    this.headingSlotElements = getSlotAssignedElements<HTMLElement>(headingSlot);
  }

  private async collapseContent(): Promise<void> {
    const { el } = this;
    this.collapsed = true;

    await this.updateComplete;

    if (!el.isConnected || !this.collapsed) {
      return;
    }

    const rootNode = getRootNode(el);
    const activeElement = rootNode.activeElement;
    if (activeElement === el || el.ownerDocument.activeElement === el.ownerDocument.body) {
      this.containerRef.value!.focus();
    }
  }

  private async handleInternalPanelCloseClick(event: CustomEvent<void>): Promise<void> {
    if (event.target !== this.panelRef.value) {
      return;
    }

    event.stopPropagation();

    if (event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    await this.collapseContent();
  }

  private handleInternalPanelScroll(event: CustomEvent<void>): void {
    if (event.target !== this.panelRef.value) {
      return;
    }

    event.stopPropagation();
    this.calciteShellPanelScroll.emit();
  }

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
    const { actionBarPlacement, containerRef, displayMode, layout } = this;
    const boundsContainer =
      layout === "horizontal" && actionBarPlacement && displayMode !== "overlay"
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

    if (!contentRef.value || collapsed || this.disabled || !resizable || !resizeHandle) {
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
    const height = this.actionBars[0]?.getBoundingClientRect().height ?? 0;
    this.el.style.setProperty("--calcite-internal-shell-panel-action-bar-width", `${width}px`);
    this.el.style.setProperty("--calcite-internal-shell-panel-action-bar-height", `${height}px`);
  }

  private setActionBarLayouts(): void {
    this.actionBars.forEach((actionBar) => this.setActionBarLayout(actionBar));
  }

  private setActionBarLayout(actionBar: ActionBar["el"]): void {
    const actionBarPosition = getActionBarPosition(actionBar);

    actionBar.position =
      this.layout === "vertical" ? this.position : actionBarPosition === "end" ? "end" : "start";

    if (actionBarPosition) {
      const { layout } = actionBar;
      const derivedLayout = this.derivedActionBarLayouts.get(actionBar);
      const isDeveloperSetLayout =
        (layout === "horizontal" || layout === "grid") && layout !== derivedLayout;

      if (isDeveloperSetLayout) {
        return;
      }

      const newDerivedLayout =
        actionBarPosition === "top" || actionBarPosition === "bottom" ? "horizontal" : "vertical";
      this.derivedActionBarLayouts.set(actionBar, newDerivedLayout);
      actionBar.layout = newDerivedLayout;
      return;
    }

    actionBar.layout = this.layout;
  }

  private handleActionBarSlotChange(): void {
    const actionBars = Array.from(this.el.children).filter(isSlottedActionBar);

    this.actionBars
      .filter((actionBar) => !actionBars.includes(actionBar))
      .forEach((actionBar) => this.actionBarResizeObserver?.unobserve(actionBar));

    this.actionBars = actionBars;
    this.actionBars.forEach((actionBar) => this.actionBarResizeObserver?.observe(actionBar));
    this.actionBarPlacement = actionBars.map(getActionBarPosition).find((position) => !!position);
    this.setActionBarLayouts();
    this.syncActionBarExpandedState();
    this.updateActionBarSize();
    this.calciteInternalShellPanelActionBarSlotChange.emit();
  }

  private handleActionBarExpandEvent(event: CustomEvent<void>): void {
    if (!isActionBar(event.target) || !this.actionBars.includes(event.target)) {
      return;
    }

    this.handleActionBarExpand();
  }

  private handleActionBarCollapseEvent(event: CustomEvent<void>): void {
    if (!isActionBar(event.target) || !this.actionBars.includes(event.target)) {
      return;
    }

    this.handleActionBarCollapse();
  }

  private getResizeIcon(): IconName {
    const { layout } = this;

    return layout === "horizontal" ? ICONS.dragVertical : ICONS.dragHorizontal;
  }

  private syncActionBarExpandedState(): void {
    this.isActionBarExpanded = this.actionBars.some((actionBar) => actionBar.expanded);
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { collapsed, position, resizable, layout, displayMode, resizeValues } = this;
    const focusTrapEnabled = !this.focusTrapDisabledByProps;
    const headingSlotElements = this.headingSlotElements;
    const hasSlottedHeading = headingSlotElements.length > 0;
    const hasTextSlottedHeading = headingSlotElements.some(
      (element) => !!element.textContent?.trim(),
    );
    const heading = this.heading ?? "";
    const accessibleHeading = heading.trim();
    const hasDialogName = hasTextSlottedHeading || accessibleHeading.length > 0;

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
          <slot name={SLOTS.customContent}>
            <calcite-panel
              class={CSS.panel}
              closable={!this.collapseDisabled}
              closed={collapsed}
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
              <slot
                name={SLOTS.heading}
                onSlotChange={this.handleHeadingSlotChange}
                ref={this.headingSlotRef}
                slot={PANEL_SLOTS.heading}
              />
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
        <slot name={SLOTS.actionBarStart} onSlotChange={this.handleActionBarSlotChange} />
        <slot name={SLOTS.actionBarTop} onSlotChange={this.handleActionBarSlotChange} />
        <slot name={SLOTS.actionBar} onSlotChange={this.handleActionBarSlotChange} />
        <slot name={SLOTS.actionBarBottom} onSlotChange={this.handleActionBarSlotChange} />
        <slot name={SLOTS.actionBarEnd} onSlotChange={this.handleActionBarSlotChange} />
      </div>
    );

    if (this.actionBarPlacement) {
      this.el.setAttribute("calcite-internal-action-bar-placement", this.actionBarPlacement);
    } else {
      this.el.removeAttribute("calcite-internal-action-bar-placement");
    }

    const effectivePosition = this.actionBarPlacement || position;
    const mainNodes = [actionBarNode, contentNode];

    if (effectivePosition === "end" || effectivePosition === "bottom") {
      mainNodes.reverse();
    }

    return (
      <this.interactiveContainer disabled={this.disabled}>
        <div
          ariaLabel={focusTrapEnabled && accessibleHeading ? accessibleHeading : undefined}
          ariaLabelledByElements={
            focusTrapEnabled && !accessibleHeading && hasSlottedHeading
              ? headingSlotElements
              : undefined
          }
          class={{
            [CSS.container]: true,
            [CSS.floatAll]: displayMode === "float-all",
            [getDimensionClass("height", this.height)]: !!this.height,
          }}
          ref={this.containerRef}
          role={focusTrapEnabled && hasDialogName ? "dialog" : undefined}
          tabIndex={-1}
        >
          {mainNodes}
          {renderSeparatorInContent ? null : separatorNode}
        </div>
      </this.interactiveContainer>
    );
  }

  //#endregion
}

const activeShellPanels = new Set<ShellPanel>();
