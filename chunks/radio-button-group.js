/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as i, L as l, c as n, H as c, s as r, b as o, d } from "./index.js";
import { c as h } from "./observers.js";
import { I as m } from "./InternalLabel.js";
import { V as p } from "./Validation.js";
import { u } from "./useT9n.js";
import { u as g } from "./useFocusable.js";
import { c as a, d as v } from "./useForm.js";
const b = {
  itemWrapper: "item-wrapper"
}, t = {
  validationMessage: "radioButtonGroupValidationMessage"
}, f = i`:host{display:flex;flex-direction:column}:host>.item-wrapper{display:flex;max-inline-size:100vw}:host(:is([layout=horizontal],:not([layout])))>.item-wrapper{flex-direction:row;flex-wrap:wrap}:host(:is([layout=horizontal],:not([layout]))[scale=s])>.item-wrapper{column-gap:var(--calcite-radio-button-group-gap, var(--calcite-theme-space-lg, var(--calcite-spacing-lg)))}:host(:is([layout=horizontal],:not([layout])):is([scale=m],:not([scale])))>.item-wrapper{column-gap:var(--calcite-radio-button-group-gap, var(--calcite-theme-space-xl, var(--calcite-spacing-xl)))}:host(:is([layout=horizontal],:not([layout]))[scale=l])>.item-wrapper{column-gap:var(--calcite-radio-button-group-gap, var(--calcite-theme-space-2xl, var(--calcite-spacing-xxl)))}:host([layout=vertical])>.item-wrapper{flex-direction:column;inline-size:fit-content}:host([scale=s]) calcite-input-message{--calcite-input-message-spacing: var( --calcite-radio-button-input-message-spacing, calc(var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs)) * -1) )}:host(:is([scale=m],:not([scale]))) calcite-input-message{--calcite-input-message-spacing: var( --calcite-radio-button-input-message-spacing, calc(var(--calcite-theme-space-sm, var(--calcite-spacing-sm)) * -1) )}:host([scale=l]) calcite-input-message{--calcite-input-message-spacing: var( --calcite-radio-button-input-message-spacing, calc(var(--calcite-theme-space-md, var(--calcite-spacing-md)) * -1) )}.internal-label-alignment--center{align-items:center}.internal-label-alignment--end{align-items:end}.internal-label--container{display:flex;justify-content:space-between;color:var(--calcite-color-text-1)}.internal-label-required--indicator{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-color-status-danger);padding-inline:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.internal-label-required--indicator:hover{cursor:help}.internal-label--text{line-height:1}:host([scale=s]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label--text{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale]))) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label--text{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label--text{font-size:var(--calcite-font-size-relative-md)}.validation-container{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch}:host(:is([scale=m],:not([scale]))) .validation-container,:host([scale=l]) .validation-container{padding-block-start:.5rem}:host([scale=s]) .validation-container{padding-block-start:.25rem}:host([hidden]){display:none}[hidden]{display:none}`;
class x extends l {
  constructor() {
    super(), this.messages = u(), this.mutationObserver = h("mutation", () => this.passPropsToRadioButtons()), this.focusSetter = g()(this).setFocus, this._disabled = !1, this.disabledWasSet = !1, this.radioButtons = [], this.layout = "horizontal", this.required = !1, this.scale = "m", this.selectedItem = null, this.status = "idle", this.calciteRadioButtonGroupChange = n({ cancelable: !1 }), this.listen("calciteRadioButtonChange", this.radioButtonChangeHandler), this.listen("calciteInvalid", this.handleInvalidFormEvent), this.listen("luminaFormResetCallback", () => {
      this.status === "invalid" && a(this);
    });
  }
  static {
    this.properties = { radioButtons: 16, disabled: 135, labelText: 1, layout: 131, messageOverrides: 0, name: 3, required: 135, scale: 131, selectedItem: 0, status: 131, validationIcon: [3, { converter: c }], validationMessage: 1 };
  }
  static {
    this.styles = f;
  }
  get disabled() {
    return this._disabled;
  }
  set disabled(e) {
    this._disabled = e, this.disabledWasSet = !0;
  }
  async setFocus(e) {
    return this.focusSetter(() => this.selectedItem && !this.selectedItem.disabled ? this.selectedItem : this.getFocusableRadioButton(), e);
  }
  connectedCallback() {
    super.connectedCallback(), this.mutationObserver?.observe(this.el, { childList: !0, subtree: !0 });
  }
  willUpdate(e) {
    (e.has("disabled") && (this.hasUpdated || this.disabled !== !1) || e.has("layout") && (this.hasUpdated || this.layout !== "horizontal") || e.has("scale") && (this.hasUpdated || this.scale !== "m") || e.has("status") && this.hasUpdated) && this.passPropsToRadioButtons();
  }
  loaded() {
    this.passPropsToRadioButtons();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.mutationObserver?.disconnect();
  }
  handleInvalidFormEvent(e) {
    const s = this.validationMessage || e.target.validationMessage || "";
    v(this, {
      message: s,
      icon: !0,
      status: "invalid"
    });
  }
  passPropsToRadioButtons() {
    this.radioButtons = Array.from(this.el.querySelectorAll("calcite-radio-button")), this.selectedItem = Array.from(this.radioButtons).reverse().find((e) => e.checked) ?? null, this.radioButtons.forEach((e) => {
      this.disabledWasSet && (e.disabled = this.disabled), e.name = this.name, e.required = this.required, e.scale = this.scale, e.status = this.status;
    });
  }
  getFocusableRadioButton() {
    return this.radioButtons.find((e) => !e.disabled);
  }
  radioButtonChangeHandler(e) {
    this.selectedItem = e.target, this.required && this.selectedItem && this.status === "invalid" && a(this), this.calciteRadioButtonGroupChange.emit();
  }
  render() {
    return this.el.role = "radiogroup", o`${this.labelText && m({ labelText: this.labelText, required: this.required, tooltipText: this.messages.required }) || ""}<div aria-errormessage=${t.validationMessage} .ariaInvalid=${this.status === "invalid"} .ariaRequired=${this.required} class=${r(b.itemWrapper)}><slot></slot></div>${this.validationMessage && this.status === "invalid" ? p({ icon: this.validationIcon, id: t.validationMessage, message: this.validationMessage, scale: this.scale, status: this.status }) : null}`;
  }
}
d("calcite-radio-button-group", x);
export {
  x as RadioButtonGroup
};
