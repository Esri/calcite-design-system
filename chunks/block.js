/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as U, L as j, c as o, o as f, s as a, b as i, A as u, d as R } from "./index.js";
import { i as k } from "./keyed.js";
import { n as N } from "./ref.js";
import { s, d as $, e as V } from "./dom.js";
import { H as q } from "./Heading.js";
import { g as x } from "./component.js";
import { a as J } from "./useFloatingUi.js";
import { u as K } from "./useT9n.js";
import { u as Q } from "./useFocusable.js";
import { s as W } from "./sortable.js";
import { s as X } from "./header.js";
import { u as Y } from "./useInteractive.js";
import { C as t, S as r, I as h, a as S } from "./resources10.js";
import { t as Z } from "./aria.js";
const _ = U`:host{box-sizing:border-box;background-color:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1));color:var(--calcite-color-text-2);font-size:var(--calcite-font-size-relative-base)}:host *{box-sizing:border-box}:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host([scale=s]) .header{gap:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .icon-end-container{gap:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));padding-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .heading{font-size:var(--calcite-font-size-sm)}:host([scale=s]) .description{font-size:var(--calcite-font-size-xs)}:host([scale=s]){--calcite-internal-block-actions-spacing: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-internal-block-header-content-padding: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-block-padding-block: var( --calcite-block-content-space, var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs)) );--calcite-internal-block-padding-inline: var( --calcite-block-content-space, var(--calcite-theme-space-sm, var(--calcite-spacing-sm)) )}:host([scale=m]) .header{gap:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=m]) .icon-end-container{gap:var(--calcite-theme-space-md, var(--calcite-spacing-md));padding-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=m]) .heading{font-size:var(--calcite-font-size)}:host([scale=m]) .description{font-size:var(--calcite-font-size-sm)}:host([scale=m]){--calcite-internal-block-actions-spacing: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-internal-block-header-content-padding: var(--calcite-theme-space-md, var(--calcite-spacing-md));--calcite-internal-block-padding-block: var( --calcite-block-content-space, var(--calcite-theme-space-sm, var(--calcite-spacing-sm)) );--calcite-internal-block-padding-inline: var( --calcite-block-content-space, var(--calcite-theme-space-md, var(--calcite-spacing-md)) )}:host([scale=l]) .header{gap:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .icon-end-container{gap:var(--calcite-theme-space-lg, var(--calcite-spacing-lg));padding-inline-end:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .heading{font-size:var(--calcite-font-size-md)}:host([scale=l]) .description{font-size:var(--calcite-font-size)}:host([scale=l]){--calcite-internal-block-actions-spacing: var(--calcite-theme-space-xs, var(--calcite-spacing-xs));--calcite-internal-block-header-content-padding: var(--calcite-theme-space-lg, var(--calcite-spacing-lg));--calcite-internal-block-padding-block: var( --calcite-block-content-space, var(--calcite-theme-space-md, var(--calcite-spacing-md)) );--calcite-internal-block-padding-inline: var( --calcite-block-content-space, var(--calcite-theme-space-lg, var(--calcite-spacing-lg)) )}:host{transition-property:margin;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;transition-timing-function:var(--calcite-animation-easing-function);display:flex;flex-shrink:0;flex-grow:0;flex-direction:column;border-width:var(--calcite-border-width-none);border-block-end-width:var(--calcite-border-width-sm);border-style:solid;padding:0;flex-basis:auto;border-color:var(--calcite-block-border-color, var(--calcite-color-border-3));background-color:var(--calcite-block-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.header{justify-content:flex-start}.header--has-content{padding:var(--calcite-internal-block-header-content-padding)}.header--draggable{padding-inline-start:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}.header,.toggle{grid-area:header;min-inline-size:0}.header-container{anchor-name:--calcite-internal-block-header;display:grid;align-items:stretch;grid-template:auto/auto 1fr auto auto auto auto;grid-template-areas:"handle header icon-end menu actions-end"}.icon--start{color:var(--calcite-block-icon-start-color, var(--calcite-block-icon-color, var(--calcite-color-text-3)))}.icon--end{color:var(--calcite-block-icon-end-color, var(--calcite-block-icon-color, var(--calcite-color-text-3)))}.actions-end{align-items:center;display:flex;gap:var(--calcite-internal-block-actions-spacing);grid-area:actions-end;padding-block:var(--calcite-internal-block-actions-spacing);padding-inline-end:var(--calcite-internal-block-actions-spacing)}.toggle{outline-color:transparent;display:flex;cursor:pointer;flex-wrap:nowrap;align-items:center;justify-content:space-between;border-style:none;margin:0;padding:0;font-family:inherit;text-align:initial;background-color:var(--calcite-block-header-background-color, transparent)}.toggle:hover{background-color:var(--calcite-block-header-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)))}.toggle:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.toggle:active{background-color:var(--calcite-block-header-background-color-press, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}calcite-loader[inline]{align-self:center}calcite-sort-handle{align-self:center;grid-area:handle;margin-block:var(--calcite-internal-block-actions-spacing);padding-inline-start:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}.title{display:flex;flex-direction:column;min-inline-size:0}.header .title .heading{overflow-wrap:break-word;word-break:break-word;padding:0;color:var(--calcite-block-heading-text-color, var(--calcite-color-text-1));font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));line-height:var(--calcite-font-line-height-relative-snug)}.description{overflow-wrap:break-word;word-break:break-word;padding:0;color:var(--calcite-block-description-text-color, var(--calcite-color-text-3));font-weight:var(--calcite-font-weight-regular);line-height:var(--calcite-font-line-height-relative-snug)}.icon{display:flex}@keyframes spin{0%{transform:rotate(0)}50%{transform:rotate(180deg)}to{transform:rotate(360deg)}}.icon-end-container{display:flex;align-items:center;grid-area:icon-end}.toggle-icon{transition-property:color;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;align-self:center;justify-self:end;transition-timing-function:var(--calcite-animation-easing-function);color:var(--calcite-block-expandable-icon-color, var(--calcite-block-collapsible-icon-color, var(--calcite-block-icon-color, var(--calcite-color-text-3))))}.toggle:hover .toggle-icon{color:var(--calcite-block-expandable-icon-color-hover, var(--calcite-block-collapsible-icon-color-hover, var(--calcite-block-icon-color-hover, var(--calcite-color-text-1))))}.container{anchor-scope:--calcite-internal-block-header;display:flex;flex-direction:column;block-size:100%;position:relative}.loading-scrim{position-anchor:--calcite-internal-block-header;inset:0;inset-block-start:anchor(end);block-size:auto;inline-size:auto}.content{flex:1 1 0%;position:relative;min-block-size:0;opacity:0;transition:opacity var(--calcite-internal-animation-timing-slow) ease-in-out}.has-slotted-content{padding-block:var(--calcite-internal-block-padding-block);padding-inline:var(--calcite-internal-block-padding-inline)}.content-end,.content-start{display:flex;align-items:center;color:var(--calcite-color-text-3)}calcite-action-menu{align-self:center;grid-area:menu;margin-inline-end:var(--calcite-internal-block-actions-spacing)}:host([expanded]){margin-block:var(--calcite-space-sm)}:host([expanded]) .header .title .heading{color:var(--calcite-block-heading-text-color, var(--calcite-color-text-1));font-weight:var(--calcite-font-weight-medium)}:host([expanded]) .description{color:var(--calcite-block-description-text-color, var(--calcite-color-text-2))}:host([expanded]) .icon--start{color:var(--calcite-block-icon-start-color, var(--calcite-block-icon-color, var(--calcite-color-text-1)))}:host([expanded]) .icon--end{color:var(--calcite-block-icon-end-color, var(--calcite-block-icon-color, var(--calcite-color-text-1)))}:host([expanded]) .content{opacity:1}@starting-style{:host([expanded]){margin-block-start:0;opacity:0}}:host([expanded][scale=s]){margin-block:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([expanded][scale=l]){margin-block:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([hidden]){display:none}[hidden]{display:none}slot[name=children]::slotted(calcite-block){border-block-end-width:0}`;
class ee extends j {
  constructor() {
    super(...arguments), this.blockSectionChildren = [], this.messages = K(), this.focusSetter = Q()(this).setFocus, this.interactiveContainer = Y(this), this.hasContentEnd = !1, this.hasContentStart = !1, this.hasEndActions = !1, this.hasMenuActions = !1, this.hasContent = !1, this.hasSlottedDescription = !1, this.hasSlottedHeading = !1, this.slottedHeading = "", this.disabled = !1, this.dragDisabled = !1, this.expanded = !1, this.expandable = !1, this.loading = !1, this.menuPlacement = J, this.addToItems = [], this.dragHandle = !1, this.moveToItems = [], this.sortDisabled = !1, this.overlayPositioning = "absolute", this.scale = "m", this.sortHandleOpen = !1, this.toggleDisplay = "button", this.topLayerDisabled = !1, this.calciteBlockCollapse = o({ cancelable: !1 }), this.calciteBlockExpand = o({ cancelable: !1 }), this.calciteBlockSortHandleBeforeClose = o({ cancelable: !1 }), this.calciteBlockSortHandleBeforeOpen = o({ cancelable: !1 }), this.calciteBlockSortHandleClose = o({ cancelable: !1 }), this.calciteBlockSortHandleOpen = o({ cancelable: !1 }), this.calciteInternalBlockChange = o({
      cancelable: !1
    }), this.calciteInternalBlockUpdateSortMenuItems = o({ cancelable: !1 });
  }
  static {
    this.properties = { hasContentEnd: 16, hasContentStart: 16, hasEndActions: 16, hasMenuActions: 16, hasContent: 16, hasSlottedDescription: 16, hasSlottedHeading: 16, slottedHeading: 16, description: 1, disabled: 7, dragDisabled: 7, expanded: 7, expandable: 7, collapsible: 7, heading: 1, headingLevel: 11, iconEnd: 3, iconFlipRtl: 3, iconStart: 3, loading: 7, label: 1, menuFlipPlacements: 0, menuPlacement: 3, messageOverrides: 0, addToItems: 0, dragHandle: 5, moveToItems: 0, sortDisabled: 5, overlayPositioning: 3, scale: 3, setPosition: 9, setSize: 9, sortHandleOpen: 7, toggleDisplay: 3, topLayerDisabled: 7 };
  }
  static {
    this.styles = [X, _, W];
  }
  get collapsible() {
    return this.expandable;
  }
  set collapsible(e) {
    f.deprecated("property", {
      component: this,
      name: "collapsible",
      removalVersion: 7,
      suggested: "expandable"
    }), this.expandable = e;
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.setParentBlockGroupElement();
  }
  loaded() {
    !this.heading && !this.label && !this.slottedHeading && f.warn(`${this.el.tagName} is missing both heading & label. Please provide a heading or label for the component to be accessible.`);
  }
  willUpdate(e) {
    e.has("sortHandleOpen") && (this.hasUpdated || this.sortHandleOpen !== !1) && this.sortHandleOpenHandler(), e.has("expanded") && this.hasUpdated && (this.expanded ? this.calciteBlockExpand.emit() : this.calciteBlockCollapse.emit()), e.has("scale") && this.hasUpdated && this.updateBlockSectionScale(), (e.has("moveToItems") || e.has("addToItems")) && this.hasUpdated && this.setParentBlockGroupElement();
  }
  sortHandleOpenHandler() {
    this.sortHandleEl && (this.sortHandleEl.open = this.sortHandleOpen);
  }
  setSortHandleEl(e) {
    this.sortHandleEl = e, this.sortHandleOpenHandler();
  }
  handleSortHandleBeforeOpen(e) {
    e.stopPropagation(), this.calciteBlockSortHandleBeforeOpen.emit();
  }
  handleSortHandleBeforeClose(e) {
    e.stopPropagation(), this.calciteBlockSortHandleBeforeClose.emit();
  }
  handleSortHandleClose(e) {
    e.stopPropagation(), this.sortHandleOpen = !1, this.calciteBlockSortHandleClose.emit();
  }
  handleSortHandleOpen(e) {
    e.stopPropagation(), this.sortHandleOpen = !0, this.calciteBlockSortHandleOpen.emit();
  }
  onHeaderClick() {
    this.parentBlockGroupElement ? this.calciteInternalBlockChange.emit({
      el: this.el,
      parentElement: this.parentBlockGroupElement
    }) : this.expanded = !this.expanded;
  }
  menuActionsSlotChangeHandler(e) {
    this.hasMenuActions = s(e);
  }
  actionsEndSlotChangeHandler(e) {
    this.hasEndActions = s(e);
  }
  handleContentEndSlotChange(e) {
    this.hasContentEnd = s(e);
  }
  handleContentStartSlotChange(e) {
    this.hasContentStart = s(e);
  }
  handleDefaultSlotChange(e) {
    this.blockSectionChildren = $(e, "calcite-block-section"), this.hasContent = V(e) || s(e), this.updateBlockSectionScale();
  }
  updateBlockSectionScale() {
    this.blockSectionChildren.forEach((e) => {
      e.scale = this.scale;
    });
  }
  setParentBlockGroupElement() {
    this.parentBlockGroupElement = this.el.parentElement?.closest("calcite-block-group");
  }
  handleDescriptionSlotChange(e) {
    this.hasSlottedDescription = s(e);
  }
  handleHeadingSlotChange(e) {
    this.hasSlottedHeading = s(e), this.hasSlottedHeading && (this.slottedHeading = $(e).map((n) => n.textContent?.trim()).join(" "));
  }
  renderLoader() {
    const { loading: e, messages: n } = this;
    return e ? k("loader", i`<div class=${a(t.icon)}><calcite-loader inline .label=${n.loading} .scale=${this.scale}></calcite-loader></div>`) : null;
  }
  renderActionsEnd() {
    return i`<div class=${a(t.actionsEnd)} .hidden=${!this.hasEndActions}><slot name=${r.actionsEnd} @slotchange=${this.actionsEndSlotChangeHandler}></slot></div>`;
  }
  renderContentEnd() {
    return i`<div class=${a({ [t.iconEndContainer]: !this.iconEnd && !this.expandable })} .hidden=${!this.hasContentEnd}><div class=${a(t.contentEnd)}><slot name=${r.contentEnd} @slotchange=${this.handleContentEndSlotChange}></slot></div></div>`;
  }
  renderContentStart() {
    return i`<div class=${a(t.contentStart)} .hidden=${!this.hasContentStart}><slot name=${r.contentStart} @slotchange=${this.handleContentStartSlotChange}></slot></div>`;
  }
  renderTitle() {
    const { heading: e, headingLevel: n, description: c, hasSlottedHeading: l, hasSlottedDescription: d } = this, p = l || e, g = d || c;
    return i`<div class=${a(t.title)} .hidden=${!(p || g)}>${q({ class: t.heading, level: n, children: i`<slot name=${r.heading} @slotchange=${this.handleHeadingSlotChange}>${e}</slot>` })}<div class=${a(t.description)} .hidden=${!g}><slot name=${r.description} @slotchange=${this.handleDescriptionSlotChange}>${c}</slot></div></div>`;
  }
  renderIcon(e) {
    const { iconFlipRtl: n } = this, c = n === "both" || e === "start" ? n === "start" : n === "end", l = e === "start" ? this.iconStart : this.iconEnd, d = e === "start" ? t.iconStart : t.iconEnd;
    if (l)
      return k(l, i`<calcite-icon class=${a(d)} .flipRtl=${c} .icon=${l} .scale=${x(this.scale)}></calcite-icon>`);
  }
  render() {
    const { expandable: e, loading: n, expanded: c, label: l, heading: d, messages: p, description: g, menuFlipPlacements: C, menuPlacement: H, moveToItems: y, addToItems: E, setPosition: B, setSize: w, dragDisabled: D, sortDisabled: z, iconEnd: m, hasContentEnd: I, hasContentStart: O, iconStart: P, hasSlottedHeading: A, hasSlottedDescription: T, slottedHeading: L } = this, b = c ? p.collapse : p.expand, M = !!(d || g || I || O || P || n || A || T), v = i`<header class=${a({
      [t.header]: !0,
      [t.headerHasContent]: M,
      [t.headerDraggable]: this.dragHandle
    })} id=${h.header}>${this.renderIcon("start")}${this.renderContentStart()}${this.renderLoader()}${this.renderTitle()}</header>`, F = c ? S.expanded : S.collapsed, G = i`<div class=${a(t.headerContainer)}>${this.dragHandle ? i`<calcite-sort-handle .addToItems=${E} .disabled=${D} .label=${l || L || d} .moveToItems=${y} @calciteSortHandleBeforeClose=${this.handleSortHandleBeforeClose} @calciteSortHandleBeforeOpen=${this.handleSortHandleBeforeOpen} @calciteSortHandleClose=${this.handleSortHandleClose} @calciteSortHandleOpen=${this.handleSortHandleOpen} overlay-positioning=fixed .scale=${this.scale} .setPosition=${B} .setSize=${w} .sortDisabled=${z} .topLayerDisabled=${this.topLayerDisabled} ${N(this.setSortHandleEl)}></calcite-sort-handle>` : null}${e ? i`<button aria-controls=${h.content} aria-describedby=${h.header} .ariaExpanded=${e ? c : void 0} class=${a(t.toggle)} id=${h.toggle} @click=${this.onHeaderClick} title=${b ?? u} type=button>${v}<div class=${a(t.iconEndContainer)}>${this.renderContentEnd()}${this.renderIcon("end")}${this.toggleDisplay === "switch" ? i`<calcite-switch .checked=${c} .disabled=${this.disabled} inert .label=${b} .scale=${this.scale}></calcite-switch>` : i`<calcite-icon class=${a(t.toggleIcon)} .icon=${F} .scale=${x(this.scale)}></calcite-icon>`}</div></button>` : v}${m && !e ? i`<div class=${a(t.iconEndContainer)}>${this.renderContentEnd()}${this.renderIcon("end")}</div>` : !m && !e ? this.renderContentEnd() : null}<calcite-action-menu .flipPlacements=${C ?? ["top", "bottom"]} .hidden=${!this.hasMenuActions} .label=${p.options} .overlayPositioning=${this.overlayPositioning} .placement=${H} .scale=${this.scale} .topLayerDisabled=${this.topLayerDisabled}><slot name=${r.headerMenuActions} @slotchange=${this.menuActionsSlotChangeHandler}></slot></calcite-action-menu>${this.renderActionsEnd()}</div>`;
    return this.interactiveContainer({ disabled: this.disabled, children: i`<article aria-label=${l ?? u} .ariaBusy=${Z(n, void 0)} class=${a({
      [t.container]: !0
    })}>${G}<section aria-labelledby=${h.toggle} class=${a({
      [t.content]: !0,
      [t.hasSlottedContent]: this.hasContent || n
    })} .hidden=${!c} id=${h.content}><slot @slotchange=${this.handleDefaultSlotChange}></slot></section><slot .hidden=${!c} name=${r.children}></slot>${n && c ? i`<calcite-scrim class=${a(t.loadingScrim)} .loading=${n}></calcite-scrim>` : null}</article>` });
  }
}
R("calcite-block", ee);
export {
  ee as Block
};
