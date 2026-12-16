import { debounce } from "es-toolkit";
import { PropertyValues } from "lit";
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
  filterDirectChildren,
  getSlotAssignedElements,
  getStylePixelValue,
  slotChangeGetAssignedElements,
} from "../../utils/dom";
import { createObserver } from "../../utils/observers";
import { ExpandToggle, toggleActionBarChildActionText } from "../functional/ExpandToggle";
import { Layout, Position, Scale, SelectionAppearance } from "../types";
import type { OverlayPositioning } from "../../controllers/useFloatingUi";
import { DEBOUNCE } from "../../utils/resources";
import { useT9n } from "../../controllers/useT9n";
import { useCancelable } from "../../controllers/useCancelable";
import { logger } from "../../utils/logger";
import type { Tooltip } from "../tooltip/tooltip";
import { isTooltip } from "../tooltip/resources";
import type { ActionGroup } from "../action-group/action-group";
import { useFocusable } from "../../controllers/useFocusable";
import { Action } from "../action/action";
import { isAction } from "../action/resources";
import { isActionGroup, SLOTS as ACTION_GROUP_SLOTS } from "../action-group/resources";
import { isActionMenu, SLOTS as ACTION_MENU_SLOTS } from "../action-menu/resources";
import { type ActionMenu } from "../action-menu/action-menu";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, SLOTS } from "./resources";
import { ActionBarItem, getWrapItemCrossOffset, overflowActions, queryActions } from "./utils";
import { styles } from "./action-bar.scss";

type ActionSizeCacheKey = `${Layout}-${boolean}-${Scale}`;
type ActionSizeCache = Partial<Record<ActionSizeCacheKey, number>>;

declare global {
  interface DeclareElements {
    "calcite-action-bar": ActionBar;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-action-bar-background-color": "*";
    /**
     * Specifies the component's border radius when `floating` is `true`.
     *
     * @public
     */
    "--calcite-action-bar-corner-radius": "*";
    /**
     * When `layout` is `"vertical"`, specifies the component's maximum width.
     *
     * @public
     */
    "--calcite-action-bar-expanded-max-width": "*";
    /**
     * Specifies the space between slotted components in the component.
     *
     * @public
     */
    "--calcite-action-bar-items-space": "*";
    /**
     * Specifies the component's shadow when `floating` is `true`.
     *
     * @public
     */
    "--calcite-action-bar-shadow": "*";
  }
}

/** @public */
interface ActionBarSlots {
  /**
   * A slot for adding `calcite-action`s that will appear at the top of the component.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding `calcite-action`s that will appear at the end of the component, prior to the collapse/expand button.
   *
   * @public
   */
  "actions-end": Node[];
  /**
   * A slot for adding `calcite-action`s that will appear at the start of the component. When `expandPosition` is `"start"`, actions in this slot will render after the collapse/expand button.
   *
   * @public
   */
  "actions-start": Node[];
  /**
   * A slot to set the `calcite-tooltip` for the expand toggle.
   *
   * @public
   */
  "expand-tooltip": Node[];
}

/**
 * @public
 * @docGroup Actions
 */
