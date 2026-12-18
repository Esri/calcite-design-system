/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as y, L as p, c as m, o as x, s as S, b as u, d as R } from "./index.js";
import { i as E } from "./isEqual.js";
import { d as l, a as h, n as c, p as d, g as D, b as o, s as A, c as v, i as g, h as b } from "./date.js";
import { n as C, g as z, b as k } from "./locale.js";
import { u as M } from "./useT9n.js";
import { u as $ } from "./useFocusable.js";
import { g as f, a as P, b as w, c as F } from "./utils4.js";
const U = 2, L = { dateStyle: "full" }, O = {
  container: "container"
}, I = y`:host{box-sizing:border-box;background-color:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1));color:var(--calcite-color-text-2);font-size:var(--calcite-font-size-relative-base)}:host *{box-sizing:border-box}:host{vertical-align:top;display:inline-block;overflow:visible;inline-size:100%;border-style:solid;border-width:var(--calcite-border-width-sm);border-color:var(--calcite-date-picker-border-color, var(--calcite-color-border-3));border-radius:var(--calcite-date-picker-corner-radius, var(--calcite-corner-radius))}:host([scale=s]){inline-size:236px;min-inline-size:216px;max-inline-size:380px}:host([scale=s][range]:is([layout=horizontal],:not([layout])):is([calendars="2"],:not([calendars]))){inline-size:480px;min-inline-size:432px;max-inline-size:772px}:host(:is([scale=m],:not([scale]))){inline-size:298px;min-inline-size:272px;max-inline-size:480px}:host(:is([scale=m],:not([scale])):is([layout=horizontal],:not([layout]))[range]:is([calendars="2"],:not([calendars]))){inline-size:608px;min-inline-size:544px;max-inline-size:972px}:host([scale=l]){inline-size:334px;min-inline-size:320px;max-inline-size:600px}:host([scale=l]:is([layout=horizontal],:not([layout]))[range]:is([calendars="2"],:not([calendars]))){inline-size:684px;min-inline-size:640px;max-inline-size:1212px}.container{outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md)}:host([hidden]){display:none}[hidden]{display:none}`;
class T extends p {
  constructor() {
    super(), this.rangeValueChangedByUser = !1, this.messages = M({ blocking: !0 }), this.focusSetter = $()(this).setFocus, this.calendars = 2, this.layout = "horizontal", this.monthStyle = "wide", this.proximitySelectionDisabled = !1, this.range = !1, this.scale = "m", this.calciteDatePickerChange = m({ cancelable: !1 }), this.calciteDatePickerRangeChange = m({ cancelable: !1 }), this.listen("keydown", this.keyDownHandler);
  }
  static {
    this.properties = { activeEndDate: 16, activeStartDate: 16, dateTimeFormat: 16, hoverRange: 16, localeData: 16, activeDate: 0, activeRange: 3, calendars: 139, headingLevel: 11, layout: 131, max: 3, maxAsDate: 0, messageOverrides: 0, min: 3, minAsDate: 0, monthStyle: 129, numberingSystem: 3, proximitySelectionDisabled: 135, range: 135, scale: 131, value: 1, valueAsDate: 0 };
  }
  static {
    this.styles = I;
  }
  async reset() {
    this.resetActiveDates(), this.rangeValueChangedByUser = !1;
  }
  async setFocus(t) {
    return this.focusSetter(() => this.el, t);
  }
  async load() {
    await this.loadLocaleData();
  }
  willUpdate(t) {
    const e = t.get("valueAsDate"), a = this.valueAsDate, s = this.rangeValueChangedByUser && !t.has("value") && this.range && E(e, a), i = t.has("value") && t.has("valueAsDate");
    this.rangeValueChangedByUser && !i && !s && (this.rangeValueChangedByUser = !1), t.has("value") && this.valueHandler(this.value), t.has("valueAsDate") && this.valueAsDateWatcher(this.valueAsDate), s && (this.rangeValueChangedByUser = !1);
    const n = f(t, "min"), r = f(t, "max");
    n === "min" ? this.minAsDate = this.min ? l(this.min) : void 0 : n === "minAsDate" && (this.minAsDate = l(h(this.minAsDate))), r === "max" ? this.maxAsDate = this.max ? l(this.max) : void 0 : r === "maxAsDate" && (this.maxAsDate = l(h(this.maxAsDate))), (t.has("range") && this.range || t.has("maxAsDate") || t.has("minAsDate")) && this.setActiveStartAndEndDates(), t.has("activeDate") && this.hasUpdated && this.activeDateWatcher(this.activeDate), t.has("messages") && this.hasUpdated && this.loadLocaleData().catch(x.error);
  }
  activeDateWatcher(t) {
    this.range && (t ? (this.activeStartDate = t, this.activeEndDate = c(this.activeStartDate)) : this.resetActiveDates());
  }
  valueHandler(t) {
    Array.isArray(t) ? (this.valueAsDate = t.every((e) => e === "") ? void 0 : P(t), this.rangeValueChangedByUser || this.resetActiveDates()) : t ? this.valueAsDate = l(t) : (this.valueAsDate = void 0, this.resetActiveDates());
  }
  valueAsDateWatcher(t) {
    this.range && Array.isArray(t) && !this.rangeValueChangedByUser ? this.setActiveStartAndEndDates() : this.range || (t && t !== this.activeDate ? this.activeDate = t : t || this.resetActiveDates());
  }
  keyDownHandler(t) {
    t.key === "Escape" && this.resetActiveDates();
  }
  async loadLocaleData() {
    const t = w(this.messages._lang);
    C.numberFormatOptions = {
      numberingSystem: this.numberingSystem,
      locale: t,
      useGrouping: !1
    }, this.localeData = await F(t), this.dateTimeFormat = z(k(t), L);
  }
  monthHeaderSelectChange(t) {
    const e = new Date(t.detail.date), a = t.detail.position;
    this.range ? a === "end" ? (this.activeEndDate = e, this.activeStartDate = d(e)) : (this.activeStartDate = e, this.activeEndDate = c(e)) : this.activeDate = e, t.stopPropagation();
  }
  monthActiveDateChange(t) {
    const e = new Date(t.detail);
    if (!this.range)
      this.activeDate = e;
    else {
      const a = e.getMonth(), s = a !== this.activeStartDate?.getMonth() && (this.calendars === 1 || (this.activeStartDate ? a !== c(this.activeStartDate).getMonth() : !1));
      this.activeRange === "end" ? (!this.activeEndDate || this.activeStartDate && s) && (this.activeEndDate = e, this.activeStartDate = d(e)) : (this.activeStartDate && s || !this.activeStartDate) && (this.activeStartDate = e, this.activeEndDate = c(e));
    }
    t.stopPropagation();
  }
  monthHoverChange(t) {
    if (!this.range) {
      this.hoverRange = void 0;
      return;
    }
    const { valueAsDate: e } = this, a = Array.isArray(e) ? e[0] : void 0, s = Array.isArray(e) ? e[1] : void 0, i = new Date(t.detail);
    if (this.hoverRange = {
      focused: this.activeRange || "start",
      start: a,
      end: s
    }, this.proximitySelectionDisabled)
      s && a || !s && a && i >= a ? (this.hoverRange.focused = "end", this.hoverRange.end = i) : !s && a && i < a ? this.hoverRange = {
        focused: "start",
        start: i,
        end: a
      } : this.hoverRange = void 0;
    else if (this.activeRange && this.hoverRange)
      this.activeRange === "end" ? (this.hoverRange.end = i, this.hoverRange.focused = "end") : (this.hoverRange.start = i, this.hoverRange.focused = "start");
    else if (a && s) {
      const n = Math.abs(D(i, a)), r = Math.abs(D(i, s));
      i > s ? (this.hoverRange.end = i, this.hoverRange.focused = "end") : i < a ? (this.hoverRange.start = i, this.hoverRange.focused = "start") : i > a && i < s && (n < r ? (this.hoverRange.start = i, this.hoverRange.focused = "start") : (this.hoverRange.end = i, this.hoverRange.focused = "end"));
    } else
      a && (i < a ? this.hoverRange = {
        focused: "start",
        start: i,
        end: a
      } : (this.hoverRange.end = i, this.hoverRange.focused = "end"));
    t.stopPropagation();
  }
  monthMouseOutChange(t) {
    this.hoverRange && (this.hoverRange = void 0), t.stopPropagation();
  }
  resetActiveDates() {
    const { valueAsDate: t } = this;
    if (!Array.isArray(t)) {
      if (t && t !== this.activeDate)
        this.activeDate = new Date(t);
      else if (!t) {
        this.activeDate = void 0;
        const e = this.getActiveDate(void 0, this.minAsDate, this.maxAsDate);
        this.range ? (this.activeStartDate = e, this.activeEndDate = void 0) : this.activeDate = e;
      }
    }
    Array.isArray(t) && (t[0] && t[0] !== this.activeStartDate ? this.activeStartDate = new Date(t[0]) : t[0] || (this.activeStartDate = this.getActiveDate(void 0, this.minAsDate, this.maxAsDate)), t[1] && t[1] !== this.activeEndDate ? this.activeEndDate = new Date(t[1]) : t[1] || (this.activeEndDate = void 0)), this.hoverRange = void 0;
  }
  getEndDate() {
    return Array.isArray(this.valueAsDate) && this.valueAsDate[1] || void 0;
  }
  setEndDate(t, e = !0) {
    const a = this.getStartDate();
    this.rangeValueChangedByUser = !0, this.value = [h(a), h(t)], this.valueAsDate = [a, t], e && this.calciteDatePickerRangeChange.emit();
  }
  getStartDate() {
    return Array.isArray(this.valueAsDate) && this.valueAsDate[0] || void 0;
  }
  setStartDate(t, e = !0) {
    const a = this.getEndDate();
    this.rangeValueChangedByUser = !0, this.value = [h(t), h(a)], this.valueAsDate = [t, a], e && this.calciteDatePickerRangeChange.emit();
  }
  monthDateChange(t) {
    const e = new Date(t.detail), a = h(e);
    if (!this.range && a === h(this.valueAsDate))
      return;
    if (!this.range) {
      this.value = a || "", this.valueAsDate = e || void 0, this.activeDate = e || void 0, this.calciteDatePickerChange.emit();
      return;
    }
    const s = this.getStartDate(), i = this.getEndDate();
    if (!s || !i && e < s)
      s && this.setEndDate(new Date(s)), this.activeRange == "end" ? this.setEndDate(e) : this.setStartDate(e);
    else if (!i)
      this.setEndDate(e);
    else if (this.proximitySelectionDisabled)
      this.setStartDate(e, !1), this.setEndDate(void 0, !1), this.calciteDatePickerRangeChange.emit();
    else if (this.activeRange)
      this.activeRange == "end" ? this.setEndDate(e) : (e > i && (this.setEndDate(void 0, !1), this.activeEndDate = void 0), this.setStartDate(e));
    else {
      const n = D(e, s), r = D(e, i);
      r === 0 || n < 0 ? this.setStartDate(e) : n === 0 || r < 0 ? this.setEndDate(e) : n < r ? this.setStartDate(e) : this.setEndDate(e);
    }
    t.stopPropagation(), this.calciteDatePickerChange.emit();
  }
  getActiveDate(t, e, a) {
    const s = o(/* @__PURE__ */ new Date(), e, a);
    return o(this.activeDate, e, a) || t || (A(a, s) && !this.range ? v(s, e, a) : s);
  }
  getActiveEndDate(t, e, a) {
    return o(this.activeEndDate, e, a) || t || o(c(/* @__PURE__ */ new Date()), e, a);
  }
  setActiveStartAndEndDates() {
    if (this.range) {
      const t = o(Array.isArray(this.valueAsDate) ? this.valueAsDate[0] : this.valueAsDate, this.minAsDate, this.maxAsDate), e = o(Array.isArray(this.valueAsDate) ? this.valueAsDate[1] : void 0, this.minAsDate, this.maxAsDate);
      if (this.activeStartDate = this.getActiveDate(t, this.minAsDate, this.maxAsDate), this.activeEndDate = this.getActiveEndDate(e, this.minAsDate, this.maxAsDate), A(this.activeStartDate, this.activeEndDate)) {
        const a = this.activeEndDate ? c(this.activeEndDate) : void 0, s = g(a, this.minAsDate, this.maxAsDate) ? a : v(a, this.minAsDate, this.maxAsDate);
        if (b(s, a) && g(s, this.minAsDate, this.maxAsDate))
          this.activeEndDate = s;
        else if (this.calendars === 2) {
          const i = v(this.activeStartDate ? d(this.activeStartDate) : void 0, this.minAsDate, this.maxAsDate);
          g(i, this.minAsDate, this.maxAsDate) && (this.activeStartDate = i);
        }
      }
    }
  }
  render() {
    const t = o(this.range && Array.isArray(this.valueAsDate) ? this.valueAsDate[0] : this.valueAsDate, this.minAsDate, this.maxAsDate), e = this.getActiveDate(t, this.minAsDate, this.maxAsDate), a = this.range && Array.isArray(this.valueAsDate) ? o(this.valueAsDate[1], this.minAsDate, this.maxAsDate) : void 0, s = this.range && this.activeRange ? this.activeRange === "start" ? this.minAsDate : t : this.minAsDate, i = this.range ? this.activeStartDate : e;
    return u`<div aria-hidden class=${S(O.container)} tabindex=-1>${this.renderMonth(i, this.maxAsDate, s, t, a)}</div>`;
  }
  renderMonth(t, e, a, s, i) {
    return u`<calcite-date-picker-month .activeDate=${t} .calendars=${this.calendars} .dateTimeFormat=${this.dateTimeFormat} .endDate=${this.range ? i : void 0} .headingLevel=${this.headingLevel || U} .hoverRange=${this.hoverRange} .layout=${this.layout} .localeData=${this.localeData} .max=${e} .messages=${this.messages} .min=${a} .monthStyle=${this.monthStyle} @calciteInternalDatePickerDayHover=${this.monthHoverChange} @calciteInternalDatePickerDaySelect=${this.monthDateChange} @calciteInternalDatePickerMonthActiveDateChange=${this.monthActiveDateChange} @calciteInternalDatePickerMonthChange=${this.monthHeaderSelectChange} @calciteInternalDatePickerMonthMouseOut=${this.monthMouseOutChange} .range=${this.range} .scale=${this.scale} .selectedDate=${this.activeRange === "end" ? i : s} .startDate=${this.range ? s : void 0}></calcite-date-picker-month>`;
  }
}
R("calcite-date-picker", T);
export {
  T as DatePicker
};
