import { PropertyValues } from "lit";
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
import { createRef } from "lit/directives/ref.js";
import { getRoundRobinIndex } from "../../utils/array";
import type {
  FlipPlacement,
  LogicalPlacement,
  OverlayPositioning,
} from "../../controllers/useFloatingUi";
import { guid } from "../../utils/guid";
import { Appearance, Scale } from "../types";
import type { Action } from "../action/action";
import { isAction } from "../action/resources";
import type { ActionGroup } from "../action-group/action-group";
import { isActionGroup, SLOTS as ACTION_GROUP_SLOTS } from "../action-group/resources";
import { isActionBar } from "../action-bar/resources";
import type { Tooltip } from "../tooltip/tooltip";
import { isTooltip } from "../tooltip/resources";
import { Popover } from "../popover/popover";
import { useFocusable } from "../../controllers/useFocusable";
import {
  getActionSlottedElement,
  isActionHidden,
  useActionChildren,
} from "../../controllers/useActionRegistration";
import { CSS, ICONS, IDS, SLOTS } from "./resources";
import { styles } from "./action-menu.scss";

declare global {
  interface DeclareElements {
    "calcite-action-menu": ActionMenu;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the space between actions in the menu.
     *
     * @internal
     */
    "--calcite-action-menu-items-space": "*";
  }
}

/** @internal */
interface ActionMenuSlots {
  /**
   * A slot for adding `calcite-action`s, `calcite-action-group`s, or wrappers containing them.
   * @internal
   */
  "": Node[];
  /**
   * A slot for adding a `calcite-action`, or a wrapper containing one, to trigger opening the menu.
   * @internal
   */
  trigger: Node[];
  /**
   * A slot for adding a tooltip for the menu.
   * @internal
   */
  tooltip: Node[];
}

const SUPPORTED_MENU_NAV_KEYS = ["ArrowUp", "ArrowDown", "End", "Home"];
const HORIZONTAL_MENU_OPEN_KEYS = ["ArrowLeft", "ArrowRight"];
const VERTICAL_MENU_OPEN_KEYS = ["ArrowUp", "ArrowDown"];
const MENU_OPEN_KEYS = [...HORIZONTAL_MENU_OPEN_KEYS, ...VERTICAL_MENU_OPEN_KEYS];
const HORIZONTAL_PLACEMENT_PREFIXES = ["left", "right", "leading", "trailing"];
const VERTICAL_PLACEMENT_PREFIXES = ["top", "bottom"];

/** @internal */
export class ActionMenu extends LitElement {
  //#region Type-only metadata members

  /** @internal */
  override ["@slots"]!: ActionMenuSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private guid = guid();

  private _actions: Action["el"][] = [];

  private actionChildren = useActionChildren({
    isChild: (element: Element): element is Action["el"] | ActionGroup["el"] =>
      isAction(element) || isActionGroup(element),
    onChange: () => this.syncActionsAndEmitChange(),
  })(this);

  private navigableActions: Action["el"][] = [];

  private defaultSlotRef = createRef<HTMLSlotElement>();

  private triggerSlotRef = createRef<HTMLSlotElement>();

  private defaultMenuButtonEl?: Action["el"];

  private menuButtonClick = (): void => {
    this.toggleOpen();
  };

  private menuButtonId = IDS.button(this.guid);

  private handleDocumentMouseDown = (event: MouseEvent): void => {
    if (this.open && !event.composedPath().includes(this.el)) {
      this.focusMenuButtonOnClose = false;
    }
  };

  private handleDocumentFocusIn = (event: FocusEvent): void => {
    const composedPath = event.composedPath();
    this.menuHasFocus = this.navigableActions.some((action) => composedPath.includes(action));
  };