export class ActionBar extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ActionBarSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private actions: Action["el"][] = [];

  private actionSizeCache = new WeakMap<Action["el"], ActionSizeCache>();

  private navigationItems: Array<Action["el"] | ActionMenu["el"]> = [];

  private currentFocusItem?: Action["el"] | ActionMenu["el"];

  private containerRef = createRef<HTMLDivElement>();

  private defaultSlotRef = createRef<HTMLSlotElement>();

  private actionsStartSlotRef = createRef<HTMLSlotElement>();

  private actionsEndSlotRef = createRef<HTMLSlotElement>();

  private actionsStartGroupRef = createRef<ActionGroup["el"]>();

  private actionsEndGroupRef = createRef<ActionGroup["el"]>();

  private direction = useDirection();

  private expandToggleEl?: Action["el"];

  private defaultSlotItems: ActionBarItem[] = [];

  private actionGroups: ActionGroup["el"][] = [];

  private actionMenus: ActionMenu["el"][] = [];

  private actionsStart: ActionBarItem[] = [];

  private actionsStartGroups: ActionGroup["el"][] = [];

  private actionsEnd: ActionBarItem[] = [];

  private actionsEndGroups: ActionGroup["el"][] = [];

  private automaticallyOverflowedActions: Action["el"][] = [];

  private overflowPassId = 0;

  // Suppresses the temporary actions-change event emitted while an overflow pass is mutating a group.
  private suppressedActionGroupActionsChange = new WeakMap<ActionGroup["el"], number>();

  private lastOverflowAxisSize?: { axis: "width" | "height"; size: number };

  private lineMeasureFrame?: number;

  private cancelable = useCancelable<this>()(this);

  private resize = debounce(({ width, height }: { width: number; height: number }): void => {
    const { expanded, expandToggleDisabled, layout, expandPosition } = this;

    // resize is debounced, so the container ref may be empty when it runs — the action-bar can be torn down (or not yet rendered) between scheduling and execution.
    if (!this.el.isConnected || !this.containerRef.value) {
      return;
    }

    this.updateGroups();

    if (this.usesWrap) {
      this.scheduleLineMeasure();
      return;
    }

    if (
      this.overflowMode !== "collapse" ||
      (layout === "vertical" && !height) ||
      (layout === "horizontal" && !width)
    ) {
      return;
    }

    const {
      actionGroups: defaultActionGroups,
      actionsEnd,
      actionsEndGroups,
      actionsStart,
      actionsStartGroups,
      defaultSlotItems,
    } = this;
    const slottedActionGroups = [
      ...actionsStartGroups,
      ...defaultActionGroups,
      ...actionsEndGroups,
    ];
    this.automaticallyOverflowedActions = this.automaticallyOverflowedActions.filter((action) =>
      slottedActionGroups.some(
        (group) => action.parentElement === group && this.el.contains(group),
      ),
    );

    const clientSize = layout === "horizontal" ? "clientWidth" : "clientHeight";
    const cacheKey = this.getActionSizeCacheKey();
    if (
      this.automaticallyOverflowedActions.some(
        (action) =>
          action.slot === ACTION_GROUP_SLOTS.menuActions &&
          (action[clientSize] > 0 || this.actionSizeCache.get(action)?.[cacheKey] === undefined),
      )
    ) {
      // Measure rendered menu actions and actions with invalidated sizes in the bar.
      void this.remeasureActions();
      return;
    }

    const authoredMenuActions = this.getAuthoredMenuActions(slottedActionGroups);
    const itemSizes = this.getItemSizes();

    const actionsEndCount =
      this.hasActionsEnd || (!expandToggleDisabled && expandPosition === "end") ? 1 : 0;

    const actionsStartCount =
      this.hasActionsStart || (!expandToggleDisabled && expandPosition === "start") ? 1 : 0;

    const visibleSectionCount = defaultSlotItems.length + actionsEndCount + actionsStartCount;

    let bufferSize = visibleSectionCount;
    const actionBarContainerStyle = getComputedStyle(this.containerRef.value);
    const actionGroupGaps = new Map<ActionGroup["el"], number>();

    bufferSize +=
      getStylePixelValue(
        layout === "horizontal"
          ? actionBarContainerStyle.paddingInlineStart
          : actionBarContainerStyle.paddingBlockStart,
      ) +
      getStylePixelValue(
        layout === "horizontal"
          ? actionBarContainerStyle.paddingInlineEnd
          : actionBarContainerStyle.paddingBlockEnd,
      );

    if (slottedActionGroups.length > 0) {
      const lastSlottedActionGroupIndex = slottedActionGroups.length - 1;

      slottedActionGroups.forEach((actionGroup, index) => {
        const actionGroupStyle = getComputedStyle(actionGroup);
        const actionGroupGap = getStylePixelValue(actionGroupStyle.gap);
        actionGroupGaps.set(actionGroup, actionGroupGap);
        const actionGroupItemCount = this.getActionGroupItemCount(actionGroup, authoredMenuActions);
        const actionGroupGapQuantity = Math.max(actionGroupItemCount - 1, 0);
        bufferSize += actionGroupGap * actionGroupGapQuantity;

        if (index !== lastSlottedActionGroupIndex) {
          bufferSize += getStylePixelValue(
            layout === "horizontal"
              ? actionGroupStyle.paddingInlineEnd
              : actionGroupStyle.paddingBlockEnd,
          );
          bufferSize += getStylePixelValue(
            layout === "horizontal"
              ? actionGroupStyle.borderInlineEndWidth
              : actionGroupStyle.borderBlockEndWidth,
          );
        }
      });
    }

    const addWrappedSectionGap = (
      items: ActionBarItem[],
      wrapper: ActionGroup["el"] | undefined,
      hasExpandToggle: boolean,
    ): void => {
      if (!wrapper || items.length < 1) {
        return;
      }

      const wrapperStyle = getComputedStyle(wrapper);
      const wrapperGap = getStylePixelValue(wrapperStyle.gap);
      const wrapperItemCount = items.length + (hasExpandToggle ? 1 : 0);

      bufferSize += wrapperGap * Math.max(wrapperItemCount - 1, 0);
    };

    const hasExpandToggleAtStart = !expandToggleDisabled && expandPosition === "start";
    const hasExpandToggleAtEnd = !expandToggleDisabled && expandPosition === "end";

    addWrappedSectionGap(actionsStart, this.actionsStartGroupRef.value, hasExpandToggleAtStart);
    addWrappedSectionGap(actionsEnd, this.actionsEndGroupRef.value, hasExpandToggleAtEnd);

    if (visibleSectionCount > 1) {
      bufferSize += getStylePixelValue(actionBarContainerStyle.gap) * (visibleSectionCount - 1);
    }

    const actionSizes = new Map(this.actions.map((action, index) => [action, itemSizes[index]]));
    const authoredMenuActionSize = authoredMenuActions.reduce(
      (total, action) => total + actionSizes.get(action)!,
      0,
    );
    const overflowSize =
      bufferSize +
      itemSizes.reduce((total, size) => total + size, 0) -
      authoredMenuActionSize -
      (layout === "horizontal" ? width : height);
    const menuSizes = new Map<ActionGroup["el"], number>();
    authoredMenuActions.forEach((action) => {
      const group = action.parentElement as ActionGroup["el"];
      if (!menuSizes.has(group)) {
        const menuSize = group.actionMenu?.[clientSize] ?? 0;
        menuSizes.set(group, menuSize);
      }
    });
    // Authored menu actions are excluded above, but their existing More triggers still take space.
    const authoredMenuSize = [...menuSizes.values()].reduce((total, size) => total + size, 0);
    const totalOverflowSize = overflowSize + authoredMenuSize;
    if (totalOverflowSize > 0) {
      slottedActionGroups.forEach((group) => {
        if (!menuSizes.has(group)) {
          menuSizes.set(group, group.actionMenu?.[clientSize] ?? 0);
        }
      });
    }

    this.runOverflowActions({
      actionGroups: slottedActionGroups,
      expanded,
      overflowSize: totalOverflowSize,
      actionSizes,
      actionGroupGaps,
      menuSizes,
      authoredMenuActions,
    });
  }, DEBOUNCE.resize);

  private resizeHandler = (entry: ResizeObserverEntry): void => {
    if (this.usesWrap) {
      this.scheduleLineMeasure();
      return;
    }

    const { width, height } =
      entry.target && entry.target !== this.el
        ? { width: this.el.clientWidth, height: this.el.clientHeight }
        : entry.contentRect;
    const axis = this.layout === "horizontal" ? "width" : "height";
    const size = axis === "width" ? width : height;

    if (this.lastOverflowAxisSize?.axis === axis && this.lastOverflowAxisSize.size === size) {
      return;
    }
    this.lastOverflowAxisSize = { axis, size };
    this.resize({ width, height });
  };

  private resizeObserver = createObserver("resize", (entries) =>
    this.resizeHandlerEntries(entries),
  );

  private toggleExpand = (): void => {
    this.expanded = !this.expanded;
    this.calciteActionBarToggle.emit();
  };

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  private focusable = useFocusable<this>()(this);

  private focusSetter = this.focusable.setFocus;

  private setExpandToggleEl = (el?: Action["el"]): void => {
    this.expandToggleEl = el;
    this.syncNavigationItemTabIndexes();
  };

  /**
   * Whether wrap dividers are active. True for `"horizontal"`/`"vertical"` when the overflow mode is
   * `"wrap"`.
   */
  private get usesWrap(): boolean {
    return this.overflowMode === "wrap" && this.layout !== "grid";
  }

  //#endregion

  //#region State Properties

  @state() expandTooltip?: Tooltip["el"];

  @state() hasActionsEnd = false;

  @state() hasActionsStart = false;

  /** Whether any action groups are slotted in the default slot; enables wrap-mode group dividers. */
  @state() hasActionGroups = false;

  /** Cross-axis offsets (px) of each wrapped line after the first; drives the divider overlay. */
  @state() lineOffsets: number[] = [];

  //#endregion

  //#region Public Properties

  /**
   * Specifies an accessible name for the last `calcite-action-group`.
   *
   * @public
   */
  @property() actionsEndGroupLabel?: string;

  /**
   * Specifies an accessible name for the first `calcite-action-group`.
   *
   * @public
   */
  @property() actionsStartGroupLabel?: string;

  /**
   * When `true`, the component is in a floating state.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) floating = false;

  /**
   * When `true`, the expand/collapse toggle button is not shown.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) expandToggleDisabled = false;

  /**
   * When `true`, expands the component.
   *
   * The `expanded` or `textEnabled` state of `calcite-action`, `calcite-action-group`, and `calcite-action-menu` children is synced when this property is toggled, not during initialization.
   * When a child `calcite-action` specifies `textEnabled` as `true`, its `text` initially displays adjacent to its `icon` regardless of expansion.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) expanded = false;

  /**
   * Specifies the position of the expand `calcite-action`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) expandPosition: Extract<
    "start" | "end",
    Position
  > = "end";

  /**
   * Specifies the layout direction of the actions.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) layout: Extract<
    "horizontal" | "vertical" | "grid",
    Layout
  > = "vertical";

  /**
   * Specifies how the component handles `calcite-action`s that overflow the available space, where:
   *
   * `"collapse"` overflows actions that won't fit into menus,
   *
   * `"wrap"` allows the actions to wrap onto multiple lines, adding dividers between the wrapped rows
   * or columns (has no effect when `layout` is `"grid"`), and
   *
   * `"none"` applies no overflow handling.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) overflowMode: "collapse" | "wrap" | "none" =
    "collapse";

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * When `true`, disables automatically overflowing `calcite-action`s that won't fit into menus.
   *
   * @public
   * @deprecated in v5.2.0, removal target v7.0.0 - Use `overflowMode="none"` instead.
   */
  @property({ reflect: true, useDefault: true })
  get overflowActionsDisabled(): boolean {
    return this.overflowMode === "none";
  }
  set overflowActionsDisabled(value: boolean) {
    logger.deprecated("property", {
      component: this,
      name: "overflowActionsDisabled",
      removalVersion: 7,
      suggested: 'overflowMode="none"',
    });
    this.overflowMode = value ? "none" : "collapse";
  }

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) overlayPositioning: OverlayPositioning =
    "absolute";

  /**
   * When `expandToggleDisabled` is `false`, specifies the expand toggle's chevron direction.
   *
   * - `"start"` positions the expand toggle's chevron away from the start of the component when `expanded` is `false`.
   * - `"end"` positions the expand toggle's chevron away from the end of the component when `expanded` is `false`.
   *
   * When `expanded` is `true`, the chevron direction is reversed.
   *
   * @public
   */
  @property({ reflect: true }) position?: Extract<"start" | "end", Position>;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the component's selection appearance.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionAppearance: Extract<
    "neutral" | "highlight",
    SelectionAppearance
  > = "neutral";

  //#endregion

  //#region Public Methods

  /**
   * Overflows actions that won't fit into menus.
   */
  @method()
  async overflowActions(): Promise<void> {
    if (this.overflowMode !== "collapse") {
      if (this.usesWrap) {
        this.scheduleLineMeasure();
      }

      return;
    }

    this.resize({ width: this.el.clientWidth, height: this.el.clientHeight });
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

  //#endregion

  //#region Events

  /**
   * Fires when the component's content area is collapsed.
   *
   * @public
   */
  calciteActionBarCollapse = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is expanded.
   *
   * @public
   */
  calciteActionBarExpand = createEvent({ cancelable: false });

  /**
   * Fires when the `expanded` property is toggled.
   *
   * @public
   */
  calciteActionBarToggle = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen<ToEvents<ActionMenu>["calciteActionMenuOpen"]>(
      "calciteActionMenuOpen",
      this.actionMenuOpenHandler,
    );
    this.listen<CustomEvent<void>>(
      "calciteInternalActionGroupActionsChange",
      this.handleActionGroupActionsChange,
    );
    this.listen<CustomEvent<void>>(
      "calciteInternalActionContentChange",
      this.handleActionContentChange,
    );
    this.listen<CustomEvent<void>>(
      "calciteInternalActionMenuActionsChange",
      this.handleActionMenuActionsChange,
    );
    this.listen("click", this.handleFocusIn);
    this.listen("keydown", this.handleKeyDown);
    this.listen("focusin", this.handleFocusIn);
  }

  override connectedCallback(): void {
    this.updateGroups();
    this.updateNavigationItems();
    this.syncNavigationItemTabIndexes();
    this.overflowActions();
    this.updateActions();
    this.overflowActionsDisabledHandler(this.overflowActionsDisabled);
    this.overflowModeHandler();
    this.cancelable.add(this.resize);
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("expandToggleDisabled") &&
        (this.hasUpdated || this.expandToggleDisabled !== false)) ||
      (changes.has("expandPosition") && (this.hasUpdated || this.expandPosition !== "end"))
    ) {
      this.overflowActions();
    }

    if (changes.has("layout") && (this.hasUpdated || this.layout !== "vertical")) {
      this.updateGroups();
      this.overflowModeHandler();

      if (!this.usesWrap) {
        this.updateLines();
      }
    }

    if (
      changes.has("overflowActionsDisabled") &&
      (this.hasUpdated || this.overflowActionsDisabled !== false)
    ) {
      this.overflowActionsDisabledHandler(this.overflowActionsDisabled);
    }
    if (changes.has("overflowMode") && (this.hasUpdated || this.overflowMode !== "collapse")) {
      if (!this.usesWrap && this.lineMeasureFrame != null) {
        cancelAnimationFrame(this.lineMeasureFrame);
        this.lineMeasureFrame = undefined;
      }

      if (this.usesWrap) {
        this.scheduleLineMeasure();
      } else {
        this.updateLines();
      }
      this.overflowModeHandler();
    }

    if (changes.has("expanded") && changes.get("expanded") !== this.expanded && this.hasUpdated) {
      this.expandedHandler();
      if (this.expanded) {
        this.calciteActionBarExpand.emit();
      } else {
        this.calciteActionBarCollapse.emit();
      }
    }

    if (
      changes.has("selectionAppearance") &&
      (this.hasUpdated || this.selectionAppearance !== "neutral")
    ) {
      this.updateActions();
    }
  }

  override updated(): void {
    if (this.usesWrap && this.lineMeasureFrame == null) {
      this.scheduleLineMeasure();
    }
  }

  loaded(): void {
    this.syncDefaultSlot();
    this.syncActionsStartSlot();
    this.syncActionsEndSlot();
    this.syncActionsState();
    this.overflowActions();
  }

  override disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
    if (this.lineMeasureFrame != null) {
      cancelAnimationFrame(this.lineMeasureFrame);
      this.lineMeasureFrame = undefined;
    }
  }

  //#endregion

  //#region Private Methods

  private getItemSizes(): number[] {
    const { layout, expandToggleEl } = this;
    const clientSize = layout === "horizontal" ? "clientWidth" : "clientHeight";
    const cacheKey = this.getActionSizeCacheKey();
    const automaticallyOverflowedActions = new Set(this.automaticallyOverflowedActions);

    const itemSizes = this.actions.map((action) => {
      const cachedSizes = this.actionSizeCache.get(action);
      const cachedSize = cachedSizes?.[cacheKey];
      const isAutomaticallyOverflowed = automaticallyOverflowedActions.has(action);

      const size = action[clientSize];
      if (isAutomaticallyOverflowed && action.slot === ACTION_GROUP_SLOTS.menuActions) {
        if (size === 0) {
          const computedSize = getStylePixelValue(
            getComputedStyle(action)[layout === "horizontal" ? "width" : "height"],
          );
          if (computedSize > 0) {
            if (cachedSize !== computedSize) {
              this.actionSizeCache.set(action, { ...cachedSizes, [cacheKey]: computedSize });
            }
            return computedSize;
          }
        }
        return cachedSize ?? 0;
      }

      // Cache only the text state used when an overflowed action returns to the bar.
      if (size > 0 && action.textEnabled === this.expanded && cachedSize !== size) {
        this.actionSizeCache.set(action, { ...cachedSizes, [cacheKey]: size });
      }
      return size;
    });
    const slottedActionGroupMenus = this.getTrackedActionGroups().flatMap((group) =>
      filterDirectChildren<ActionMenu["el"]>(group, "calcite-action-menu"),
    );

    slottedActionGroupMenus.forEach((menu) => {
      const triggerAction = (menu.actions ?? []).find(
        (action) => action.slot === ACTION_MENU_SLOTS.trigger,
      );

      // Use the host element size when no custom trigger is slotted.
      itemSizes.push((triggerAction ?? menu)[clientSize]);
    });

    if (expandToggleEl) {
      itemSizes.push(expandToggleEl[clientSize]);
    }

    const fallbackSize = Math.max(...itemSizes, 0);
    return itemSizes.map((size) => size || fallbackSize);
  }

  private getActionSizeCacheKey(): ActionSizeCacheKey {
    return `${this.layout}-${this.expanded}-${this.scale}`;
  }

  private getAuthoredMenuActions(actionGroups: ActionGroup["el"][]): Action["el"][] {
    const automaticallyOverflowedActions = new Set(this.automaticallyOverflowedActions);
    return actionGroups.flatMap((group) =>
      group.actions.filter(
        (action) =>
          action.parentElement === group &&
          action.slot === ACTION_GROUP_SLOTS.menuActions &&
          !automaticallyOverflowedActions.has(action),
      ),
    );
  }

  private getActionGroupItemCount(
    actionGroup: ActionGroup["el"],
    authoredMenuActions: Action["el"][],
  ): number {
    const directActionGroupActions = actionGroup.actions.filter(
      (action) => action.parentElement === actionGroup && !authoredMenuActions.includes(action),
    );
    const directActionMenusCount = filterDirectChildren<ActionMenu["el"]>(
      actionGroup,
      "calcite-action-menu",
    ).length;
    const hasAuthoredMenuActions = authoredMenuActions.some(
      (action) => action.parentElement === actionGroup,
    );

    return (
      directActionGroupActions.length + directActionMenusCount + Number(hasAuthoredMenuActions)
    );
  }

  private expandedHandler(): void {
    this.syncActionsState(true);
    this.overflowActions();
  }

  private overflowModeHandler(): void {
    if (this.overflowMode === "none") {
      this.resizeObserver?.disconnect();
    } else {
      this.resizeObserver?.observe(this.el);
    }
    this.overflowActions();
  }

  private overflowActionsDisabledHandler(overflowActionsDisabled: boolean): void {
    if (overflowActionsDisabled) {
      this.resizeObserver?.disconnect();
      return;
    }

    this.resizeObserver?.observe(this.el);
    if (this.containerRef.value) {
      this.resizeObserver?.observe(this.containerRef.value);
    }
    this.overflowActions();
  }

  private actionMenuOpenHandler(event: CustomEvent<void>): void {
    const composedPath = event.composedPath();
    const source = composedPath.find(
      (element): element is ActionGroup["el"] | ActionMenu["el"] =>
        isActionGroup(element) || isActionMenu(element),
    );

    if (!source) {
      return;
    }

    if ((isActionGroup(source) && !source.menuOpen) || (isActionMenu(source) && !source.open)) {
      return;
    }

    this.getTrackedActionGroups().forEach((group) => {
      if (!composedPath.includes(group)) {
        group.menuOpen = false;
      }
    });

    this.getTrackedActionMenus().forEach((menu) => {
      if (!composedPath.includes(menu)) {
        menu.open = false;
      }
    });

    this.updateActions();
  }

  // Overflow is a two-step pass: capture each group's current direct-action slot state,
  // run the overflow mutation, then suppress any transient actions-change event emitted
  // by groups whose direct children were just moved.
  private runOverflowActions({
    actionGroups,
    expanded,
    overflowSize,
    actionSizes,
    actionGroupGaps,
    menuSizes,
    authoredMenuActions,
  }: Parameters<typeof overflowActions>[0]): void {
    const overflowPassId = ++this.overflowPassId;
    const directActions = actionGroups.flatMap((group) =>
      group.actions.filter((action) => action.parentElement === group),
    );

    const slotStateByGroup = new Map<ActionGroup["el"], string>();
    actionGroups.forEach((group) => {
      const directActions = group.actions.filter((action) => action.parentElement === group);
      slotStateByGroup.set(group, directActions.map((action) => action.slot ?? "").join("|"));
    });

    overflowActions({
      actionGroups,
      expanded,
      overflowSize,
      actionSizes,
      actionGroupGaps,
      menuSizes,
      authoredMenuActions,
    });

    authoredMenuActions.forEach((action) => {
      action.textEnabled = true;
    });
    this.automaticallyOverflowedActions = directActions.filter(
      (action) =>
        action.slot === ACTION_GROUP_SLOTS.menuActions && !authoredMenuActions.includes(action),
    );

    actionGroups.forEach((group) => {
      const directActions = group.actions.filter((action) => action.parentElement === group);
      const nextSlotState = directActions.map((action) => action.slot ?? "").join("|");

      if (slotStateByGroup.get(group) !== nextSlotState) {
        this.suppressedActionGroupActionsChange.set(group, overflowPassId);
        this.queueSuppressedActionGroupActionsChangeCleanup(group, overflowPassId);
      }
    });
  }

  private queueSuppressedActionGroupActionsChangeCleanup(
    group: ActionGroup["el"],
    overflowPassId: number,
  ): void {
    // Defer cleanup until the overflow mutation has finished propagating so the next actions-change event from this pass is still suppressed.
    queueMicrotask(() => {
      if (this.suppressedActionGroupActionsChange.get(group) === overflowPassId) {
        this.suppressedActionGroupActionsChange.delete(group);
      }
    });
  }

  private resizeHandlerEntries(entries: ResizeObserverEntry[]): void {
    entries.forEach(this.resizeHandler);
  }

  private getSectionWrapperGroups(): ActionGroup["el"][] {
    return [this.actionsStartGroupRef.value, this.actionsEndGroupRef.value].filter(
      (group): group is ActionGroup["el"] => !!group,
    );
  }

  private updateGroups(): void {
    const groups = [
      ...this.actionGroups,
      ...this.actionsStartGroups,
      ...this.actionsEndGroups,
      ...this.getSectionWrapperGroups(),
    ];

    this.hasActionGroups = this.actionGroups.length > 0;

    groups.forEach((group) => {
      group.layout = this.layout;
      group.scale = this.scale;
    });

    this.syncNavItems();
  }

  private syncNavItems(): void {
    if (!this.el.isConnected) {
      return;
    }

    this.updateNavigationItems();
    this.syncNavigationItemTabIndexes();
    this.updateActions();
  }

  /**
   * Coalesces line measurement into a single animation frame so repeated renders/resizes don't each
   * force a synchronous layout read. A frame-aligned update avoids the latency a time-based debounce
   * would add for this visual measurement.
   */
  private scheduleLineMeasure(): void {
    if (this.lineMeasureFrame != null) {
      cancelAnimationFrame(this.lineMeasureFrame);
    }

    this.lineMeasureFrame = requestAnimationFrame(() => {
      this.lineMeasureFrame = undefined;
      this.updateLines();
    });
  }

  /** Returns the flex items that participate in wrapping, in flow order. */
  private getWrapItems(): HTMLElement[] {
    const items: HTMLElement[] = [];

    const start = this.actionsStartGroupRef.value;
    if (start && !start.hidden) {
      items.push(start);
    }

    this.defaultSlotItems.forEach((el) => {
      if (!el.hidden) {
        items.push(el);
      }
    });

    const end = this.actionsEndGroupRef.value;
    if (end && !end.hidden) {
      items.push(end);
    }

    return items;
  }

  /**
   * Measures where the content wraps and records the cross-axis offset of each wrapped line (after
   * the first) so the overlay can draw a full-length divider there.
   */
  private updateLines(): void {
    const container = this.containerRef.value;

    if (!container || !this.usesWrap) {
      if (this.lineOffsets.length > 0) {
        this.lineOffsets = [];
      }
      return;
    }

    const horizontal = this.layout === "horizontal";
    const rtl = this.direction === "rtl";
    const containerRect = container.getBoundingClientRect();
    const items = this.getWrapItems();

    const lineOffsets: number[] = [];
    let previousOffset: number | null = null;

    items.forEach((item) => {
      const offset = getWrapItemCrossOffset({
        item,
        containerRect,
        horizontal,
        rtl,
      });

      if (previousOffset !== null && Math.abs(offset - previousOffset) > 1) {
        lineOffsets.push(offset);
      }

      previousOffset = offset;
    });

    const changed =
      lineOffsets.length !== this.lineOffsets.length ||
      lineOffsets.some((value, index) => value !== this.lineOffsets[index]);

    if (changed) {
      this.lineOffsets = lineOffsets;
    }
  }

  private handleDefaultSlotChange(): void {
    this.syncSlotAndActions(() => this.syncDefaultSlot());
    this.updateGroups();
    this.updateNavigationItems();
    this.syncNavigationItemTabIndexes();
    this.updateActions();

    if (this.usesWrap) {
      this.scheduleLineMeasure();
    }
  }

  private handleActionsEndSlotChange(): void {
    this.syncSlotAndActions(() => this.syncActionsEndSlot());
    this.syncNavigationItemTabIndexes();
  }

  private handleActionsStartSlotChange(): void {
    this.syncSlotAndActions(() => this.syncActionsStartSlot());
    this.syncNavigationItemTabIndexes();
  }

  private handleTooltipSlotChange(event: Event): void {
    const tooltips = slotChangeGetAssignedElements(event).filter(isTooltip);

    this.expandTooltip = tooltips[0];
  }

  private updateActions(): void {
    const actions = new Set<Action["el"]>(this.actions);

    this.getTrackedActionMenus().forEach((menu) => {
      menu.actions.forEach((action) => actions.add(action));
    });

    actions.forEach((action) => {
      action.selectionAppearance = this.selectionAppearance;
    });
  }

  private updateNavigationItems(): void {
    const navigationItems = [
      ...this.getNavigationItems(this.actionsStart),
      ...this.getNavigationItems(this.defaultSlotItems),
      ...this.getNavigationItems(this.actionsEnd),
    ];
    const { expandToggleEl } = this;

    this.navigationItems =
      expandToggleEl && this.isNavigableAction(expandToggleEl)
        ? this.expandPosition === "start"
          ? [expandToggleEl, ...navigationItems]
          : [...navigationItems, expandToggleEl]
        : navigationItems;
  }

  private getNavigationItems(items: ActionBarItem[]): Array<Action["el"] | ActionMenu["el"]> {
    return items.flatMap((item) => {
      if (isAction(item)) {
        return this.isNavigableAction(item) ? [item] : [];
      }

      if (isActionMenu(item)) {
        return this.isNavigableActionMenu(item) ? [item] : [];
      }

      return this.getActionGroupNavigationItems(item);
    });
  }

  private getActionGroupNavigationItems(
    actionGroup: ActionGroup["el"],
  ): Array<Action["el"] | ActionMenu["el"]> {
    if (actionGroup.hasAttribute("hidden")) {
      return [];
    }

    const actions = (actionGroup.actions ?? []).filter((action) => this.isNavigableAction(action));
    const actionMenus = filterDirectChildren<ActionMenu["el"]>(
      actionGroup,
      "calcite-action-menu",
    ).filter((actionMenu) => this.isNavigableActionMenu(actionMenu));
    const navigationItems = [...actions, ...actionMenus].sort((itemA, itemB) =>
      itemA === itemB
        ? 0
        : itemA.compareDocumentPosition(itemB) & Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1,
    );

    const { actionMenu } = actionGroup;

    if (
      actionMenu &&
      this.isNavigableActionMenu(actionMenu) &&
      !navigationItems.includes(actionMenu)
    ) {
      navigationItems.push(actionMenu);
    }

    return navigationItems;
  }

  private isNavigableAction(action: Action["el"]): boolean {
    return (
      !action.disabled &&
      !action.hidden &&
      !action.inert &&
      action.slot !== "menu-actions" &&
      !action.closest("calcite-action-menu")
    );
  }

  private isNavigableActionMenu(actionMenu: ActionMenu["el"]): boolean {
    const menuButtonEl =
      actionMenu.menuButtonEl ??
      actionMenu.actions?.find((action) => action.slot === ACTION_MENU_SLOTS.trigger);

    return (
      !actionMenu.hidden &&
      !actionMenu.inert &&
      !menuButtonEl?.disabled &&
      !menuButtonEl?.hidden &&
      !menuButtonEl?.inert
    );
  }

  private syncActions(): void {
    this.actions = queryActions([
      ...this.actionsStart,
      ...this.defaultSlotItems,
      ...this.actionsEnd,
    ]);
  }

  private syncActionsAndOverflow(): void {
    this.syncActionsState();
    this.overflowActions();
  }

  private syncSlotAndActions(syncSlot: () => void): void {
    syncSlot();
    this.syncActionsAndOverflow();
  }

  private syncActionsState(syncExpandedState = false): void {
    this.syncActions();
    this.updateActions();

    if (!syncExpandedState) {
      return;
    }

    toggleActionBarChildActionText({
      actions: this.actions,
      expandables: [
        ...this.getTrackedActionGroups(),
        ...this.getTrackedActionMenus(),
        ...this.getSectionWrapperGroups(),
      ],
      expanded: this.expanded,
    });
  }

  private getTrackedActionGroups(): ActionGroup["el"][] {
    return [...this.actionGroups, ...this.actionsStartGroups, ...this.actionsEndGroups];
  }

  private getTrackedActionMenus(): ActionMenu["el"][] {
    return [...this.actionMenus, ...this.actionsStart, ...this.actionsEnd].filter(
      (item): item is ActionMenu["el"] => isActionMenu(item),
    );
  }

  private getAssignedActionBarItems(slot?: HTMLSlotElement | null): ActionBarItem[] {
    if (!slot) {
      return [];
    }

    return getSlotAssignedElements(slot).filter(
      (element): element is ActionBarItem =>
        isAction(element) || isActionGroup(element) || isActionMenu(element),
    );
  }

  private syncDefaultSlot(): void {
    this.defaultSlotItems = this.getAssignedActionBarItems(this.defaultSlotRef.value);
    this.actionGroups = this.defaultSlotItems.filter((item) => isActionGroup(item));
    this.actionMenus = this.defaultSlotItems.filter((item) => isActionMenu(item));
    this.updateGroups();
  }

  private syncActionsStartSlot(): void {
    this.actionsStart = this.getAssignedActionBarItems(this.actionsStartSlotRef.value);
    this.actionsStartGroups = this.actionsStart.filter((item): item is ActionGroup["el"] =>
      isActionGroup(item),
    );
    this.hasActionsStart = this.actionsStart.length > 0;
    this.updateGroups();
  }

  private syncActionsEndSlot(): void {
    this.actionsEnd = this.getAssignedActionBarItems(this.actionsEndSlotRef.value);
    this.actionsEndGroups = this.actionsEnd.filter((item): item is ActionGroup["el"] =>
      isActionGroup(item),
    );
    this.hasActionsEnd = this.actionsEnd.length > 0;
    this.updateGroups();
  }

  private handleActionGroupActionsChange(event: CustomEvent<void>): void {
    const group = event.target as ActionGroup["el"];

    const trackedGroups = this.getTrackedActionGroups();

    if (!trackedGroups.includes(group)) {
      return;
    }

    if (this.suppressedActionGroupActionsChange.has(group)) {
      return;
    }

    this.syncActionsAndOverflow();
    this.syncNavigationItemTabIndexes();
  }

  private handleActionContentChange(event: CustomEvent<void>): void {
    const action = event.target as Action["el"];
    const isAutomaticallyOverflowed = this.automaticallyOverflowedActions.includes(action);

    if (!this.actions.includes(action) && !isAutomaticallyOverflowed) {
      return;
    }

    this.actionSizeCache.delete(action);
    this.overflowActions();
  }

  private async remeasureActions(): Promise<void> {
    const clientSize = this.layout === "horizontal" ? "clientWidth" : "clientHeight";
    const cacheKey = this.getActionSizeCacheKey();
    const textEnabledForMeasurement = this.expanded;
    const candidates = this.automaticallyOverflowedActions.flatMap((action) => {
      const group = action.parentElement;
      return isActionGroup(group) &&
        action.slot === ACTION_GROUP_SLOTS.menuActions &&
        (action[clientSize] > 0 || this.actionSizeCache.get(action)?.[cacheKey] === undefined)
        ? [{ action, group, textEnabled: action.textEnabled }]
        : [];
    });

    // Prepare text sizing before moving slots so menus never observe a temporary empty state.
    candidates.forEach(({ action }) => {
      action.textEnabled = textEnabledForMeasurement;
    });
    if (this.layout === "horizontal") {
      await Promise.all(
        candidates.map(({ action }) => (action as Action["el"] & LitElement).updateComplete),
      );
    }

    const isInOriginalGroup = (action: Action["el"], group: ActionGroup["el"]): boolean =>
      this.el.isConnected && this.el.contains(group) && action.parentElement === group;
    const trackedGroups = new Set(this.getTrackedActionGroups());
    const restoreTextEnabled = (candidate: (typeof candidates)[number]): void => {
      if (candidate.action.textEnabled === textEnabledForMeasurement) {
        candidate.action.textEnabled = candidate.textEnabled;
      }
    };

    const actions = candidates.filter((candidate) => {
      const { action, group } = candidate;
      const shouldRemeasure =
        trackedGroups.has(group) &&
        isInOriginalGroup(action, group) &&
        action.slot === ACTION_GROUP_SLOTS.menuActions;
      if (!shouldRemeasure) {
        restoreTextEnabled(candidate);
      }
      return shouldRemeasure;
    });

    if (!actions.length) {
      return;
    }

    const canMeasure =
      this.el.isConnected &&
      !!this.containerRef.value &&
      !this.usesWrap &&
      (this.layout === "horizontal" ? this.el.clientWidth > 0 : this.el.clientHeight > 0);
    if (!canMeasure || this.expanded !== textEnabledForMeasurement) {
      actions.forEach(restoreTextEnabled);
      return;
    }

    if (this.overflowMode !== "collapse") {
      actions.forEach(({ action }) => {
        action.textEnabled = true;
      });
      return;
    }

    const focused = actions.find(({ action }) => action.matches(":focus"));
    const groups = new Set(actions.map(({ group }) => group));
    const overflowPassId = ++this.overflowPassId;
    groups.forEach((group) => this.suppressedActionGroupActionsChange.set(group, overflowPassId));

    actions.forEach(({ action }) => {
      action.slot = "";
    });
    this.overflowActions();
    this.resize.flush();
    groups.forEach((group) =>
      this.queueSuppressedActionGroupActionsChangeCleanup(group, overflowPassId),
    );

    if (focused) {
      await Promise.all(
        actions.map(({ action }) => (action as Action["el"] & LitElement).updateComplete),
      );
      const activeElement = this.focusable.getDeepActiveElement();
      const ownerDocument = focused.action.ownerDocument;
      if (
        isInOriginalGroup(focused.action, focused.group) &&
        this.getTrackedActionGroups().includes(focused.group) &&
        !focused.action.matches(":focus") &&
        (activeElement === ownerDocument.body || activeElement === ownerDocument.documentElement)
      ) {
        await focused.action.setFocus({ preventScroll: true });
      }
    }
  }

  private handleActionMenuActionsChange(event: CustomEvent<void>): void {
    const menu = event.target as ActionMenu["el"];

    if (!this.getTrackedActionMenus().includes(menu)) {
      return;
    }

    this.syncActionsAndOverflow();
    this.syncNavigationItemTabIndexes();
  }

  private handleKeyDown(event: KeyboardEvent): void {
    const actionMenu = this.getEventActionMenu(event) || this.getOpenActionMenu();

    if (actionMenu?.open) {
      if (event.key === "Escape") {
        return;
      }
      return;
    }

    if (event.defaultPrevented) {
      return;
    }

    this.updateNavigationItems();

    const current = this.getNavigationItemFromEvent(event);

    if (!current || !this.navigationItems.length) {
      return;
    }

    if (
      this.layout === "grid" &&
      ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)
    ) {
      const direction =
        event.key === "ArrowDown" || event.key === "ArrowRight" ? "next" : "previous";

      this.focusNavigationItem(direction, current);
      event.preventDefault();
      return;
    }

    const isVertical = this.layout !== "horizontal";

    const currentGroup = event.composedPath().find(isActionGroup);
    const secondaryNextKey = isVertical ? "ArrowRight" : "ArrowDown";
    const secondaryPreviousKey = isVertical ? "ArrowLeft" : "ArrowUp";
    const isClosedActionMenu = current.matches("calcite-action-menu") && !current.open;

    if (
      (currentGroup?.selectionMode === "multiple" || currentGroup?.selectionMode === "none") &&
      (event.key === secondaryNextKey || event.key === secondaryPreviousKey) &&
      !isClosedActionMenu
    ) {
      event.preventDefault();
      return;
    }

    if (this.handleSecondaryArrowActionMenuOpen(event, current, isVertical)) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        if (isVertical) {
          this.focusNavigationItem("next", current);
          event.preventDefault();
        } else if (this.focusActionGroupItem("next", current, currentGroup)) {
          event.preventDefault();
        }
        break;
      case "ArrowUp":
        if (isVertical) {
          this.focusNavigationItem("previous", current);
          event.preventDefault();
        } else if (this.focusActionGroupItem("previous", current, currentGroup)) {
          event.preventDefault();
        }
        break;
      case "ArrowRight":
        if (!isVertical) {
          this.focusNavigationItem("next", current);
          event.preventDefault();
        } else if (this.focusActionGroupItem("next", current, currentGroup)) {
          event.preventDefault();
        }
        break;
      case "ArrowLeft":
        if (!isVertical) {
          this.focusNavigationItem("previous", current);
          event.preventDefault();
        } else if (this.focusActionGroupItem("previous", current, currentGroup)) {
          event.preventDefault();
        }
        break;
      case "Home":
        this.focusNavigationItem("first", current);
        event.preventDefault();
        break;
      case "End":
        this.focusNavigationItem("last", current);
        event.preventDefault();
        break;
      case "Tab":
        if (
          !event
            .composedPath()
            .some((element) => isAction(element) && element.aria?.role === "menuitem")
        ) {
          this.setNavigationItemTabIndexes(current);
        }
        break;
    }
  }

  private handleSecondaryArrowActionMenuOpen(
    event: KeyboardEvent,
    current: Action["el"] | ActionMenu["el"],
    isVertical: boolean,
  ): boolean {
    if (!current.matches("calcite-action-menu") || current.open) {
      return false;
    }

    const menuFirstItemOpenKey = isVertical ? "ArrowRight" : "ArrowDown";
    const menuLastItemOpenKey = isVertical ? "ArrowLeft" : "ArrowUp";

    if (event.key !== menuFirstItemOpenKey && event.key !== menuLastItemOpenKey) {
      return false;
    }

    event.preventDefault();
    this.openActionMenuAndFocusBoundaryItem(
      current,
      event.key === menuFirstItemOpenKey ? "first" : "last",
    );

    return true;
  }

  private openActionMenuAndFocusBoundaryItem(
    actionMenu: ActionMenu["el"],
    boundary: "first" | "last",
  ): void {
    actionMenu.open = true;
    void this.focusActionMenuBoundaryItem(actionMenu, boundary);
  }

  private async focusActionMenuBoundaryItem(
    actionMenu: ActionMenu["el"],
    boundary: "first" | "last",
  ): Promise<void> {
    await actionMenu.componentOnReady();

    if (!actionMenu.open) {
      return;
    }

    const menuActions = actionMenu.actions.filter(
      (action) =>
        action.aria?.role === "menuitem" && !action.disabled && !action.hidden && !action.inert,
    );
    const action = boundary === "first" ? menuActions[0] : menuActions[menuActions.length - 1];

    await action?.setFocus({ preventScroll: true });
  }

  private handleFocusIn(event: FocusEvent | MouseEvent): void {
    this.updateNavigationItems();

    const focusedItem = this.getNavigationItemFromEvent(event);

    if (event instanceof MouseEvent) {
      if (event.detail > 0 && focusedItem && isAction(focusedItem)) {
        this.setNavigationItemTabIndexes(focusedItem);
      }
      return;
    }

    const actionMenu = this.getEventActionMenu(event) || this.getOpenActionMenu();

    if (actionMenu?.open) {
      return;
    }

    if (focusedItem?.matches("calcite-action-menu") && actionMenu) {
      this.syncClosedActionMenu(actionMenu);
      return;
    }

    this.syncNavigationItemTabIndexes(focusedItem ?? undefined);
  }

  private focusNavigationItem(
    direction: "next" | "previous" | "first" | "last",
    current: Action["el"] | ActionMenu["el"],
  ): void {
    const { navigationItems } = this;
    const currentIndex = navigationItems.indexOf(current);

    if (currentIndex === -1) {
      return;
    }

    let nextIndex = currentIndex;

    if (direction === "first") {
      nextIndex = 0;
    } else if (direction === "last") {
      nextIndex = navigationItems.length - 1;
    } else if (direction === "next") {
      nextIndex = (currentIndex + 1) % navigationItems.length;
    } else {
      nextIndex = (currentIndex - 1 + navigationItems.length) % navigationItems.length;
    }

    const nextItem = navigationItems[nextIndex];

    if (nextItem && nextItem !== current) {
      void nextItem.setFocus();
    }

    this.syncNavigationItemTabIndexes(nextItem);
  }

  private focusActionGroupItem(
    direction: "next" | "previous",
    current: Action["el"] | ActionMenu["el"],
    currentGroup: ActionGroup["el"] | undefined,
  ): boolean {
    if (!isAction(current) || !currentGroup) {
      return false;
    }

    if (currentGroup.selectionMode === "multiple" || currentGroup.selectionMode === "none") {
      return false;
    }

    const groupItems = this.navigationItems.filter(
      (item): item is Action["el"] => isAction(item) && currentGroup.actions.includes(item),
    );
    const currentIndex = groupItems.indexOf(current);

    if (groupItems.length < 2 || currentIndex === -1) {
      return false;
    }

    const nextIndex =
      direction === "next"
        ? (currentIndex + 1) % groupItems.length
        : (currentIndex - 1 + groupItems.length) % groupItems.length;

    const nextItem = groupItems[nextIndex];

    if (!nextItem || nextItem === current) {
      return false;
    }

    void nextItem.setFocus();
    this.syncNavigationItemTabIndexes(nextItem);

    return true;
  }

  private getCurrentNavigationItem(): Action["el"] | ActionMenu["el"] | undefined {
    const { activeElement } = document;

    if (activeElement instanceof HTMLElement) {
      const activeItem = activeElement.matches("calcite-action, calcite-action-menu")
        ? activeElement
        : activeElement.closest("calcite-action, calcite-action-menu");

      if (
        activeItem &&
        this.navigationItems.includes(activeItem as Action["el"] | ActionMenu["el"])
      ) {
        return activeItem as Action["el"] | ActionMenu["el"];
      }

      const activeActionMenu = activeElement.closest("calcite-action-menu");
      if (activeActionMenu) {
        const activeActionMenuItem = this.navigationItems.find((item) => item === activeActionMenu);
        if (activeActionMenuItem) {
          return activeActionMenuItem;
        }
      }
    }

    const currentFocusItem = this.getCurrentFocusItem();

    if (currentFocusItem) {
      return currentFocusItem;
    }

    return this.getDefaultNavigationItem();
  }

  private getCurrentFocusItem(): Action["el"] | ActionMenu["el"] | undefined {
    const { currentFocusItem } = this;

    return currentFocusItem
      ? this.navigationItems.find((item) => item === currentFocusItem)
      : undefined;
  }

  private getDefaultNavigationItem(): Action["el"] | ActionMenu["el"] | undefined {
    return (
      this.navigationItems.find(
        (item): item is Action["el"] => isAction(item) && item !== this.expandToggleEl,
      ) || this.navigationItems[0]
    );
  }

  private getEventActionMenu(event: Event): ActionMenu["el"] | null {
    const pathActionMenu = event
      .composedPath()
      .find(
        (pathEl): pathEl is ActionMenu["el"] =>
          pathEl instanceof HTMLElement && pathEl.matches("calcite-action-menu"),
      );

    if (pathActionMenu) {
      return pathActionMenu;
    }

    const target = event.target;
    if (target instanceof HTMLElement) {
      const closestActionMenu = target.closest("calcite-action-menu");
      if (closestActionMenu) {
        return closestActionMenu;
      }
    }

    return null;
  }

  private getOpenActionMenu(): ActionMenu["el"] | undefined {
    return this.navigationItems.find(
      (item): item is ActionMenu["el"] => item.matches("calcite-action-menu") && item.open,
    );
  }

  private syncClosedActionMenu(actionMenu: ActionMenu["el"]): void {
    this.updateNavigationItems();
    const navigationActionMenu = this.navigationItems.find((item) => item === actionMenu);

    if (navigationActionMenu) {
      this.setNavigationItemTabIndexes(navigationActionMenu);
    }
  }

  private getNavigationItemFromEvent(event: Event): Action["el"] | ActionMenu["el"] | null {
    for (const pathEl of event.composedPath()) {
      if (
        !(pathEl instanceof HTMLElement) ||
        !pathEl.matches("calcite-action, calcite-action-menu")
      ) {
        continue;
      }

      const navigationItem = this.navigationItems.find((item) => item === pathEl);

      if (navigationItem) {
        return navigationItem;
      }

      const actionMenu = pathEl.closest("calcite-action-menu");
      if (actionMenu) {
        const actionMenuNavigationItem = this.navigationItems.find((item) => item === actionMenu);

        if (actionMenuNavigationItem) {
          return actionMenuNavigationItem;
        }
      }
    }

    return null;
  }

  private syncNavigationItemTabIndexes(activeItem?: Action["el"] | ActionMenu["el"]): void {
    this.updateNavigationItems();

    const activeItemInNavigation = activeItem
      ? this.navigationItems.find((item) => item === activeItem)
      : undefined;

    // Slot updates do not provide an active item, so preserve the current item or use the default.
    const current = activeItemInNavigation || this.getCurrentNavigationItem();

    if (!current) {
      return;
    }

    this.setNavigationItemTabIndexes(current);
    this.updateActions();
  }

  private setNavigationItemTabIndexes(active: Action["el"] | ActionMenu["el"]): void {
    if (active.matches(":focus-within")) {
      this.currentFocusItem = active;
    }

    this.navigationItems.forEach((item) => {
      const isActive = item === active;

      if (isAction(item)) {
        if (isActive && !item.disabled && !item.hidden) {
          // action's internal button is tabbable by default, so we remove the attribute to avoid an extra tabbable element
          item.removeAttribute("tabindex");
        } else {
          item.tabIndex = -1;
        }
        return;
      }

      if (isActive) {
        item.removeAttribute("tabindex");
      } else {
        item.tabIndex = -1;
      }

      const { menuButtonEl } = item;

      if (menuButtonEl) {
        if (isActive && !item.open) {
          menuButtonEl.removeAttribute("tabindex");
        } else {
          menuButtonEl.tabIndex = -1;
        }
      }
    });
  }

  //#endregion

  //#region Rendering

  private renderExpandTooltipSlot(): JsxNode {
    return <slot name={SLOTS.expandTooltip} onSlotChange={this.handleTooltipSlotChange} />;
  }

  private renderExpandToggle(): JsxNode {
    const { el, expanded, toggleExpand, messages, position, scale } = this;

    return (
      <ExpandToggle
        collapseLabel={messages.collapseLabel}
        collapseText={messages.collapse}
        direction={this.direction}
        el={el}
        expanded={expanded}
        expandLabel={messages.expandLabel}
        expandText={messages.expand}
        position={position}
        ref={this.setExpandToggleEl}
        scale={scale}
        toggle={toggleExpand}
        tooltip={this.expandTooltip}
      />
    );
  }

  private renderActionsGroup(position: Extract<"start" | "end", Position>): JsxNode {
    const { expandToggleDisabled, scale, layout, overlayPositioning, expandPosition } = this;

    const isStart = position === "start";
    const hasExpandToggle = !expandToggleDisabled && expandPosition === position;
    const hasActions = isStart ? this.hasActionsStart : this.hasActionsEnd;

    const slotName = isStart ? SLOTS.actionsStart : SLOTS.actionsEnd;
    const onSlotChange = isStart
      ? this.handleActionsStartSlotChange
      : this.handleActionsEndSlotChange;
    const label = isStart ? this.actionsStartGroupLabel : this.actionsEndGroupLabel;
    const hidden =
      !hasExpandToggle && !hasActions && !(isStart ? this.hasActionsStart : this.hasActionsEnd);
    const actionGroupRef = isStart ? this.actionsStartGroupRef : this.actionsEndGroupRef;
    const slotRef = isStart ? this.actionsStartSlotRef : this.actionsEndSlotRef;
    const expandToggle = hasExpandToggle ? this.renderExpandToggle() : null;

    return (
      <calcite-action-group
        class={{
          [CSS.actionGroupStart]: isStart,
          [CSS.actionGroupEnd]: !isStart,
        }}
        hidden={hidden}
        label={label}
        layout={layout}
        overlayPositioning={overlayPositioning}
        ref={actionGroupRef}
        scale={scale}
      >
        {isStart ? expandToggle : null}
        <slot name={slotName} onSlotChange={onSlotChange} ref={slotRef} />
        {hasExpandToggle ? this.renderExpandTooltipSlot() : null}
        {isStart ? null : expandToggle}
      </calcite-action-group>
    );
  }

  override render(): JsxNode {
    const ariaOrientation = this.layout === "horizontal" ? "horizontal" : "vertical";

    return (
      <div
        ariaOrientation={ariaOrientation}
        class={{
          [CSS.container]: true,
          [CSS.hasActionGroups]: this.hasActionGroups,
        }}
        ref={this.containerRef}
        role="toolbar"
      >
        {this.renderActionsGroup("start")}
        <slot onSlotChange={this.handleDefaultSlotChange} ref={this.defaultSlotRef} />
        {this.renderActionsGroup("end")}
        {this.usesWrap ? (
          <div ariaHidden="true" class={CSS.lineOverlay}>
            {this.lineOffsets.map((offset) => (
              <div
                class={CSS.line}
                style={`--calcite-internal-action-bar-line-offset: ${offset}px`}
              />
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  //#endregion
}
