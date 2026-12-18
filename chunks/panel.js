/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as B, L as F, c as C, s as o, b as n, A as T, d as D } from "./index.js";
import { i as b } from "./keyed.js";
import { e as P, n as E } from "./ref.js";
import { s as h, d as H, e as k, z as w } from "./dom.js";
import { g as N } from "./component.js";
import { c as O, u as L } from "./observers.js";
import { S as R } from "./resources5.js";
import { H as M } from "./Heading.js";
import { a as I } from "./useFloatingUi.js";
import { u as j } from "./useT9n.js";
import { i as z } from "./resources6.js";
import { u as _ } from "./useFocusable.js";
import { s as U } from "./header.js";
import { u as V } from "./useInteractive.js";
import { u as K } from "./useFocusTrap.js";
import { C as t, S as c, I as x, a as S } from "./resources14.js";
import { t as q } from "./aria.js";
const G = B`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{position:relative;display:flex;inline-size:100%;block-size:100%;flex:1 1 auto;overflow:hidden;box-sizing:border-box;border-radius:var(--calcite-panel-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}slot[name=alerts]::slotted(calcite-alert){block-size:0}calcite-scrim{--calcite-scrim-loader-size: var(--calcite-panel-loader-size)}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}:host([scale=s]){--calcite-internal-panel-default-space: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-panel-header-vertical-padding: var(--calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus))}:host([scale=s]) .header-content .heading{font-size:var(--calcite-font-size-relative-base)}:host([scale=s]) .header-content .description{font-size:var(--calcite-font-size-relative-sm)}:host([scale=s]) .header-content .icon{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))){--calcite-internal-panel-default-space: var(--calcite-theme-space-md, var(--calcite-spacing-md));--calcite-internal-panel-header-vertical-padding: var(--calcite-theme-space-md-plus, var(--calcite-spacing-md-plus))}:host(:is([scale=m],:not([scale]))) .header-content .heading{font-size:var(--calcite-font-size-relative-md)}:host(:is([scale=m],:not([scale]))) .header-content .description{font-size:var(--calcite-font-size-relative-base)}:host(:is([scale=m],:not([scale]))) .header-content .icon{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=s],:is([scale=m],:not([scale])))){--calcite-internal-panel-action-spacing: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=l]){--calcite-internal-panel-action-spacing: var(--calcite-theme-space-xs, var(--calcite-spacing-xs));--calcite-internal-panel-default-space: var(--calcite-theme-space-lg, var(--calcite-spacing-lg));--calcite-internal-panel-header-vertical-padding: var(--calcite-theme-space-xl, var(--calcite-spacing-xl))}:host([scale=l]) .header-content .heading{font-size:var(--calcite-font-size-relative-lg)}:host([scale=l]) .header-content .description{font-size:var(--calcite-font-size-relative-md)}:host([scale=l]) .header-content .icon{margin-inline-end:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}.content-top,.content-bottom{display:flex;align-items:flex-start;align-self:stretch;border-block-start:1px solid var(--calcite-panel-border-color, var(--calcite-color-border-3));background-color:var(--calcite-panel-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.content-top{padding:var(--calcite-panel-content-top-space, var(--calcite-internal-panel-default-space))}.content-bottom{padding:var(--calcite-panel-content-bottom-space, var(--calcite-internal-panel-default-space))}.container{position:relative;background-color:var(--calcite-theme-color-surface-1, var(--calcite-color-background));margin:var(--calcite-space-none);display:flex;inline-size:100%;flex:1 1 auto;flex-direction:column;align-items:stretch;padding:var(--calcite-space-none);overflow:hidden;box-sizing:border-box;color:var(--calcite-color-text-2);transition:max-block-size var(--calcite-animation-timing),inline-size var(--calcite-animation-timing);font-size:var(--calcite-font-size-relative-base)}.container *{box-sizing:border-box}.header{display:flex;flex-direction:column;z-index:var(--calcite-z-index-header);background-color:var(--calcite-panel-header-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-block-end:1px solid var(--calcite-panel-border-color, var(--calcite-color-border-3))}.header--no-row{border-block-end:0}.content-top--no-border{border-block-start:0}.header-container{display:flex;flex-direction:row;inline-size:100%;align-items:stretch;justify-content:flex-start;flex:0 0 auto}.header-container--border-end{border-block-end:1px solid var(--calcite-panel-border-color, var(--calcite-color-border-3))}.header-top{inline-size:100%;border-block-end:1px solid var(--calcite-panel-border-color, var(--calcite-color-border-3));padding:var(--calcite-panel-header-top-space, var(--calcite-internal-panel-default-space))}.action-bar-container{inline-size:100%}.action-bar-container ::slotted(calcite-action-bar),.content-top ::slotted(calcite-action-bar){inline-size:100%}.header-content{display:flex;flex-direction:column;overflow:hidden;padding-inline:var(--calcite-space-md);padding-block:var(--calcite-space-md-plus);margin-inline-end:auto;justify-content:center}.header-content .heading-text-content{flex:1 1 auto;overflow:hidden}.header-content .heading,.header-content .description{display:block;flex:none;overflow-wrap:break-word;padding:var(--calcite-space-none);line-height:var(--calcite-font-line-height-relative-snug)}.header-content .heading{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-panel-heading-text-color, var(--calcite-color-text-1))}.header-content .heading:only-child{margin-block-end:var(--calcite-space-none)}.header-content .description{color:var(--calcite-panel-description-text-color, var(--calcite-color-text-2))}#close,#collapse,calcite-action-menu{--calcite-action-background-color: var(--calcite-panel-header-action-background-color);--calcite-action-background-color-hover: var(--calcite-panel-header-action-background-color-hover);--calcite-action-background-color-press: var(--calcite-panel-header-action-background-color-press);--calcite-action-text-color: var(--calcite-panel-header-action-text-color);--calcite-action-text-color-press: var(--calcite-panel-header-action-text-color-press)}.header-actions{display:flex;flex-direction:row;flex-wrap:nowrap;margin:auto}.header-actions{gap:var(--calcite-internal-panel-action-spacing)}.header-actions--start{margin-inline-start:var(--calcite-internal-panel-action-spacing)}.header-actions--end{margin-inline-end:var(--calcite-internal-panel-action-spacing)}.content-wrapper{display:flex;flex:1 1 auto;flex-direction:column;flex-wrap:nowrap;align-items:stretch;overflow:auto;block-size:100%;outline-color:var(--calcite-color-transparent);color:var(--calcite-color-text-2);position:relative;padding:var(--calcite-panel-space, 0);background:var(--calcite-panel-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}.content-wrapper:focus-visible{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.header-content{flex:1 1 auto;justify-content:center;padding-block:var(--calcite-internal-panel-header-vertical-padding);padding-inline:var(--calcite-internal-panel-default-space)}.header-content.header--slotted-content{padding:var(--calcite-panel-header-content-space, var(--calcite-internal-panel-header-vertical-padding) var(--calcite-internal-panel-default-space))}.header-content.header--non-slotted-content{align-items:center;flex-direction:row}.footer{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug);display:flex;margin-block-start:auto;flex-direction:row;align-content:space-between;justify-content:center;align-items:center;border-block-start:1px solid var(--calcite-panel-border-color, var(--calcite-color-border-3));padding:var(--calcite-panel-footer-space, var(--calcite-internal-panel-default-space));background-color:var(--calcite-panel-footer-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.footer-content{display:flex;flex-direction:row;align-items:center;justify-content:center;flex:1 1 0%}.footer-start{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;flex:1 1 0%;margin-inline-end:auto;gap:var(--calcite-internal-panel-default-space)}.footer-end{display:flex;flex-direction:row;align-items:center;justify-content:flex-end;flex:1 1 0%;margin-inline-start:auto;gap:var(--calcite-internal-panel-default-space)}.fab-container{position:sticky;inset-block-end:var(--calcite-space-none);margin-block:var(--calcite-space-none);margin-inline:auto;display:block;padding:var(--calcite-space-sm);z-index:var(--calcite-z-index-sticky);inset-inline:0;inline-size:fit-content}.icon{color:var(--calcite-panel-icon-color, var(--calcite-icon-color, var(--calcite-color-text-1)))}:host([hidden]){display:none}[hidden]{display:none}`;
class W extends F {
  constructor() {
    super(), this.containerRef = P(), this.resizeObserver = O("resize", () => this.resizeHandler()), this.messages = j(), this._closed = !1, this.focusSetter = _()(this).setFocus, this.focusTrapController = K({
      focusTrapOptions: {
        allowOutsideClick: !0,
        escapeDeactivates: (e) => (!e.defaultPrevented && this.closable && (this.emitCloseEvent(), e.preventDefault()), !1)
      }
    })(this), this.interactiveContainer = V(this), this.hasActionBar = !1, this.hasContentBottom = !1, this.hasContentTop = !1, this.hasContentTopActionBar = !1, this.hasEndActions = !1, this.hasFab = !1, this.hasFooterContent = !1, this.hasFooterEndContent = !1, this.hasFooterStartContent = !1, this.hasHeaderContent = !1, this.hasHeaderDescription = !1, this.hasHeaderHeading = !1, this.hasHeaderTop = !1, this.hasMenuItems = !1, this.hasStartActions = !1, this.showHeaderContent = !1, this.closable = !1, this.collapseDirection = "down", this.collapsed = !1, this.collapsible = !1, this.disabled = !1, this.iconFlipRtl = !1, this.loading = !1, this.focusTrapEnabledByParent = !1, this.focusTrapDisabled = !1, this.menuOpen = !1, this.menuPlacement = I, this.overlayPositioning = "absolute", this.scale = "m", this.topLayerDisabled = !1, this.calcitePanelClose = C({ cancelable: !0 }), this.calcitePanelCollapse = C({ cancelable: !1 }), this.calcitePanelExpand = C({ cancelable: !1 }), this.calcitePanelScroll = C({ cancelable: !1 }), this.calcitePanelToggle = C({ cancelable: !1 }), this.listen("keydown", this.panelKeyDownHandler), this.listen("calcitePanelClose", this.panelCloseHandler);
  }
  static {
    this.properties = { hasActionBar: 16, hasContentBottom: 16, hasContentTop: 16, hasContentTopActionBar: 16, hasEndActions: 16, hasFab: 16, hasFooterContent: 16, hasFooterEndContent: 16, hasFooterStartContent: 16, hasHeaderContent: 16, hasHeaderDescription: 16, hasHeaderHeading: 16, hasHeaderTop: 16, hasMenuItems: 16, hasStartActions: 16, showHeaderContent: 16, beforeClose: 0, closable: 135, closed: 135, collapseDirection: 129, collapsed: 135, collapsible: 135, description: 1, disabled: 135, heading: 1, headingLevel: 11, icon: 3, iconFlipRtl: 135, loading: 135, loaderText: 1, focusTrapEnabledByParent: 133, focusTrapDisabled: 133, focusTrapOptions: 0, menuFlipPlacements: 0, menuOpen: 135, menuPlacement: 131, messageOverrides: 0, overlayPositioning: 131, scale: 131, topLayerDisabled: 135 };
  }
  static {
    this.styles = [U, G];
  }
  get hasHeaderRow() {
    return this.hasHeaderContent || !!this.heading || !!this.description || this.hasHeaderHeading || this.hasHeaderDescription || this.hasStartActions || this.hasEndActions || this.collapsible || this.closable || this.hasMenuItems;
  }
  get closed() {
    return this._closed;
  }
  set closed(e) {
    const a = this._closed;
    e !== a && this.setClosedState(e);
  }
  async scrollContentTo(e) {
    this.panelScrollEl?.scrollTo(e);
  }
  async setFocus(e) {
    return this.focusSetter(() => this.containerRef.value, e);
  }
  async updateFocusTrapElements(e) {
    this.focusTrapController.setExtraContainers(e), this.focusTrapController.updateContainerElements();
  }
  willUpdate(e) {
    e.has("collapsed") && e.get("collapsed") !== this.collapsed && this.hasUpdated && (this.collapsed ? this.calcitePanelCollapse.emit() : this.calcitePanelExpand.emit());
  }
  updated(e) {
    (e.has("closable") || e.has("closed") || e.has("focusTrapDisabled") || e.has("focusTrapEnabledByParent")) && (this.hasDialogBehavior ? this.focusTrapController.activate() : this.focusTrapController.deactivate());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  focusTrapDisabledOverride() {
    return this.focusTrapDisabled || !this.hasDialogBehavior;
  }
  get hasDialogBehavior() {
    return !this.focusTrapDisabled && !this.closed && (this.closable || this.focusTrapEnabledByParent);
  }
  async setClosedState(e) {
    if (this.beforeClose && e)
      try {
        await this.beforeClose?.();
      } catch {
        return;
      }
    const a = this._closed;
    this._closed = e, this.requestUpdate("closed", a);
  }
  resizeHandler() {
    const { panelScrollEl: e } = this;
    if (!e || typeof e.scrollHeight != "number" || typeof e.offsetHeight != "number")
      return;
    e.scrollHeight > e.offsetHeight ? e.setAttribute("tabindex", "0") : e.removeAttribute("tabindex");
  }
  closeClickHandler() {
    this.emitCloseEvent();
  }
  emitCloseEvent() {
    this.calcitePanelClose.emit();
  }
  panelKeyDownHandler(e) {
    e.key !== "Escape" || e.defaultPrevented || this.closed || !this.closable || (e.preventDefault(), this.emitCloseEvent());
  }
  panelCloseHandler(e) {
    e.defaultPrevented || e.target !== this.el || (this.closed = !0);
  }
  collapse() {
    this.collapsed = !this.collapsed, this.calcitePanelToggle.emit();
  }
  panelScrollHandler() {
    this.calcitePanelScroll.emit();
  }
  handleHeaderActionsStartSlotChange(e) {
    this.hasStartActions = h(e);
  }
  handleHeaderActionsEndSlotChange(e) {
    this.hasEndActions = h(e);
  }
  handleHeaderMenuActionsSlotChange(e) {
    this.hasMenuItems = h(e);
  }
  handleActionBarSlotChange(e) {
    const a = H(e).filter(z);
    a.forEach((i) => i.layout = "horizontal"), this.hasActionBar = !!a.length;
  }
  handleHeaderContentSlotChange(e) {
    this.hasHeaderContent = h(e);
  }
  handleHeaderTopSlotChange(e) {
    this.hasHeaderTop = h(e);
  }
  handleHeaderDescriptionSlotChange(e) {
    this.hasHeaderDescription = k(e) || H(e).some(w);
  }
  handleHeaderHeadingSlotChange(e) {
    this.hasHeaderHeading = k(e) || H(e).some(w);
  }
  handleFabSlotChange(e) {
    this.hasFab = h(e);
  }
  handleFooterEndSlotChange(e) {
    this.hasFooterEndContent = h(e);
  }
  handleFooterStartSlotChange(e) {
    this.hasFooterStartContent = h(e);
  }
  handleFooterSlotChange(e) {
    this.hasFooterContent = h(e);
  }
  contentBottomSlotChangeHandler(e) {
    this.hasContentBottom = h(e);
  }
  contentTopSlotChangeHandler(e) {
    this.hasContentTop = h(e), this.hasContentTopActionBar = H(e).some(z);
  }
  setPanelScrollEl(e) {
    L(this.resizeObserver, this.panelScrollEl, e), this.panelScrollEl = e;
  }
  handleAlertsSlotChange(e) {
    H(e)?.map((a) => {
      a.nodeName === "CALCITE-ALERT" && (a.embedded = !0);
    });
  }
  renderHeaderContent() {
    const { heading: e, headingLevel: a, description: i, hasHeaderContent: s, hasHeaderDescription: r, hasHeaderHeading: l, icon: g, scale: p } = this, u = !!e || l, d = !!i || r, f = u || d, v = g ? n`<calcite-icon class=${o(t.icon)} .flipRtl=${this.iconFlipRtl} .icon=${g} .scale=${N(p)}></calcite-icon>` : null, m = M({ class: t.heading, hidden: !u, id: x.heading, level: a, children: n`<slot .hidden=${!l} name=${c.heading} @slotchange=${this.handleHeaderHeadingSlotChange}></slot>${l ? null : e}` }), $ = n`<span class=${o(t.description)} .hidden=${!d}><slot .hidden=${!r} name=${c.description} @slotchange=${this.handleHeaderDescriptionSlotChange}></slot>${r ? null : i}</span>`;
    return b("header-content", n`<div class=${o({
      [t.headerContent]: !0,
      [t.headerNonSlottedContent]: !0
    })} .hidden=${s || !f}>${v}<div class=${o(t.headingTextContent)}>${m}${$}</div></div>`);
  }
  renderActionBar() {
    return n`<div class=${o(t.actionBarContainer)} .hidden=${!this.hasActionBar}><slot name=${c.actionBar} @slotchange=${this.handleActionBarSlotChange}></slot></div>`;
  }
  renderHeaderSlottedContent() {
    return b("slotted-header-content", n`<div class=${o({ [t.headerContent]: !0, [t.headerSlottedContent]: !0 })} .hidden=${!this.hasHeaderContent}><slot name=${c.headerContent} @slotchange=${this.handleHeaderContentSlotChange}></slot></div>`);
  }
  renderHeaderTop() {
    return n`<div class=${o(t.headerTop)} .hidden=${!this.hasHeaderTop}><slot name=${c.headerTop} @slotchange=${this.handleHeaderTopSlotChange}></slot></div>`;
  }
  renderHeaderStartActions() {
    const { hasStartActions: e } = this;
    return b("header-actions-start", n`<div class=${o({ [t.headerActionsStart]: !0, [t.headerActions]: !0 })} .hidden=${!e}><slot name=${c.headerActionsStart} @slotchange=${this.handleHeaderActionsStartSlotChange}></slot></div>`);
  }
  renderHeaderActionsEnd() {
    const { hasEndActions: e, messages: a, closable: i, collapsed: s, collapseDirection: r, collapsible: l, hasMenuItems: g } = this, { collapse: p, expand: u, close: d } = a, f = [S.expand, S.collapse];
    r === "up" && f.reverse();
    const v = l ? n`<calcite-action .aria=${{ expanded: !s }} .icon=${s ? f[0] : f[1]} id=${x.collapse} .label=${p} @click=${this.collapse} .scale=${this.scale} .text=${p} title=${(s ? u : p) ?? T}></calcite-action>` : null, m = i ? n`<calcite-action .ariaLabel=${d} .icon=${S.close} id=${x.close} @click=${this.closeClickHandler} .scale=${this.scale} .text=${d} title=${d ?? T}></calcite-action>` : null, $ = n`<slot name=${c.headerActionsEnd} @slotchange=${this.handleHeaderActionsEndSlotChange}></slot>`, A = e || v || m || g;
    return b("header-actions-end", n`<div class=${o({ [t.headerActionsEnd]: !0, [t.headerActions]: !0 })} .hidden=${!A}>${$}${this.renderMenu()}${v}${m}</div>`);
  }
  renderMenu() {
    const { hasMenuItems: e, messages: a, menuOpen: i, menuFlipPlacements: s, menuPlacement: r, scale: l } = this;
    return b("menu", n`<calcite-action-menu .flipPlacements=${s ?? ["top", "bottom"]} .hidden=${!e} .label=${a.options} .open=${i} .overlayPositioning=${this.overlayPositioning} .placement=${r} .scale=${l} .topLayerDisabled=${this.topLayerDisabled}><calcite-action class=${o(t.menuAction)} .icon=${S.menu} .scale=${l} slot=${R.trigger} .text=${a.options}></calcite-action><slot name=${c.headerMenuActions} @slotchange=${this.handleHeaderMenuActionsSlotChange}></slot></calcite-action-menu>`);
  }
  renderHeaderNode() {
    const { hasHeaderContent: e, hasHeaderDescription: a, hasHeaderHeading: i, hasHeaderTop: s, hasStartActions: r, hasEndActions: l, closable: g, collapsible: p, hasMenuItems: u, hasActionBar: d, hasContentTop: f, heading: v, description: m } = this, $ = this.renderHeaderContent(), y = e || (!!v || !!m || i || a) || s || r || l || p || g || u || d || f;
    return this.showHeaderContent = y, n`<div class=${o({
      [t.header]: !0,
      [t.headerNoRow]: s && !this.hasHeaderRow && !d && !f
    })} .hidden=${!(y || d || f)}>${this.renderHeaderTop()}<div class=${o({
      [t.headerContainer]: !0,
      [t.headerContainerBorderEnd]: d && this.hasHeaderRow
    })} .hidden=${!y}>${this.renderHeaderStartActions()}${this.renderHeaderSlottedContent()}${$}${this.renderHeaderActionsEnd()}</div>${this.renderActionBar()}${this.renderContentTop()}</div>`;
  }
  renderFooterNode() {
    const { hasFooterEndContent: e, hasFooterStartContent: a, hasFooterContent: i } = this, s = a || e || i;
    return n`<footer class=${o(t.footer)} .hidden=${!s}><div class=${o(t.footerContent)} .hidden=${!i}><slot name=${c.footer} @slotchange=${this.handleFooterSlotChange}></slot></div><div class=${o(t.footerStart)} .hidden=${i || !a}><slot name=${c.footerStart} @slotchange=${this.handleFooterStartSlotChange}></slot></div><div class=${o(t.footerEnd)} .hidden=${i || !e}><slot name=${c.footerEnd} @slotchange=${this.handleFooterEndSlotChange}></slot></div></footer>`;
  }
  renderContent() {
    return n`<div class=${o(t.contentWrapper)} .hidden=${this.collapsible && this.collapsed} @scroll=${this.panelScrollHandler} ${E(this.setPanelScrollEl)}><slot></slot>${this.renderFab()}</div>`;
  }
  renderContentBottom() {
    return n`<div class=${o(t.contentBottom)} .hidden=${!this.hasContentBottom}><slot name=${c.contentBottom} @slotchange=${this.contentBottomSlotChangeHandler}></slot></div>`;
  }
  renderContentTop() {
    return n`<div class=${o({
      [t.contentTop]: !0,
      [t.contentTopNoBorder]: !this.hasHeaderRow && !this.hasActionBar && (this.hasHeaderTop || this.hasContentTopActionBar)
    })} .hidden=${!this.hasContentTop}><slot name=${c.contentTop} @slotchange=${this.contentTopSlotChangeHandler}></slot></div>`;
  }
  renderFab() {
    return n`<div class=${o(t.fabContainer)} .hidden=${!this.hasFab}><slot name=${c.fab} @slotchange=${this.handleFabSlotChange}></slot></div>`;
  }
  render() {
    const { disabled: e, loading: a, closed: i, heading: s, description: r } = this, l = this.hasDialogBehavior, g = !!s || this.hasHeaderHeading, p = n`<div aria-labelledby=${(l && g ? x.heading : void 0) ?? T} .ariaBusy=${q(a, void 0)} .ariaDescription=${l && r ? r : void 0} .ariaLabel=${l && s && !this.hasHeaderHeading ? s : void 0} .ariaLive=${l ? "polite" : void 0} class=${o(t.container)} .hidden=${i} .role=${l ? "dialog" : "article"} ${E(this.containerRef)}>${this.renderHeaderNode()}${this.renderContent()}${this.renderContentBottom()}${this.renderFooterNode()}${b("alerts", n`<slot name=${c.alerts} @slotchange=${this.handleAlertsSlotChange}></slot>`)}</div>`;
    return this.interactiveContainer({ disabled: e, children: n`${p}${a ? n`<calcite-scrim .loaderText=${this.loaderText} .loading=${a}></calcite-scrim>` : null}` });
  }
}
D("calcite-panel", W);
export {
  W as Panel
};
