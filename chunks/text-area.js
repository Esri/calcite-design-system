/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as y, L as z, c as g, H as k, s as r, b as n, n as l, C as w, d as S } from "./index.js";
import { l as C } from "./live.js";
import { t as L } from "./throttle.js";
import { e as v, n as h } from "./ref.js";
import { b as $ } from "./index2.js";
import { g as E } from "./label.js";
import { u as A } from "./useLabel.js";
import { s as u } from "./dom.js";
import { n as d } from "./locale.js";
import { c as O, u as T } from "./observers.js";
import { g as H } from "./guid.js";
import { I } from "./InternalLabel.js";
import { V as R } from "./Validation.js";
import { u as M } from "./useT9n.js";
import { u as W } from "./useCancelable.js";
import { u as F } from "./useFocusable.js";
import { u as j } from "./useInteractive.js";
import { u as q } from "./useForm.js";
import { s as D } from "./screen-reader.js";
const a = {
  characterLimit: "character-limit",
  content: "content",
  container: "container",
  footer: "footer",
  characterOverLimit: "character--over-limit",
  readOnly: "readonly",
  textAreaInvalid: "text-area--invalid",
  footerSlotted: "footer--slotted",
  hide: "hide",
  footerEndSlotOnly: "footer--end-only",
  textArea: "text-area",
  textAreaOnly: "text-area--only",
  wrapper: "wrapper",
  loaderContainer: "loader-container",
  loader: "loader"
}, p = {
  validationMessage: "textAreaValidationMessage"
}, x = {
  footerStart: "footer-start",
  footerEnd: "footer-end"
}, N = 100, m = Object.freeze({ height: 0, width: 0 }), V = y`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:inline-block;position:relative;inline-size:100%;block-size:100%;box-sizing:border-box;--calcite-internal-text-area-border-color: var(--calcite-text-area-border-color, var(--calcite-color-border-input));--calcite-internal-text-area-footer-border-color: var( --calcite-text-area-footer-border-color, var(--calcite-internal-text-area-border-color) );--calcite-internal-text-area-corner-radius: var(--calcite-text-area-corner-radius, var(--calcite-corner-radius));--calcite-internal-text-area-shadow: var(--calcite-text-area-shadow, var(--calcite-shadow-none));--calcite-internal-text-area-footer-background-color: var( --calcite-text-area-footer-background-color, var(--calcite-text-area-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))) );--calcite-internal-text-area-block-size: inherit;min-block-size:var(--calcite-text-area-min-height, calc(2 * var(--calcite-internal-text-area-padding-block) + 2 * var(--calcite-border-width-sm)));min-inline-size:var(--calcite-text-area-min-width, 12rem)}.wrapper{block-size:100%;inline-size:100%;box-sizing:border-box;box-shadow:var(--calcite-internal-text-area-shadow);border-radius:var(--calcite-internal-text-area-corner-radius)}.text-area,.footer{font-size:var(--calcite-text-area-font-size, var(--calcite-font-size-relative-base));padding-block:var(--calcite-internal-text-area-padding-block);padding-inline:var(--calcite-internal-text-area-padding-inline)}.footer{background-color:var(--calcite-internal-text-area-footer-background-color);border-radius:0 0 var(--calcite-internal-text-area-corner-radius) var(--calcite-internal-text-area-corner-radius)}.text-area{position:relative;display:block;box-sizing:border-box;inline-size:100%;margin:0;--calcite-internal-text-area-border-block-end-color: var(--calcite-internal-text-area-border-color);border:var(--calcite-border-width-sm) solid var(--calcite-internal-text-area-border-color);border-block-end-color:var(--calcite-internal-text-area-border-block-end-color);color:var(--calcite-text-area-text-color, var(--calcite-color-text-1));font-family:inherit;line-height:var(--calcite-font-line-height-base);max-block-size:var(--calcite-text-area-max-height);min-block-size:calc(var(--calcite-text-area-min-height, 0px) - var(--calcite-internal-text-area-footer-min-height, 0px));max-inline-size:var(--calcite-text-area-max-width);min-inline-size:var(--calcite-text-area-min-width, 12rem);background-color:var(--calcite-text-area-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-radius:var(--calcite-internal-text-area-corner-radius) var(--calcite-internal-text-area-corner-radius) 0 0}.text-area::placeholder{font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal))}@media screen and (max-width:480px){.text-area{resize:none}}.text-area:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.text-area.text-area--invalid{--calcite-internal-text-area-border-color: var(--calcite-color-status-danger)}.text-area.text-area--invalid:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-status-danger);outline-offset:calc(-1 * var(--calcite-theme-space-base, var(--calcite-spacing-base)) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.text-area.footer--slotted{min-inline-size:18rem}.text-area.text-area--only{border-radius:var(--calcite-internal-text-area-corner-radius)}.text-area:not(.text-area--only,.text-area--invalid){--calcite-internal-text-area-border-block-end-color: var( --calcite-text-area-divider-color, var(--calcite-color-border-3) )}.loader-container{position:relative;block-size:inherit}.loader{position:absolute;inset-block-start:0;inset-block-start:var(--calcite-theme-space-px, var(--calcite-spacing-px));inset-inline:var(--calcite-theme-space-px, var(--calcite-spacing-px))}.footer{display:flex;box-sizing:border-box;align-items:center;line-height:var(--calcite-font-line-height-base);border:var(--calcite-border-width-sm) solid var(--calcite-internal-text-area-footer-border-color);border-block-start:var(--calcite-border-width-none);min-block-size:var(--calcite-internal-text-area-footer-min-height)}.character-limit{display:flex;justify-content:flex-end;align-items:center;white-space:nowrap;font-size:var(--calcite-text-area-font-size, var(--calcite-font-size-relative-base));font-weight:var(--calcite-font-weight-regular);color:var(--calcite-text-area-character-limit-text-color, var(--calcite-color-text-2));padding-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}.character--over-limit{font-weight:var(--calcite-font-weight-semibold);color:var(--calcite-color-status-danger)}.readonly{background-color:var(--calcite-text-area-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)));font-weight:var(--calcite-font-weight-medium)}.footer.readonly{background-color:var(--calcite-internal-text-area-footer-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}.content,.hide{display:none}.container{display:flex;justify-content:space-between;inline-size:100%}.footer--end-only{justify-content:flex-end}.text-area.text-area--only{block-size:var(--calcite-internal-text-area-block-size, 100%);min-block-size:var(--calcite-text-area-min-height, 0)}:host([resize=none]) .text-area{resize:none}:host([resize=horizontal]) .text-area{resize:horizontal}:host([resize=vertical]) .text-area{resize:vertical}:host([scale=s]){--calcite-internal-text-area-padding-block: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));--calcite-internal-text-area-padding-inline: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-text-area-footer-min-height: 1.75rem}:host([scale=s]) .text-area,:host([scale=s]) .footer,:host([scale=s]) .character-limit{font-size:var(--calcite-text-area-font-size, var(--calcite-font-size-relative-sm))}:host([scale=s]) .character-limit{padding-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))){--calcite-internal-text-area-padding-block: var(--calcite-theme-space-sm, var(--calcite-spacing-sm));--calcite-internal-text-area-padding-inline: var(--calcite-theme-space-md, var(--calcite-spacing-md));--calcite-internal-text-area-footer-min-height: 2.25rem}:host([scale=l]){--calcite-internal-text-area-padding-block: var(--calcite-theme-space-md, var(--calcite-spacing-md));--calcite-internal-text-area-padding-inline: var(--calcite-theme-space-lg, var(--calcite-spacing-lg));--calcite-internal-text-area-footer-min-height: 2.75rem}:host([scale=l]) .text-area,:host([scale=l]) .footer,:host([scale=l]) .character-limit{font-size:var(--calcite-text-area-font-size, var(--calcite-font-size-relative-md))}:host([scale=l]) .character-limit{padding-inline-start:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([status=invalid]){--calcite-internal-text-area-border-color: var(--calcite-color-status-danger)}:host([status=invalid]) .text-area:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-status-danger);outline-offset:calc(-1 * var(--calcite-theme-space-base, var(--calcite-spacing-base)) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}:host([disabled]) .text-area,:host([disabled]) .footer{opacity:var(--calcite-opacity-half)}.internal-label-alignment--center{align-items:center}.internal-label-alignment--end{align-items:end}.internal-label--container{display:flex;justify-content:space-between;color:var(--calcite-color-text-1)}.internal-label-required--indicator{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-color-status-danger);padding-inline:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.internal-label-required--indicator:hover{cursor:help}.internal-label--text{line-height:1}:host([scale=s]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label--text{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale]))) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label--text{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label--text{font-size:var(--calcite-font-size-relative-md)}.validation-container{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch}:host(:is([scale=m],:not([scale]))) .validation-container,:host([scale=l]) .validation-container{padding-block-start:.5rem}:host([scale=s]) .validation-container{padding-block-start:.25rem}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}:host([hidden]){display:none}[hidden]{display:none}::placeholder{font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));color:var(--calcite-text-area-placeholder-text-color, var(--calcite-color-text-3))}`;
class B extends z {
  constructor() {
    super(), this.attributeWatch = $(["autofocus", "spellcheck"], this.handleGlobalAttributesChanged), this.footerRef = v(), this.loaderContainerRef = v(), this.formSupport = q({
      inputType: "text"
    })(this), this.guid = H(), this.resizeObserver = O("resize", async () => {
      await this.componentOnReady();
      const { textAreaHeight: e, textAreaWidth: t, loaderHeight: i, elWidth: o, footerHeight: s, footerWidth: c } = this.getHeightAndWidthOfElements();
      if (c > 0 && c !== t && (this.footerRef.value.style.width = `${t}px`), this.resize === "none")
        return;
      const { width: f, height: b } = getComputedStyle(this.el);
      this.dimensionsDiffer(o, t) && f !== "auto" && this.updateSizeToAuto("width"), i > 0 && e > 0 && s > 0 && this.dimensionsDiffer(i, e + s) && b !== "auto" && this.updateSizeToAuto("height");
    }), this.cancelable = W()(this), this.updateSizeToAuto = L((e) => {
      this.el.style[e] = "auto";
    }, N, { edges: ["trailing"] }), this.messages = M({ blocking: !0 }), this.focusSetter = F()(this).setFocus, this.interactiveContainer = j(this), this.endSlotHasElements = !1, this.startSlotHasElements = !1, this.disabled = !1, this.groupSeparator = !1, this.limitText = !1, this.loading = !1, this.readOnly = !1, this.required = !1, this.resize = "both", this.scale = "m", this.status = "idle", this.value = "", this.wrap = "soft", this.calciteTextAreaChange = g(), this.calciteTextAreaInput = g(), A(this);
  }
  static {
    this.properties = { endSlotHasElements: 16, startSlotHasElements: 16, columns: 11, disabled: 135, form: 3, groupSeparator: 135, label: 1, labelText: 1, limitText: 135, loading: 135, maxLength: 11, messageOverrides: 0, minLength: 11, name: 3, numberingSystem: 1, placeholder: 1, readOnly: 135, required: 135, resize: 131, rows: 11, scale: 131, status: 131, validationIcon: [3, { converter: k }], validationMessage: 1, validity: 32, value: 129, wrap: 131 };
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.styles = [V, D];
  }
  async selectText() {
    await this.componentOnReady(), this.textAreaEl?.select();
  }
  async setFocus(e) {
    return this.focusSetter(() => this.textAreaEl, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.cancelable.add(this.updateSizeToAuto);
  }
  willUpdate(e) {
    let t = !1;
    (e.has("messages") || e.has("numberingSystem") || e.has("groupSeparator")) && (t = !0), (e.has("value") || e.has("maxLength") || t) && (this.updateNumberFormatter(), this.localizedCharacterLengthObj = this.getLocalizedCharacterLength(), this.formSupport.setCustomValidity(this.isCharacterLimitExceeded() ? this.replacePlaceholdersInMessages() : ""));
  }
  updated() {
    this.setTextAreaHeight();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  dimensionsDiffer(e, t) {
    return Math.abs(e - t) > 1;
  }
  updateNumberFormatter() {
    d.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      signDisplay: "never",
      useGrouping: this.groupSeparator
    };
  }
  handleGlobalAttributesChanged() {
    this.requestUpdate();
  }
  onLabelClick() {
    this.setFocus();
  }
  handleInput(e) {
    this.value = e.target.value, this.calciteTextAreaInput.emit();
  }
  handleChange() {
    this.calciteTextAreaChange.emit();
  }
  contentSlotChangeHandler() {
    this.value || this.el.childNodes.forEach((t) => {
      t.nodeName === "#text" && t.nodeValue && (this.value = t.nodeValue.trim());
    });
  }
  getLocalizedCharacterLength() {
    const e = this.value?.length.toString() || "0", t = this.maxLength?.toString() || "0";
    return this.numberingSystem === "latn" ? { currentLength: e, maxLength: t } : {
      currentLength: d.localize(e),
      maxLength: d.localize(t)
    };
  }
  setTextAreaEl(e) {
    T(this.resizeObserver, this.textAreaEl, e), this.textAreaEl = e;
  }
  setTextAreaHeight() {
    const { textAreaHeight: e, loaderHeight: t, footerHeight: i } = this.getHeightAndWidthOfElements();
    t <= 0 || e <= 0 || i <= 0 || this.dimensionsDiffer(e + i, t) && (this.textAreaEl.style.height = `${t - i}px`);
  }
  getHeightAndWidthOfElements() {
    const { height: e, width: t } = this.textAreaEl ? this.textAreaEl.getBoundingClientRect() : m, { height: i } = this.loaderContainerRef.value ? this.loaderContainerRef.value.getBoundingClientRect() : m, { width: o } = this.el.getBoundingClientRect(), { height: s, width: c } = this.footerRef.value ? this.footerRef.value.getBoundingClientRect() : m;
    return {
      textAreaHeight: e,
      textAreaWidth: t,
      loaderHeight: i,
      elWidth: o,
      footerHeight: s,
      footerWidth: c
    };
  }
  replacePlaceholdersInMessages() {
    return this.messages.tooLong.replace("{maxLength}", this.localizedCharacterLengthObj.maxLength).replace("{currentLength}", this.localizedCharacterLengthObj.currentLength);
  }
  isCharacterLimitExceeded() {
    return this.maxLength !== void 0 && this.value?.length > this.maxLength || !1;
  }
  render() {
    const e = this.startSlotHasElements || this.endSlotHasElements || !!this.maxLength, t = n`<div class=${r(a.loader)}><calcite-progress .label=${this.messages.loading} type=indeterminate></calcite-progress></div>`;
    return this.interactiveContainer({ disabled: this.disabled, children: n`<div class=${r(a.wrapper)}>${this.labelText && I({ labelText: this.labelText, onClick: this.onLabelClick, required: this.required, tooltipText: this.messages.required }) || ""}<div class=${r(a.loaderContainer)} ${h(this.loaderContainerRef)}>${this.loading ? t : null}<textarea aria-describedby=${this.guid ?? l} aria-errormessage=${p.validationMessage} .ariaInvalid=${this.status === "invalid" || this.isCharacterLimitExceeded()} .ariaLabel=${E(this)} .autofocus=${this.el.autofocus} class=${r({
      [a.textArea]: !0,
      [a.readOnly]: this.readOnly,
      [a.textAreaInvalid]: this.isCharacterLimitExceeded(),
      [a.footerSlotted]: this.endSlotHasElements && this.startSlotHasElements,
      [a.textAreaOnly]: !e
    })} .cols=${this.columns} .disabled=${this.disabled} maxlength=${(this.limitText ? this.maxLength : void 0) ?? l} name=${this.name ?? l} @change=${this.handleChange} @input=${this.handleInput} placeholder=${this.placeholder ?? l} .readOnly=${this.readOnly} .required=${this.required} .rows=${this.rows} spellcheck=${this.el.spellcheck ?? l} .value=${C(this.value ?? "")} wrap=${this.wrap ?? l} ${h(this.setTextAreaEl)}></textarea><span class=${r({ [a.content]: !0 })}><slot @slotchange=${this.contentSlotChangeHandler}></slot></span><footer class=${r({
      [a.footer]: !0,
      [a.readOnly]: this.readOnly,
      [a.hide]: !e
    })} ${h(this.footerRef)}><div class=${r({
      [a.container]: !0,
      [a.footerEndSlotOnly]: !this.startSlotHasElements && this.endSlotHasElements
    })}><slot name=${x.footerStart} @slotchange=${(i) => this.startSlotHasElements = u(i)}></slot><slot name=${x.footerEnd} @slotchange=${(i) => this.endSlotHasElements = u(i)}></slot></div>${this.renderCharacterLimit()}</footer>${this.isCharacterLimitExceeded() && n`<span aria-live=polite class=${r(w.screenReaderText)} id=${this.guid ?? l}>${this.replacePlaceholdersInMessages()}</span>` || ""}</div>${this.validationMessage && this.status === "invalid" ? R({ icon: this.validationIcon, id: p.validationMessage, message: this.validationMessage, scale: this.scale, status: this.status }) : null}</div>` });
  }
  renderCharacterLimit() {
    return this.maxLength ? n`<span class=${r(a.characterLimit)}><span class=${r({
      [a.characterOverLimit]: this.isCharacterLimitExceeded()
    })}>${this.localizedCharacterLengthObj.currentLength}</span>/${this.localizedCharacterLengthObj.maxLength}</span>` : null;
  }
}
S("calcite-text-area", B);
export {
  B as TextArea
};
