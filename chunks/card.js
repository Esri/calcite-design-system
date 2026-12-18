/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as s, L as d, c as h, s as a, b as i, d as p } from "./index.js";
import { e as v, n as g } from "./ref.js";
import { g as f } from "./component.js";
import { s as c } from "./dom.js";
import { i as m } from "./key.js";
import { u } from "./useT9n.js";
import { u as b } from "./useFocusable.js";
import { u as x } from "./useInteractive.js";
import { S as n, C as t, I as r } from "./resources11.js";
import { t as w } from "./aria.js";
const k = s`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:block;max-inline-size:100%}:host([scale=s]){--calcite-internal-card-header-text-container-padding-inline: var(--calcite-space-sm);--calcite-internal-card-header-text-container-padding-block: var(--calcite-space-xs);--calcite-internal-card-header-text-container-padding-right: 0;--calcite-internal-card-heading-font-size: var(--calcite-font-size-relative-sm);--calcite-internal-card-description-font-size: var(--calcite-font-size-relative-xs);--calcite-internal-card-checkbox-wrapper-padding: var(--calcite-space-xs);--calcite-internal-card-checkbox-wrapper-margin: var(--calcite-space-xs);--calcite-internal-card-slotted-content-padding: var(--calcite-space-sm);--calcite-internal-card-footer-padding-inline: var(--calcite-space-sm);--calcite-internal-card-footer-start-end-gap: var(--calcite-space-base)}:host(:is([scale=m],:not([scale]))){--calcite-internal-card-header-text-container-padding-inline: var(--calcite-space-md);--calcite-internal-card-header-text-container-padding-block: var(--calcite-space-sm);--calcite-internal-card-header-text-container-padding-right: var(--calcite-space-base);--calcite-internal-card-heading-font-size: var(--calcite-font-size-relative-base);--calcite-internal-card-description-font-size: var(--calcite-font-size-relative-sm);--calcite-internal-card-checkbox-wrapper-padding: var(--calcite-space-sm);--calcite-internal-card-checkbox-wrapper-margin: var(--calcite-space-sm);--calcite-internal-card-slotted-content-padding: var(--calcite-space-md);--calcite-internal-card-footer-padding-inline: var(--calcite-space-md);--calcite-internal-card-footer-start-end-gap: var(--calcite-space-2xs)}:host([scale=l]){--calcite-internal-card-header-text-container-padding-inline: var(--calcite-space-lg);--calcite-internal-card-header-text-container-padding-block: var(--calcite-space-md);--calcite-internal-card-header-text-container-padding-right: var(--calcite-space-xs);--calcite-internal-card-heading-font-size: var(--calcite-font-size-relative-md);--calcite-internal-card-description-font-size: var(--calcite-font-size-relative-base);--calcite-internal-card-checkbox-wrapper-padding: var(--calcite-space-md);--calcite-internal-card-checkbox-wrapper-margin: var(--calcite-space-md);--calcite-internal-card-slotted-content-padding: var(--calcite-space-lg);--calcite-internal-card-footer-padding-inline: var(--calcite-space-lg);--calcite-internal-card-footer-start-end-gap: var(--calcite-space-sm)}.content-wrapper{position:relative;display:flex;block-size:100%;flex-direction:column;justify-content:space-between;overflow:hidden;border:var(--calcite-border-width-sm) solid var(--calcite-card-border-color, var(--calcite-color-border-3));border-radius:var(--calcite-card-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));background-color:var(--calcite-card-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));box-shadow:var(--calcite-card-shadow, var(--calcite-shadow-none));pointer-events:none}::slotted(*){pointer-events:auto}.content-wrapper:not(.non-interactive){outline-color:transparent}.content-wrapper:not(.non-interactive):focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.container{position:relative;display:flex;flex:1 1 auto;flex-direction:column}:host([loading]) .content-wrapper *:not(calcite-loader):not(.calcite-card-loader-container){pointer-events:none;opacity:0}:host([loading]) .calcite-card-loader-container{position:absolute;inset:0;display:flex;align-items:center}.header{display:flex;flex-direction:row;align-items:flex-start}.header-text-container{display:flex;flex-direction:column;inline-size:100%;justify-content:center;padding-inline:var(--calcite-internal-card-header-text-container-padding-inline);padding-block:var(--calcite-internal-card-header-text-container-padding-block)}.header-text-container:not(:only-child){padding-inline-end:var(--calcite-internal-card-header-text-container-padding-right)}.footer{display:flex;margin-block-start:auto;flex-direction:row;align-content:space-between;justify-content:space-between;padding-inline:var(--calcite-internal-card-footer-padding-inline);padding-block-start:var(--calcite-space-2xs);padding-block-end:var(--calcite-space-md)}.card-content{block-size:auto;font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug)}.has-slotted-content{padding:var(--calcite-internal-card-slotted-content-padding)}:host([selected]) .content-wrapper{border:1px solid var(--calcite-card-accent-color-selected, var(--calcite-color-brand))}slot[name=heading]::slotted(*),*::slotted([slot=heading]){color:var(--calcite-color-text-1);margin:0;font-weight:var(--calcite-font-weight-medium);line-height:var(--calcite-font-line-height-relative-snug);font-size:var(--calcite-internal-card-heading-font-size)}slot[name=description]::slotted(*),*::slotted([slot=description]){color:var(--calcite-color-text-2);margin:0;font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));line-height:var(--calcite-font-line-height-relative-snug);font-size:var(--calcite-internal-card-description-font-size)}slot[name=thumbnail]::slotted(img),img::slotted([slot=thumbnail]){min-inline-size:100%;max-inline-size:100%}slot[name=footer-start]::slotted(*),*::slotted([slot=footer-start]){font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug);align-self:center;margin-inline-end:auto}slot[name=footer-end]::slotted(*),*::slotted([slot=footer-end]){font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-relative-snug);align-self:center}.checkbox-wrapper{outline-color:transparent;cursor:pointer;pointer-events:auto;display:flex;align-items:center;justify-items:center;color:var(--calcite-card-selection-color, var(--calcite-color-text-3));padding:var(--calcite-internal-card-checkbox-wrapper-padding);margin:var(--calcite-internal-card-checkbox-wrapper-margin)}.checkbox-wrapper:hover{background-color:var(--calcite-card-selection-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)));color:var(--calcite-card-selection-color-hover, var(--calcite-color-text-2))}.checkbox-wrapper:active{background-color:var(--calcite-card-selection-background-color-press, var(--calcite-color-transparent-press))}.checkbox-wrapper calcite-icon{pointer-events:none}:host([selected]) .checkbox-wrapper{color:var(--calcite-card-accent-color-selected, var(--calcite-color-brand))}.content-wrapper:not(.non-interactive):focus .checkbox-wrapper{background-color:var(--calcite-card-selection-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)));color:var(--calcite-card-selection-color-hover, var(--calcite-color-text-2))}:host([selected]) .content-wrapper:not(.non-interactive):focus .checkbox-wrapper{background-color:var(--calcite-card-selection-background-color-press, var(--calcite-color-transparent-press));color:var(--calcite-card-accent-color-selected, var(--calcite-color-brand))}.thumbnail-wrapper{display:flex}.content-wrapper.inline{flex-direction:row}.content-wrapper.inline>.container{inline-size:60%}.content-wrapper.inline>.thumbnail-wrapper{align-items:flex-start;inline-size:40%}.content-wrapper.inline slot[name=thumbnail]::slotted(img),.content-wrapper.inline img::slotted([slot=thumbnail]){inline-size:100%}slot[name=footer-start]::slotted(*),slot[name=footer-end]::slotted(*){display:flex;gap:var(--calcite-internal-card-footer-start-end-gap)}:host([hidden]){display:none}[hidden]{display:none}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}`;
class S extends d {
  constructor() {
    super(...arguments), this.containerRef = v(), this.messages = u(), this.focusSetter = b()(this).setFocus, this.interactiveContainer = x(this), this.hasContent = !1, this.hasDescription = !1, this.hasFooterEnd = !1, this.hasFooterStart = !1, this.hasHeading = !1, this.hasThumbnail = !1, this.disabled = !1, this.loading = !1, this.scale = "m", this.selected = !1, this.selectionMode = "none", this.thumbnailPosition = "block-start", this.calciteCardSelect = h({ cancelable: !1 });
  }
  static {
    this.properties = { hasContent: 16, hasDescription: 16, hasFooterEnd: 16, hasFooterStart: 16, hasHeading: 16, hasThumbnail: 16, disabled: 135, label: 1, loading: 135, messageOverrides: 0, scale: 131, selected: 135, selectionMode: 129, thumbnailPosition: 131 };
  }
  static {
    this.styles = k;
  }
  async setFocus(e) {
    return this.focusSetter(() => ({ target: this.containerRef.value, includeContainer: !0 }), e);
  }
  handleThumbnailSlotChange(e) {
    this.hasThumbnail = c(e);
  }
  handleHeadingSlotChange(e) {
    this.hasHeading = c(e);
  }
  handleDescriptionSlotChange(e) {
    this.hasDescription = c(e);
  }
  handleFooterStartSlotChange(e) {
    this.hasFooterStart = c(e);
  }
  handleFooterEndSlotChange(e) {
    this.hasFooterEnd = c(e);
  }
  handleDefaultSlotChange(e) {
    this.hasContent = c(e);
  }
  keyDownHandler(e) {
    e.target === this.containerRef.value && !this.disabled && m(e.key) && this.selectionMode !== "none" && (this.calciteCardSelect.emit(), e.preventDefault());
  }
  cardBodyClickHandler(e) {
    e.target === this.containerRef.value && !this.disabled && this.selectionMode !== "none" && this.calciteCardSelect.emit();
  }
  cardSelectClick(e) {
    this.disabled || (e.preventDefault(), this.calciteCardSelect.emit(), this.setFocus());
  }
  renderThumbnail() {
    return i`<section class=${a(t.thumbnailWrapper)} .hidden=${!this.hasThumbnail}><slot name=${n.thumbnail} @slotchange=${this.handleThumbnailSlotChange}></slot></section>`;
  }
  renderSelectionIcon() {
    const e = this.selectionMode === "multiple" && this.selected ? r.selected : this.selectionMode === "multiple" ? r.unselected : this.selected ? r.selectedSingle : r.unselectedSingle;
    return i`<div class=${a(t.checkboxWrapper)} @pointerdown=${this.cardSelectClick} tabindex=-1><calcite-icon .icon=${e} .scale=${f(this.scale)}></calcite-icon></div>`;
  }
  renderHeader() {
    const e = this.hasHeading || this.hasDescription;
    return i`<header class=${a(t.header)} .hidden=${!e}><div class=${a(t.headerTextContainer)}><slot name=${n.heading} @slotchange=${this.handleHeadingSlotChange}></slot><slot name=${n.description} @slotchange=${this.handleDescriptionSlotChange}></slot></div>${this.selectionMode !== "none" && this.renderSelectionIcon() || ""}</header>`;
  }
  renderFooter() {
    const e = this.hasFooterStart || this.hasFooterEnd;
    return i`<footer class=${a(t.footer)} .hidden=${!e}><slot name=${n.footerStart} @slotchange=${this.handleFooterStartSlotChange}></slot><slot name=${n.footerEnd} @slotchange=${this.handleFooterEndSlotChange}></slot></footer>`;
  }
  render() {
    const e = this.thumbnailPosition.startsWith("inline"), o = this.thumbnailPosition.endsWith("start"), l = this.selectionMode === "multiple" ? "checkbox" : this.selectionMode !== "none" ? "radio" : void 0;
    return this.interactiveContainer({ disabled: this.disabled, children: i`<div .ariaChecked=${this.selectionMode !== "none" ? this.selected : void 0} .ariaLabel=${this.label} class=${a({ [t.contentWrapper]: !0, inline: e })} @click=${this.cardBodyClickHandler} @keydown=${this.keyDownHandler} .role=${l} tabindex=0 ${g(this.containerRef)}>${this.loading ? i`<div aria-live=polite class="calcite-card-loader-container"><calcite-loader .label=${this.messages.loading}></calcite-loader></div>` : null}${o && this.renderThumbnail() || ""}<section .ariaBusy=${w(this.loading, void 0)} class=${a({ [t.container]: !0 })}>${this.renderHeader()}<div class=${a({
      [t.cardContent]: !0,
      [t.hasSlottedContent]: this.hasContent
    })}><slot @slotchange=${this.handleDefaultSlotChange}></slot></div>${this.renderFooter()}</section>${!o && this.renderThumbnail() || ""}</div>` });
  }
}
p("calcite-card", S);
export {
  S as Card
};
