/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as R, L as B, c as r, s, b as l, A as M, d as z } from "./index.js";
import { i as h } from "./keyed.js";
import { i as O } from "./isEqual.js";
import { e as b, n as u } from "./ref.js";
import { u as T } from "./index2.js";
import { s as C, y as P } from "./dom.js";
import { u as F } from "./useT9n.js";
import { g as S } from "./component.js";
import { s as U } from "./sortable.js";
import { u as G } from "./useFocusable.js";
import { u as K } from "./useInteractive.js";
import { a as j, g as W, c as q } from "./utils5.js";
import { b as E, I as v, C as n, S as x } from "./resources35.js";
const N = R`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:flex;flex-direction:column}:host([scale=s]){--calcite-internal-list-action-spacing: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host(:is([scale=m],:not([scale]))){--calcite-internal-list-action-spacing: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=l]){--calcite-internal-list-action-spacing: var(--calcite-theme-space-xs, var(--calcite-spacing-xs))}:host([filter-hidden]),:host([closed]){display:none}.wrapper--bordered{border-block-end:1px solid var(--calcite-list-border-color, var(--calcite-color-border-3))}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.container{box-sizing:border-box;display:flex;flex:1 1 0%;overflow:hidden;background-color:var(--calcite-list-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.container *{box-sizing:border-box}.container--border{position:relative}.container--border:before{position:absolute;inline-size:var(--calcite-border-width-lg);inset-block:0;inset-inline-start:0;background-color:transparent;content:""}.container--border-selected:before{background-color:var(--calcite-list-selection-border-color, var(--calcite-color-brand))}.container--border-selected:focus{box-shadow:inset var(--calcite-border-width-lg) 0 0 0 var(--calcite-list-selection-border-color, var(--calcite-color-brand))}.container--highlight-selected{background-color:var(--calcite-color-surface-highlight)}.nested-container{display:none;flex-direction:column;border-style:solid;border-width:var(--calcite-border-width-none);border-color:1px solid var(--calcite-list-border-color, var(--calcite-color-border-3));margin-inline-start:var(--calcite-list-spacing-indent, var(--calcite-space-2xl))}.nested-container--expanded{display:flex}.selection-container{display:flex;padding-block:var(--calcite-space-none);color:var(--calcite-list-icon-color, var(--calcite-color-border-input))}:host([selected]) .selection-container{color:var(--calcite-list-icon-color, var(--calcite-color-brand))}.content-container-wrapper{display:flex;flex:1 1 auto}.content-container-wrapper--bordered{border-block-end:1px solid var(--calcite-list-border-color, var(--calcite-color-border-3))}.content-container{display:flex;flex:1 1 auto;font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));align-items:stretch;color:var(--calcite-list-content-text-color, var(--calcite-color-text-2))}.content-container--unavailable{opacity:var(--calcite-opacity-disabled)}:host(:not([interaction-mode=static])):not([disabled]):not([selected]) .container:hover .selection-container--single{color:var(--calcite-list-icon-color, var(--calcite-color-border-input))}:host(:not([interaction-mode=static])):not([disabled]) .expanded-container:hover{color:var(--calcite-list-icon-color, var(--calcite-color-text-1))}:host(:not([interaction-mode=static]))[selected]:hover .selection-container,:host(:not([interaction-mode=static]))[selected]:hover .selection-container--single{color:var(--calcite-list-icon-color, var(--calcite-color-brand))}:host(:not([interaction-mode=static])) .content-container{-webkit-user-select:none;user-select:none}:host(:not([interaction-mode=static])) .container--hover:hover{cursor:pointer}:host(:not([interaction-mode=static])) .container--hover:hover:not(.container--highlight-selected){background-color:var(--calcite-list-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)))}:host(:not([interaction-mode=static])) .container:active:not(.container--highlight-selected){background-color:var(--calcite-list-background-color-press, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}:host(:not([interaction-mode=static])) .icon:hover,:host(:not([interaction-mode=static])) .icon:active{color:var(--calcite-color-text-1)}.row,.grid-cell{outline-color:var(--calcite-color-transparent)}.row{position:relative}.row:focus,.grid-cell:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.content,.custom-content{display:flex;flex:1 1 auto;flex-direction:column;justify-content:center;line-height:var(--calcite-font-line-height-relative-snug)}.label{color:var(--calcite-list-label-text-color, var(--calcite-color-text-1))}.description{color:var(--calcite-list-description-text-color, var(--calcite-color-text-3))}.icon{align-self:center;color:var(--calcite-list-icon-color, var(--calcite-color-text-3))}.actions-start,.actions-end{margin-inline-end:var(--calcite-internal-list-action-spacing);gap:var(--calcite-internal-list-action-spacing)}:host([scale=s]) .content-container{gap:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));min-block-size:32px;padding-block:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));padding-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .content,:host([scale=s]) .custom-content,:host([scale=s]) .label{font-size:var(--calcite-font-size-relative-sm)}:host([scale=s]) .description{font-size:var(--calcite-font-size-relative-xs)}:host([scale=s]:is([display-mode=flat],:not([display-mode])):not([drag-handle])) .container{padding-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]:is([display-mode=flat],:not([display-mode])):not([drag-handle])) .selection-container{padding-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]:is([display-mode=flat],:not([display-mode]))[drag-handle]) .selection-container{padding-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs)) var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s][display-mode=nested]) .selection-container{padding-inline-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s][display-mode=nested][selection-appearance=icon]:not([selection-mode=none]):not([drag-handle])) .container{padding-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s][display-mode=nested][selection-appearance=icon]:not([selection-mode=none]):not([drag-handle])) .selection-container{padding-inline-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s][display-mode=nested][drag-handle]) .selection-container{padding-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host(:is([scale=m],:not([scale]))) .content-container{gap:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));min-block-size:40px;padding-block:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));padding-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))) .content,:host(:is([scale=m],:not([scale]))) .custom-content{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale]))) .label{font-size:var(--calcite-font-size-relative-base)}:host(:is([scale=m],:not([scale]))) .description{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale])):is([display-mode=flat],:not([display-mode]))) .container{padding-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale])):is([display-mode=flat],:not([display-mode]))) .selection-container{padding-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale])):is([display-mode=flat],:not([display-mode]))[drag-handle]) .container{padding-inline-start:0}:host(:is([scale=m],:not([scale])):is([display-mode=flat],:not([display-mode]))[drag-handle]) .selection-container{padding-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs)) var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))[display-mode=nested]) .container{padding-inline-start:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host(:is([scale=m],:not([scale]))[display-mode=nested]) .selection-container{padding-inline-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host(:is([scale=m],:not([scale]))[display-mode=nested][selection-appearance=icon]:not([selection-mode=none]):not([drag-handle])) .container{padding-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))[display-mode=nested][drag-handle]) .container{padding-inline-start:0}:host(:is([scale=m],:not([scale]))[display-mode=nested][drag-handle]) .selection-container{padding-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=l]) .content-container{gap:var(--calcite-theme-space-md, var(--calcite-spacing-md));min-block-size:56px;padding-block:var(--calcite-space-sm-plus);padding-inline-end:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .content,:host([scale=l]) .custom-content,:host([scale=l]) .label{font-size:var(--calcite-font-size-relative-md)}:host([scale=l]) .description{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .nested-container{margin-inline-start:1.75rem}:host([scale=l]:is([display-mode=flat],:not([display-mode]))) .container{padding-inline-start:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]:is([display-mode=flat],:not([display-mode]))) .selection-container{padding-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]:is([display-mode=flat],:not([display-mode]))[drag-handle]) .container{padding-inline-start:0}:host([scale=l]:is([display-mode=flat],:not([display-mode]))[drag-handle]) .selection-container{padding-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l][display-mode=nested]) .container{padding-inline-start:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=l][display-mode=nested][drag-handle]) .container{padding-inline-start:0}:host([scale=l][display-mode=nested][selection-appearance=icon]:not([selection-mode=none]):not([drag-handle])) .container{padding-inline-start:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}.label,.description,.content-bottom{overflow-wrap:break-word;word-break:break-word;font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal))}:host([selected]) .label{font-weight:var(--calcite-font-weight-medium)}:host([selected]) .icon{color:var(--calcite-list-icon-color, var(--calcite-color-text-1))}:host([selected]) .description{color:var(--calcite-list-description-text-color, var(--calcite-color-text-2))}.content-start{justify-content:flex-start}.content-end{justify-content:flex-end}.content-start,.content-end{flex:1 1 auto}.content-start ::slotted(calcite-icon),.content-end ::slotted(calcite-icon){align-self:center}.content-bottom{display:flex;flex-direction:column}.content-container--has-center-content .content-start,.content-container--has-center-content .content-end{flex:0 1 auto}.expanded-container{color:var(--calcite-list-icon-color, var(--calcite-color-text-3));padding-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}.actions-start,.actions-end,.content-start,.content-end,.selection-container,.drag-container,.expanded-container,.close{display:flex;align-items:center}.drag-container,.selection-container,.expanded-container{padding-block-end:var(--calcite-theme-space-px, var(--calcite-spacing-px))}.expanded-container,.selection-container{cursor:pointer}.actions-start,.actions-end{padding:var(--calcite-space-none);position:relative}.actions-start ::slotted(calcite-action),.actions-start ::slotted(calcite-action-menu),.actions-start ::slotted(calcite-sort-handle),.actions-start ::slotted(calcite-dropdown),.actions-end ::slotted(calcite-action),.actions-end ::slotted(calcite-action-menu),.actions-end ::slotted(calcite-sort-handle),.actions-end ::slotted(calcite-dropdown){color:inherit}.row:focus:after,.row:focus:before{position:absolute;content:"";inline-size:.125rem;z-index:var(--calcite-z-index-header);background-color:var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));inset-block:0}.row:focus:before{inset-inline-start:0}.row:focus:after{inset-inline-end:0}.container--border:focus:before{display:none}::slotted(calcite-list:empty){border-block-start-width:var(--calcite-border-width-none)}.drag-container calcite-action,.drag-container ::slotted(calcite-action),.actions-start calcite-action,.actions-start ::slotted(calcite-action),.actions-end calcite-action,.actions-end ::slotted(calcite-action),.close calcite-action,.close ::slotted(calcite-action){align-items:center}.drag-container{margin-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([display-mode=nested]) .drag-container,:host([selection-appearance=icon]:not([selection-mode=none])) .drag-container{margin-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs)) 0}:host([hidden]){display:none}[hidden]{display:none}`, $ = /* @__PURE__ */ new Map();
class J extends B {
  constructor() {
    super(), this.actionsEndRef = b(), this.actionsStartRef = b(), this.containerRef = b(), this.contentRef = b(), this.defaultSlotRef = b(), this.direction = T(), this.handleGridRef = b(), this.messages = F(), this.focusSetter = G()(this).setFocus, this.interactiveContainer = K(this), this.hasActionsEnd = !1, this.hasActionsStart = !1, this.hasContentBottom = !1, this.hasContentEnd = !1, this.hasContentStart = !1, this.hasCustomContent = !1, this.expandable = !1, this.active = !1, this.bordered = !1, this.sortDisabled = !1, this.closable = !1, this.closed = !1, this.disabled = !1, this.dragDisabled = !1, this.dragHandle = !1, this.expanded = !1, this.filterHidden = !1, this.displayMode = "flat", this.addToItems = [], this.moveToItems = [], this.scale = "m", this.selected = !1, this.sortHandleOpen = !1, this.unavailable = !1, this.topLayerDisabled = !1, this.calciteInternalFocusPreviousItem = r({ cancelable: !1 }), this.calciteInternalListItemActive = r({ cancelable: !1 }), this.calciteInternalListItemChange = r({ cancelable: !1 }), this.calciteInternalListItemSelect = r({ cancelable: !1 }), this.calciteInternalListItemSelectMultiple = r({ cancelable: !1 }), this.calciteInternalListItemToggle = r({ cancelable: !1 }), this.calciteListItemClose = r({ cancelable: !1 }), this.calciteListItemCollapse = r({ cancelable: !1 }), this.calciteListItemExpand = r({ cancelable: !1 }), this.calciteListItemSelect = r({ cancelable: !1 }), this.calciteListItemSortHandleBeforeClose = r({ cancelable: !1 }), this.calciteListItemSortHandleBeforeOpen = r({ cancelable: !1 }), this.calciteListItemSortHandleClose = r({ cancelable: !1 }), this.calciteListItemSortHandleOpen = r({ cancelable: !1 }), this.calciteListItemToggle = r({ cancelable: !1 }), this.listen("calciteInternalListItemGroupDefaultSlotChange", this.handleCalciteInternalListDefaultSlotChanges), this.listen("calciteInternalListDefaultSlotChange", this.handleCalciteInternalListDefaultSlotChanges);
  }
  static {
    this.properties = { hasActionsEnd: 16, hasActionsStart: 16, hasContentBottom: 16, hasContentEnd: 16, hasContentStart: 16, hasCustomContent: 16, level: 16, expandable: 16, parentListEl: 16, active: 133, bordered: 133, sortDisabled: 133, closable: 135, closed: 135, description: 1, disabled: 135, dragDisabled: 135, dragHandle: 135, expanded: 135, filterHidden: 135, interactionMode: 3, label: 1, messageOverrides: 0, metadata: 0, displayMode: 131, addToItems: 128, moveToItems: 128, scale: 131, selected: 135, selectionAppearance: 3, selectionMode: 3, setPosition: 9, setSize: 9, sortHandleOpen: 135, unavailable: 135, value: 1, iconStart: 3, iconEnd: 3, iconFlipRtl: 3, topLayerDisabled: 135 };
  }
  static {
    this.styles = [N, U];
  }
  async setFocus(e) {
    return this.focusSetter(() => {
      const { containerRef: t, parentListEl: a } = this, i = $.get(a);
      if (typeof i == "number") {
        const c = this.getGridCells()[i];
        if (c) {
          this.focusCell(c);
          return;
        }
      }
      return {
        target: t.value,
        includeContainer: !0,
        strategy: "focusable"
      };
    }, e);
  }
  connectedCallback() {
    super.connectedCallback();
    const { el: e } = this;
    this.parentListEl = e.closest(j) || void 0, this.level = W(e) + 1, this.setSelectionDefaults();
  }
  willUpdate(e) {
    e.has("active") && (this.hasUpdated || this.active !== !1) && this.activeHandler(this.active), e.has("closed") && (this.hasUpdated || this.closed !== !1) && this.handleClosedChange(), e.has("disabled") && (this.hasUpdated || this.disabled !== !1) && this.handleDisabledChange(), e.has("selected") && (this.hasUpdated || this.selected !== !1) && this.handleSelectedChange(), e.has("sortHandleOpen") && (this.hasUpdated || this.sortHandleOpen !== !1) && this.sortHandleOpenHandler(), e.has("displayMode") && this.hasUpdated && this.handleExpandableChange(this.defaultSlotRef.value);
    const t = e.has("metadata"), a = e.get("metadata"), i = t && !O(this.metadata, a);
    (e.has("label") || e.has("description") || i) && this.hasUpdated && this.emitCalciteInternalListItemChange(), e.has("expanded") && e.get("expanded") !== this.expanded && this.hasUpdated && (this.expanded ? (this.handleExpandedChange(), this.calciteListItemExpand.emit()) : this.calciteListItemCollapse.emit());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), $.clear();
  }
  activeHandler(e) {
    e || this.focusCell(void 0, !1);
  }
  handleClosedChange() {
    this.emitCalciteInternalListItemChange();
  }
  handleDisabledChange() {
    this.emitCalciteInternalListItemChange();
  }
  handleExpandedChange() {
    this.emitCalciteInternalListItemToggle();
  }
  handleSelectedChange() {
    this.calciteInternalListItemSelect.emit();
  }
  sortHandleOpenHandler() {
    !this.sortHandleEl || this.sortHandleEl.open === this.sortHandleOpen || (this.sortHandleEl.open = this.sortHandleOpen);
  }
  handleCalciteInternalListDefaultSlotChanges(e) {
    e.stopPropagation(), this.handleExpandableChange(this.defaultSlotRef.value);
  }
  setSortHandleEl(e) {
    this.sortHandleEl = e, this.sortHandleOpenHandler();
  }
  handleSortHandleBeforeOpen(e) {
    e.stopPropagation(), this.calciteListItemSortHandleBeforeOpen.emit();
  }
  handleSortHandleBeforeClose(e) {
    e.stopPropagation(), this.calciteListItemSortHandleBeforeClose.emit();
  }
  handleSortHandleClose(e) {
    e.stopPropagation(), this.sortHandleOpen = !1, this.calciteListItemSortHandleClose.emit();
  }
  handleSortHandleOpen(e) {
    e.stopPropagation(), this.sortHandleOpen = !0, this.calciteListItemSortHandleOpen.emit();
  }
  emitInternalListItemActive() {
    this.calciteInternalListItemActive.emit();
  }
  emitCalciteInternalListItemToggle() {
    this.calciteInternalListItemToggle.emit();
  }
  emitCalciteInternalListItemChange() {
    this.calciteInternalListItemChange.emit();
  }
  handleCloseClick() {
    this.closed = !0, this.calciteListItemClose.emit();
  }
  handleContentSlotChange(e) {
    this.hasCustomContent = C(e);
  }
  handleActionsStartSlotChange(e) {
    this.hasActionsStart = C(e);
  }
  handleActionsEndSlotChange(e) {
    this.hasActionsEnd = C(e);
  }
  handleContentStartSlotChange(e) {
    this.hasContentStart = C(e);
  }
  handleContentEndSlotChange(e) {
    this.hasContentEnd = C(e);
  }
  handleContentBottomSlotChange(e) {
    this.hasContentBottom = C(e);
  }
  setSelectionDefaults() {
    const { parentListEl: e, selectionMode: t, selectionAppearance: a } = this;
    e && (t || (this.selectionMode = e.selectionMode), a || (this.selectionAppearance = e.selectionAppearance));
  }
  handleExpandableChange(e) {
    if (!e)
      return;
    const t = q(e);
    t.lists.forEach((a) => {
      a.displayMode = this.displayMode;
    }), this.expandable = this.displayMode === "nested" && (t.lists.length > 0 || t.items.length > 0);
  }
  handleDefaultSlotChange(e) {
    this.handleExpandableChange(e.target);
  }
  handleToggleClick() {
    this.toggle();
  }
  toggle(e = !this.expanded) {
    this.expanded = e, this.calciteListItemToggle.emit();
  }
  handleItemClick(e) {
    e.defaultPrevented || this.toggleSelected(e.shiftKey);
  }
  async toggleSelected(e) {
    const { selectionMode: t, selected: a } = this;
    this.disabled || (t === "multiple" || t === "single" ? this.selected = !a : t === "single-persist" && (this.selected = !0), this.calciteInternalListItemSelectMultiple.emit({
      selectMultiple: e && t === "multiple"
    }), await this.updateComplete, this.calciteListItemSelect.emit());
  }
  getGridCells() {
    return [
      this.handleGridRef.value,
      this.actionsStartRef.value,
      this.contentRef.value,
      this.actionsEndRef.value
    ].filter((e) => !!(e && !e.hidden));
  }
  handleItemKeyDown(e) {
    if (e.defaultPrevented)
      return;
    const { key: t } = e, a = e.composedPath(), { containerRef: i, actionsStartRef: { value: c }, actionsEndRef: { value: o }, expanded: p, expandable: g } = this, d = this.getGridCells(), m = d.findIndex((f) => a.includes(f));
    if (t === "Enter" && c && !a.includes(c) && o && !a.includes(o))
      e.preventDefault(), this.toggleSelected(e.shiftKey);
    else if (t === "ArrowRight") {
      e.preventDefault();
      const f = m + 1;
      m === -1 ? !p && g ? (this.toggle(!0), this.focusCell()) : d[0] && this.focusCell(d[0]) : d[m] && d[f] && this.focusCell(d[f]);
    } else if (t === "ArrowLeft") {
      e.preventDefault();
      const f = m - 1;
      m === -1 ? (this.focusCell(), p && g ? this.toggle(!1) : this.calciteInternalFocusPreviousItem.emit()) : m === 0 ? (this.focusCell(), i.value.focus()) : d[m] && d[f] && this.focusCell(d[f]);
    }
  }
  clearCellFocus() {
    this.focusCell();
  }
  setFocusCell(e, t, a) {
    const { parentListEl: i } = this;
    a && $.set(i, void 0);
    const c = this.getGridCells();
    c.forEach((o) => {
      o.removeAttribute("tabindex"), o.removeAttribute(E);
    }), e && (e === t ? e.tabIndex = 0 : e.removeAttribute("tabindex"), e.setAttribute(E, ""), a && $.set(i, c.indexOf(e)));
  }
  focusCell(e, t = !0) {
    const a = P(e);
    this.setFocusCell(e, a, t), a?.focus();
  }
  renderSelected() {
    const { selected: e, selectionMode: t, selectionAppearance: a } = this;
    return t === "none" || a !== "icon" ? null : h("selection-container", l`<div class=${s({
      [n.selectionContainer]: !0,
      [n.selectionContainerSingle]: t === "single" || t === "single-persist"
    })} @click=${this.handleItemClick}><calcite-icon .icon=${e ? t === "multiple" ? v.selectedMultiple : v.selectedSingle : t === "multiple" ? v.unselectedMultiple : v.unselectedSingle} .scale=${S(this.scale)}></calcite-icon></div>`);
  }
  renderDragHandle() {
    const { label: e, dragHandle: t, dragDisabled: a, setPosition: i, setSize: c, moveToItems: o, sortDisabled: p, addToItems: g } = this;
    return t ? h("drag-handle-container", l`<div .ariaLabel=${e} class=${s({ [n.dragContainer]: !0, [n.gridCell]: !0 })} role=gridcell ${u(this.handleGridRef)}><calcite-sort-handle .addToItems=${g} .disabled=${a} .label=${e} .moveToItems=${o} @calciteSortHandleBeforeClose=${this.handleSortHandleBeforeClose} @calciteSortHandleBeforeOpen=${this.handleSortHandleBeforeOpen} @calciteSortHandleClose=${this.handleSortHandleClose} @calciteSortHandleOpen=${this.handleSortHandleOpen} overlay-positioning=fixed .scale=${this.scale} .setPosition=${i} .setSize=${c} .sortDisabled=${p} .topLayerDisabled=${this.topLayerDisabled} ${u(this.setSortHandleEl)}></calcite-sort-handle></div>`) : null;
  }
  renderExpanded() {
    const { expanded: e, expandable: t, messages: a, displayMode: i, scale: c } = this;
    if (i !== "nested")
      return null;
    const o = this.direction, p = t ? e ? v.open : o === "rtl" ? v.collapsedRTL : v.collapsedLTR : v.blank, g = S(c), d = t ? e ? a.collapse : a.expand : void 0, m = t ? this.handleToggleClick : void 0;
    return h("expanded-container", l`<div class=${s(n.expandedContainer)} @click=${m} title=${d ?? M}>${h(p, l`<calcite-icon .icon=${p} .scale=${g}></calcite-icon>`)}</div>`);
  }
  renderActionsStart() {
    const { label: e, hasActionsStart: t } = this;
    return h("actions-start-container", l`<div .ariaLabel=${e} class=${s({ [n.actionsStart]: !0, [n.gridCell]: !0 })} .hidden=${!t} role=gridcell ${u(this.actionsStartRef)}><slot name=${x.actionsStart} @slotchange=${this.handleActionsStartSlotChange}></slot></div>`);
  }
  renderActionsEnd() {
    const { label: e, hasActionsEnd: t, closable: a, messages: i } = this;
    return h("actions-end-container", l`<div .ariaLabel=${e} class=${s({ [n.actionsEnd]: !0, [n.gridCell]: !0 })} .hidden=${!(t || a)} role=gridcell ${u(this.actionsEndRef)}><slot name=${x.actionsEnd} @slotchange=${this.handleActionsEndSlotChange}></slot>${a ? h("close-action", l`<calcite-action class=${s(n.close)} .icon=${v.close} .label=${i.close} @click=${this.handleCloseClick} .scale=${this.scale} .text=${i.close}></calcite-action>`) : null}</div>`);
  }
  renderContentStart() {
    const { hasContentStart: e } = this;
    return l`<div class=${s(n.contentStart)} .hidden=${!e}><slot name=${x.contentStart} @slotchange=${this.handleContentStartSlotChange}></slot></div>`;
  }
  renderCustomContent() {
    const { hasCustomContent: e } = this;
    return l`<div class=${s(n.customContent)} .hidden=${!e}><slot name=${x.content} @slotchange=${this.handleContentSlotChange}></slot></div>`;
  }
  renderIconStart() {
    const { iconStart: e, iconFlipRtl: t, scale: a } = this;
    return e ? h("icon-start", l`<calcite-icon class=${s(n.icon)} .flipRtl=${t === "both" || t === "start"} .icon=${e} .scale=${S(a)}></calcite-icon>`) : null;
  }
  renderIconEnd() {
    const { iconEnd: e, iconFlipRtl: t, scale: a } = this;
    return e ? h("icon-end", l`<calcite-icon class=${s(n.icon)} .flipRtl=${t === "both" || t === "end"} .icon=${e} .scale=${S(a)}></calcite-icon>`) : null;
  }
  renderContentEnd() {
    const { hasContentEnd: e } = this;
    return l`<div class=${s(n.contentEnd)} .hidden=${!e}><slot name=${x.contentEnd} @slotchange=${this.handleContentEndSlotChange}></slot></div>`;
  }
  renderContentBottom() {
    const { hasContentBottom: e } = this;
    return l`<div class=${s(n.contentBottom)} .hidden=${!e}><slot name=${x.contentBottom} @slotchange=${this.handleContentBottomSlotChange}></slot></div>`;
  }
  renderDefaultContainer() {
    return l`<div class=${s({
      [n.nestedContainer]: !0,
      [n.nestedContainerExpanded]: this.expandable && this.expanded
    })}><slot @slotchange=${this.handleDefaultSlotChange} ${u(this.defaultSlotRef)}></slot></div>`;
  }
  renderContentProperties() {
    const { label: e, description: t, hasCustomContent: a } = this;
    return !a && (e || t) ? h("content", l`<div class=${s(n.content)}>${e ? h("label", l`<div class=${s(n.label)}>${e}</div>`) : null}${t ? h("description", l`<div class=${s(n.description)}>${t}</div>`) : null}</div>`) : null;
  }
  renderContentContainer() {
    const { description: e, label: t, selectionMode: a, hasCustomContent: i, unavailable: c } = this, o = i || !!t || !!e, p = [
      this.renderContentStart(),
      this.renderIconStart(),
      this.renderCustomContent(),
      this.renderContentProperties(),
      this.renderIconEnd(),
      this.renderContentEnd()
    ];
    return h("content-container", l`<div .ariaLabel=${t} class=${s({
      [n.gridCell]: !0,
      [n.contentContainer]: !0,
      [n.contentContainerUnavailable]: c,
      [n.contentContainerSelectable]: a !== "none",
      [n.contentContainerHasCenterContent]: o
    })} @click=${this.handleItemClick} role=gridcell ${u(this.contentRef)}>${p}</div>`);
  }
  render() {
    const { expandable: e, expanded: t, level: a, active: i, label: c, selected: o, selectionAppearance: p, selectionMode: g, interactionMode: d, closed: m, filterHidden: f, bordered: I, disabled: H, hasContentBottom: y } = this, w = I && y, k = I && !y, L = g !== "none" && p === "border", A = g !== "none" && p === "highlight", D = d === "interactive";
    return this.interactiveContainer({ disabled: H, children: l`<div class=${s({
      [n.wrapper]: !0,
      [n.wrapperBordered]: w
    })}><div .ariaExpanded=${e ? t : void 0} .ariaLabel=${c} .ariaLevel=${a} .ariaSelected=${o} class=${s({
      [n.row]: !0,
      [n.container]: !0,
      [n.containerHover]: D,
      [n.containerBorder]: L,
      [n.containerBorderSelected]: L && o,
      [n.containerHighlightSelected]: A && o
    })} .hidden=${m || f} @focus=${this.clearCellFocus} @focusin=${this.emitInternalListItemActive} @keydown=${this.handleItemKeyDown} role=row .tabIndex=${i ? 0 : -1} ${u(this.containerRef)}>${this.renderDragHandle()}${this.renderSelected()}${this.renderExpanded()}<div class=${s({
      [n.contentContainerWrapper]: !0,
      [n.contentContainerWrapperBordered]: k
    })}>${this.renderActionsStart()}${this.renderContentContainer()}${this.renderActionsEnd()}</div></div>${this.renderContentBottom()}</div>${this.renderDefaultContainer()}` });
  }
}
z("calcite-list-item", J);
export {
  J as ListItem
};
