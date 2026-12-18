/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as p, L as h, c as o, H as g, s as t, b as c, d as v } from "./index.js";
import { e as l, n as s } from "./ref.js";
import { A as r, s as m } from "./dom.js";
import { K as u, a as f } from "./resources2.js";
import { t as b } from "./openCloseComponent.js";
import { g as k } from "./component.js";
import { u as x } from "./useT9n.js";
import { u as y } from "./useFocusable.js";
const a = {
  title: "title",
  message: "message",
  link: "link",
  actionsEnd: "actions-end"
}, i = {
  actionsEnd: "actions-end",
  close: "notice-close",
  container: "container",
  content: "notice-content",
  icon: "notice-icon"
}, z = p`:host([scale=s]){--calcite-notice-spacing-token-small: var(--calcite-space-sm);--calcite-notice-spacing-token-large: var(--calcite-space-md)}:host([scale=s]) .container slot[name=title]::slotted(*),:host([scale=s]) .container *::slotted([slot=title]){font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=s]) .container slot[name=message]::slotted(*),:host([scale=s]) .container *::slotted([slot=message]){font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=s]) ::slotted(calcite-link){font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug)}:host(:is([scale=m],:not([scale]))){--calcite-notice-spacing-token-small: var(--calcite-space-md);--calcite-notice-spacing-token-large: var(--calcite-space-lg)}:host(:is([scale=m],:not([scale]))) .container slot[name=title]::slotted(*),:host(:is([scale=m],:not([scale]))) .container *::slotted([slot=title]){font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-relative-snug)}:host(:is([scale=m],:not([scale]))) .container slot[name=message]::slotted(*),:host(:is([scale=m],:not([scale]))) .container *::slotted([slot=message]){font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-relative-snug)}:host(:is([scale=m],:not([scale]))) ::slotted(calcite-link){font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=l]){--calcite-notice-spacing-token-small: var(--calcite-space-lg);--calcite-notice-spacing-token-large: var(--calcite-space-xl)}:host([scale=l]) .container slot[name=title]::slotted(*),:host([scale=l]) .container *::slotted([slot=title]){font-size:var(--calcite-font-size-relative-lg);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=l]) .container slot[name=message]::slotted(*),:host([scale=l]) .container *::slotted([slot=message]){font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=l]) ::slotted(calcite-link){font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-relative-snug)}:host([scale=l]) .notice-close{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .actions-end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));gap:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([width=auto],:not([width]))){inline-size:auto}:host([width=full]){inline-size:100%}:host{margin-inline:auto;display:none;max-inline-size:100%;align-items:center}.container{pointer-events:none;margin-block:var(--calcite-space-none);box-sizing:border-box;display:flex;inline-size:100%;opacity:0;overflow:hidden;max-block-size:0;transition-property:opacity,max-block-size;transition-duration:var(--calcite-animation-timing);text-align:start;border-radius:var(--calcite-notice-corner-radius, var(--calcite-corner-radius-sm));box-shadow:var(--calcite-notice-shadow, var(--calcite-shadow-none))}:host{display:flex}:host([open]) .container{pointer-events:auto;max-block-size:100%;align-items:center;opacity:var(--calcite-opacity-full);overflow:visible}@starting-style{:host([open]) .container{opacity:0;max-block-size:0}}:host([open]:is([appearance=outline-fill],:not([appearance]))) .container{border:var(--calcite-border-width-sm) solid}.container slot[name=title]::slotted(*),.container *::slotted([slot=title]){margin:var(--calcite-space-none);font-weight:var(--calcite-font-weight-medium);color:var(--calcite-notice-title-text-color, var(--calcite-color-text-1))}.container slot[name=message]::slotted(*),.container *::slotted([slot=message]){margin:var(--calcite-space-none);display:inline;font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));color:var(--calcite-notice-content-text-color, var(--calcite-color-text-2))}:host(:not([kind=neutral])[appearance=solid]) .container slot[name=title]::slotted(*),:host(:not([kind=neutral])[appearance=solid]) .container *::slotted([slot=title]){color:var(--calcite-notice-title-text-color, var(--calcite-color-text-inverse))}:host(:not([kind=neutral])[appearance=solid]) .container slot[name=message]::slotted(*),:host(:not([kind=neutral])[appearance=solid]) .container *::slotted([slot=message]){color:var(--calcite-notice-content-text-color, var(--calcite-color-text-inverse))}.notice-content{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;box-sizing:border-box;padding-inline:var(--calcite-notice-spacing-token-large);flex:0 0 auto;display:flex;min-inline-size:var(--calcite-space-none);flex-direction:column;overflow-wrap:break-word;flex:1 1 0;padding-block:var(--calcite-notice-spacing-token-small);padding-inline:0 var(--calcite-notice-spacing-token-large)}.notice-content:first-of-type:not(:only-child){padding-inline-start:var(--calcite-notice-spacing-token-large)}.notice-content:only-of-type{padding-block:var(--calcite-notice-spacing-token-small);padding-inline:var(--calcite-notice-spacing-token-large)}.notice-icon{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;box-sizing:border-box;padding-block:var(--calcite-notice-spacing-token-small);padding-inline:var(--calcite-notice-spacing-token-large);flex:0 0 auto;display:flex;align-items:center;padding-inline:var(--calcite-notice-spacing-token-small)}.notice-close{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;display:flex;cursor:pointer;align-items:center;box-sizing:border-box;flex:0 0 auto;margin-inline-end:var(--calcite-theme-space-xs, var(--calcite-spacing-xs));--calcite-action-background-color: var(--calcite-notice-close-background-color);--calcite-action-background-color-hover: var(--calcite-notice-close-background-color-hover);--calcite-action-background-color-press: var(--calcite-notice-close-background-color-press);--calcite-action-text-color: var(--calcite-notice-close-icon-color, var(--calcite-color-text-3));--calcite-action-text-color-press: var(--calcite-notice-close-icon-color-hover)}.actions-end{display:flex;align-items:center;flex:0 0 auto;margin-inline-end:var(--calcite-theme-space-xs, var(--calcite-spacing-xs));gap:var(--calcite-theme-space-xs, var(--calcite-spacing-xs))}:host(:is([kind=brand],:not([kind])):is([appearance=outline-fill],:not([appearance]))) .container{border-color:var(--calcite-notice-border-color, rgb(from var(--calcite-color-brand) r g b/var(--calcite-opacity-half)));background-color:var(--calcite-notice-background-color, color-mix(in srgb, var(--calcite-color-brand) 5%, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))))}:host(:is([kind=brand],:not([kind])):is([appearance=outline-fill],:not([appearance]))) .notice-icon,:host(:is([kind=brand],:not([kind]))[appearance=transparent]) .notice-icon{color:var(--calcite-color-brand)}:host([kind=info]:is([appearance=outline-fill],:not([appearance]))) .container{border-color:var(--calcite-notice-border-color, rgb(from var(--calcite-color-status-info) r g b/var(--calcite-opacity-half)));background-color:var(--calcite-notice-background-color, color-mix(in srgb, var(--calcite-color-status-info) 5%, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))))}:host([kind=info]:is([appearance=outline-fill],:not([appearance]))) .notice-icon,:host([kind=info][appearance=transparent]) .notice-icon{color:var(--calcite-color-status-info)}:host([kind=danger]:is([appearance=outline-fill],:not([appearance]))) .container{border-color:var(--calcite-notice-border-color, rgb(from var(--calcite-color-status-danger) r g b/var(--calcite-opacity-half)));background-color:var(--calcite-notice-background-color, color-mix(in srgb, var(--calcite-color-status-danger) 5%, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))))}:host([kind=danger]:is([appearance=outline-fill],:not([appearance]))) .notice-icon,:host([kind=danger][appearance=transparent]) .notice-icon{color:var(--calcite-color-status-danger)}:host([kind=success]:is([appearance=outline-fill],:not([appearance]))) .container{border-color:var(--calcite-notice-border-color, rgb(from var(--calcite-color-status-success) r g b/var(--calcite-opacity-half)));background-color:var(--calcite-notice-background-color, color-mix(in srgb, var(--calcite-color-status-success) 5%, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))))}:host([kind=success]:is([appearance=outline-fill],:not([appearance]))) .notice-icon,:host([kind=success][appearance=transparent]) .notice-icon{color:var(--calcite-color-status-success)}:host([kind=warning]:is([appearance=outline-fill],:not([appearance]))) .container{border-color:var(--calcite-notice-border-color, rgb(from var(--calcite-color-status-warning) r g b/var(--calcite-opacity-half)));background-color:var(--calcite-notice-background-color, color-mix(in srgb, var(--calcite-color-status-warning) 5%, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))))}:host([kind=warning]:is([appearance=outline-fill],:not([appearance]))) .notice-icon,:host([kind=warning][appearance=transparent]) .notice-icon{color:var(--calcite-color-status-warning)}:host([kind=neutral]:is([appearance=outline-fill],:not([appearance]))) .container{border-color:var(--calcite-color-border-2);background-color:var(--calcite-notice-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}:host([kind=neutral]) .notice-icon{color:var(--calcite-color-text-3)}:host([appearance=transparent]) .container{background-color:transparent}:host([hidden]){display:none}[hidden]{display:none}`;
class w extends h {
  constructor() {
    super(...arguments), this.closeButtonRef = l(), this.transitionProp = "opacity", this.transitionRef = l(), this.messages = x(), this.focusSetter = y()(this).setFocus, this.hasActionEnd = !1, this.appearance = "outline-fill", this.closable = !1, this.iconFlipRtl = !1, this.kind = "brand", this.open = !1, this.scale = "m", this.width = "auto", this.calciteNoticeBeforeClose = o({ cancelable: !1 }), this.calciteNoticeBeforeOpen = o({ cancelable: !1 }), this.calciteNoticeClose = o({ cancelable: !1 }), this.calciteNoticeOpen = o({ cancelable: !1 });
  }
  static {
    this.properties = { hasActionEnd: 16, appearance: 131, closable: 135, icon: [3, { converter: g }], iconFlipRtl: 135, kind: 131, messageOverrides: 0, open: 135, scale: 131, width: 131 };
  }
  static {
    this.styles = z;
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el.querySelector("calcite-link") || this.closeButtonRef.value, e);
  }
  async load() {
    this.kindIcons = { ...f, brand: u.brand }, this.requestedIcon = r(this.kindIcons, this.icon, this.kind);
  }
  willUpdate(e) {
    e.has("open") && e.get("open") !== this.open && (this.hasUpdated || this.open !== !1) && b(this), (e.has("icon") || e.has("kind") && (this.hasUpdated || this.kind !== "brand")) && (this.requestedIcon = r(this.kindIcons, this.icon, this.kind));
  }
  onBeforeClose() {
    this.calciteNoticeBeforeClose.emit();
  }
  onBeforeOpen() {
    this.calciteNoticeBeforeOpen.emit();
  }
  onClose() {
    this.calciteNoticeClose.emit();
  }
  onOpen() {
    this.calciteNoticeOpen.emit();
  }
  close() {
    this.open = !1;
  }
  handleActionsEndSlotChange(e) {
    this.hasActionEnd = m(e);
  }
  render() {
    const { open: e } = this, n = !e;
    this.el.inert = n;
    const d = c`<calcite-action class=${t(i.close)} icon=x @click=${this.close} .scale=${this.scale} .text=${this.messages.close} ${s(this.closeButtonRef)}></calcite-action>`;
    return c`<div class=${t(i.container)} ${s(this.transitionRef)}>${this.requestedIcon ? c`<div class=${t(i.icon)}><calcite-icon .flipRtl=${this.iconFlipRtl} .icon=${this.requestedIcon} .scale=${k(this.scale)}></calcite-icon></div>` : null}<div class=${t(i.content)}><slot name=${a.title}></slot><slot name=${a.message}></slot><slot name=${a.link}></slot></div><div class=${t(i.actionsEnd)} .hidden=${!this.hasActionEnd}><slot name=${a.actionsEnd} @slotchange=${this.handleActionsEndSlotChange}></slot></div>${this.closable ? d : null}</div>`;
  }
}
v("calcite-notice", w);
export {
  w as Notice
};
