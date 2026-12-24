/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as f, L as S, c as p, s as c, b as o, A as a, w as h, d as $ } from "./index.js";
import { i as x } from "./keyed.js";
import { e as C, n as b } from "./ref.js";
import { f as y, h as u } from "./utils3.js";
import { s as z } from "./dom.js";
import { u as k } from "./useFocusable.js";
import { u as I } from "./useInteractive.js";
import { S as M, C as t, I as d, a as n } from "./resources27.js";
import { i as E } from "./key.js";
const D = f`:host{display:block;--calcite-internal-swatch-inset: var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .container{--calcite-internal-swatch-size: var(--calcite-theme-space-xl, var(--calcite-spacing-xl))}:host(:is([scale=m],:not([scale]))) .container{--calcite-internal-swatch-size: var(--calcite-theme-space-2xl, var(--calcite-spacing-xxl))}:host([scale=l]) .container{--calcite-internal-swatch-size: var(--calcite-theme-space-3xl, var(--calcite-spacing-xxxl))}.container{position:relative;outline-color:var(--calcite-color-transparent);justify-content:center;box-sizing:border-box;overflow:hidden;font-size:var(--calcite-internal-swatch-font-size, var(--calcite-font-size));block-size:var(--calcite-internal-swatch-size, auto);inline-size:var(--calcite-internal-swatch-size, auto);min-inline-size:var(--calcite-internal-swatch-size, auto);border-radius:var(--calcite-swatch-corner-radius, 0)}.container:not(.non-interactive):hover{cursor:pointer}.container:not(.non-interactive):hover{box-shadow:0 0 0 var(--calcite-border-width-md) var(--calcite-color-border-1)}.container.selectable{cursor:pointer}.container:not(.non-interactive):focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.swatch{display:inline-flex;overflow:hidden;position:relative;z-index:calc(var(--calcite-z-index) + 1);block-size:var(--calcite-internal-swatch-size, auto);inline-size:var(--calcite-internal-swatch-size, auto);min-inline-size:var(--calcite-internal-swatch-size, auto);border-radius:var(--calcite-swatch-corner-radius, 0)}:host([selected]) .swatch{inset:var(--calcite-internal-swatch-inset);block-size:calc(var(--calcite-internal-swatch-size, auto) - 2 * var(--calcite-internal-swatch-inset));inline-size:calc(var(--calcite-internal-swatch-size, auto) - 2 * var(--calcite-internal-swatch-inset));min-inline-size:calc(var(--calcite-internal-swatch-size, auto) - 2 * var(--calcite-internal-swatch-inset))}:host([selected]) .container{box-shadow:inset 0 0 0 var(--calcite-border-width-md) var(--calcite-color-text-1),inset 0 0 0 var(--calcite-border-width-lg) var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))}:host([selected]) .image-container{inset:var(--calcite-internal-swatch-inset)}.image-container{overflow:hidden;position:absolute;z-index:calc(var(--calcite-z-index) + 2);inset:var(--calcite-theme-space-px, var(--calcite-spacing-px));display:flex;align-items:center;justify-content:center;pointer-events:none;border-radius:var(--calcite-swatch-corner-radius, 0)}.internal-svg-container{position:absolute;inset:var(--calcite-space-none);display:flex;align-items:center;justify-content:center;z-index:calc(var(--calcite-z-index) + 2)}.swatch{overflow:hidden;block-size:inherit;inline-size:inherit}.swatch--no-color rect{fill:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1))}:host([selected]) #swatch-rect,:host([selected]) #swatch-solid,:host([selected]) #swatch-transparent{stroke-width:0}#swatch-rect,#swatch-solid,#swatch-transparent{stroke:var(--calcite-color-text-1);stroke-width:var(--calcite-border-width-md);stroke-opacity:.3;rx:var(--calcite-swatch-corner-radius)}.internal-svg-disabled{stroke:#6a6a6a;fill:#fff}.internal-svg-empty{stroke:var(--calcite-color-status-danger);stroke-width:3}.checker{fill:#cacaca}:host([hidden]){display:none}[hidden]{display:none}`;
class P extends S {
  constructor() {
    super(), this.containerRef = C(), this.focusSetter = k()(this).setFocus, this.interactiveContainer = I(this), this.hasImage = !1, this.disabled = !1, this.interactive = !1, this.scale = "m", this.selected = !1, this.selectionMode = "none", this.calciteInternalSwatchSelect = p({ cancelable: !1 }), this.calciteInternalSyncSelectedSwatches = p({ cancelable: !1 }), this.calciteSwatchSelect = p({ cancelable: !1 }), this.listen("keydown", this.keyDownHandler);
  }
  static {
    this.properties = { hasImage: 16, color: 1, disabled: 135, interactive: 133, label: 1, parentSwatchGroup: 0, scale: 131, selected: 135, selectionMode: 129, value: 1 };
  }
  static {
    this.styles = D;
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  async load() {
    this.handleColorChange(this.color);
  }
  willUpdate(e) {
    e.has("selected") && this.hasUpdated && this.watchSelected(this.selected), e.has("color") && this.handleColorChange(this.color);
  }
  loaded() {
    this.selectionMode !== "none" && this.interactive && this.selected && this.handleSelectionPropertyChange(this.selected);
  }
  watchSelected(e) {
    this.selectionMode !== "none" && this.handleSelectionPropertyChange(e);
  }
  keyDownHandler(e) {
    e.target === this.el && E(e.key) && (this.handleEmittingEvent(), e.preventDefault());
  }
  handleSlotImageChange(e) {
    this.hasImage = z(e);
  }
  handleEmittingEvent() {
    this.interactive && this.calciteSwatchSelect.emit();
  }
  handleSelectionPropertyChange(e) {
    this.selectionMode === "single" && this.calciteInternalSyncSelectedSwatches.emit(), !this.parentSwatchGroup?.selectedItems.includes(this.el) && e && this.selectionMode !== "multiple" && this.calciteInternalSwatchSelect.emit(), this.selectionMode !== "single" && this.calciteInternalSyncSelectedSwatches.emit();
  }
  handleColorChange(e) {
    this.internalColor = e ? y(e) : void 0;
  }
  renderSwatchImage() {
    return o`<div class=${c(t.imageContainer)}><slot name=${M.image} @slotchange=${this.handleSlotImageChange}></slot></div>`;
  }
  renderEmptyDisplay() {
    const e = this.scale === "s" ? "12" : this.scale === "m" ? "16" : "20";
    return o`<div class=${c(t.internalSvgContainer)}><svg fill=none height=${e ?? a} viewBox=${`0 0 ${e} ${e}`} width=${e ?? a} xmlns=http://www.w3.org/2000/svg>${h`<path class=${c(t.internalSvgEmpty)} d=${`M${e} 0L0 ${e}`} />`}</svg></div>`;
  }
  renderDisabledDisplay() {
    const e = o`<svg fill=none height=14 viewBox="0 0 14 14" width=14 xmlns=http://www.w3.org/2000/svg>${h`<path class=${c(t.internalSvgDisabled)} d="M7 0.5C10.5899 0.5 13.5 3.41015 13.5 7C13.5 10.5899 10.5899 13.5 7 13.5C3.41015 13.5 0.5 10.5899 0.5 7C0.5 3.41015 3.41015 0.5 7 0.5ZM4.78906 10.917C5.44221 11.2866 6.19529 11.5 7 11.5C9.48528 11.5 11.5 9.48528 11.5 7C11.5 6.19529 11.2866 5.44221 10.917 4.78906L4.78906 10.917ZM7 2.5C4.51472 2.5 2.5 4.51472 2.5 7C2.5 7.95644 2.79808 8.84235 3.30664 9.57129L9.57129 3.30664C8.84235 2.79808 7.95644 2.5 7 2.5Z" />`}</svg>`, i = o`<svg fill=none height=18 viewBox="0 0 18 18" width=18 xmlns=http://www.w3.org/2000/svg>${h`<path class=${c(t.internalSvgDisabled)} d="M9 0.5C13.6944 0.5 17.5 4.30558 17.5 9C17.5 13.6944 13.6944 17.5 9 17.5C4.30558 17.5 0.5 13.6944 0.5 9C0.5 4.30558 4.30558 0.5 9 0.5ZM5.78125 14.2588C6.71828 14.8337 7.81941 15.167 9 15.167C12.4058 15.167 15.167 12.4058 15.167 9C15.167 7.81941 14.8337 6.71828 14.2588 5.78125L5.78125 14.2588ZM9 2.83301C5.59424 2.83301 2.83301 5.59424 2.83301 9C2.83301 10.3817 3.28731 11.6565 4.05469 12.6846L12.6846 4.05469C11.6565 3.28731 10.3817 2.83301 9 2.83301Z" />`}</svg>`;
    return o`<div class=${c(t.internalSvgContainer)}>${this.scale === "l" ? i : e}</div>`;
  }
  renderSwatch() {
    const { internalColor: e } = this, i = "0", l = !e, s = {
      height: "100%",
      rx: i,
      width: "100%"
    };
    if (l)
      return h`<clipPath id=${d.shape}><rect height=100% rx=${i} width=100% /></clipPath>${this.renderSwatchRect({
        clipPath: `inset(0 round "${i}")`,
        ...s
      })}<line clip-path=url(#shape) x1=100% x2=0 y1=0 y2=100% />`;
    const r = e.alpha(), v = u(e), w = u(e, r < 1);
    return h`<defs><pattern height=${n.size} id=${d.checker} patternUnits=userSpaceOnUse width=${n.size} x=0 y=0><rect class=${c(t.checker)} height=${n.squareSize} width=${n.squareSize} x=0 y=0 /><rect class=${c(t.checker)} height=${n.squareSize} width=${n.squareSize} x=${n.squareSize} y=${n.squareSize} /></pattern></defs>${this.renderSwatchRect({
      fill: "url(#checker)",
      rx: s.rx,
      height: s.height,
      width: s.width
    })}${this.renderSwatchRect({
      clipPath: r < 1 ? "polygon(100% 0, 0 0, 0 100%)" : `inset(0 round "${i}")`,
      fill: v,
      id: d.swatchSolid,
      ...s
    })}${r < 1 ? this.renderSwatchRect({
      clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
      fill: w,
      id: d.swatchTransparent,
      key: "opacity-fill",
      ...s
    }) : null}`;
  }
  renderSwatchRect({ clipPath: e, fill: i, height: l, key: s, rx: r, stroke: v, strokeWidth: w, width: m, id: g }) {
    return x(s, h`<rect clip-path=${e ?? a} fill=${i ?? a} height=${l ?? a} id=${(g || d.swatchRect) ?? a} rx=${r ?? a} stroke=${v ?? a} stroke-width=${w ?? a} width=${m ?? a} />`);
  }
  render() {
    const { disabled: e } = this, i = e || !e && !this.interactive, l = this.selectionMode === "multiple" && this.interactive ? "checkbox" : this.selectionMode !== "none" && this.interactive ? "radio" : this.interactive ? "button" : "presentation", s = !this.internalColor, r = {
      [t.swatch]: !0,
      [t.noColorSwatch]: s || this.hasImage && !this.internalColor
    };
    return this.interactiveContainer({ disabled: e, children: o`<div .ariaChecked=${this.selectionMode !== "none" && this.interactive ? this.selected : void 0} .ariaLabel=${l !== "presentation" ? this.label : ""} class=${c({
      [t.container]: !0,
      [t.selectable]: this.selectionMode !== "none",
      [t.selected]: this.selected,
      [t.nonInteractive]: !this.interactive
    })} @click=${this.handleEmittingEvent} .role=${l} .tabIndex=${i ? -1 : 0} title=${this.label ?? a} ${b(this.containerRef)}>${this.renderSwatchImage()}${!this.internalColor && !this.hasImage && this.renderEmptyDisplay() || ""}${this.disabled && this.renderDisabledDisplay() || ""}<svg class=${c(r)} role=presentation xmlns=http://www.w3.org/2000/svg>${this.renderSwatch()}</svg></div>` });
  }
}
$("calcite-swatch", P);
export {
  P as Swatch
};
