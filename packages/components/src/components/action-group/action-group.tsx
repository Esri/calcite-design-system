import { PropertyValues } from "lit";
import {
  LitElement,
  property,
  h,
  method,
  state,
  JsxNode,
  ToEvents,
  createEvent,
} from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { SLOTS as ACTION_MENU_SLOTS } from "../action-menu/resources";
import { Layout, Scale } from "../types";
import type {
  FlipPlacement,
  LogicalPlacement,
  OverlayPositioning,
} from "../../controllers/useFloatingUi";
import { slotChangeHasAssignedElement } from "../../utils/dom";
import { useT9n } from "../../controllers/useT9n";
import type { Action } from "../action/action";
import { isAction } from "../action/resources";
import type { ActionMenu } from "../action-menu/action-menu";
import { useFocusable } from "../../controllers/useFocusable";
import {
  compareActionOrder,
  getActionSlottedElement,
  useActionChildren,
  useActionRegistration,
} from "../../controllers/useActionRegistration";
import { SelectionMode } from "../types";
import { Columns } from "./types";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, ICONS, SLOTS } from "./resources";
import { styles } from "./action-group.scss";

declare global {
  interface DeclareElements {
    "calcite-action-group": ActionGroup;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-action-background-color": "*";
    /**
     * Specifies the component's border color when used in a `calcite-action-bar` or `calcite-action-menu`.
     *
     * @public
     */
    "--calcite-action-group-border-color": "*";
    /**
     * When `layout` is `"grid"`, specifies the component's `grid-template-columns`.
     *
     * @public
     */
    "--calcite-action-group-columns": "*";
    /**
     * When `layout` is `"grid"`, specifies the component's gap.
     *
     * @public
     */
    "--calcite-action-group-gap": "*";
  }
}

/** @public */
interface ActionGroupSlots {
  /**
   * A slot for adding `calcite-action`s.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding an overflow menu with `calcite-action`s inside a `calcite-dropdown`.
   *
   * @public
   */
  "menu-actions": Node[];
  /**
   * A slot for adding a `calcite-tooltip` for the menu.
   *
   * @public
   */
  "menu-tooltip": Node[];
}

/**
 * @public
 * @docGroup Actions
 */
