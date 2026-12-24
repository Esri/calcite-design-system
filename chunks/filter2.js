/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as c, L as s, D as l, c as r, s as o, b as n, d } from "./index.js";
import { d as u } from "./debounce.js";
import { e as h, n as p } from "./ref.js";
import { f as a } from "./filter.js";
import { u as f } from "./useCancelable.js";
import { u as v } from "./useT9n.js";
import { u as b } from "./useFocusable.js";
import { u as m } from "./useInteractive.js";
const g = {
  container: "container"
}, y = {
  search: "search"
}, k = c`:host{box-sizing:border-box;background-color:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1));color:var(--calcite-color-text-2);font-size:var(--calcite-font-size-relative-base)}:host *{box-sizing:border-box}:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:flex;inline-size:100%}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.container{display:flex;inline-size:100%}:host([scale=s]) .container{padding:var(--calcite-filter-content-space, var(--calcite-theme-space-sm, var(--calcite-spacing-sm)))}:host(:is([scale=m],:not([scale]))) .container{padding:var(--calcite-filter-content-space, var(--calcite-theme-space-md, var(--calcite-spacing-md)))}:host([scale=l]) .container{padding:var(--calcite-filter-content-space, var(--calcite-theme-space-lg, var(--calcite-spacing-lg)))}label{position:relative;margin-block:var(--calcite-space-none);display:flex;inline-size:100%;align-items:center;overflow:hidden}calcite-input{inline-size:100%;--calcite-input-background-color: var(--calcite-filter-input-background-color);--calcite-input-border-color: var(--calcite-filter-input-border-color);--calcite-input-corner-radius: var(--calcite-filter-input-corner-radius, var(--calcite-corner-radius));--calcite-input-shadow: var(--calcite-filter-input-shadow);--calcite-input-icon-color: var(--calcite-filter-input-icon-color);--calcite-input-text-color: var(--calcite-filter-input-text-color);--calcite-input-placeholder-text-color: var(--calcite-filter-input-placeholder-text-color);--calcite-input-actions-background-color: var(--calcite-filter-input-actions-background-color);--calcite-input-actions-background-color-hover: var(--calcite-filter-input-actions-background-color-hover);--calcite-input-actions-background-color-press: var(--calcite-filter-input-actions-background-color-press);--calcite-input-actions-icon-color: var(--calcite-filter-input-actions-icon-color);--calcite-input-actions-icon-color-hover: var(--calcite-filter-input-actions-icon-color-hover);--calcite-input-actions-icon-color-press: var(--calcite-filter-input-actions-icon-color-press)}:host([hidden]){display:none}[hidden]{display:none}`;
class x extends s {
  constructor() {
    super(...arguments), this.cancelable = f()(this), this.filterDebounced = u((e, t = !1, i) => this.updateFiltered(a(this.items ?? [], e, this.filterProps), t, i), l.filter), this.textInputRef = h(), this._value = "", this.messages = v(), this.focusSetter = b()(this).setFocus, this.interactiveContainer = m(this), this.disabled = !1, this.filteredItems = [], this.items = [], this.scale = "m", this.calciteFilterChange = r({ cancelable: !1 });
  }
  static {
    this.properties = { disabled: 135, filterProps: 0, filteredItems: 128, items: 128, label: 1, messageOverrides: 0, placeholder: 1, scale: 131, value: 129 };
  }
  static {
    this.shadowRootOptions = { mode: "open", delegatesFocus: !0 };
  }
  static {
    this.styles = k;
  }
  get value() {
    return this._value;
  }
  set value(e) {
    const t = this._value;
    e !== t && (this._value = e, this.valueHandler(e));
  }
  async filter(e = this.value) {
    return new Promise((t) => {
      this.value = e, this.updateFiltered(a(this.items ?? [], e, this.filterProps), !1, t);
    });
  }
  async setFocus(e) {
    return this.focusSetter(() => this.textInputRef.value, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.cancelable.add(this.filterDebounced);
  }
  async load() {
    this.updateFiltered(a(this.items ?? [], this.value, this.filterProps));
  }
  willUpdate(e) {
    (e.has("items") && (this.hasUpdated || this.items?.length > 0) || e.has("filterProps")) && this.filterDebounced(this.value);
  }
  valueHandler(e) {
    this.filterDebounced(e);
  }
  inputHandler(e) {
    const t = e.target;
    this.value = t.value, this.filterDebounced(t.value, !0);
  }
  keyDownHandler(e) {
    e.defaultPrevented || (e.key === "Escape" && this.value.length > 0 && (this.clear(), e.preventDefault()), e.key === "Enter" && e.preventDefault());
  }
  clear() {
    this.value = "", this.filterDebounced("", !0), this.setFocus();
  }
  updateFiltered(e, t = !1, i) {
    this.filteredItems = e, t && this.calciteFilterChange.emit(), i?.();
  }
  render() {
    const { disabled: e, scale: t } = this;
    return this.interactiveContainer({ disabled: e, children: n`<div class=${o(g.container)}><label><calcite-input clearable .disabled=${e} .icon=${y.search} .label=${this.label ?? this.messages.label} .messageOverrides=${{ clear: this.messages.clear }} @calciteInputInput=${this.inputHandler} @keydown=${this.keyDownHandler} .placeholder=${this.placeholder} .scale=${t} type=text .value=${this.value} ${p(this.textInputRef)}></calcite-input></label></div>` });
  }
}
d("calcite-filter", x);
export {
  x as Filter
};
