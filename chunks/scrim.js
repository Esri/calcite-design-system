/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as r, L as d, s, b as a, d as h } from "./index.js";
import { e as m, n as u } from "./ref.js";
import { c as p } from "./observers.js";
import { x as f } from "./dom.js";
import { u as g } from "./useT9n.js";
const i = {
  scrim: "scrim",
  content: "content"
}, n = {
  s: 72,
  // Less than 72px.
  // medium is assumed default.
  l: 480
  // Greater than or equal to 480px.
}, v = r`:host{position:absolute;inset:var(--calcite-space-none);z-index:var(--calcite-z-index-overlay);display:flex;block-size:100%;inline-size:100%;flex-direction:column;align-items:stretch}@keyframes calcite-scrim-fade-in{0%{opacity:0}to{opacity:var(--calcite-opacity-full)}}.scrim{position:absolute;inset:var(--calcite-space-none);display:flex;flex-direction:column;align-content:center;align-items:center;justify-content:center;overflow:hidden;animation:calcite-scrim-fade-in var(--calcite-internal-animation-timing-medium) ease-in-out;background-color:var(--calcite-scrim-background, var(--calcite-color-transparent-scrim))}.content{padding:var(--calcite-space-lg)}calcite-loader{--calcite-loader-size: var(--calcite-scrim-loader-size, inherit)}:host([hidden]){display:none}[hidden]{display:none}`;
class b extends d {
  constructor() {
    super(...arguments), this.loaderRef = m(), this.resizeObserver = p("resize", () => this.handleResize()), this.messages = g(), this.hasContent = !1, this.loading = !1;
  }
  static {
    this.properties = { hasContent: 16, autoLoaderScale: 16, loaderText: 1, loading: 135, messageOverrides: 0 };
  }
  static {
    this.styles = v;
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver?.observe(this.el);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  handleDefaultSlotChange(e) {
    this.hasContent = f(e);
  }
  getScale(e) {
    return e < n.s ? "s" : e >= n.l ? "l" : "m";
  }
  handleResize() {
    const { el: e } = this;
    this.autoLoaderScale = this.getScale(Math.min(e.clientHeight, e.clientWidth) ?? 0);
  }
  render() {
    const { hasContent: e, loading: c, loaderText: l, messages: o } = this, t = this.autoLoaderScale;
    return a`<div class=${s(i.scrim)}>${c && t ? a`<calcite-loader .label=${o.loading} .scale=${t} .text=${l} ${u(this.loaderRef)}></calcite-loader>` : null}<div class=${s(i.content)} .hidden=${!e}><slot @slotchange=${this.handleDefaultSlotChange}></slot></div></div>`;
  }
}
h("calcite-scrim", b);
export {
  b as Scrim
};