  private menuButtonKeyDown = (event: KeyboardEvent): void => {
    const { defaultPrevented, key } = event;
    const { navigableActions } = this;

    if (defaultPrevented || !navigableActions.length) {
      return;
    }

    if (
      this.isValidKey(key, MENU_OPEN_KEYS) &&
      event.composedPath().some((element) => element instanceof Element && isActionBar(element))
    ) {
      return;
    }

    const placementOrientation = this.placementOrientation;
    const supportedOpenKeys =
      placementOrientation === "horizontal"
        ? HORIZONTAL_MENU_OPEN_KEYS
        : placementOrientation === "vertical" || !placementOrientation
          ? VERTICAL_MENU_OPEN_KEYS
          : undefined;

    if (!supportedOpenKeys || !this.isValidKey(key, supportedOpenKeys)) {
      return;
    }
    event.preventDefault();
    this.toggleOpen(true);
    this.activeMenuItemIndex =
      key === "ArrowDown" || key === "ArrowRight" ? 0 : navigableActions.length - 1;
    this.updateActions(navigableActions);
    void this.setFocus();
  };

  private menuKeyDown = (event: KeyboardEvent): void => {
    const { key } = event;
    const { navigableActions } = this;

    if (!navigableActions.length) {
      return;
    }

    if (key === "Tab") {
      this.focusMenuButtonOnClose = false;
      this.restoreMenuButtonTabIndexOnClose = false;
      this.open = false;
      this.menuButtonTabIndexFrame = requestAnimationFrame(() => {
        this.menuButtonTabIndexFrame = undefined;
        if (!this.open) {
          this.restoreMenuButtonTabIndex();
        }
        this.restoreMenuButtonTabIndexOnClose = true;
      });
      return;
    }

    if (key === "Escape") {
      this.focusMenuButtonOnClose = true;
      this.restoreMenuButtonTabIndexOnClose = true;
      this.toggleOpen(false);
      event.preventDefault();
      return;
    }

    this.handleActionNavigation(event, key, navigableActions);
  };

  private menuId = IDS.menu(this.guid);

  private get placementOrientation(): "horizontal" | "vertical" | undefined {
    const placements = this.flipPlacements?.length ? this.flipPlacements : [this.placement];
    const placement = placements.find((placement) =>
      this.hasPlacementPrefix(
        placement,
        HORIZONTAL_PLACEMENT_PREFIXES.concat(VERTICAL_PLACEMENT_PREFIXES),
      ),
    );

    if (!placement) {
      return;
    }

    if (this.hasPlacementPrefix(placement, HORIZONTAL_PLACEMENT_PREFIXES)) {
      return "horizontal";
    }

    if (this.hasPlacementPrefix(placement, VERTICAL_PLACEMENT_PREFIXES)) {
      return "vertical";
    }

    return undefined;
  }

  private _open = false;

  private popoverEl?: Popover["el"];

  private slottedMenuButtonEl?: Action["el"];

  private tooltipEl?: Tooltip["el"];

  private updateAction = (action: Action["el"], index: number): void => {
    const { guid, activeMenuItemIndex, open } = this;
    const id = IDS.action(guid, index);
    action.tabIndex = open && index === activeMenuItemIndex ? 0 : -1;
    action.aria = {
      ...action.aria,
      checked: undefined,
      label: action.label || action.text,
      role: "menuitem",
    };
    action.ariaChecked = null;

    if (!action.id) {
      action.id = id;
    }
  };

  private focusSetter = useFocusable<this>()(this).setFocus;

  private focusMenuButtonOnClose = true;

  private menuButtonTabIndex?: string | null;

  private menuButtonTabIndexFrame?: number;

  private menuHasFocus = false;

  private restoreMenuButtonTabIndexOnClose = true;

  private mouseDownHandler = (event: MouseEvent): void => {
    if (!event.composedPath().some((el): boolean => el instanceof Element && isAction(el))) {
      return;
    }

    this.focusMenuButtonOnClose = false;
    this.activeMenuItemIndex = this.navigableActions.findIndex((action) =>
      event.composedPath().includes(action),
    );
  };

  private handleActionFocus = (event: FocusEvent): void => {
    const focusedActionIndex = this.navigableActions.findIndex((action) =>
      event.composedPath().includes(action),
    );

    this.menuHasFocus = focusedActionIndex !== -1;

    if (focusedActionIndex !== -1) {
      this.activeMenuItemIndex = focusedActionIndex;
    }
  };

  private handleActionFocusOut = (event: FocusEvent): void => {
    // Preserve focus history when closing or removing content leaves no focus target.
    if (event.relatedTarget) {
      this.menuHasFocus = false;
    }
  };

