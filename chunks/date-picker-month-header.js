/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as $, L as C, c as Y, s as o, b as l, A as z, d as w } from "./index.js";
import { l as S } from "./live.js";
import { c as R, a as P, b as I } from "./semantic.js";
import { e as m, n as f } from "./ref.js";
import { b as h, n as u, p as x, f as A, e as F, j as b, i as y, h as v, k as O } from "./date.js";
import { c as W, E as L } from "./dom.js";
import { i as k } from "./key.js";
import { n as p } from "./locale.js";
const N = $`:host{display:block}.header{display:flex;justify-content:space-between;align-items:center;block-size:100%}.chevron-container{display:flex;align-items:center}:host([scale=s]){block-size:24px;margin:var(--calcite-theme-space-xs, var(--calcite-spacing-xs));margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .chevron-container,:host([scale=s]) .chevron{min-inline-size:24px;block-size:24px}:host(:is([scale=m],:not([scale]))){block-size:32px;margin:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));margin-inline-start:var(--calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus))}:host(:is([scale=m],:not([scale]))) .chevron-container,:host(:is([scale=m],:not([scale]))) .chevron{min-inline-size:32px;block-size:32px;--calcite-internal-action-padding-block: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=l]){block-size:44px;margin:var(--calcite-theme-space-xs, var(--calcite-spacing-xs));margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .chevron-container,:host([scale=l]) .chevron{min-inline-size:44px;block-size:44px;--calcite-internal-action-padding-block: var(--calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus))}.chevron{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;outline-color:transparent;box-sizing:content-box;display:flex;flex-grow:0;cursor:pointer;align-items:center;justify-content:center;border-style:none;inline-size:100%;block-size:100%;--calcite-internal-action-padding-block: 0;--calcite-internal-action-padding-inline: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-action-background-color: var(--calcite-date-picker-header-action-background-color);--calcite-action-background-color-hover: var(--calcite-date-picker-header-action-background-color-hover);--calcite-action-background-color-press: var(--calcite-date-picker-header-action-background-color-press);--calcite-action-text-color: var(--calcite-date-picker-header-action-text-color);--calcite-action-text-color-press: var(--calcite-date-picker-header-action-text-color-press)}.chevron:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.chevron[aria-disabled=true]{pointer-events:none}.month-year-container{inline-size:100%;block-size:100%;display:flex;flex:1 1 auto;align-items:center;justify-content:flex-start;text-align:center;line-height:var(--calcite-font-line-height-relative-base);gap:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}.month-year-container.range-calendar{justify-content:center}.year-container{position:relative;display:flex;block-size:100%}.suffix{display:flex;align-items:center}.year,.suffix{margin-inline:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));font-weight:var(--calcite-font-weight-medium);color:var(--calcite-date-picker-year-text-color, var(--calcite-color-text-1));font-size:var(--calcite-font-size-md);line-height:var(--calcite-font-line-height-fixed-lg)}.year{font-family:inherit;position:relative;outline-color:transparent;border-style:none;display:inline-block;background-color:transparent;text-align:center;inline-size:44px}.year:hover{transition-timing-function:var(--calcite-animation-easing-function);transition-property:outline-color;outline:2px solid var(--calcite-color-border-2);outline-offset:-2px}.year:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.month-select{--calcite-select-internal-border-width: 0;--calcite-select-internal-icon-border-inline-end-width: 0;--calcite-internal-select-spacing-inline: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-select-font-size: var(--calcite-date-picker-month-select-font-size, var(--calcite-font-size-md));--calcite-select-text-color: var(--calcite-date-picker-month-select-text-color, var(--calcite-color-text-1));--calcite-select-icon-color: var(--calcite-date-picker-month-select-icon-color);--calcite-select-icon-color-hover: var(--calcite-date-picker-month-select-icon-color-hover);--calcite-internal-select-spacing-block: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-internal-select-icon-container-padding-inline: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-internal-select-line-height: var(--calcite-font-line-height-fixed-lg);--calcite-internal-select-font-weight: var(--calcite-font-weight-medium)}:host([scale=s]) .month-year-container .month-select{--calcite-internal-select-spacing-inline: var(--calcite-theme-space-base, var(--calcite-spacing-base));--calcite-select-font-size: var(--calcite-date-picker-month-select-font-size, var(--calcite-font-size));--calcite-internal-select-spacing-block: var(--calcite-theme-space-base, var(--calcite-spacing-base));--calcite-internal-select-icon-container-padding-inline: var( --calcite-theme-space-base, var(--calcite-spacing-base) );--calcite-internal-select-block-size: 24px;--calcite-internal-select-line-height: var(--calcite-font-line-height-fixed-base)}:host([scale=s]) .month-year-container .year{inline-size:40px}:host([scale=s]) .month-year-container .year,:host([scale=s]) .month-year-container .suffix{font-size:var(--calcite-font-size);line-height:var(--calcite-font-line-height-fixed-base)}:host([scale=l]) .month-year-container .month-select{--calcite-internal-select-spacing-inline: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-select-font-size: var(--calcite-date-picker-month-select-font-size, var(--calcite-font-size-lg));--calcite-internal-select-spacing-block: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-select-icon-container-padding-inline: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-select-block-size: 44px;--calcite-internal-select-line-height: var(--calcite-font-line-height-fixed-xl)}:host([scale=l]) .month-year-container .year{inline-size:48px}:host([scale=l]) .month-year-container .year,:host([scale=l]) .month-year-container .suffix{font-size:var(--calcite-font-size-lg);line-height:var(--calcite-font-line-height-fixed-xl)}:host([hidden]){display:none}[hidden]{display:none}`, s = {
  header: "header",
  chevron: "chevron",
  chevronContainer: "chevron-container",
  monthYearContainer: "month-year-container",
  monthPicker: "month-select",
  rangeCalendar: "range-calendar",
  suffix: "suffix",
  yearContainer: "year-container",
  year: "year"
}, M = {
  chevronLeft: "chevron-left",
  chevronRight: "chevron-right"
}, E = 16;
class H extends C {
  constructor() {
    super(...arguments), this.monthPickerRef = m(), this.nextMonthActionRef = m(), this.prevMonthActionRef = m(), this.yearInputRef = m(), this.scale = "m", this.calciteInternalDatePickerMonthHeaderSelectChange = Y({ cancelable: !1 });
  }
  static {
    this.properties = { nextMonthDate: 16, prevMonthDate: 16, activeDate: 0, headingLevel: 9, localeData: 0, max: 0, messages: 0, min: 0, monthStyle: 1, position: 1, scale: 131, selectedDate: 0 };
  }
  static {
    this.styles = N;
  }
  connectedCallback() {
    super.connectedCallback(), this.setNextPrevMonthDates();
  }
  load() {
    this.parentDatePickerEl = W(this.el, "calcite-date-picker") ?? void 0;
  }
  willUpdate(e) {
    this.hasUpdated && (e.has("activeDate") || e.has("localeData")) && this.setYearSelectMenuWidth(), this.hasUpdated && e.has("scale") && this.setYearSelectWidthOffset(), (e.has("min") || e.has("max") || e.has("activeDate")) && this.setNextPrevMonthDates();
  }
  loaded() {
    this.setYearSelectWidthOffset();
  }
  setNextPrevMonthDates() {
    this.activeDate && (this.nextMonthDate = h(u(this.activeDate), this.min, this.max), this.prevMonthDate = h(x(this.activeDate), this.min, this.max));
  }
  onYearKey(e) {
    const t = this.parseCalendarYear(e.target.value);
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(), this.setYear({ localizedYear: t, offset: -1 });
        break;
      case "ArrowUp":
        e.preventDefault(), this.setYear({ localizedYear: t, offset: 1 });
        break;
    }
  }
  formatCalendarYear(e) {
    return p.localize(`${A(e, this.localeData)}`);
  }
  parseCalendarYear(e) {
    return p.localize(`${F(Number(p.delocalize(e)), this.localeData)}`);
  }
  onYearChange(e) {
    this.setYear({
      localizedYear: this.parseCalendarYear(e.target.value)
    });
  }
  onYearInput(e) {
    this.setYear({
      localizedYear: this.parseCalendarYear(e.target.value),
      commit: !1
    });
  }
  prevMonthClick(e) {
    this.prevMonthDate && this.handleArrowClick(e, this.prevMonthDate);
  }
  prevMonthKeydown(e) {
    k(e.key) && this.prevMonthClick(e);
  }
  nextMonthClick(e) {
    this.nextMonthDate && this.handleArrowClick(e, this.nextMonthDate);
  }
  nextMonthKeydown(e) {
    k(e.key) && this.nextMonthClick(e);
  }
  async handleArrowClick(e, t) {
    e.preventDefault(), await this.handlePenultimateValidMonth(e), this.calciteInternalDatePickerMonthHeaderSelectChange.emit(t);
  }
  handleMonthChange(e) {
    const t = e.target, { abbreviated: i, wide: n } = this.localeData.months, a = (this.monthStyle === "wide" ? n : i).indexOf(t.value);
    let r = b(this.activeDate, a);
    y(r, this.min, this.max) || (r = h(r, this.min, this.max)), this.calciteInternalDatePickerMonthHeaderSelectChange.emit(r), this.setYearSelectMenuWidth();
  }
  getInRangeDate({ localizedYear: e, offset: t = 0 }) {
    const { min: i, max: n, activeDate: c } = this, a = Number(p.delocalize(e)), r = a.toString().length, d = isNaN(a) ? !1 : a + t, D = d && (!i || i.getFullYear() <= d) && (!n || n.getFullYear() >= d);
    if (d && D && r === e.length) {
      const g = new Date(c);
      return g.setFullYear(d), h(g, i, n);
    }
  }
  setYear({ localizedYear: e, commit: t = !0, offset: i = 0 }) {
    const { yearInputRef: n, activeDate: c } = this, a = this.getInRangeDate({ localizedYear: e, offset: i });
    a && this.calciteInternalDatePickerMonthHeaderSelectChange.emit(a), t && n.value && (n.value.value = this.formatCalendarYear((a || c).getFullYear()));
  }
  setYearSelectWidthOffset() {
    this.yearSelectWidthOffset = E + 3 * parseInt(this.getYearSelectPadding(), 10), this.setYearSelectMenuWidth();
  }
  setYearSelectMenuWidth() {
    const e = this.monthPickerRef.value;
    e && requestAnimationFrame(() => {
      const t = getComputedStyle(e), i = `${t.fontStyle} ${t.fontVariant} ${t.fontWeight} ${t.fontSize}/${t.lineHeight} ${t.fontFamily}`, c = this.localeData.months[this.monthStyle][this.activeDate.getMonth()], a = Math.ceil(L(c, i));
      e.style.width = `${a + this.yearSelectWidthOffset}px`;
    });
  }
  isMonthInRange(e) {
    const t = b(this.activeDate, e);
    return !this.min && !this.max || y(t, this.min, this.max) ? !0 : !!(this.max && v(t, this.max) || this.min && v(t, this.min));
  }
  async handlePenultimateValidMonth(e) {
    const n = e.target.getAttribute("data-direction") === "left";
    let c = !1;
    if (n && this.min) {
      const a = h(x(this.activeDate), this.min, this.max);
      c = a ? v(a, this.min) : !1;
    } else if (!n && this.max) {
      const a = h(u(this.activeDate), this.min, this.max);
      c = a ? v(a, this.max) : !1;
    }
    if (c)
      if (this.position)
        this.yearInputRef.value?.focus();
      else {
        const r = (n ? this.nextMonthActionRef : this.prevMonthActionRef).value;
        if (!r)
          return;
        r.disabled = !1, await r.setFocus();
      }
  }
  getPx(e) {
    const t = Number(e.replace(/[rem|px]/g, "")), i = 16;
    return e.includes("rem") ? `${t * i}px` : `${t}px`;
  }
  getYearSelectPadding() {
    let e;
    switch (this.scale) {
      case "l":
        e = I;
        break;
      case "s":
        e = P;
        break;
      default:
        e = R;
        break;
    }
    return this.getPx(e);
  }
  render() {
    return l`<div class=${o(s.header)}>${this.renderContent()}</div>`;
  }
  renderContent() {
    const { localeData: e, activeDate: t } = this;
    if (!t || !e)
      return null;
    if (this.parentDatePickerEl) {
      const { numberingSystem: c, lang: a } = this.parentDatePickerEl;
      p.numberFormatOptions = {
        useGrouping: !1,
        ...c && { numberingSystem: c },
        ...a && { locale: a }
      };
    }
    const i = O(e.unitOrder), n = i.indexOf("y") < i.indexOf("m");
    return l`${this.position && l`<div class=${o({ [s.chevronContainer]: !0 })}>${this.position === "start" && this.renderChevron("left") || ""}</div>` || ""}<div class=${o({
      [s.monthYearContainer]: !0,
      [s.rangeCalendar]: !!this.position
    })}>${this.renderMonthYearContainer(n)}</div>${!this.position && l`<div class=${o({ [s.chevronContainer]: !0 })}>${this.renderChevron("left")}</div>` || ""}<div class=${o({ [s.chevronContainer]: !0 })}>${this.position !== "start" && this.renderChevron("right") || ""}</div>`;
  }
  renderMonthYearContainer(e) {
    return e ? [this.renderYearInput(), this.renderMonthPicker()] : [this.renderMonthPicker(), this.renderYearInput()];
  }
  renderMonthPicker() {
    const e = this.activeDate.getMonth(), t = this.localeData.months[this.monthStyle];
    return l`<calcite-select class=${o(s.monthPicker)} .label=${this.messages.monthMenu} @calciteSelectChange=${this.handleMonthChange} width=auto ${f(this.monthPickerRef)}>${t.map((i, n) => l`<calcite-option .disabled=${!this.isMonthInRange(n)} .selected=${n === e} .value=${i}>${i}</calcite-option>`)}</calcite-select>`;
  }
  renderYearInput() {
    const e = this.localeData.year?.suffix, t = this.formatCalendarYear(this.activeDate.getFullYear());
    return l`<span class=${o(s.yearContainer)}><input .ariaLabel=${this.messages.year} class=${o({ [s.year]: !0 })} inputmode=numeric maxlength=4 minlength=1 @change=${this.onYearChange} @input=${this.onYearInput} @keydown=${this.onYearKey} pattern=\\d* type=text .value=${S(t ?? "")} ${f(this.yearInputRef)}>${e && l`<span class=${o(s.suffix)}>${e}</span>` || ""}</span>`;
  }
  renderChevron(e) {
    const t = e === "right", i = t ? this.nextMonthDate : this.prevMonthDate, n = this.activeDate.getFullYear() * 12 + this.activeDate.getMonth(), c = i && i.getFullYear() * 12 + i.getMonth(), a = c === void 0 || (t ? c <= n : c >= n);
    return l`<calcite-action alignment=center .ariaDisabled=${a} .ariaLabel=${t ? this.messages.nextMonth : this.messages.prevMonth} class=${o(s.chevron)} data-direction=${e ?? z} .disabled=${a} .icon=${t ? M.chevronRight : M.chevronLeft} icon-flip-rtl @click=${t ? this.nextMonthClick : this.prevMonthClick} @keydown=${t ? this.nextMonthKeydown : this.prevMonthKeydown} role=button .scale=${this.scale} .text=${t ? this.messages.nextMonth : this.messages.prevMonth} ${f(t ? this.nextMonthActionRef : this.prevMonthActionRef)}></calcite-action>`;
  }
}
w("calcite-date-picker-month-header", H);
export {
  H as DatePickerMonthHeader
};
