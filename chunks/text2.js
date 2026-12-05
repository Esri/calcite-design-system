/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as v, L as S, s as d, C as b, b as x, d as E } from "./index.js";
import { e as h, n as l } from "./ref.js";
import { H as g, E as p, I as w } from "./dom.js";
import { c as T, u as y } from "./observers.js";
import { s as M } from "./screen-reader.js";
const L = v`:host{display:block;overflow-wrap:break-word;overflow:hidden;white-space:normal}:host([truncate-position=end]){text-overflow:ellipsis;white-space:nowrap}:host([truncate-position=middle]){white-space:nowrap}.text-container{overflow:inherit;text-overflow:inherit}.middle-truncated-text{display:none}:host([truncate-position=middle]:not([max-lines])) .text-container{position:relative}:host([truncate-position=middle]:not([max-lines])) slot{visibility:hidden}:host([truncate-position=middle]:not([max-lines])) .middle-truncated-text{display:inline;position:absolute;inset:0}:host([max-lines]) .text-container{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--calcite-internal-text-max-lines, none);white-space:normal}:host([hidden]){display:none}[hidden]{display:none}`, m = "…", f = {
  middleTruncatedText: "middle-truncated-text",
  textContainer: "text-container"
};
class P extends S {
  constructor() {
    super(...arguments), this.assistiveTextSpanRef = h(), this.defaultSlotRef = h(), this.middleTruncatedSpanRef = h(), this.mutationObserver = T("mutation", (t) => {
      const e = g(this.defaultSlotRef.value);
      t.some(({ target: i }) => e.includes(i)) && this.setValue(e.map((i) => i.textContent).join("").trim());
    }), this.resizeObserver = T("resize", (t) => {
      const e = t.find(({ target: i }) => i === this.textContainerEl);
      e && (this.textContainerElWidth = e.contentBoxSize[0].inlineSize), this.handleTruncation();
    }), this.textContainerElWidth = 0;
  }
  static {
    this.properties = { maxLines: 11, truncatePosition: 3 };
  }
  static {
    this.styles = [L, M];
  }
  connectedCallback() {
    super.connectedCallback(), this.mutationObserver?.observe(this.el, {
      characterData: !0,
      subtree: !0
    });
  }
  willUpdate(t) {
    t.has("maxLines") && this.hasUpdated && (this.maxLines || this.clearTooltipTitle(), this.updateMaxLinesToken());
  }
  updated(t) {
    t.has("truncatePosition") && !this.maxLines && this.handleTruncatePositionChange(t.get("truncatePosition"));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.textContainerElWidth = 0, this.resizeObserver?.disconnect(), this.mutationObserver?.disconnect();
  }
  clearTooltipTitle() {
    this.textContainerEl.title = "";
  }
  getTruncatedText(t, e, i, o) {
    let s = 0, a = t.length;
    const c = (n) => {
      const r = Math.ceil(n / 2), C = Math.floor(n / 2);
      return t.slice(0, r) + m + t.slice(t.length - C);
    };
    for (; s < a; ) {
      const n = Math.ceil((s + a) / 2), r = c(n);
      p(r, i, o) <= e ? s = n : a = n - 1;
    }
    const u = Math.max(0, s);
    return u <= 1 ? m : c(u);
  }
  handleDefaultSlotChange(t) {
    this.setValue(w(t));
  }
  setValue(t) {
    this.value = t, this.handleTruncation();
  }
  handleTruncation() {
    if (!this.textContainerEl)
      return;
    const { truncatePosition: t, maxLines: e } = this;
    this.isTruncatePositionMiddle() ? (this.truncateMiddleText(), this.assistiveTextSpanRef.value.textContent = this.value || "") : (t === "end" || e && e >= 1) && this.syncTooltipState();
  }
  hasOverflow() {
    return this.textContainerEl.scrollWidth > this.textContainerEl.clientWidth || this.textContainerEl.scrollHeight > this.textContainerEl.clientHeight;
  }
  syncTooltipState() {
    this.hasOverflow() ? this.setTooltipTitle() : this.clearTooltipTitle();
  }
  handleTruncatePositionChange(t) {
    const e = this.truncatePosition;
    t && !e ? this.clearTooltipTitle() : this.handleTruncation();
  }
  setTooltipTitle() {
    this.textContainerEl.title = this.value || "";
  }
  setMiddleTruncatedText(t) {
    const e = this.middleTruncatedSpanRef.value;
    e && (e.textContent = t || "");
  }
  truncateMiddleText() {
    requestAnimationFrame(() => {
      const { textContainerElWidth: t, value: e } = this;
      if (!(this.textContainerEl && t && this.isTruncatePositionMiddle()))
        return;
      const i = getComputedStyle(this.el), o = i.font || `${i.fontSize} ${i.fontFamily}`;
      if (p(e, o, i.letterSpacing) <= t)
        this.setMiddleTruncatedText(e), this.clearTooltipTitle();
      else {
        const a = this.getTruncatedText(e || "", t, o, i.letterSpacing);
        this.setMiddleTruncatedText(a), this.setTooltipTitle();
      }
    });
  }
  updateMaxLinesToken() {
    this.textContainerEl?.style.setProperty("--calcite-internal-text-max-lines", this.maxLines?.toString() || null);
  }
  setTextContainerRef(t) {
    this.textContainerElWidth = 0, y(this.resizeObserver, this.textContainerEl, t), this.textContainerEl = t, this.updateMaxLinesToken();
  }
  isTruncatePositionMiddle() {
    return this.truncatePosition === "middle" && !this.maxLines;
  }
  render() {
    return x`<div class=${d(f.textContainer)} ${l(this.setTextContainerRef)}><slot @slotchange=${this.handleDefaultSlotChange} ${l(this.defaultSlotRef)}></slot><span aria-hidden=true class=${d(f.middleTruncatedText)} ${l(this.middleTruncatedSpanRef)}></span>${this.isTruncatePositionMiddle() && x`<span aria-live=polite class=${d(b.screenReaderText)} ${l(this.assistiveTextSpanRef)}></span>` || ""}</div>`;
  }
}
E("calcite-text", P);
export {
  P as Text
};
