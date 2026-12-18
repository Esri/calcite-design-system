/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as d, L as h, c as o, z as r, s as t, b as v, d as u } from "./index.js";
import { a as f } from "./date.js";
import { c as y } from "./dom.js";
import { t as p } from "./aria.js";
import { i as g } from "./key.js";
import { n as l } from "./locale.js";
import { u as b } from "./useFocusable.js";
import { u as m } from "./useInteractive.js";
const k = d`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{cursor:pointer;display:flex;position:relative;outline:none}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.day-wrapper{display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;inline-size:100%}.day{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm);display:flex;align-items:center;justify-content:center;inline-size:100%;position:relative;line-height:var(--calcite-font-line-height-fixed-base);block-size:var(--calcite-internal-day-size);outline-color:var(--calcite-color-transparent);background-color:var(--calcite-date-picker-day-background-color);color:var(--calcite-date-picker-day-text-color, var(--calcite-color-text-1))}.text{margin-block:var(--calcite-space-px) var(--calcite-space-none);margin-inline-start:var(--calcite-space-none)}:host([scale=s]){--calcite-internal-day-size: 32px}:host([scale=s]) .day{font-size:var(--calcite-font-size-relative-sm)}:host([scale=m]){--calcite-internal-day-size: 40px}:host([scale=m]) .day{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]){--calcite-internal-day-size: 44px}:host([scale=l]) .day{font-size:var(--calcite-font-size-relative-md)}:host(:not([current-month])) .day{opacity:var(--calcite-opacity-full);color:var(--calcite-color-text-3)}:host(:focus:not([disabled]):not([selected]):not([current-month])) .day{color:var(--calcite-color-text-1)}:host(:hover:not([disabled]):not([selected])) .day{background-color:var(--calcite-date-picker-day-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)));color:var(--calcite-date-picker-day-text-color-hover, var(--calcite-color-text-1))}:host(:not([range]):not([selected]).current-day) .day{color:var(--calcite-date-picker-current-day-text-color, var(--calcite-color-brand));font-weight:var(--calcite-font-weight-semibold)}:host(:focus[selected]) .day{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)));z-index:var(--calcite-z-index);box-shadow:0 0 0 2px var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))}:host(:focus:not([disabled]):not([selected])) .day{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}:host(:hover:not([disabled]):not([selected])) .day{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}:host([selected]) .day{font-weight:var(--calcite-font-weight-medium);background-color:var(--calcite-date-picker-day-background-color-selected, var(--calcite-color-brand));color:var(--calcite-date-picker-day-text-color-selected, var(--calcite-color-text-inverse))}:host([range-hover]:not([selected])) .day{background-color:var(--calcite-date-picker-day-outside-range-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)));color:var(--calcite-date-picker-day-outside-range-text-color-hover, var(--calcite-color-text-1))}:host([highlighted]:not([selected])) .day,:host(:hover[highlighted]:not([selected])) .day{color:var(--calcite-date-picker-day-range-text-color, var(--calcite-color-text-highlight));background-color:var(--calcite-date-picker-day-range-background-color, var(--calcite-color-surface-highlight))}:host([disabled]) .day{color:var(--calcite-color-text-2);text-decoration-line:line-through;opacity:var(--calcite-opacity-disabled)}@media(forced-colors:active){.day{border-radius:var(--calcite-corner-radius-none)}:host([selected]){outline:2px solid canvasText}:host(:hover:not([selected])) .day{border-radius:50%}:host([range][selected]) .day,:host([highlighted]) .day,:host([range-hover]:not([selected])) .day{background-color:highlight}:host([range-hover]) .day,:host([range][selected][start-of-range]) .day,:host([range][selected][end-of-range]) .day{background-color:canvas}}:host([hidden]){display:none}[hidden]{display:none}`, a = {
  dayWrapper: "day-wrapper",
  day: "day",
  text: "text"
};
class x extends h {
  constructor() {
    super(), this.focusSetter = b()(this).setFocus, this.interactiveContainer = m(this), this.active = !1, this.currentMonth = !1, this.disabled = !1, this.endOfRange = !1, this.highlighted = !1, this.range = !1, this.rangeHover = !1, this.selected = !1, this.startOfRange = !1, this.calciteInternalDayHover = o({ cancelable: !1 }), this.calciteInternalDaySelect = o({ cancelable: !1 }), this.listen("pointerover", this.pointerOverHandler), this.listen("click", this.onClick), this.listen("keydown", this.keyDownHandler);
  }
  static {
    this.properties = { active: 135, currentMonth: 135, dateTimeFormat: 0, day: 9, disabled: 135, endOfRange: 135, highlighted: 135, range: 135, rangeHover: 135, scale: 3, selected: 135, startOfRange: 135, value: 0 };
  }
  static {
    this.styles = k;
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  load() {
    this.parentDatePickerEl = y(this.el, "calcite-date-picker") ?? void 0;
  }
  onClick() {
    this.disabled || this.calciteInternalDaySelect.emit();
  }
  keyDownHandler(e) {
    g(e.key) && (this.disabled || this.calciteInternalDaySelect.emit(), e.preventDefault());
  }
  pointerOverHandler() {
    this.disabled || this.calciteInternalDayHover.emit();
  }
  render() {
    const e = f(this.value).replaceAll("-", "");
    if (this.parentDatePickerEl) {
      const { numberingSystem: c, lang: i } = this.parentDatePickerEl;
      l.numberFormatOptions = {
        useGrouping: !1,
        ...c && { numberingSystem: c },
        ...i && { locale: i }
      };
    }
    const s = l.localize(String(this.day)), n = this.dateTimeFormat.format(this.value) ?? null;
    return this.el.ariaLabel = n, this.el.ariaSelected = p(this.active), r(this.el, "id", e), this.el.role = "gridcell", r(this.el, "tabIndex", this.active && !this.disabled ? 0 : -1), this.interactiveContainer({ disabled: this.disabled, children: v`<div aria-hidden=true class=${t(a.dayWrapper)}><span class=${t(a.day)}><span class=${t(a.text)}>${s}</span></span></div>` });
  }
}
u("calcite-date-picker-day", x);
export {
  x as DatePickerDay
};