  //#endregion

  //#region State Properties

  @state() activeMenuItemIndex = -1;

  @state() menuButtonEl?: Action["el"];

  //#endregion

  //#region Public Properties

  /**
   * Specifies the appearance of the component.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) appearance: Extract<
    "solid" | "transparent",
    Appearance
  > = "solid";

  /**
   * When `true`, expands the component and its contents.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) expanded = false;

  /**
   * @internal
   * @copyDoc
   */
  @property() flipPlacements?: FlipPlacement[];

  /**
   * @internal
   * @copyDoc
   * @required
   */
  @property() label!: string;

  /**
   * When `true`, the component is open.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true })
  get open(): boolean {
    return this._open;
  }
  set open(open: boolean) {
    const oldOpen = this._open;
    if (open !== oldOpen) {
      this._open = open;
      this.openHandler(open);
    }
  }

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) overlayPositioning: OverlayPositioning =
    "absolute";

  /**
   * Determines where the component will be positioned relative to the `referenceElement`.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) placement: LogicalPlacement = "auto";

  /**
   * @internal
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true, useDefault: true }) topLayerDisabled = false;

  /**
   * @internal
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the `calcite-action`s in the menu.
   *
   * @internal
   */
  @property({ useDefault: true }) get actions(): Action["el"][] {
    return this._actions;
  }

  //#endregion

  //#region Public Methods

  /**
   * Sets focus on the component.
   *
   * @internal
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    if (this.open) {
      await this.updateComplete;

      if (!this.open) {
        return;
      }

      return this.navigableActions[this.activeMenuItemIndex]?.setFocus({
        preventScroll: true,
        ...options,
      });
    }

    return this.focusSetter(() => this.menuButtonEl || this.el, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component's content area is collapsed.
   *
   * @internal
   */
  calciteActionMenuCollapse = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is expanded.
   *
   * @internal
   */
  calciteActionMenuExpand = createEvent({ cancelable: false });

  /**
   * Fires when the `open` property is toggled.
   *
   * @internal
   */
  calciteActionMenuOpen = createEvent({ cancelable: false });

