/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as m, L as v, c as t, s as i, b as g, d as u } from "./index.js";
import { i as b } from "./keyed.js";
import { e as a, n as r } from "./ref.js";
import { u as y } from "./index2.js";
import { u as x, b as n, F as l } from "./useFloatingUi.js";
import { t as k } from "./openCloseComponent.js";
import { F as w } from "./FloatingArrow.js";
import { u as z } from "./useTopLayer.js";
import { u as E, r as C } from "./manager.js";
import { C as s } from "./resources3.js";
const L = m`:host{display:contents;--calcite-internal-tooltip-padding-block: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-tooltip-padding-inline: var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([top-layer-disabled]){--calcite-floating-ui-z-index: var(--calcite-z-index-tooltip)}.position-container{inline-size:max-content;display:none;max-inline-size:100vw;max-block-size:100vh;inset-block-start:0;left:0;z-index:var(--calcite-floating-ui-z-index)}@starting-style{.position-container{opacity:0;inset-block-start:0;left:0}}.position-container{max-inline-size:var(--calcite-tooltip-max-size-x, 20rem);max-block-size:20rem}.position-container[popover]{padding:0;margin:0;border:none;background-color:transparent;overflow:visible;display:none}.position-container:popover-open{display:block}.position-container .calcite-floating-ui-anim{position:relative;transition-duration:var(--calcite-floating-ui-transition);transition-property:inset-block-start,left,opacity,display;transition-behavior:allow-discrete;opacity:0;box-shadow:0 0 16px #00000029;border-radius:var(--calcite-corner-radius-sm);z-index:var(--calcite-z-index)}.position-container[data-placement^=bottom] .calcite-floating-ui-anim{inset-block-start:-5px}.position-container[data-placement^=top] .calcite-floating-ui-anim{inset-block-start:5px}.position-container[data-placement^=left] .calcite-floating-ui-anim{left:5px}.position-container[data-placement^=right] .calcite-floating-ui-anim{left:-5px}.position-container[data-placement] .calcite-floating-ui-anim--active{opacity:1;inset-block-start:0;left:0}@starting-style{.position-container[data-placement] .calcite-floating-ui-anim--active{opacity:0}}.calcite-floating-ui-arrow{z-index:calc(var(--calcite-z-index) * -1);position:absolute;pointer-events:none;fill:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))}.calcite-floating-ui-arrow__stroke{stroke:var(--calcite-color-border-3)}:host([scale=s]){--calcite-internal-tooltip-padding-block: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-internal-tooltip-padding-inline: var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .container{font-size:var(--calcite-font-size-relative-xs);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=l]) .container{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-relative-snug)}.container{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug);overflow-wrap:break-word;word-break:break-word;position:relative;overflow:hidden;font-weight:var(--calcite-font-weight-medium);padding-block:var(--calcite-internal-tooltip-padding-block);padding-inline:var(--calcite-internal-tooltip-padding-inline);border-radius:var(--calcite-tooltip-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));color:var(--calcite-tooltip-text-color, var(--calcite-color-text-1));text-align:start}.position-container .calcite-floating-ui-anim{border-width:var(--calcite-border-width-sm);border-style:solid;box-shadow:var(--calcite-shadow-md);background-color:var(--calcite-tooltip-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-color:var(--calcite-tooltip-border-color, var(--calcite-color-border-3));border-radius:var(--calcite-tooltip-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}.calcite-floating-ui-arrow{fill:var(--calcite-tooltip-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.calcite-floating-ui-arrow__stroke{stroke:var(--calcite-tooltip-border-color, var(--calcite-color-border-3))}:host([hidden]){display:none}[hidden]{display:none}`, D = C({ hover: !0 });
class O extends v {
  constructor() {
    super(...arguments), this.arrowRef = a(), this.direction = y(), this.floatingUi = x({
      arrowEl: this.arrowRef,
      type: "tooltip"
    })(this), this.referenceElementType = "hover", this.referenceElementController = E({ manager: D })(this), this.transitionProp = "opacity", this.transitionRef = a(), this.topLayer = z({
      disabledOverride: () => this.open && !this.referenceEl,
      target: () => this.floatingEl
    })(this), this.floatingLayout = "vertical", this.closeOnClick = !1, this.offsetDistance = n, this.offsetSkidding = 0, this.open = !1, this.overlayPositioning = "absolute", this.placement = "auto", this.pointerDisabled = !1, this.scale = "m", this.topLayerDisabled = !1, this.calciteTooltipBeforeClose = t({ cancelable: !1 }), this.calciteTooltipBeforeOpen = t({ cancelable: !1 }), this.calciteTooltipClose = t({ cancelable: !1 }), this.calciteTooltipOpen = t({ cancelable: !1 });
  }
  static {
    this.properties = { floatingLayout: 16, referenceEl: 16, closeOnClick: 135, offsetDistance: 139, offsetSkidding: 139, open: 135, overlayPositioning: 131, placement: 131, pointerDisabled: 135, referenceElement: 1, scale: 131, topLayerDisabled: 135 };
  }
  static {
    this.styles = L;
  }
  async reposition(e = !1) {
    return this.floatingUi.reposition(e);
  }
  willUpdate(e) {
    (e.has("offsetDistance") && (this.hasUpdated || this.offsetDistance !== n) || e.has("offsetSkidding") && (this.hasUpdated || this.offsetSkidding !== 0) || e.has("overlayPositioning") && (this.hasUpdated || this.overlayPositioning !== "absolute") || e.has("placement") && (this.hasUpdated || this.placement !== "auto")) && this.reposition(!0), e.has("open") && e.get("open") !== this.open && (this.hasUpdated || this.open !== !1) && this.openHandler(), e.has("referenceElement") && !this.referenceElement && this.open && this.topLayer.hide();
  }
  updated(e) {
    e.has("referenceEl") && this.floatingUi.connect();
  }
  openHandler() {
    k(this), this.reposition(!0);
  }
  onBeforeOpen() {
    this.calciteTooltipBeforeOpen.emit(), this.topLayer.show();
  }
  onOpen() {
    this.calciteTooltipOpen.emit();
  }
  onBeforeClose() {
    this.calciteTooltipBeforeClose.emit();
  }
  onClose() {
    this.calciteTooltipClose.emit(), this.floatingUi.hide(), this.topLayer.hide();
  }
  setFloatingEl(e) {
    this.floatingEl = e;
  }
  render() {
    const { referenceEl: e, open: c, pointerDisabled: p, floatingLayout: d } = this, o = e && c, f = !o, h = p ? null : b("floating-arrow", w({ floatingLayout: d, ref: this.arrowRef }));
    return this.el.inert = f, this.el.role = "tooltip", g`<div class=${i(s.positionContainer)} popover=manual ${r(this.setFloatingEl)}><div class=${i({
      [l.animation]: !0,
      [l.animationActive]: o
    })} ${r(this.transitionRef)}>${h}<div class=${i(s.container)}><slot></slot></div></div></div>`;
  }
}
u("calcite-tooltip", O);
export {
  O as Tooltip
};
