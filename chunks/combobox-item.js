/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as z, L as w, c as g, s as i, b as c, A as y, q as I, d as H } from "./index.js";
import { i as s } from "./keyed.js";
import { g as M } from "./guid.js";
import { d as T, i as A, e as L } from "./utils.js";
import { g as v } from "./component.js";
import { x as R } from "./dom.js";
import { h as r } from "./text.js";
import { u as _ } from "./useInteractive.js";
const t = {
  active: "label--active",
  centerContent: "center-content",
  container: "container",
  iconCustom: "icon--custom",
  description: "description",
  icon: "icon",
  label: "label",
  containerHighlightSelected: "container--highlight-selected",
  scale: (d) => `scale--${d}`,
  shortText: "short-text",
  single: "label--single",
  textContainer: "text-container",
  heading: "heading"
}, a = {
  checked: "check-square-f",
  circle: "circle",
  indeterminate: "minus-square-f",
  selectedSingle: "circle-inset-large",
  unchecked: "square"
}, u = {
  contentEnd: "content-end",
  contentStart: "content-start"
}, D = "--calcite-combobox-item-spacing-indent-multiplier", E = z`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host([hidden]){display:none}[hidden]{display:none}.scale--s{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm);--calcite-internal-combobox-item-spacing-unit-s: var(--calcite-space-2xs);--calcite-internal-combobox-item-spacing-unit-l: var(--calcite-space-sm);--calcite-combobox-item-selector-icon-size: var(--calcite-size-xs);--calcite-internal-combobox-item-description-font-size: var(--calcite-font-size-xs)}.scale--m{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-base);--calcite-internal-combobox-item-spacing-unit-s: var(--calcite-space-xs);--calcite-internal-combobox-item-spacing-unit-l: var(--calcite-space-md);--calcite-combobox-item-selector-icon-size: var(--calcite-size-xs);--calcite-internal-combobox-item-description-font-size: var(--calcite-font-size-sm)}.scale--l{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md);--calcite-internal-combobox-item-spacing-unit-s: var(--calcite-space-sm-plus);--calcite-internal-combobox-item-spacing-unit-l: var(--calcite-space-lg);--calcite-combobox-item-selector-icon-size: var(--calcite-size-sm);--calcite-internal-combobox-item-description-font-size: var(--calcite-font-size)}.container{--calcite-combobox-item-indent-value: calc( var(--calcite-internal-combobox-item-spacing-unit-l) * var(--calcite-combobox-item-spacing-indent-multiplier) )}:host(:focus){box-shadow:var(--calcite-shadow-none)}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}:host,ul{margin:0;display:flex;flex-direction:column;padding:0}:host(:focus),ul:focus{outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md)}.label{overflow-wrap:break-word;word-break:break-word;outline-color:transparent;position:relative;box-sizing:border-box;display:flex;inline-size:100%;min-inline-size:100%;cursor:pointer;align-items:center;text-decoration-line:none;transition-timing-function:var(--calcite-animation-easing-function);justify-content:space-around;gap:var(--calcite-internal-combobox-item-spacing-unit-l);padding-block:var(--calcite-internal-combobox-item-spacing-unit-s);padding-inline-end:var(--calcite-internal-combobox-item-spacing-unit-l);padding-inline-start:var(--calcite-combobox-item-indent-value);color:var(--calcite-combobox-text-color, var(--calcite-color-text-3));transition-duration:var(--calcite-animation-timing)}:host([disabled]) .label{cursor:default}.label--active{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.label:hover{background-color:var(--calcite-combobox-item-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)));color:var(--calcite-combobox-text-color-hover, var(--calcite-color-text-1))}.label:active{background-color:var(--calcite-combobox-item-background-color-active, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}:host([selected]) .label,.label:active{color:var(--calcite-combobox-text-color-hover, var(--calcite-color-text-1))}:host([selected]) .label .description,:host([selected]) .label .short-text,.label:active .description,.label:active .short-text{color:var(--calcite-combobox-description-text-color-press, var(--calcite-color-text-2))}.icon{display:inline-flex;transition-timing-function:var(--calcite-animation-easing-function);color:var(--calcite-color-border-input)}:host([selected]) .icon,:host([indeterminate]) .icon{color:var(--calcite-combobox-selected-icon-color, var(--calcite-color-brand))}.icon--custom{margin-block-start:-1px}.center-content{display:flex;flex-direction:column;flex-grow:1;padding-block:0}.description{font-size:var(--calcite-internal-combobox-item-description-font-size)}.short-text{white-space:nowrap}.heading{color:var(--calcite-combobox-heading-text-color, var(--calcite-color-text-1))}.description,.short-text{color:var(--calcite-combobox-description-text-color, var(--calcite-color-text-3))}:host([selected]) .heading{font-weight:var(--calcite-font-weight-medium)}.heading,.description,.short-text{line-height:var(--calcite-font-line-height-relative-snug)}.container--highlight-selected,.container--highlight-selected:hover,.container--highlight-selected:active{background-color:var(--calcite-color-surface-highlight)}:host([item-hidden]){display:none}.text-match{background-color:transparent;color:inherit;font-weight:var(--calcite-font-weight-semibold)}`;
class q extends w {
  constructor() {
    super(...arguments), this._selected = !1, this.interactiveContainer = _(this), this.hasContent = !1, this.active = !1, this.disabled = !1, this.filterDisabled = !1, this.guid = M(), this.iconFlipRtl = !1, this.scale = "m", this.selectionMode = "multiple", this.selectionAppearance = "icon", this.itemHidden = !1, this.indeterminate = !1, this.calciteComboboxItemChange = g({ cancelable: !1 }), this.calciteInternalComboboxItemChange = g({ cancelable: !1 });
  }
  static {
    this.properties = { hasContent: 16, active: 135, ancestors: 0, description: 1, disabled: 135, filterDisabled: 135, filterTextMatchPattern: 3, guid: 131, heading: 1, icon: 3, iconFlipRtl: 135, label: 1, metadata: 0, scale: 129, selected: 135, selectionMode: 131, selectionAppearance: 131, shortHeading: 1, value: 3, itemHidden: 135, indeterminate: 135 };
  }
  static {
    this.styles = E;
  }
  get selected() {
    return this._selected;
  }
  set selected(e) {
    const o = this._selected;
    e !== o && (this._selected = e, this.emitItemChange());
  }
  get value() {
    return this._value ?? this.heading;
  }
  set value(e) {
    this._value = e ?? this.heading;
  }
  toggleSelection() {
    const e = this.selectionMode === "single-persist";
    this.disabled || e && this.selected || (this.selected = !this.selected, this.calciteComboboxItemChange.emit());
  }
  connectedCallback() {
    super.connectedCallback(), this.ancestors = T(this.el);
  }
  willUpdate(e) {
    this.hasUpdated && (e.has("disabled") || e.has("heading") || e.has("label")) && this.emitItemChange();
  }
  emitItemChange() {
    this.calciteInternalComboboxItemChange.emit();
  }
  handleDefaultSlotChange(e) {
    this.hasContent = R(e);
  }
  itemClickHandler() {
    this.toggleSelection();
  }
  renderIcon(e) {
    return this.icon ? s("icon", c`<calcite-icon class=${i({
      [t.iconCustom]: !!this.icon
    })} .flipRtl=${this.iconFlipRtl} .icon=${this.icon || e} .scale=${v(this.scale)}></calcite-icon>`) : null;
  }
  renderSelectIndicator(e) {
    return this.selectionAppearance === "highlight" ? null : s("indicator", c`<calcite-icon class=${i({
      [t.icon]: !0
    })} .flipRtl=${this.iconFlipRtl} .icon=${e} .scale=${v(this.scale)}></calcite-icon>`);
  }
  renderChildren() {
    return s("default-slot-container", c`<ul .hidden=${!this.hasContent}><slot @slotchange=${this.handleDefaultSlotChange}></slot></ul>`);
  }
  render() {
    const { disabled: e, heading: o, label: p, value: h, filterTextMatchPattern: l, description: m, shortHeading: b } = this, n = A(this.selectionMode), f = e || n ? void 0 : a.checked, x = n ? this.selected ? a.selectedSingle : a.circle : this.indeterminate ? a.indeterminate : this.selected ? a.checked : a.unchecked, C = p || h || o, $ = o || h, k = {
      [t.label]: !0,
      [t.active]: this.active,
      [t.single]: n,
      [t.containerHighlightSelected]: this.selected && this.selectionAppearance === "highlight"
    }, S = L(this.el);
    return this.el.ariaHidden = "true", this.el.ariaLabel = C, this.interactiveContainer({ disabled: e, children: c`<div class=${i({
      [t.container]: !0,
      [t.scale(this.scale)]: !0
    })} style=${I({ [D]: `${S}` })}><li class=${i(k)} id=${this.guid ?? y} @click=${this.itemClickHandler}>${this.renderSelectIndicator(x)}<slot name=${u.contentStart}></slot>${this.renderIcon(f)}<div class=${i(t.centerContent)}><div class=${i(t.heading)}>${r({
      text: $,
      pattern: l
    })}</div>${m ? c`<div class=${i(t.description)}>${r({
      text: m,
      pattern: l
    })}</div>` : null}</div>${b ? c`<div class=${i(t.shortText)}>${r({
      text: b,
      pattern: l
    })}</div>` : null}<slot name=${u.contentEnd}></slot></li>${this.renderChildren()}</div>` });
  }
}
H("calcite-combobox-item", q);
export {
  q as ComboboxItem
};