  /**
   * Fires after the component's slotted `calcite-action`s change.
   *
   * @internal
   */
  calciteInternalActionMenuActionsChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen<CustomEvent<void>>(
      "calciteInternalActionGroupActionsChange",
      this.handleActionGroupActionsChange,
    );
  }

  override connectedCallback(): void {
    this.connectMenuButtonEl();
    this.listen("mousedown", this.mouseDownHandler);
    this.listenOn(document, "focusin", this.handleDocumentFocusIn);
    this.listenOn(document, "mousedown", this.handleDocumentMouseDown);
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      changes.has("expanded") &&
      changes.get("expanded") !== this.expanded &&
      (this.hasUpdated || this.expanded !== false)
    ) {
      this.expandedHandler();
    }

    if (
      changes.has("activeMenuItemIndex") &&
      (this.hasUpdated || this.activeMenuItemIndex !== -1)
    ) {
      this.updateActions(this.navigableActions);
    }

    if (changes.has("expanded") && changes.get("expanded") !== this.expanded && this.hasUpdated) {
      if (this.expanded) {
        this.calciteActionMenuExpand.emit();
      } else {
        this.calciteActionMenuCollapse.emit();
      }
    }
  }

  override disconnectedCallback(): void {
    if (this.menuButtonTabIndexFrame != null) {
      cancelAnimationFrame(this.menuButtonTabIndexFrame);
      this.menuButtonTabIndexFrame = undefined;
    }
    this.disconnectMenuButtonEl();
  }

  //#endregion

  //#region Private Methods

  private expandedHandler(): void {
    this.open = false;
    this.setTooltipReferenceElement();
  }

  private focusMenuButton(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => this.menuButtonEl, options);
  }

  private openHandler(open: boolean): void {
    if (this.menuButtonEl) {
      this.menuButtonEl.active = open;
      this.syncMenuButtonAria();
    }

    if (this.popoverEl) {
      this.popoverEl.open = open;
    }

    this.activeMenuItemIndex = this.open ? 0 : -1;
    this.updateActions(this.navigableActions);

    if (open) {
      this.disableMenuButtonTabStop();
    } else if (this.restoreMenuButtonTabIndexOnClose) {
      this.restoreMenuButtonTabIndex();
    }

    this.calciteActionMenuOpen.emit();
    this.setTooltipReferenceElement();
  }

  private connectMenuButtonEl(): void {
    const { menuButtonId, open, label } = this;
    const menuButtonEl = this.slottedMenuButtonEl || this.defaultMenuButtonEl;

    if (this.menuButtonEl === menuButtonEl) {
      return;
    }

    this.disconnectMenuButtonEl();

    this.menuButtonEl = menuButtonEl;

    if (this.popoverEl && menuButtonEl) {
      this.popoverEl.referenceElement = menuButtonEl;
      this.popoverEl.referenceEl = menuButtonEl;

      if (this.open) {
        void this.popoverEl.reposition(true);
      }
    }

    this.setTooltipReferenceElement();

    if (!menuButtonEl) {
      return;
    }

    menuButtonEl.active = open;
    this.syncMenuButtonAria();

    if (open) {
      this.disableMenuButtonTabStop();
    }

    if (!menuButtonEl.id) {
      menuButtonEl.id = menuButtonId;
    }

    if (!menuButtonEl.label) {
      menuButtonEl.label = label;
    }

    if (!menuButtonEl.text) {
      menuButtonEl.text = label;
    }

    menuButtonEl.addEventListener(
      "click",
      this.menuButtonClick,
    ) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
    menuButtonEl.addEventListener(
      "keydown",
      this.menuButtonKeyDown,
    ) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
  }

  private disconnectMenuButtonEl(): void {
    const { menuButtonEl } = this;

    if (!menuButtonEl) {
      return;
    }

    this.restoreMenuButtonTabIndex();

    menuButtonEl.removeEventListener(
      "click",
      this.menuButtonClick,
    ) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;
    menuButtonEl.removeEventListener(
      "keydown",
      this.menuButtonKeyDown,
    ) /* TODO: [MIGRATION] If possible, refactor to use on* JSX prop or this.listen()/this.listenOn() utils - they clean up event listeners automatically, thus prevent memory leaks */;

    this.menuButtonEl = undefined;
  }

  private disableMenuButtonTabStop(): void {
    const { menuButtonEl } = this;

    if (!menuButtonEl) {
      return;
    }

    if (this.menuButtonTabIndex === undefined) {
      this.menuButtonTabIndex = menuButtonEl.getAttribute("tabindex");
    }

    menuButtonEl.tabIndex = -1;
  }

  private restoreMenuButtonTabIndex(): void {
    const { menuButtonEl, menuButtonTabIndex } = this;

    if (!menuButtonEl || menuButtonTabIndex === undefined) {
      return;
    }

    if (menuButtonTabIndex === null) {
      menuButtonEl.removeAttribute("tabindex");
    } else {
      menuButtonEl.setAttribute("tabindex", menuButtonTabIndex);
    }

    this.menuButtonTabIndex = undefined;
  }

  private syncActions(): void {
    const activeAction = this.navigableActions[this.activeMenuItemIndex];
    const activeMenuItemIndex = this.activeMenuItemIndex;
    const menuHadFocus = this.menuHasFocus;
    const triggerActions = this.getTriggerActions();
    const triggerActionsSet = new Set(triggerActions);

    const defaultActions = this.actionChildren
      .getChildren(this.defaultSlotRef.value)
      .flatMap((element) => (isActionGroup(element) ? element.actions : element));

    const dedupedActions: Action["el"][] = [];
    const seenActions = new Set<Action["el"]>();

    [...triggerActions, ...defaultActions].forEach((action) => {
      if (seenActions.has(action)) {
        return;
      }

      seenActions.add(action);
      dedupedActions.push(action);
    });

    this._actions = dedupedActions;
    // Ignore the closed popover's inert state, but honor it within the slotted content.
    this.navigableActions = dedupedActions.filter(
      (action) =>
        !triggerActionsSet.has(action) &&
        !action.disabled &&
        !isActionHidden(action, this.defaultSlotRef.value),
    );
    const activeActionIndex = this.navigableActions.indexOf(activeAction);

    if (!this.open || !this.navigableActions.length) {
      this.activeMenuItemIndex = -1;
    } else if (activeActionIndex !== -1) {
      this.activeMenuItemIndex = activeActionIndex;
    } else if (activeMenuItemIndex < 0) {
      this.activeMenuItemIndex = 0;
    } else {
      this.activeMenuItemIndex = Math.min(activeMenuItemIndex, this.navigableActions.length - 1);
    }

    this.updateActions(this.navigableActions);

    if (!menuHadFocus) {
      return;
    }

    if (this.navigableActions.length) {
      void this.setFocus();
    } else {
      this.open = false;
      void this.focusMenuButton();
    }
  }

  private getTriggerActions(): Action["el"][] {
    return this.actionChildren
      .getChildren(this.triggerSlotRef.value)
      .filter(isAction)
      .filter((action) => !action.classList.contains(CSS.defaultTrigger));
  }

  private setMenuButtonEl(): void {
    this.slottedMenuButtonEl = this.getTriggerActions()[0];
    this.connectMenuButtonEl();
  }

  private syncMenuButtonAria(): void {
    const { menuButtonEl, open } = this;

    if (!menuButtonEl) {
      return;
    }

    menuButtonEl.aria = {
      ...menuButtonEl.aria,
      expanded: open,
      hasPopup: "menu",
    };
  }

  private syncActionsAndEmitChange(): void {
    this.setMenuButtonEl();
    this.syncActions();
    this.calciteInternalActionMenuActionsChange.emit();
  }

  private handleTriggerSlotChange(): void {
    this.actionChildren.refresh();
    this.syncActionsAndEmitChange();
  }

  private setDefaultMenuButtonEl(el: Action["el"]): void {
    this.defaultMenuButtonEl = el;
    this.connectMenuButtonEl();
  }

  private setPopoverEl(el: Popover["el"]): void {
    if (!el) {
      return;
    }
    this.popoverEl = el;
    if (this.menuButtonEl) {
      el.referenceElement = this.menuButtonEl;
      el.referenceEl = this.menuButtonEl;
    }
    el.open = this.open;
  }

  private handleCalciteActionClick(event: MouseEvent): void {
    const path = event.composedPath();
    const action = this.navigableActions.find((action) => path.includes(action));
    if (!action) {
      return;
    }

    this.activeMenuItemIndex = this.navigableActions.indexOf(action);
    this.focusMenuButtonOnClose = false;

    const actionGroup = path.find(isActionGroup);
    const isOverflowAction =
      !!actionGroup &&
      getActionSlottedElement(action, actionGroup)?.slot === ACTION_GROUP_SLOTS.menuActions;
    const isNonSelectableActionBarOverflowAction =
      isOverflowAction && actionGroup?.selectionMode === "none" && path.some(isActionBar);
    const isGroupManagedAction =
      !!actionGroup &&
      actionGroup.selectionMode !== "none" &&
      actionGroup.actions.includes(action) &&
      !isOverflowAction;

    if (!isNonSelectableActionBarOverflowAction && !isGroupManagedAction) {
      action.active = !action.active;
    }

    this.open = false;
    if (this.menuHasFocus) {
      void this.setFocus();
    }
  }

  private updateTooltip(event: Event): void {
    const tooltips = (event.target as HTMLSlotElement)
      .assignedElements({
        flatten: true,
      })
      .filter(isTooltip);

    this.tooltipEl = tooltips[0];
    this.setTooltipReferenceElement();
  }

  private setTooltipReferenceElement(): void {
    const { tooltipEl, expanded, menuButtonEl, open } = this;

    if (tooltipEl) {
      tooltipEl.referenceElement = !expanded && !open ? menuButtonEl : undefined;
    }
  }

  private updateActions(actions: Action["el"][]): void {
    actions?.forEach(this.updateAction);
  }

  private async handleDefaultSlotChange(): Promise<void> {
    await this.componentOnReady();
    this.actionChildren.refresh();
    this.syncActionsAndEmitChange();
  }

  private handleActionGroupActionsChange(event: CustomEvent<void>): void {
    const group = event.composedPath().find(isActionGroup);
    const slottedChildren = this.actionChildren.getChildren(this.defaultSlotRef.value);

    if (!group || !slottedChildren.includes(group)) {
      return;
    }

    this.syncActionsAndEmitChange();
  }

  private isValidKey(key: string, supportedKeys: string[]): boolean {
    return !!supportedKeys.find((k) => k === key);
  }

  private hasPlacementPrefix(placement: LogicalPlacement, prefixes: string[]): boolean {
    return prefixes.some((prefix) => placement === prefix || placement.startsWith(`${prefix}-`));
  }

  private handleActionNavigation(event: KeyboardEvent, key: string, actions: Action["el"][]): void {
    if (!this.open || !this.isValidKey(key, SUPPORTED_MENU_NAV_KEYS)) {
      return;
    }

    event.preventDefault();

    if (key === "Home") {
      this.activeMenuItemIndex = 0;
    }

    if (key === "End") {
      this.activeMenuItemIndex = actions.length - 1;
    }

    const currentIndex = this.activeMenuItemIndex;

    if (key === "ArrowUp") {
      this.activeMenuItemIndex = getRoundRobinIndex(Math.max(currentIndex - 1, -1), actions.length);
    }

    if (key === "ArrowDown") {
      this.activeMenuItemIndex = getRoundRobinIndex(currentIndex + 1, actions.length);
    }

    this.updateActions(actions);
    void this.setFocus();
  }

  private toggleOpen(value = !this.open): void {
    this.open = value;
  }

  private handlePopoverOpen(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.open = true;
    void this.setFocus();
  }

  private handlePopoverClose(event: CustomEvent<void>): void {
    const { focusMenuButtonOnClose, menuHasFocus } = this;

    this.focusMenuButtonOnClose = true;
    event.stopPropagation();
    this.open = false;

    if (focusMenuButtonOnClose && menuHasFocus) {
      void this.focusMenuButton();
    }
  }

  //#endregion

  //#region Rendering

  private renderMenuButton(): JsxNode {
    const { appearance, label, scale, expanded, open } = this;

    const menuButtonSlot = (
      <slot
        name={SLOTS.trigger}
        onSlotChange={this.handleTriggerSlotChange}
        ref={this.triggerSlotRef}
      >
        <calcite-action
          appearance={appearance}
          aria={{ expanded: open, hasPopup: "menu" }}
          class={CSS.defaultTrigger}
          icon={ICONS.menu}
          ref={this.setDefaultMenuButtonEl}
          scale={scale}
          text={label}
          textEnabled={expanded}
        />
      </slot>
    );

    return menuButtonSlot;
  }

  private renderMenuItems(): JsxNode {
    const { menuId, menuButtonEl, label, placement, overlayPositioning, flipPlacements } = this;

    return (
      <calcite-popover
        autoClose={true}
        flipPlacements={flipPlacements}
        focusTrapDisabled={true}
        label={label}
        offsetDistance={0}
        oncalcitePopoverClose={this.handlePopoverClose}
        oncalcitePopoverOpen={this.handlePopoverOpen}
        overlayPositioning={overlayPositioning}
        placement={placement}
        pointerDisabled={true}
        ref={this.setPopoverEl}
        referenceElement={menuButtonEl}
        scale={this.scale}
        topLayerDisabled={this.topLayerDisabled}
        triggerDisabled={true}
      >
        <div
          aria-labelledby={menuButtonEl?.id}
          ariaOrientation={this.placementOrientation === "vertical" ? "vertical" : undefined}
          class={CSS.menu}
          id={menuId}
          onClick={this.handleCalciteActionClick}
          onFocusIn={this.handleActionFocus}
          onFocusOut={this.handleActionFocusOut}
          onKeyDown={this.menuKeyDown}
          role="menu"
          tabIndex={-1}
        >
          <slot onSlotChange={this.handleDefaultSlotChange} ref={this.defaultSlotRef} />
        </div>
      </calcite-popover>
    );
  }

  override render(): JsxNode {
    return (
      <>
        {this.renderMenuButton()}
        {this.renderMenuItems()}
        <slot name={SLOTS.tooltip} onSlotChange={this.updateTooltip} />
      </>
    );
  }

  //#endregion
}