export class ActionGroup extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ActionGroupSlots;

  //#endregion

  //#region Static Members

  static override shadowRootOptions = {
    mode: "open" as const,
    delegatesFocus: true,
  };

  static override styles = styles;

  //#endregion

  //#region Private Properties

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  private _actions: Action["el"][] = [];

  private actionChildren = useActionChildren({
    isChild: isAction,
    onChange: () => this.handleRegisteredActionsChange(),
  })(this);

  private focusSetter = useFocusable<this>()(this).setFocus;

  private defaultSlotRef = createRef<HTMLSlotElement>();

  private menuActionsSlotRef = createRef<HTMLSlotElement>();

  private menuActions: Action["el"][] = [];

  private setActionMenuEl = (actionMenu?: ActionMenu["el"]): void => {
    this.actionMenu = actionMenu;
  };

  private _overflowActionsDisabled = false;

  //#endregion

  //#region State Properties

  @state() hasMenuActions = false;

  //#endregion

  //#region Public Properties

  /**
   * Specifies the number of columns.
   *
   * @public
   */
  @property({ type: Number, reflect: true }) columns?: Columns;

  /**
   * When `true`, expands the component and its contents.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) expanded = false;

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * Indicates the layout of the component.
   *
   * @internal
   */
  @property({ reflect: true, useDefault: true }) layout: Extract<
    "horizontal" | "vertical" | "grid",
    Layout
  > = "vertical";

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
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) menuPlacement?: LogicalPlacement;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) overlayPositioning: OverlayPositioning =
    "absolute";

  /**
   * When `true`, the component's actions will not be overflowed into a menu by a parent `calcite-action-bar`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true })
  get overflowActionsDisabled(): boolean {
    const selectionMode = this.selectionMode || "none";
    return selectionMode === "none" ? this._overflowActionsDisabled : true;
  }
  set overflowActionsDisabled(value: boolean) {
    this._overflowActionsDisabled = value;
  }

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
   * - `"none"` disables selection (default).
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionMode: Extract<
    "single" | "single-persist" | "multiple" | "none",
    SelectionMode
  > = "none";

  /**
   * @public
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true, useDefault: true }) topLayerDisabled = false;

  /**
   * Specifies the `calcite-action`s in the group.
   *
   * @internal
   */
  @property({ useDefault: true }) get actions(): Action["el"][] {
    return this._actions;
  }

  /**
   * Specifies the internally rendered `calcite-action-menu`.
   *
   * @internal
   */
  @property() actionMenu?: ActionMenu["el"];

  /**
   * Specifies the active actions in the group.
   *
   * @public
   * @readonly
   */
  @property({ useDefault: true }) selectedActions: Action["el"][] = [];

  //#endregion

  //#region Public Methods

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
   * Fires after an action's active state changes.
   *
   * @public
   */
  calciteActionGroupChange = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is collapsed.
   *
   * @public
   */
  calciteActionGroupCollapse = createEvent({ cancelable: false });

  /**
   * Fires when the component's content area is expanded.
   *
   * @public
   */
  calciteActionGroupExpand = createEvent({ cancelable: false });

  /**
   * Fires after the component's slotted `calcite-action`s change.
   */
  calciteInternalActionGroupActionsChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useActionRegistration(this);
    this.listen("click", this.handleActionClick);
    this.listen("calciteInternalActionMenuActionsChange", (event) => {
      if (event.composedPath()[0] === this.actionMenu) {
        this.handleRegisteredActionsChange();
      }
    });
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */

    if (this.hasUpdated || changes.has("selectionMode")) {
      this.syncSelectionState();
    }

    if (changes.has("expanded") && changes.get("expanded") !== this.expanded) {
      if (this.hasUpdated || this.expanded !== false) {
        this.menuOpen = false;
      }
      if (this.hasUpdated) {
        if (this.expanded) {
          this.calciteActionGroupExpand.emit();
        } else {
          this.calciteActionGroupCollapse.emit();
        }
      }
    }
  }

  override updated(changes: PropertyValues<this>): void {
    if (changes.get("selectionMode") !== undefined) {
      void this.updateComplete.then(() => this.calciteInternalActionGroupActionsChange.emit());
    }
  }

  //#endregion

  //#region Private Methods

  private setActiveAction(index: number, active: Action["el"]): void {
    const actions = this.getSelectableActions();

    if (this.selectionMode === "multiple") {
      const nextActive = !active.active;
      this.updateAction(active, nextActive);
      this.updateSelectedActions(actions.filter((action) => action.active));
      this.calciteActionGroupChange.emit();
      return;
    }
    if (this.selectionMode === "single") {
      const nextActive = !active.active;
      actions.forEach((action, i) => this.updateAction(action, i === index && nextActive));
      this.updateSelectedActions(actions.filter((action) => action.active));
      this.calciteActionGroupChange.emit();
      return;
    }
    if (this.selectionMode === "single-persist") {
      if (!actions[index].active) {
        actions.forEach((action, i) => this.updateAction(action, i === index));
        this.updateSelectedActions([active]);
        this.calciteActionGroupChange.emit();
      }
      return;
    }

    this.updateSelectedActions(actions.filter((action) => action.active));
    this.calciteActionGroupChange.emit();
  }

  private setMenuOpen(event: ToEvents<ActionMenu>["calciteActionMenuOpen"]): void {
    this.menuOpen = !!event.currentTarget.open;
  }

  private syncSelectionState(): void {
    const selectableActions = this.getSelectableActions();

    if (this.selectionMode !== "none") {
      this.setRoleOnActions();
    } else {
      this.clearActionAriaAttributes();
    }

    if (this.selectionMode === "single" || this.selectionMode === "single-persist") {
      const selected = selectableActions.filter((action) => action.active);
      if (selected.length > 1) {
        selectableActions.forEach((action) =>
          this.updateAction(action, action === selected.at(-1)),
        );
      }
    }

    this.updateSelectedActions(
      this.selectionMode === "none" ? [] : selectableActions.filter((action) => action.active),
    );
  }

  private syncActions(): void {
    const defaultActions = this.actionChildren.getChildren(this.defaultSlotRef.value);
    const menuActions = this.actionChildren.getChildren(this.menuActionsSlotRef.value);
    const internalMenuActions = this.actionMenu?.actions ?? [];
    const forwardedMenuActions = internalMenuActions.filter(
      (action) => getActionSlottedElement(action, this.el)?.slot === SLOTS.menuActions,
    );

    // The internal menu also discovers forwarded overflow content, so the sources can overlap.
    this.menuActions = [...new Set([...menuActions, ...forwardedMenuActions])].sort(
      compareActionOrder,
    );
    this._actions = [...defaultActions, ...this.menuActions];
    this.syncSelectionState();
  }

  private syncActionsAndEmitChange(): void {
    this.syncActions();
    this.calciteInternalActionGroupActionsChange.emit();
  }

  private handleRegisteredActionsChange(): void {
    const previousActions = this.actions;
    const previousMenuActions = this.menuActions;
    this.syncActions();

    if (
      previousActions.length !== this.actions.length ||
      previousActions.some((action, index) => action !== this.actions[index]) ||
      previousMenuActions.length !== this.menuActions.length ||
      previousMenuActions.some((action, index) => action !== this.menuActions[index])
    ) {
      this.calciteInternalActionGroupActionsChange.emit();
    }
  }

  private handleDefaultSlotChange(): void {
    this.actionChildren.refresh();
    this.syncActionsAndEmitChange();
  }

  private handleMenuActionsSlotChange(event: Event): void {
    this.hasMenuActions = slotChangeHasAssignedElement(event);
    this.actionChildren.refresh();
    this.syncActionsAndEmitChange();
  }

  private handleActionClick(event: MouseEvent): void {
    const target = event.composedPath().find(isAction);

    if (!target || target.disabled) {
      return;
    }

    if (this.menuActions.includes(target)) {
      return;
    }

    const index = this.getSelectableActions().indexOf(target);
    if (index === -1 || this.selectionMode === "none") {
      return;
    }
    this.setActiveAction(index, target);
  }

  private setRoleOnActions(): void {
    this.getSelectableActions().forEach((action) => {
      action.aria = {
        ...action.aria,
        role:
          this.selectionMode === "single" || this.selectionMode === "single-persist"
            ? "radio"
            : "checkbox",
      };
      this.setActionAriaChecked(action, action.active);
    });
  }

  private getSelectableActions(): Action["el"][] {
    return this.actions.filter((action) => !this.menuActions.includes(action));
  }

  private setActionAriaChecked(action: Action["el"], checked: boolean): void {
    action.aria = {
      ...action.aria,
      checked: checked ? "true" : "false",
    };
  }

  private clearActionAriaAttributes(): void {
    if (this.selectionMode === "none") {
      this.getSelectableActions().forEach((action) => {
        if (action.aria) {
          action.aria.checked = undefined;
          action.aria.role = undefined;
          action.aria = { ...action.aria };
        }
      });
    }
  }

  private updateAction(action: Action["el"], isActive: boolean): void {
    action.active = isActive;
    this.setActionAriaChecked(action, isActive);
  }

  private updateSelectedActions(nextSelected: Action["el"][]): void {
    const currentSelected = this.selectedActions;

    if (currentSelected.length === nextSelected.length) {
      const matches = currentSelected.every((action, index) => action === nextSelected[index]);
      if (matches) {
        return;
      }
    }

    this.selectedActions = nextSelected;
  }

  //#endregion

  //#region Rendering

  private renderMenu(): JsxNode {
    const {
      expanded,
      menuOpen,
      scale,
      layout,
      messages,
      overlayPositioning,
      hasMenuActions,
      menuFlipPlacements,
      menuPlacement,
    } = this;

    return (
      <calcite-action-menu
        expanded={expanded}
        flipPlacements={
          menuFlipPlacements ?? (layout === "horizontal" ? ["top", "bottom"] : ["left", "right"])
        }
        hidden={!hasMenuActions}
        label={messages.more}
        oncalciteActionMenuOpen={this.setMenuOpen}
        open={menuOpen}
        overlayPositioning={overlayPositioning}
        placement={menuPlacement ?? (layout === "horizontal" ? "bottom-start" : "leading-start")}
        ref={this.setActionMenuEl}
        scale={scale}
        topLayerDisabled={this.topLayerDisabled}
      >
        <calcite-action
          aria={{ expanded: menuOpen, hasPopup: "menu" }}
          icon={ICONS.menu}
          scale={scale}
          slot={ACTION_MENU_SLOTS.trigger}
          text={messages.more}
          textEnabled={expanded}
        />
        <slot
          name={SLOTS.menuActions}
          onSlotChange={this.handleMenuActionsSlotChange}
          ref={this.menuActionsSlotRef}
        />
        <slot name={SLOTS.menuTooltip} slot={ACTION_MENU_SLOTS.tooltip} />
      </calcite-action-menu>
    );
  }

  override render(): JsxNode {
    return (
      <div
        ariaLabel={this.label}
        class={CSS.container}
        role={
          this.selectionMode === "multiple" || this.selectionMode === "none"
            ? "group"
            : "radiogroup"
        }
      >
        <slot onSlotChange={this.handleDefaultSlotChange} ref={this.defaultSlotRef} />
        {this.renderMenu()}
      </div>
    );
  }

  //#endregion
}
