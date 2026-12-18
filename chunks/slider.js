/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as I, L as U, c as D, H as q, z as N, s as k, q as M, b as V, A as C, d as X } from "./index.js";
import { i as j } from "./keyed.js";
import { e as y, n as T } from "./ref.js";
import { u as G } from "./index2.js";
import { g as K } from "./guid.js";
import { M as R, j as $, F as S } from "./dom.js";
import { I as W } from "./InternalLabel.js";
import { V as J } from "./Validation.js";
import { i as Q } from "./key.js";
import { g as Y } from "./label.js";
import { u as Z } from "./useLabel.js";
import { n as H, B as ee } from "./locale.js";
import { d as F, c as te } from "./math.js";
import { u as ie } from "./useT9n.js";
import { u as ae } from "./useFocusable.js";
import { u as se } from "./useInteractive.js";
import { u as le } from "./useForm.js";
import { i as A } from "./isEqual.js";
import { c as ne } from "./observers.js";
const o = {
  container: "container",
  containerRange: "container--range",
  graph: "graph",
  handle: "handle",
  handleExtension: "handle-extension",
  handleLabel: "handle__label",
  handleLabelMinValue: "handle__label--minValue",
  handleLabelValue: "handle__label--value",
  hyphen: "hyphen",
  hyphenWrap: "hyphen--wrap",
  thumb: "thumb",
  thumbActive: "thumb--active",
  thumbContainer: "thumb-container",
  thumbMinValue: "thumb--minValue",
  thumbPrecise: "thumb--precise",
  thumbValue: "thumb--value",
  tick: "tick",
  tickActive: "tick--active",
  tickEndAligned: "tick--end-aligned",
  tickLabel: "tick__label",
  tickLabelCovered: "tick__label--covered",
  tickLabelLeft: "tick__label--left",
  tickLabelRight: "tick__label--right",
  tickLabelVisible: "tick__label--visible",
  tickMax: "tick__label--max",
  tickMin: "tick__label--min",
  ticks: "ticks",
  track: "track",
  trackRange: "track__range",
  scale: (b) => `scale--${b}`
}, re = "calcite-slider", P = {
  validationMessage: "validationMessage",
  host: (b) => `${re}-${b}`
}, ce = 250, oe = I`@charset "UTF-8";:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}.scale--s{--calcite-slider-handle-size: var(--calcite-size-4xs);--calcite-slider-handle-extension-height: .4rem;--calcite-slider-container-font-size: var(--calcite-font-size-relative-xs)}.scale--s .handle__label,.scale--s .tick__label{line-height:.75rem}.scale--m{--calcite-slider-handle-size: var(--calcite-size-2xs);--calcite-slider-handle-extension-height: .5rem;--calcite-slider-container-font-size: var(--calcite-font-size-relative-sm)}.scale--m .handle__label,.scale--m .tick__label{line-height:1rem}.scale--l{--calcite-slider-handle-size: 1rem;--calcite-slider-handle-extension-height: .65rem;--calcite-slider-container-font-size: var(--calcite-font-size-relative-base)}.scale--l .handle__label,.scale--l .tick__label{line-height:1rem}.handle__label,.tick__label{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-slider-text-color, var(--calcite-color-text-2));font-size:var(--calcite-slider-container-font-size)}:host{display:block;inline-size:100%;min-inline-size:0}:host .validation-container{padding-block-start:0!important}.container{position:relative;display:block;overflow-wrap:normal;word-break:normal;padding-inline:calc(var(--calcite-slider-handle-size) * .5);padding-block:calc(var(--calcite-slider-handle-size) * .5);margin-block:calc(var(--calcite-slider-handle-size) * .5);margin-inline:0;--calcite-slider-full-handle-height: calc( var(--calcite-slider-handle-size) + var(--calcite-slider-handle-extension-height) );touch-action:none;-webkit-user-select:none;user-select:none}:host([disabled]) .track__range,:host([disabled]) .tick--active{background-color:var(--calcite-color-text-3)}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.scale--s .thumb:not(.thumb--precise){--calcite-slider-thumb-y-offset: -.375rem}.scale--m .thumb:not(.thumb--precise){--calcite-slider-thumb-y-offset: -.5rem}.scale--l .thumb:not(.thumb--precise){--calcite-slider-thumb-y-offset: -.55rem}:host([precise]:not([has-histogram])) .container .thumb--value{--calcite-slider-thumb-y-offset: calc(var(--calcite-slider-full-handle-height) * -1)}.thumb-container{position:relative;max-inline-size:100%}.thumb{--calcite-slider-thumb-x-offset: calc(var(--calcite-slider-handle-size) * .5);outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md);font-family:inherit;position:absolute;margin:var(--calcite-space-none);display:flex;cursor:pointer;flex-direction:column;align-items:center;border-style:none;background-color:var(--calcite-color-transparent);padding:var(--calcite-space-none);transform:translate(var(--calcite-slider-thumb-x-offset),var(--calcite-slider-thumb-y-offset))}.thumb .handle__label{white-space:nowrap}.thumb .handle__label.hyphen:after{content:"—";display:inline-block;inline-size:1em;text-align:center}.thumb .handle__label.hyphen--wrap{display:flex}.thumb .handle__label.hyphen--wrap:dir(rtl){flex-direction:row-reverse}.thumb .handle{outline-color:var(--calcite-color-transparent);box-sizing:border-box;border-radius:var(--calcite-corner-radius-pill);background-color:var(--calcite-slider-handle-fill-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));block-size:var(--calcite-slider-handle-size);inline-size:var(--calcite-slider-handle-size);box-shadow:0 0 0 2px var(--calcite-color-text-3) inset;transition:border var(--calcite-internal-animation-timing-medium) ease,background-color var(--calcite-internal-animation-timing-medium) ease,box-shadow var(--calcite-animation-timing) ease}.thumb .handle-extension{inline-size:.125rem;block-size:var(--calcite-slider-handle-extension-height);background-color:var(--calcite-slider-handle-extension-color, var(--calcite-color-text-3))}.thumb:hover .handle{box-shadow:0 0 0 3px var(--calcite-color-brand) inset}.thumb:hover .handle-extension{background-color:var(--calcite-slider-accent-color, var(--calcite-color-brand))}.thumb:focus .handle{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.thumb:focus .handle-extension{background-color:var(--calcite-slider-accent-color, var(--calcite-color-brand))}.thumb.thumb--minValue{transform:translate(calc(var(--calcite-slider-thumb-x-offset) * -1),var(--calcite-slider-thumb-y-offset))}.thumb.thumb--precise{--calcite-slider-thumb-y-offset: -.125rem}:host([label-handles]) .thumb{--calcite-slider-thumb-x-offset: 50%}:host([label-handles]):host(:not([has-histogram])) .scale--s .thumb:not(.thumb--precise){--calcite-slider-thumb-y-offset: -1.4375rem}:host([label-handles]):host(:not([has-histogram])) .scale--m .thumb:not(.thumb--precise){--calcite-slider-thumb-y-offset: -1.875rem}:host([label-handles]):host(:not([has-histogram])) .scale--l .thumb:not(.thumb--precise){--calcite-slider-thumb-y-offset: -2rem}:host([has-histogram][label-handles]) .handle__label,:host([label-handles]:not([has-histogram])) .thumb--minValue.thumb--precise .handle__label{margin-block-start:.5em}:host(:not([has-histogram]):not([precise])) .handle__label,:host([label-handles]:not([has-histogram])) .thumb--value .handle__label{margin-block-end:.5em}:host([label-handles][precise]):host(:not([has-histogram])) .scale--s .thumb--value{--calcite-slider-thumb-y-offset: -2.075rem}:host([label-handles][precise]):host(:not([has-histogram])) .scale--m .thumb--value{--calcite-slider-thumb-y-offset: -2.75rem}:host([label-handles][precise]):host(:not([has-histogram])) .scale--l .thumb--value{--calcite-slider-thumb-y-offset: -3.0625rem}.thumb:focus .handle,.thumb--active .handle{background-color:var(--calcite-slider-accent-color, var(--calcite-color-brand));box-shadow:0 0 8px #00000029}.thumb:hover.thumb--precise:after,.thumb:focus.thumb--precise:after,.thumb--active.thumb--precise:after{background-color:var(--calcite-slider-accent-color, var(--calcite-color-brand))}.track{position:relative;block-size:.125rem;background-color:var(--calcite-slider-track-color, var(--calcite-color-border-2));transition:all var(--calcite-internal-animation-timing-medium) ease-in;border-radius:var(--calcite-corner-radius)}.track__range{position:absolute;inset-block-start:var(--calcite-space-none);block-size:.125rem;background-color:var(--calcite-slider-track-fill-color, var(--calcite-color-brand));border-radius:var(--calcite-corner-radius)}.container--range .track__range:hover{cursor:ew-resize}.container--range .track__range:after{position:absolute;inline-size:100%;content:"";inset-block-start:calc(var(--calcite-slider-full-handle-height) * .5 * -1);block-size:calc(var(--calcite-slider-handle-size) + var(--calcite-slider-handle-extension-height))}@media(forced-colors:active){.thumb{outline-width:0;outline-offset:0}.handle{outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md)}.thumb:focus .handle,.thumb .handle-extension,.thumb:hover .handle-extension,.thumb:focus .handle-extension,.thumb:active .handle-extension{background-color:canvasText}.track{background-color:canvasText}.track__range{background-color:highlight}}.tick{position:absolute;block-size:var(--calcite-space-2xs);inline-size:.125rem;border-width:var(--calcite-border-width-sm);border-style:solid;background-color:var(--calcite-slider-tick-color, var(--calcite-color-border-input));border-color:var(--calcite-slider-tick-border-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));inset-block-start:-2px;pointer-events:none;margin-inline-start:calc(var(--calcite-space-2xs) * -.5)}.tick--end-aligned{margin-inline-start:var(--calcite-space-none);margin-inline-end:calc(var(--calcite-space-2xs) * -.5)}.tick--active{background-color:var(--calcite-slider-tick-selected-color, var(--calcite-color-brand))}.tick__label{pointer-events:none;margin-block-start:var(--calcite-space-md-plus);display:flex;justify-content:center;visibility:hidden}.tick__label--visible{visibility:visible}.tick__label--covered{opacity:0}.tick__label--min{transition:opacity var(--calcite-animation-timing)}.tick__label--min,.tick__label--max{position:absolute;inset-block-start:calc(var(--calcite-space-px) * -1);inline-size:max-content}.tick__label--left{transform:translate(-.25ch);left:0}.tick__label--right{transform:translate(.25ch);right:0}.tick__label--max{transition:opacity var(--calcite-internal-animation-timing-fast)}:host([has-histogram][label-handles]) .tick__label--min,:host([has-histogram][label-handles]) .tick__label--max,:host([has-histogram][precise]) .tick__label--min,:host([has-histogram][precise]) .tick__label--max{color:var(--calcite-color-text-3);font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal))}.graph{color:var(--calcite-slider-graph-color, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)));block-size:48px}:host([label-ticks][ticks]) .container{padding-block-end:calc(var(--calcite-space-md-plus) + var(--calcite-slider-container-font-size))}:host([has-histogram]):host([precise][label-handles]) .container{padding-block-end:calc(var(--calcite-slider-full-handle-height) + 1em)}:host([has-histogram]):host([label-handles]:not([precise])) .container{padding-block-end:calc(var(--calcite-slider-handle-size) * .5 + 1em)}:host([has-histogram]):host([precise]:not([label-handles])) .container{padding-block-end:var(--calcite-slider-full-handle-height)}:host(:not([has-histogram])):host([precise]:not([label-handles])) .container{padding-block-start:var(--calcite-slider-full-handle-height)}:host(:not([has-histogram])):host([precise]:not([label-handles])) .container--range{padding-block-end:var(--calcite-slider-full-handle-height)}:host(:not([has-histogram])):host([label-handles]:not([precise])) .container{padding-block-start:calc(var(--calcite-slider-full-handle-height) + 4px)}:host(:not([has-histogram])):host([label-handles][precise]) .container{padding-block-start:calc(var(--calcite-slider-full-handle-height) + var(--calcite-slider-container-font-size) + 4px)}:host(:not([has-histogram])):host([label-handles][precise]) .container--range{padding-block-end:calc(var(--calcite-slider-full-handle-height) + var(--calcite-slider-container-font-size) + 4px)}.internal-label-alignment--center{align-items:center}.internal-label-alignment--end{align-items:end}.internal-label--container{display:flex;justify-content:space-between;color:var(--calcite-color-text-1)}.internal-label-required--indicator{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-color-status-danger);padding-inline:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.internal-label-required--indicator:hover{cursor:help}.internal-label--text{line-height:1}:host([scale=s]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label--text{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale]))) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label--text{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label--text{font-size:var(--calcite-font-size-relative-md)}.validation-container{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch}:host(:is([scale=m],:not([scale]))) .validation-container,:host([scale=l]) .validation-container{padding-block-start:.5rem}:host([scale=s]) .validation-container{padding-block-start:.25rem}:host([hidden]){display:none}[hidden]{display:none}`;
function _(b, e) {
  return e.left < b.left ? b.left - e.left : e.right > b.right ? b.right - e.right : 0;
}
function he(b, e, t, s) {
  let i = _(b, e), l = t ? _(b, t) : 0;
  if (!t || s === void 0)
    return { left: i, right: l, hyphenate: !1 };
  const n = Math.max(e.right + i + s - (t.left + l), 0);
  if (n === 0)
    return { left: i, right: l, hyphenate: !1 };
  const a = s / 2;
  if (i === 0 && l === 0) {
    i = a - n / 2, l = n / 2;
    const r = _(b, {
      left: e.left + i - a,
      right: e.right + i - a
    }), c = _(b, {
      left: t.left + l,
      right: t.right + l
    });
    i += r + c, l += r + c;
  } else i > 0 || l > 0 ? (i += a, l += n) : i = -(Math.abs(i) + n - a);
  return { left: i, right: l, hyphenate: !0 };
}
function de(b, e = !1) {
  const t = b.find((a) => a.edge === "min"), s = b.find((a) => a.edge === "max"), i = [];
  t && i.push(t), s && (!t || !R(t, s) || e) && i.push(s);
  const l = b.filter((a) => !a.edge && !i.some((r) => R(a, r))).sort((a, r) => a.right - r.right || a.value - r.value), n = [];
  for (const a of l) {
    const r = n.at(-1);
    (!r || !R(r, a)) && n.push(a);
  }
  if (n.length === l.length)
    return new Set([...i, ...n].map((a) => a.value));
  n.push(...i), n.sort((a, r) => a.value - r.value);
  for (let a = 0; a < n.length; a++) {
    const r = n[a];
    if (r.edge)
      continue;
    const c = n[a - 1], h = n[a + 1], m = c?.position ?? 0, g = h?.position ?? 1, f = (d) => (d.position - m) ** 2 + (g - d.position) ** 2;
    let x = r;
    for (const d of l) {
      if (d.position <= m || d.position >= g || c && R(c, d) || h && R(h, d))
        continue;
      const v = f(d), u = f(x);
      (v < u || v === u && d.value < x.value) && (x = d);
    }
    n[a] = x;
  }
  return new Set(n.map((a) => a.value));
}
function p(b) {
  return Array.isArray(b);
}
const E = 0, ue = "‎";
class me extends U {
  constructor() {
    super(), this.direction = G(), this.dragEnd = (e) => {
      this.disabled || (this.removeDragListeners(), this.focusActiveHandle(e.clientX), this.dragProp && !A(this.lastDragPropValue, this.getDragPropValue(this.dragProp)) && this.emitChange(), this.dragProp = void 0, this.lastDragPropValue = void 0, this.minValueDragRange = void 0, this.maxValueDragRange = void 0, this.minMaxValueRange = void 0);
    }, this.dragUpdate = (e) => {
      if (!(this.disabled || !this.trackRef.value) && (e.preventDefault(), this.dragProp)) {
        const t = this.mapToRange(e.clientX || e.pageX);
        if (p(this.value) && this.dragProp === "minMaxValue")
          if (this.minValueDragRange && this.maxValueDragRange && this.minMaxValueRange) {
            const s = t - this.minValueDragRange, i = t + this.maxValueDragRange;
            i <= this.max && s >= this.min && i - s === this.minMaxValueRange && this.setValue({
              minValue: this.clamp(s, "minValue"),
              maxValue: this.clamp(i, "maxValue")
            });
          } else
            this.minValueDragRange = t - this.minValue, this.maxValueDragRange = this.maxValue - t, this.minMaxValueRange = this.maxValue - this.minValue;
        else if (p(this.value) && this.previousEmittedValue !== void 0 && p(this.previousEmittedValue) && this.dragProp === "maxValue") {
          const [s, i] = this.previousEmittedValue;
          s === i && t < s ? (this.dragProp = "minValue", this.minHandleRef.value.focus()) : this.setValue({
            [this.dragProp]: this.clamp(t, this.dragProp)
          });
        } else
          this.setValue({
            [this.dragProp]: this.clamp(t, this.dragProp)
          });
      }
    }, this.formatValue = (e) => {
      H.numberFormatOptions = {
        locale: this.messages._lang,
        numberingSystem: this.numberingSystem,
        useGrouping: this.groupSeparator
      };
      const t = H.localize(e.toString(), !0);
      return this.direction === "rtl" && t.startsWith(H.minusSign) ? `${ue}${t}` : t;
    }, this.formSupport = le({
      inputType: "range"
    })(this), this.guid = P.host(K()), this.maxHandleRef = y(), this.maxValueLabelRef = y(), this.maxTickLabelRef = y(), this.messages = ie({ blocking: !0 }), this.minHandleRef = y(), this.minValueLabelRef = y(), this.minTickLabelRef = y(), this.pointerUpDragEnd = (e) => {
      this.disabled || !$(e) || this.dragEnd(e);
    }, this.coveredTickLabels = /* @__PURE__ */ new Set(), this.tickLabelRefs = /* @__PURE__ */ new Map(), this.tickLabelText = /* @__PURE__ */ new Map(), this.invalidateTickLabelLayout = () => {
      this.tickLabelLayout = void 0, this.scheduleTickLabelLayout();
    }, this.tickLabelResizeObserver = ne("resize", this.invalidateTickLabelLayout), this.trackRef = y(), this.focusSetter = ae()(this).setFocus, this.interactiveContainer = se(this), this._value = E, this.activeProp = "value", this.tickValues = [], this.disabled = !1, this.fillPlacement = "start", this.groupSeparator = !1, this.hasHistogram = !1, this.labelHandles = !1, this.labelTicks = !1, this.max = 100, this.min = 0, this.mirrored = !1, this.precise = !1, this.required = !1, this.scale = "m", this.snap = !1, this.status = "idle", this.step = 1, this.calciteSliderChange = D({ cancelable: !1 }), this.calciteSliderInput = D({ cancelable: !1 }), Z(this), this.listen("pointerdown", this.pointerDownHandler), this.listen("keydown", this.handleKeyDown), this.listen("touchstart", this.handleTouchStart);
  }
  static {
    this.properties = { activeProp: 16, maxValueDragRange: 16, minMaxValueRange: 16, minValueDragRange: 16, tickValues: 16, disabled: 135, fillPlacement: 131, form: 3, groupSeparator: 135, hasHistogram: 135, histogram: 0, histogramStops: 0, label: 1, labelFormatter: 0, labelHandles: 135, labelTicks: 135, max: 139, maxLabel: 1, maxValue: 9, min: 139, minLabel: 1, labelText: 1, messageOverrides: 0, minValue: 9, mirrored: 135, name: 3, numberingSystem: 1, pageStep: 11, precise: 135, required: 135, scale: 131, snap: 135, status: 131, step: 139, ticks: 11, validationIcon: [3, { converter: q }], validationMessage: 1, validity: 32, value: 139 };
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.shadowRootOptions = {
      mode: "open",
      delegatesFocus: !0
    };
  }
  static {
    this.styles = oe;
  }
  get value() {
    return this._value;
  }
  set value(e) {
    if (Array.isArray(e)) {
      this._value = e;
      return;
    }
    if (
      /* intentional loose null check */
      e != null
    ) {
      this._value = Number(e);
      return;
    }
    this._value = Array.isArray(this._value) ? [this.minValue, this.maxValue] : E;
  }
  async setFocus(e) {
    return this.focusSetter(() => this.minHandleRef.value || this.maxHandleRef.value, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.setMinMaxFromValue(), this.setValueFromMinMax(), this.previousEmittedValue = this.value, this.tickLabelResizeObserver?.observe(this.el);
  }
  load() {
    this.setInitialValue();
  }
  willUpdate(e) {
    e.has("histogram") && (this.hasHistogram = !!this.histogram), (e.has("ticks") || e.has("min") || e.has("max")) && (this.tickValues = this.generateTickValues(), this.tickLabelRefs.clear()), (e.has("ticks") || e.has("min") || e.has("max") || e.has("scale") || e.has("mirrored") || e.has("hasHistogram") || e.has("labelTicks") || e.has("labelHandles") || e.has("precise") || e.has("groupSeparator") || e.has("numberingSystem") || e.has("value") && Array.isArray(e.get("value")) !== p(this.value)) && (this.tickLabelText.clear(), this.invalidateTickLabelLayout()), e.has("value") && (this.hasUpdated || this.value !== 0) && this.setMinMaxFromValue(), (e.has("minValue") || e.has("maxValue")) && this.setValueFromMinMax();
  }
  updated() {
    this.isConnected && (this.labelHandles && this.positionHandleLabels(), this.hideCoveredBoundingTickLabels(), this.tickLabelLayout && this.tickLabelLayout.direction !== this.direction && this.invalidateTickLabelLayout(), this.tickLabelLayout?.visibleValues || this.scheduleTickLabelLayout());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeDragListeners(), this.tickLabelResizeObserver?.disconnect(), this.tickLabelLayoutFrame !== void 0 && (cancelAnimationFrame(this.tickLabelLayoutFrame), this.tickLabelLayoutFrame = void 0), this.tickLabelLayout = void 0;
  }
  setInitialValue() {
    p(this.value) || (this.value = this.snap ? this.getClosestStep(this.value) : this.clamp(this.value));
  }
  handleKeyDown(e) {
    const t = this.shouldMirror(), { activeProp: s, max: i, min: l, pageStep: n, step: a } = this, r = this[s], { key: c } = e;
    if (Q(c)) {
      e.preventDefault();
      return;
    }
    let h = NaN;
    if (c === "ArrowUp" || c === "ArrowRight" ? h = r + a * (t && c === "ArrowRight" ? -1 : 1) : c === "ArrowDown" || c === "ArrowLeft" ? h = r - a * (t && c === "ArrowLeft" ? -1 : 1) : c === "PageUp" ? n && (h = r + n) : c === "PageDown" ? n && (h = r - n) : c === "Home" ? h = l : c === "End" && (h = i), isNaN(h))
      return;
    e.preventDefault();
    const m = Number(h.toFixed(F(a)));
    this.setValue({
      [s]: this.clamp(m, s)
    });
  }
  pointerDownHandler(e) {
    if (this.disabled || !$(e))
      return;
    const t = e.clientX || e.pageX, s = this.mapToRange(t);
    let i = "value";
    p(this.value) && (s >= this.minValue && s <= this.maxValue && this.lastDragProp === "minMaxValue" ? i = "minMaxValue" : i = Math.abs(this.maxValue - s) < Math.abs(this.minValue - s) || s >= this.maxValue ? "maxValue" : "minValue"), this.lastDragPropValue = this.getDragPropValue(i), this.dragStart(i);
    const l = e.composedPath();
    [this.minHandleRef.value, this.maxHandleRef.value].some((a) => a && l.includes(a)) || this.setValue({ [i]: this.clamp(s, i) }), this.focusActiveHandle(t);
  }
  handleTouchStart(e) {
    e.preventDefault();
  }
  buildThumbType(e) {
    const t = [e];
    return this.labelHandles && t.push("labeled"), this.precise && t.push("precise"), this.hasHistogram && t.push("histogram"), t.join("-");
  }
  setValueFromMinMax() {
    const { minValue: e, maxValue: t } = this;
    typeof e == "number" && typeof t == "number" && (this.value = [e, t]);
  }
  setMinMaxFromValue() {
    const { value: e } = this;
    p(e) && (this.minValue = e[0], this.maxValue = e[1]);
  }
  onLabelClick() {
    this.setFocus();
  }
  shouldMirror() {
    return this.mirrored && !this.hasHistogram;
  }
  shouldUseMinValue() {
    return p(this.value) ? this.hasHistogram && this.maxValue === 0 || !this.hasHistogram && this.minValue === 0 : !1;
  }
  getTickDensity() {
    const e = (this.max - this.min) / this.ticks / ce;
    return e < 1 ? 1 : e;
  }
  generateTickValues() {
    const e = this.ticks ?? 0;
    if (e <= 0)
      return [];
    const t = [this.min], s = this.getTickDensity(), i = e * s;
    let l = this.min;
    for (; l < this.max; )
      l += i, t.push(Math.min(l, this.max));
    return t.includes(this.max) || t.push(this.max), t;
  }
  onThumbBlur() {
    this.activeProp = void 0;
  }
  onThumbFocus(e) {
    const t = e.currentTarget;
    this.activeProp = t.getAttribute("data-value-prop");
  }
  onThumbPointerDown(e) {
    const t = e.currentTarget;
    this.pointerDownDragStart(e, t.getAttribute("data-value-prop"));
  }
  onTrackPointerDown(e) {
    this.pointerDownDragStart(e, "minMaxValue");
  }
  pointerDownDragStart(e, t) {
    $(e) && this.dragStart(t);
  }
  dragStart(e) {
    this.dragProp = e, this.lastDragProp = this.dragProp, this.activeProp = e, window.addEventListener("pointermove", this.dragUpdate), window.addEventListener("pointerup", this.pointerUpDragEnd), window.addEventListener("pointercancel", this.dragEnd);
  }
  getDragPropValue(e) {
    return e === "minMaxValue" ? this.value : this[e];
  }
  focusActiveHandle(e) {
    this.dragProp === "minValue" ? this.minHandleRef.value.focus() : this.dragProp === "maxValue" || this.dragProp === "value" ? this.maxHandleRef.value.focus() : this.dragProp === "minMaxValue" && this.getClosestHandle(e).focus();
  }
  emitChange() {
    this.calciteSliderChange.emit(), this.previousEmittedValue = this.value;
  }
  removeDragListeners() {
    window.removeEventListener("pointermove", this.dragUpdate), window.removeEventListener("pointerup", this.pointerUpDragEnd), window.removeEventListener("pointercancel", this.dragEnd);
  }
  setValue(e) {
    let t = !1;
    if (Object.keys(e).forEach((i) => {
      const l = e[i];
      l !== void 0 && (t || (t = this[i] !== l), this[i] = l);
    }), !t)
      return;
    (e.minValue || e.maxValue) && this.setValueFromMinMax();
    const s = this.dragProp;
    this.calciteSliderInput.emit(), s || this.emitChange();
  }
  clamp(e, t) {
    return e = te(e, this.min, this.max), t === "maxValue" && (e = Math.max(e, this.minValue)), t === "minValue" && (e = Math.min(e, this.maxValue)), e;
  }
  mapToRange(e) {
    const t = this.max - this.min, { left: s, width: i } = this.trackRef.value.getBoundingClientRect() || {
      left: 0,
      width: 0
    }, l = (e - s) / i, n = this.shouldMirror(), a = this.clamp(this.min + t * (n ? 1 - l : l)), r = Number(a.toFixed(F(this.step)));
    return this.snap && this.step ? this.getClosestStep(r) : r;
  }
  getClosestStep(e) {
    const { max: t, min: s, step: i } = this, l = new ee(`${Math.floor((e - s) / i)}`).multiply(`${i}`).add(`${s}`).toString();
    let n = this.clamp(Number(l));
    return n > t && (n -= i), n;
  }
  getClosestHandle(e) {
    const t = this.minHandleRef.value, s = this.maxHandleRef.value;
    return this.getDistanceX(s, e) > this.getDistanceX(t, e) ? t : s;
  }
  getDistanceX(e, t) {
    return Math.abs(e.getBoundingClientRect().left - t);
  }
  getFontSizeForElement(e) {
    return Number(window.getComputedStyle(e).getPropertyValue("font-size").match(/\d+/)[0]);
  }
  getUnitInterval(e) {
    e = this.clamp(e);
    const t = this.max - this.min;
    return (e - this.min) / t;
  }
  positionHandleLabels() {
    const e = p(this.value), t = e && this.shouldMirror(), s = (e && !t ? this.minValueLabelRef : this.maxValueLabelRef).value, i = (e && !t ? this.minHandleRef : this.maxHandleRef).value, l = e ? (t ? this.minValueLabelRef : this.maxValueLabelRef).value : void 0, n = e ? (t ? this.minHandleRef : this.maxHandleRef).value : void 0, a = this.el.getBoundingClientRect(), r = document.createRange(), c = (x, d) => {
      r.selectNodeContents(x);
      const { width: v } = r.getBoundingClientRect(), u = d.getBoundingClientRect(), L = (u.left + u.right) / 2;
      return { left: L - v / 2, right: L + v / 2 };
    }, h = c(s, i), m = l ? c(l, n) : void 0, g = e && !(this.precise && !this.hasHistogram), f = he(a, h, m, g ? this.getFontSizeForElement(s) : void 0);
    s.style.transform = `translateX(${f.left}px)`, l && (l.style.transform = `translateX(${f.right}px)`), g && (s.classList.toggle(o.hyphen, f.hyphenate), s.classList.toggle(o.hyphenWrap, f.hyphenate));
  }
  hideCoveredBoundingTickLabels() {
    const e = p(this.value), t = this.hasHistogram ? this.precise || this.labelHandles : e && this.precise, s = this.minHandleRef.value, i = this.maxHandleRef.value, l = this.minTickLabelRef.value, n = this.maxTickLabelRef.value, a = /* @__PURE__ */ new Set();
    t && i && l && n && ((s && this.isMinTickLabelObscured(l, s) || this.isMinTickLabelObscured(l, i)) && a.add(this.min), (s && this.isMaxTickLabelObscured(n, s) || (!s || this.hasHistogram) && this.isMaxTickLabelObscured(n, i)) && a.add(this.max)), l && n && (l.classList.toggle(o.tickLabelCovered, a.has(this.min)), n.classList.toggle(o.tickLabelCovered, a.has(this.max))), A(this.coveredTickLabels, a) || (this.coveredTickLabels = a, this.tickLabelLayout && (this.tickLabelLayout.visibleValues = void 0));
  }
  scheduleTickLabelLayout() {
    !this.isConnected || !this.labelTicks || !this.ticks || this.tickLabelLayoutFrame !== void 0 || (this.tickLabelLayoutFrame = requestAnimationFrame(() => {
      this.tickLabelLayoutFrame = void 0, this.updateTickLabelVisibility();
    }));
  }
  updateTickLabelVisibility() {
    const e = this.trackRef.value;
    if (!this.isConnected || !this.labelTicks || !this.ticks || !e)
      return;
    if (!this.tickLabelLayout) {
      const i = e.getBoundingClientRect();
      if (!i.width)
        return;
      const l = document.createRange(), n = [], a = this.shouldMirror();
      for (const [r, c] of this.tickLabelRefs) {
        const h = c.value;
        if (!h)
          continue;
        if (!h.textContent?.trim()) {
          n.push({ element: h });
          continue;
        }
        l.selectNodeContents(h);
        const m = l.getBoundingClientRect();
        n.push({
          element: h,
          measurement: {
            value: r,
            position: this.max === this.min ? 0 : (r - this.min) / (this.max - this.min),
            left: a ? i.right - m.right : m.left - i.left,
            right: a ? i.right - m.left : m.right - i.left,
            edge: r === this.min ? "min" : r === this.max ? "max" : void 0
          }
        });
      }
      this.tickLabelLayout = { direction: this.direction, labels: n };
    }
    if (this.hideCoveredBoundingTickLabels(), this.tickLabelLayout.visibleValues)
      return;
    const { labels: t } = this.tickLabelLayout, s = de(t.flatMap(({ measurement: i }) => i && !this.coveredTickLabels.has(i.value) ? [i] : []));
    for (const { element: i, measurement: l } of t) {
      const n = !!l && s.has(l.value);
      i.classList.contains(o.tickLabelVisible) !== n && i.classList.toggle(o.tickLabelVisible, n);
    }
    this.tickLabelLayout.visibleValues = s;
  }
  isMinTickLabelObscured(e, t) {
    const s = e.getBoundingClientRect(), i = t.getBoundingClientRect();
    return S(s, i);
  }
  isMaxTickLabelObscured(e, t) {
    const s = e.getBoundingClientRect(), i = t.getBoundingClientRect();
    return S(s, i);
  }
  internalLabelFormatter(e, t) {
    const s = this.labelFormatter;
    if (!s)
      return this.formatValue(e);
    const i = s(e, t, this.formatValue);
    return i ?? this.formatValue(e);
  }
  render() {
    const e = this.el.id || this.guid, t = p(this.value) ? this.maxValue : this.value, s = this.minValue || this.min, i = this.shouldUseMinValue(), l = this.getUnitInterval(i ? this.minValue : s) * 100, n = this.getUnitInterval(t) * 100, a = this.shouldMirror(), r = p(this.value), c = Y(this), h = r && !!c, m = this.buildThumbType("max"), g = this.renderThumb({
      type: m,
      thumbPlacement: m.includes("histogram") ? "below" : "above",
      labelFallback: c,
      maxInterval: n,
      minInterval: l,
      mirror: a
    }), f = this.buildThumbType("min"), x = r ? this.renderThumb({
      type: f,
      thumbPlacement: f.includes("histogram") || f.includes("precise") ? "below" : "above",
      labelFallback: c,
      maxInterval: n,
      minInterval: l,
      mirror: a
    }) : null, d = r ? "start" : this.fillPlacement, v = d === "none" ? {
      left: "unset",
      right: "unset"
    } : d === "end" ? {
      left: `${a ? l : n}%`,
      right: `${a ? n : l}%`
    } : (
      /* default */
      {
        left: `${a ? 100 - n : l}%`,
        right: `${a ? l : 100 - n}%`
      }
    );
    return N(this.el, "id", e), this.interactiveContainer({ disabled: this.disabled, children: V`${this.labelText && W({ labelText: this.labelText, onClick: this.onLabelClick, required: this.required, tooltipText: this.messages.required }) || ""}<div aria-errormessage=${P.validationMessage} .ariaInvalid=${this.status === "invalid"} .ariaLabel=${c} .ariaRequired=${this.required} class=${k({
      [o.container]: !0,
      [o.containerRange]: r,
      [o.scale(this.scale)]: !0
    })} .role=${h ? "group" : void 0}>${this.renderGraph()}<div class=${k(o.track)} ${T(this.trackRef)}><div class=${k(o.trackRange)} @pointerdown=${this.onTrackPointerDown} style=${M(v)}></div><div class=${k(o.ticks)}>${this.tickValues.map((u) => {
      const L = `${this.getUnitInterval(u) * 100}%`, z = u === this.min || u === this.max;
      let w = !1;
      if (d === "start" || d === "end")
        if (i)
          w = u >= this.minValue && u <= this.maxValue;
        else {
          const B = d === "start" ? s : t, O = d === "start" ? t : this.max;
          w = u >= B && u <= O;
        }
      return V`<span class=${k({
        [o.tick]: !0,
        [o.tickActive]: w,
        [o.tickEndAligned]: a !== (this.direction === "rtl")
      })} style=${M({
        left: a ? "" : L,
        right: a ? L : ""
      })}>${!z && this.renderTickLabel(u) || ""}</span>${z && this.renderTickLabel(u) || ""}`;
    })}</div></div><div class=${k(o.thumbContainer)}>${x}${g}</div></div>${this.validationMessage && this.status === "invalid" ? J({ icon: this.validationIcon, id: P.validationMessage, message: this.validationMessage, scale: this.scale, status: this.status }) : null}` });
  }
  renderThumb({ type: e, mirror: t, thumbPlacement: s, minInterval: i, maxInterval: l, labelFallback: n }) {
    const a = e.includes("labeled"), r = e.includes("precise"), c = e.includes("min"), h = p(this.value), m = c ? this.minValue : h ? this.maxValue : this.value, g = c ? "minValue" : h ? "maxValue" : "value", f = c ? this.minLabel || n : h ? this.maxLabel || n : this.minLabel || n, x = c ? this.minValue : m, d = g === "minValue" ? this.internalLabelFormatter(this.minValue, "min") : g === "maxValue" ? this.internalLabelFormatter(this.maxValue, "max") : this.internalLabelFormatter(m, "value"), v = c ? { left: `${t ? 100 - i : i}%` } : { right: `${t ? l : 100 - l}%` }, u = `${o.handleLabel} ${c ? o.handleLabelMinValue : o.handleLabelValue}`, L = [
      a && V`<span aria-hidden=true class=${k(u)} ${T(c ? this.minValueLabelRef : this.maxValueLabelRef)}>${d}</span>` || "",
      V`<div class=${k(o.handle)}></div>`,
      r && V`<div class=${k(o.handleExtension)}></div>` || ""
    ];
    return s === "below" && L.reverse(), j(e, V`<div .ariaLabel=${f} aria-orientation=horizontal .ariaValueMax=${this.max} .ariaValueMin=${this.min} .ariaValueNow=${x} class=${k({
      [o.thumb]: !0,
      [o.thumbValue]: !c,
      [o.thumbActive]: this.lastDragProp !== "minMaxValue" && this.dragProp === g,
      [o.thumbPrecise]: r,
      [o.thumbMinValue]: c
    })} data-value-prop=${g ?? C} @blur=${this.onThumbBlur} @focus=${this.onThumbFocus} @pointerdown=${this.onThumbPointerDown} role=slider style=${M(v)} tabindex=0 ${T(c ? this.minHandleRef : this.maxHandleRef)}>${L}</div>`);
  }
  renderGraph() {
    return this.histogram ? V`<calcite-graph class=${k(o.graph)} .colorStops=${this.histogramStops} .data=${this.histogram} .highlightMax=${p(this.value) ? this.maxValue : this.value} .highlightMin=${p(this.value) ? this.minValue : this.min} .max=${this.max} .min=${this.min}></calcite-graph>` : null;
  }
  renderTickLabel(e) {
    const { hasHistogram: t, labelHandles: s, labelTicks: i, max: l, min: n, precise: a, value: r } = this, c = p(r), h = e === n, m = e === l, g = h || m, f = h !== this.shouldMirror();
    if (!(i && (!t && (g || !a || !c) || t && (g || !a && !s))))
      return null;
    const d = {
      [o.tickLabel]: !0,
      [o.tickMin]: h,
      [o.tickMax]: m,
      [o.tickLabelCovered]: this.coveredTickLabels.has(e),
      [o.tickLabelLeft]: g && f,
      [o.tickLabelRight]: g && !f
    }, v = this.internalLabelFormatter(e, "tick");
    this.tickLabelText.get(e) !== v && (this.tickLabelText.set(e, v), this.tickLabelLayout = void 0);
    let u = this.tickLabelRefs.get(e);
    return u || (u = h ? this.minTickLabelRef : m ? this.maxTickLabelRef : y(), this.tickLabelRefs.set(e, u)), V`<span class=${k(d)} data-tick=${e ?? C} ${T(u)}>${v}</span>`;
  }
}
X("calcite-slider", me);
export {
  me as Slider
};
