/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as S, L as T, c as l, H as f, A as u, s as c, b as d, C as E, d as O } from "./index.js";
import { c as R } from "./repeat.js";
import { b as w, u as z } from "./index2.js";
import { e as L } from "./escapeRegExp.js";
import { e as p, n as r } from "./ref.js";
import { p as D, s as g, b as v, r as F } from "./dom.js";
import { u as U, d as b, F as x } from "./useFloatingUi.js";
import { g as I } from "./label.js";
import { g as H } from "./guid.js";
import { u as P } from "./useT9n.js";
import { i as y } from "./resources8.js";
import { i as M } from "./resources9.js";
import { I as B } from "./InternalLabel.js";
import { V } from "./Validation.js";
import { c as q, u as G } from "./observers.js";
import { u as W } from "./useFocusable.js";
import { u as _ } from "./useInteractive.js";
import { t as j } from "./openCloseComponent.js";
import { u as K } from "./useTopLayer.js";
import { u as N } from "./useForm.js";
import { u as Y } from "./useLabel.js";
import { s as J } from "./screen-reader.js";
const Q = S`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{position:relative;display:block}.input-container{position:relative;display:flex;flex:1 1 auto;flex-wrap:nowrap}.input{inline-size:100%;--calcite-input-prefix-size: var(--calcite-autocomplete-input-prefix-size);--calcite-input-suffix-size: var(--calcite-autocomplete-input-suffix-size);--calcite-input-background-color: var(--calcite-autocomplete-input-background-color);--calcite-input-border-color: var(--calcite-autocomplete-input-border-color);--calcite-input-corner-radius: var(--calcite-autocomplete-input-corner-radius, var(--calcite-corner-radius));--calcite-input-shadow: var(--calcite-autocomplete-input-shadow);--calcite-input-icon-color: var(--calcite-autocomplete-input-icon-color);--calcite-input-text-color: var(--calcite-autocomplete-input-text-color);--calcite-input-placeholder-text-color: var(--calcite-autocomplete-input-placeholder-text-color);--calcite-input-actions-background-color: var(--calcite-autocomplete-input-actions-background-color);--calcite-input-actions-background-color-hover: var(--calcite-autocomplete-input-actions-background-color-hover);--calcite-input-actions-background-color-press: var(--calcite-autocomplete-input-actions-background-color-press);--calcite-input-actions-icon-color: var(--calcite-autocomplete-input-actions-icon-color);--calcite-input-actions-icon-color-hover: var(--calcite-autocomplete-input-actions-icon-color-hover);--calcite-input-actions-icon-color-press: var(--calcite-autocomplete-input-actions-icon-color-press);--calcite-input-loading-background-color: var(--calcite-autocomplete-input-loading-background-color);--calcite-input-loading-fill-color: var(--calcite-autocomplete-input-loading-fill-color);--calcite-input-prefix-text-color: var(--calcite-autocomplete-input-prefix-text-color);--calcite-input-suffix-text-color: var(--calcite-autocomplete-input-suffix-text-color)}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.content-container{inline-size:100%;box-sizing:border-box}.floating-ui-container{inline-size:max-content;display:none;max-inline-size:100vw;max-block-size:100vh;inset-block-start:0;left:0;z-index:var(--calcite-floating-ui-z-index)}@starting-style{.floating-ui-container{opacity:0;inset-block-start:0;left:0}}:host([top-layer-disabled]) .floating-ui-container{--calcite-floating-ui-z-index: var(--calcite-z-index-dropdown)}.floating-ui-container[popover]{padding:0;margin:0;border:none;background-color:transparent;overflow:visible;display:none}.floating-ui-container:popover-open{display:block}.floating-ui-container .calcite-floating-ui-anim{position:relative;transition-duration:var(--calcite-floating-ui-transition);transition-property:inset-block-start,left,opacity,display;transition-behavior:allow-discrete;opacity:0;box-shadow:0 0 16px #00000029;border-radius:var(--calcite-corner-radius-sm);z-index:var(--calcite-z-index)}.floating-ui-container[data-placement^=bottom] .calcite-floating-ui-anim{inset-block-start:-5px}.floating-ui-container[data-placement^=top] .calcite-floating-ui-anim{inset-block-start:5px}.floating-ui-container[data-placement^=left] .calcite-floating-ui-anim{left:5px}.floating-ui-container[data-placement^=right] .calcite-floating-ui-anim{left:-5px}.floating-ui-container[data-placement] .calcite-floating-ui-anim--active{opacity:1;inset-block-start:0;left:0}@starting-style{.floating-ui-container[data-placement] .calcite-floating-ui-anim--active{opacity:0}}.content-container .calcite-floating-ui-anim{overflow-y:auto;inline-size:100%;box-shadow:var(--calcite-shadow-md);max-block-size:var(--calcite-autocomplete-menu-max-size-y, 45vh);color:var(--calcite-autocomplete-text-color, var(--calcite-color-text-1));background-color:var(--calcite-autocomplete-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-radius:var(--calcite-autocomplete-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}.content--hidden{display:none}@media(forced-colors:active){.floating-ui-container--active{border:1px solid canvasText}}.internal-label-alignment--center{align-items:center}.internal-label-alignment--end{align-items:end}.internal-label--container{display:flex;justify-content:space-between;color:var(--calcite-color-text-1)}.internal-label-required--indicator{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-color-status-danger);padding-inline:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.internal-label-required--indicator:hover{cursor:help}.internal-label--text{line-height:1}:host([scale=s]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label--text{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale]))) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label--text{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label--text{font-size:var(--calcite-font-size-relative-md)}.validation-container{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch}:host(:is([scale=m],:not([scale]))) .validation-container,:host([scale=l]) .validation-container{padding-block-start:.5rem}:host([scale=s]) .validation-container{padding-block-start:.25rem}:host([hidden]){display:none}[hidden]{display:none}`, C = {
  contentBottom: "content-bottom",
  contentTop: "content-top"
}, o = {
  inputContainer: "input-container",
  input: "input",
  contentContainer: "content-container",
  contentAnimation: "content-animation",
  content: "content",
  contentHidden: "content--hidden",
  floatingUIContainer: "floating-ui-container",
  floatingUIContainerActive: "floating-ui-container--active"
}, $ = "autocomplete", A = {
  validationMessage: "autocompleteValidationMessage",
  input: (h) => `${$}-input-${h}`,
  list: (h) => `${$}-list-${h}`
}, X = "calcite-autocomplete-item-group", Z = "calcite-autocomplete-item";
class k extends T {
  constructor() {
    super(), this.guid = H(), this.attributeWatch = w(["autofocus", "enterkeyhint", "inputmode"], this.handleGlobalAttributesChanged), this.direction = z(), this.floatingUi = U({
      type: "menu"
    })(this), this.formSupport = N({
      inputType: "text"
    })(this), this.listId = A.list(this.guid), this.messages = P(), this.transitionProp = "opacity", this.transitionRef = p(), this.defaultSlotRef = p(), this.listboxRef = p(), this.listboxOptionRefs = /* @__PURE__ */ new Map(), this.focusSetter = W()(this).setFocus, this.resizeObserver = q("resize", () => {
      this.setFloatingElSize();
    }), this.interactiveContainer = _(this), this.topLayer = K({
      target: () => this.floatingEl
    })(this), this.activeIndex = -1, this.hasContentBottom = !1, this.hasContentTop = !1, this.items = [], this.groups = [], this.alignment = "start", this.disabled = !1, this.iconFlipRtl = !1, this.loading = !1, this.open = !1, this.overlayPositioning = "absolute", this.placement = b, this.readOnly = !1, this.required = !1, this.scale = "m", this.status = "idle", this.topLayerDisabled = !1, this.value = "", this.calciteAutocompleteBeforeClose = l({ cancelable: !1 }), this.calciteAutocompleteBeforeOpen = l({ cancelable: !1 }), this.calciteAutocompleteChange = l({ cancelable: !1 }), this.calciteAutocompleteClose = l({ cancelable: !1 }), this.calciteAutocompleteOpen = l({ cancelable: !1 }), this.calciteAutocompleteTextChange = l({ cancelable: !1 }), this.calciteAutocompleteTextInput = l({ cancelable: !1 }), Y(this), this.listen("focusout", this.handleFocusOut), this.listen("calciteInternalInputClear", this.handleInputClear), this.listen("calciteAutocompleteItemSelect", this.handleAutocompleteItemSelect), this.listen("calciteInternalAutocompleteItemChange", this.handleAutocompleteItemChange), this.listen("calciteInternalAutocompleteItemGroupItemsChange", this.handleAutocompleteItemGroupItemsChange);
  }
  static {
    this.properties = { affixWidth: 32, activeDescendantElement: 16, activeIndex: 16, hasContentBottom: 16, hasContentTop: 16, items: 16, groups: 16, alignment: 131, autocomplete: 1, disabled: 135, flipPlacements: 0, form: 3, icon: [3, { converter: f }], iconFlipRtl: 135, inputValue: 1, label: 1, labelText: 1, loading: 135, maxLength: 11, messageOverrides: 0, minLength: 11, name: 3, open: 135, overlayPositioning: 131, pattern: 1, placeholder: 1, placement: 131, prefixText: 1, readOnly: 135, required: 135, scale: 131, status: 131, suffixText: 1, topLayerDisabled: 135, validationIcon: [3, { converter: f }], validationMessage: 1, validity: 32, value: 129 };
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.styles = [Q, J];
  }
  get affixWidth() {
    return this.referenceEl?.affixWidth;
  }
  get isOpen() {
    return this.open && (this.hasContentTop || this.hasContentBottom || this.items.length > 0);
  }
  get enabledItems() {
    return this.items.filter((t) => !t.disabled);
  }
  async reposition(t = !1) {
    return this.floatingUi.reposition(t);
  }
  async scrollContentTo(t) {
    this.transitionRef.value?.scrollTo(t);
  }
  async selectText() {
    return this.referenceEl?.selectText();
  }
  async setFocus(t) {
    return this.focusSetter(() => this.referenceEl, t);
  }
  load() {
    this.listenOn(document, "click", this.documentClickHandler);
  }
  willUpdate(t) {
    t.has("disabled") && (this.hasUpdated || this.disabled !== !1) && this.handleDisabledChange(this.disabled), t.has("open") && t.get("open") !== this.open && (this.hasUpdated || this.open !== !1) && this.openHandler(), t.has("value") && this.hasUpdated && this.selectedItemsHandler(), (t.has("overlayPositioning") && (this.hasUpdated || this.overlayPositioning !== "absolute") || t.has("placement") && (this.hasUpdated || this.placement !== b)) && this.reposition(!0);
    let e = !1;
    t.has("inputValue") && (this.hasUpdated || this.inputValue) && (this.inputValueMatchPattern = this.inputValue ? new RegExp(`(${L(this.inputValue)})`, "i") : void 0, this.updateItems(), this.updateGroups(), e = !0), !e && t.has("scale") && (this.hasUpdated || this.scale !== "m") && (this.updateItems(), this.updateGroups(), e = !0), !e && t.has("activeIndex") && (this.hasUpdated || this.activeIndex !== -1) && this.updateItems();
  }
  updated() {
    this.syncActiveDescendantElement();
  }
  loaded() {
    this.getAllItems(), this.floatingUi.connect();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  setFloatingElSize() {
    const { referenceEl: t, floatingEl: e } = this;
    !t || !e || (e.style.inlineSize = `${t.clientWidth}px`);
  }
  handleGlobalAttributesChanged() {
    this.requestUpdate();
  }
  handleDisabledChange(t) {
    t || (this.open = !1);
  }
  selectedItemsHandler() {
    this.items.forEach((t) => {
      const e = t.value === this.value;
      t.selected !== e && (t.selected = e);
    });
  }
  openHandler() {
    if (this.disabled) {
      this.open = !1;
      return;
    }
    this.open || (this.activeIndex = -1), j(this), this.setFloatingElSize(), this.reposition(!0);
  }
  async documentClickHandler(t) {
    this.disabled || t.composedPath().includes(this.el) || (this.open = !1);
  }
  async handleAutocompleteItemSelect(t) {
    this.value = t.target.value, this.selectedItemsHandler(), this.emitChange(), await this.setFocus(), this.open = !1;
  }
  handleAutocompleteItemChange(t) {
    t.stopPropagation(), this.items.length && (this.updateItems(), this.requestUpdate());
  }
  onLabelClick() {
    this.setFocus();
  }
  onBeforeOpen() {
    this.calciteAutocompleteBeforeOpen.emit(), this.topLayer.show();
  }
  onOpen() {
    this.calciteAutocompleteOpen.emit();
  }
  onBeforeClose() {
    this.calciteAutocompleteBeforeClose.emit();
  }
  onClose() {
    this.calciteAutocompleteClose.emit(), this.topLayer.hide();
  }
  emitChange() {
    this.calciteAutocompleteChange.emit();
  }
  updateGroups() {
    this.groups.forEach((t, e, a) => {
      t.scale = this.scale, t.position = e, e === 0 && (t.disableSpacing = !0);
      const i = a[e + 1];
      i && (i.disableSpacing = t.children.length === 0);
    });
  }
  updateItems() {
    this.value && this.selectedItemsHandler(), this.items.forEach((t) => {
      t.scale = this.scale, t.inputValueMatchPattern = this.inputValueMatchPattern;
    }), this.enabledItems.forEach((t, e) => {
      const a = e === this.activeIndex;
      t.active = a;
    }), this.syncActiveDescendantElement();
  }
  syncActiveDescendantElement() {
    const t = this.enabledItems[this.activeIndex];
    this.activeDescendantElement = t ? this.listboxOptionRefs.get(t.guid)?.value : void 0;
  }
  handleInputFocus() {
    this.open = !0;
  }
  handleInputClear() {
    this.open = !0;
  }
  handleFocusOut(t) {
    t.relatedTarget instanceof Node && this.el.contains(t.relatedTarget) || (this.open = !1);
  }
  handleContentMouseDown(t) {
    for (const e of t.composedPath()) {
      if (e === t.currentTarget)
        break;
      if (e instanceof Element && D(e, F))
        return;
    }
    t.preventDefault();
  }
  handleContentTopSlotChange(t) {
    this.hasContentTop = g(t);
  }
  handleContentBottomSlotChange(t) {
    this.hasContentBottom = g(t);
  }
  handleDefaultSlotChange() {
    this.getAllItems();
  }
  handleAutocompleteItemGroupItemsChange(t) {
    t.stopPropagation(), this.getAllItems();
  }
  getAllItems() {
    const t = this.defaultSlotRef.value ? v(this.defaultSlotRef.value, X) : Array.from(this.el.children).filter(M), e = this.defaultSlotRef.value ? v(this.defaultSlotRef.value, Z) : Array.from(this.el.children).filter(y), a = t.flatMap((n) => n.items ?? []), i = Array.from(new Set([...e, ...a].filter(y)));
    this.groups = t, this.items = i, this.removeStaleListboxOptionRefs(i), this.updateItems(), this.updateGroups();
  }
  removeStaleListboxOptionRefs(t) {
    const e = new Set(t.map((a) => a.guid));
    this.listboxOptionRefs.forEach((a, i) => {
      e.has(i) || this.listboxOptionRefs.delete(i);
    });
  }
  getListboxOptionRef(t) {
    let e = this.listboxOptionRefs.get(t.guid);
    return e || (e = p(), this.listboxOptionRefs.set(t.guid, e)), e;
  }
  setReferenceEl(t) {
    G(this.resizeObserver, this.referenceEl, t), this.referenceEl = t, this.floatingUi.connect();
  }
  keyDownHandler(t) {
    const { defaultPrevented: e, key: a } = t;
    if (e)
      return;
    const { open: i, activeIndex: n, enabledItems: s } = this, m = s.length && n > -1 ? s[n] : null;
    switch (a) {
      case "Escape":
        i && (this.open = !1, t.preventDefault());
        break;
      case "Tab":
        this.open = !1;
        break;
      case "Enter":
        i && m ? (m.requestSelection(), this.open = !1, t.preventDefault()) : !t.defaultPrevented && this.formSupport.active && (t.preventDefault(), this.formSupport.requestSubmit());
        break;
      case "ArrowDown":
        s.length && (this.open = !0, this.activeIndex = n !== -1 ? Math.min(n + 1, s.length - 1) : 0, this.scrollToActiveItem(), t.preventDefault());
        break;
      case "ArrowUp":
        s.length && (this.open = !0, this.activeIndex = n !== -1 ? Math.max(n - 1, 0) : s.length - 1, this.scrollToActiveItem(), t.preventDefault());
        break;
      case "Home":
        s.length && (this.open = !0, this.activeIndex = 0, this.scrollToActiveItem(), t.preventDefault());
        break;
      case "End":
        s.length && (this.open = !0, this.activeIndex = s.length - 1, this.scrollToActiveItem(), t.preventDefault());
        break;
    }
  }
  scrollToActiveItem() {
    this.enabledItems[this.activeIndex]?.scrollIntoView({ block: "nearest" });
  }
  changeHandler(t) {
    t.stopPropagation(), this.inputValue = t.target.value, this.calciteAutocompleteTextChange.emit();
  }
  inputClickHandler(t) {
    t.defaultPrevented || (this.open = !0);
  }
  inputHandler(t) {
    t.stopPropagation(), this.inputValue = t.target.value, this.open = this.inputValue?.length > 0, this.calciteAutocompleteTextInput.emit();
  }
  setFloatingEl(t) {
    this.floatingEl = t, this.floatingUi.connect();
  }
  render() {
    const { disabled: t, isOpen: e } = this, a = this.el.autofocus, i = this.el.enterKeyHint, n = this.el.inputMode;
    return this.interactiveContainer({ disabled: t, children: d`${this.labelText && B({ labelText: this.labelText, onClick: this.onLabelClick, required: this.required, tooltipText: this.messages.required }) || ""}<div class=${c(o.inputContainer)}><calcite-input .alignment=${this.alignment} .aria=${{
      activeDescendantElement: this.activeDescendantElement,
      autoComplete: "list",
      controlsElements: this.listboxRef.value ? [this.listboxRef.value] : void 0,
      expanded: e,
      hasPopup: "listbox",
      label: I(this)
    }} .autocomplete=${this.autocomplete} .autofocus=${a} class=${c(o.input)} clearable .disabled=${t} enterkeyhint=${i ?? u} .form=${this.form} .icon=${this.icon ?? !0} .iconFlipRtl=${this.iconFlipRtl} inputmode=${n ?? u} .inputRole=${"combobox"} .label=${this.label} .loading=${this.loading} .maxLength=${this.maxLength} .messageOverrides=${this.messages} .minLength=${this.minLength} .name=${this.name} @calciteInputChange=${this.changeHandler} @calciteInputInput=${this.inputHandler} @calciteInternalInputFocus=${this.handleInputFocus} @click=${this.inputClickHandler} @keydown=${this.keyDownHandler} .pattern=${this.pattern} .placeholder=${this.placeholder} .prefixText=${this.prefixText} .readOnly=${this.readOnly} .required=${this.required} .scale=${this.scale} .status=${this.status} .suffixText=${this.suffixText} type=search .value=${this.inputValue} ${r(this.setReferenceEl)}></calcite-input>${this.renderListBox()}<div class=${c({
      [o.contentContainer]: !0,
      [o.floatingUIContainer]: !0,
      [o.floatingUIContainerActive]: e
    })} popover=manual ${r(this.setFloatingEl)}><div class=${c({
      [o.contentAnimation]: !0,
      [x.animation]: !0,
      [x.animationActive]: e
    })} ${r(this.transitionRef)}><div class=${c({ [o.content]: !0, [o.contentHidden]: !e })} @mousedown=${this.handleContentMouseDown}><slot name=${C.contentTop} @slotchange=${this.handleContentTopSlotChange}></slot><slot aria-hidden=true @slotchange=${this.handleDefaultSlotChange} ${r(this.defaultSlotRef)}></slot><slot name=${C.contentBottom} @slotchange=${this.handleContentBottomSlotChange}></slot></div></div></div></div>${this.validationMessage && this.status === "invalid" ? V({ icon: this.validationIcon, id: A.validationMessage, message: this.validationMessage, scale: this.scale, status: this.status }) : null}` });
  }
  renderListBox() {
    return d`<ul .ariaLabel=${I(this)} aria-live=polite class=${c(E.screenReaderText)} id=${this.listId ?? u} role=listbox tabindex=-1 ${r(this.listboxRef)}>${this.renderListBoxOptions()}</ul>`;
  }
  renderListBoxOptions() {
    return R(this.items.filter((t) => !!(t.label || t.heading)), (t) => t.guid, (t) => d`<li .ariaDisabled=${t.disabled} .ariaLabel=${t.label} .ariaSelected=${t.selected} role=option tabindex=-1 ${r(this.getListboxOptionRef(t))}>${t.heading}${t.description}</li>`);
  }
}
O("calcite-autocomplete", k);
const Ct = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Autocomplete: k
}, Symbol.toStringTag, { value: "Module" }));
export {
  C as S,
  Ct as a
};
