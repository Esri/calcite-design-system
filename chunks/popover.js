/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as w, L as x, c as r, s as i, b as s, d as k } from "./index.js";
import { i as n } from "./keyed.js";
import { e as c, n as d } from "./ref.js";
import { u as C } from "./index2.js";
import { u as z, b as p, F as h } from "./useFloatingUi.js";
import { t as E } from "./openCloseComponent.js";
import { H as P } from "./Heading.js";
import { c as D } from "./observers.js";
import { F as O } from "./FloatingArrow.js";
import { u as $ } from "./useT9n.js";
import { u as L } from "./useFocusTrap.js";
import { u as T } from "./useFocusable.js";
import { u as B } from "./useTopLayer.js";
import { u as F, r as S } from "./manager.js";
const t = {
  positionContainer: "position-container",
  container: "container",
  closeButtonContainer: "close-button-container",
  closeButton: "close-button",
  content: "content",
  hasHeader: "has-header",
  header: "header",
  headerContainer: "header-container",
  heading: "heading"
}, f = "auto", U = w`:host{display:contents}:host([top-layer-disabled]){--calcite-floating-ui-z-index: var(--calcite-z-index-popup)}.position-container{inline-size:max-content;display:none;max-inline-size:100vw;max-block-size:100vh;inset-block-start:0;left:0;z-index:var(--calcite-floating-ui-z-index)}@starting-style{.position-container{opacity:0;inset-block-start:0;left:0}}.position-container{max-inline-size:var(--calcite-popover-max-size-x, 100vw)}.position-container[popover]{padding:0;margin:0;border:none;background-color:transparent;overflow:visible;display:none}.position-container:popover-open{display:block}.position-container .calcite-floating-ui-anim{position:relative;transition-duration:var(--calcite-floating-ui-transition);transition-property:inset-block-start,left,opacity,display;transition-behavior:allow-discrete;opacity:0;box-shadow:0 0 16px #00000029;border-radius:var(--calcite-corner-radius-sm);z-index:var(--calcite-z-index)}.position-container[data-placement^=bottom] .calcite-floating-ui-anim{inset-block-start:-5px}.position-container[data-placement^=top] .calcite-floating-ui-anim{inset-block-start:5px}.position-container[data-placement^=left] .calcite-floating-ui-anim{left:5px}.position-container[data-placement^=right] .calcite-floating-ui-anim{left:-5px}.position-container[data-placement] .calcite-floating-ui-anim--active{opacity:1;inset-block-start:0;left:0}@starting-style{.position-container[data-placement] .calcite-floating-ui-anim--active{opacity:0}}.calcite-floating-ui-arrow{z-index:calc(var(--calcite-z-index) * -1);position:absolute;pointer-events:none;fill:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))}.calcite-floating-ui-arrow__stroke{stroke:var(--calcite-color-border-3)}:host([scale=s]) .heading{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-relative-snug);padding-inline:var(--calcite-space-md);padding-block:var(--calcite-space-sm)}:host(:is([scale=s],:is([scale=m],:not([scale])))){--calcite-internal-popover-close-spacing: var(--calcite-theme-space-xs, var(--calcite-spacing-xs))}:host(:is([scale=m],:not([scale]))) .heading{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-relative-snug);padding-inline:var(--calcite-space-lg);padding-block:var(--calcite-space-md)}:host([scale=l]){--calcite-internal-popover-close-spacing: var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .heading{font-size:var(--calcite-font-size-relative-lg);line-height:var(--calcite-font-line-height-relative-snug);padding-inline:var(--calcite-space-xl);padding-block:var(--calcite-space-lg)}.position-container .calcite-floating-ui-anim{border-width:var(--calcite-border-width-sm);border-style:solid;box-shadow:var(--calcite-shadow-md);background-color:var(--calcite-popover-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-color:var(--calcite-popover-border-color, var(--calcite-color-border-3));border-radius:var(--calcite-popover-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}.calcite-floating-ui-arrow{fill:var(--calcite-popover-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.calcite-floating-ui-arrow__stroke{stroke:var(--calcite-popover-border-color, var(--calcite-color-border-3))}.header{display:flex;flex:1 1 auto;align-items:stretch;justify-content:flex-start;border-width:var(--calcite-border-width-none);border-block-end-width:var(--calcite-border-width-sm);border-style:solid;border-block-end-color:var(--calcite-popover-border-color, var(--calcite-color-border-3))}.heading{overflow-wrap:break-word;word-break:break-word;margin:var(--calcite-space-none);display:block;flex:1 1 auto;align-self:center;white-space:normal;font-weight:var(--calcite-font-weight-medium);color:var(--calcite-popover-text-color, var(--calcite-color-text-1))}.header-container{position:relative;display:flex;block-size:100%;flex-direction:row;flex-wrap:nowrap;border-radius:var(--calcite-border-width-lg);color:var(--calcite-popover-text-color, var(--calcite-color-text-1))}.header-container.has-header{flex-direction:column}.content{overflow-wrap:break-word;word-break:break-word;display:flex;block-size:100%;inline-size:100%;flex-direction:column;flex-wrap:nowrap;align-self:center}.close-button{margin:auto;margin-inline-end:var(--calcite-internal-popover-close-spacing)}.close-button-container{display:flex;flex:0 0 auto}::slotted(calcite-panel),::slotted(calcite-flow){block-size:100%}:host([hidden]){display:none}[hidden]{display:none}`, H = S({ click: !0 });
class u extends x {
  constructor() {
    super(...arguments), this.referenceElementType = "click", this.referenceElementController = F({ manager: H })(this), this.arrowRef = c(), this.direction = C(), this.floatingUi = z({
      arrowEl: this.arrowRef,
      type: "popover"
    })(this), this.focusTrap = L({
      triggerProp: "open",
      focusTrapOptions: {
        allowOutsideClick: !0,
        escapeDeactivates: (e) => (e.defaultPrevented || (this.open = !1, e.preventDefault()), !1)
      }
    })(this), this.mutationObserver = D("mutation", () => this.focusTrap.updateContainerElements()), this.transitionProp = "opacity", this.transitionRef = c(), this.messages = $(), this.focusSetter = T()(this).setFocus, this.topLayer = B({
      disabledOverride: () => this.open && !this.referenceEl,
      target: () => this.floatingEl
    })(this), this.floatingLayout = "vertical", this.autoClose = !1, this.closable = !1, this.flipDisabled = !1, this.focusTrapDisabled = !1, this.offsetDistance = p, this.offsetSkidding = 0, this.open = !1, this.overlayPositioning = "absolute", this.placement = f, this.pointerDisabled = !1, this.scale = "m", this.topLayerDisabled = !1, this.triggerDisabled = !1, this.calcitePopoverBeforeClose = r({ cancelable: !1 }), this.calcitePopoverBeforeOpen = r({ cancelable: !1 }), this.calcitePopoverClose = r({ cancelable: !1 }), this.calcitePopoverOpen = r({ cancelable: !1 });
  }
  static {
    this.properties = { floatingLayout: 16, referenceEl: 16, autoClose: 135, closable: 135, flipDisabled: 135, flipPlacements: 0, focusTrapDisabled: 135, focusTrapOptions: 0, heading: 1, headingLevel: 11, label: 1, messageOverrides: 0, offsetDistance: 139, offsetSkidding: 139, open: 135, overlayPositioning: 131, placement: 131, pointerDisabled: 135, referenceElement: 1, scale: 131, topLayerDisabled: 135, triggerDisabled: 135 };
  }
  static {
    this.styles = U;
  }
  async reposition(e = !1) {
    return this.floatingUi.reposition(e);
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  async updateFocusTrapElements(e) {
    this.focusTrap.setExtraContainers(e), this.focusTrap.updateContainerElements();
  }
  connectedCallback() {
    super.connectedCallback(), this.mutationObserver?.observe(this.el, { childList: !0, subtree: !0 });
  }
  willUpdate(e) {
    e.has("open") && e.get("open") !== this.open && (this.hasUpdated || this.open !== !1) && this.openHandler(), (e.has("offsetDistance") && (this.hasUpdated || this.offsetDistance !== p) || e.has("offsetSkidding") && (this.hasUpdated || this.offsetSkidding !== 0) || e.has("overlayPositioning") && (this.hasUpdated || this.overlayPositioning !== "absolute") || e.has("placement") && (this.hasUpdated || this.placement !== f)) && this.reposition(!0), e.has("referenceElement") && !this.referenceElement && this.open && this.topLayer.hide();
  }
  updated(e) {
    e.has("referenceEl") && this.floatingUi.connect();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.mutationObserver?.disconnect();
  }
  openHandler() {
    E(this), this.reposition(!0);
  }
  setFloatingEl(e) {
    this.floatingEl = e;
  }
  hide() {
    this.open = !1;
  }
  onBeforeOpen() {
    this.calcitePopoverBeforeOpen.emit(), this.topLayer.show();
  }
  onOpen() {
    this.calcitePopoverOpen.emit(), this.focusTrap.activate();
  }
  onBeforeClose() {
    this.calcitePopoverBeforeClose.emit();
  }
  onClose() {
    this.calcitePopoverClose.emit(), this.floatingUi.hide(), this.focusTrap.deactivate(), this.topLayer.hide();
  }
  renderCloseButton() {
    const { messages: e, closable: a } = this;
    return a ? n(t.closeButtonContainer, s`<div class=${i(t.closeButtonContainer)}><calcite-action class=${i(t.closeButton)} icon=x @click=${this.hide} .scale=${this.scale} .text=${e.close}></calcite-action></div>`) : null;
  }
  renderHeader() {
    const { heading: e, headingLevel: a } = this, o = e ? P({ class: t.heading, level: a, children: e }) : null;
    return o ? n(t.header, s`<div class=${i(t.header)}>${o}${this.renderCloseButton()}</div>`) : null;
  }
  render() {
    const { referenceEl: e, heading: a, label: o, open: v, pointerDisabled: m, floatingLayout: g } = this, l = e && v, b = !l, y = m ? null : n("floating-arrow", O({ floatingLayout: g, ref: this.arrowRef }));
    return this.el.inert = b, this.el.ariaLabel = o, this.el.ariaLive = "polite", this.el.role = "dialog", s`<div class=${i(t.positionContainer)} popover=manual ${d(this.setFloatingEl)}><div class=${i({
      [t.container]: !0,
      [h.animation]: !0,
      [h.animationActive]: l
    })} ${d(this.transitionRef)}>${y}<div class=${i({
      [t.hasHeader]: !!a,
      [t.headerContainer]: !0
    })}>${this.renderHeader()}<div class=${i(t.content)}><slot></slot></div>${a ? null : this.renderCloseButton()}</div></div></div>`;
  }
}
k("calcite-popover", u);
const Y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Popover: u
}, Symbol.toStringTag, { value: "Module" }));
export {
  f as d,
  Y as p
};
