/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as y, L as P, c as X, s as l, b as h, A as E, d as w } from "./index.js";
import { i as p } from "./keyed.js";
import { n as f } from "./locale.js";
import { c as L } from "./observers.js";
import { b as g } from "./responsive.js";
import { g as u } from "./component.js";
import { u as M } from "./useT9n.js";
import { u as U } from "./useFocusable.js";
const s = {
  list: "list",
  listItem: "list-item",
  hiddenItem: "hidden-item",
  page: "page",
  selected: "selected",
  chevron: "chevron",
  disabled: "disabled",
  ellipsis: "ellipsis"
}, b = {
  next: "chevron-right",
  previous: "chevron-left",
  first: "chevron-start",
  last: "chevron-end"
}, F = y`:host{display:flex;writing-mode:horizontal-tb}.list{display:flex;list-style-type:none;margin:var(--calcite-space-none);padding:var(--calcite-space-none);column-gap:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.list-item{display:flex;margin:var(--calcite-space-none);padding:var(--calcite-space-none)}.hidden-item{display:none}:host([scale=s]) .chevron,:host([scale=s]) .page,:host([scale=s]) .ellipsis{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm);block-size:var(--calcite-space-2xl);padding-inline:var(--calcite-space-2xs);min-inline-size:var(--calcite-size-sm)}:host(:is([scale=m],:not([scale]))) .chevron,:host(:is([scale=m],:not([scale]))) .page,:host(:is([scale=m],:not([scale]))) .ellipsis{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-base);block-size:var(--calcite-space-3xl);padding-inline:var(--calcite-space-sm);min-inline-size:var(--calcite-size-md)}:host([scale=l]) .chevron,:host([scale=l]) .page,:host([scale=l]) .ellipsis{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md);block-size:var(--calcite-space-4xl);min-inline-size:var(--calcite-size-lg)}:host([scale=l]) .chevron{padding-inline:var(--calcite-space-sm-plus)}:host([scale=l]) .page,:host([scale=l]) .ellipsis{padding-inline:var(--calcite-space-md)}:host button{outline-color:var(--calcite-color-transparent)}:host button:focus{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)))}.chevron,.page,.ellipsis{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md);padding:var(--calcite-space-none);margin:var(--calcite-space-none);font-family:inherit;box-sizing:border-box;display:flex;align-items:center;border-style:none;justify-content:center;vertical-align:baseline;background-color:var(--calcite-color-transparent);border-color:var(--calcite-color-transparent);color:var(--calcite-pagination-color, var(--calcite-color-text-3))}.chevron,.page{cursor:pointer;border-block:2px solid transparent}.chevron:hover,.page:hover{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;color:var(--calcite-pagination-color-hover, var(--calcite-color-text-1))}.chevron:active,.page:active{color:var(--calcite-pagination-color-hover, var(--calcite-color-text-1))}.page:hover{border-block-end-color:var(--calcite-pagination-color-border-hover, var(--calcite-color-border-2))}.page:active{background-color:var(--calcite-pagination-background-color, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}.page.selected{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-pagination-color-hover, var(--calcite-color-text-1));border-block-end-color:var(--calcite-pagination-color-border-active, var(--calcite-color-brand))}.page.selected:focus{border-block-end-width:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));padding-block-start:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.chevron:hover{background-color:var(--calcite-pagination-icon-color-background-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)))}.chevron:active{background-color:var(--calcite-pagination-background-color, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}.chevron.disabled{background-color:var(--calcite-color-transparent);pointer-events:none}.chevron.disabled>calcite-icon{opacity:var(--calcite-opacity-disabled)}:host([hidden]){display:none}[hidden]{display:none}`, I = 2, z = 2, m = {
  large: 11,
  medium: 9,
  small: 7,
  xsmall: 5,
  xxsmall: 1
};
class O extends P {
  constructor() {
    super(...arguments), this.resizeHandler = ({ contentRect: { width: e } }) => this.setMaxItemsToBreakpoint(e), this.resizeObserver = L("resize", (e) => e.forEach(this.resizeHandler)), this.messages = M({ blocking: !0 }), this.focusSetter = U()(this).setFocus, this.isXXSmall = !1, this.lastStartItem = 1, this.maxItems = m.xxsmall, this.totalPages = 1, this.groupSeparator = !1, this.pageSize = 20, this.scale = "m", this.startItem = 1, this.totalItems = 0, this.calcitePaginationChange = X({ cancelable: !1 });
  }
  static {
    this.properties = { isXXSmall: 16, lastStartItem: 16, maxItems: 16, totalPages: 16, groupSeparator: 135, messageOverrides: 0, numberingSystem: 1, pageSize: 139, scale: 131, startItem: 139, totalItems: 139 };
  }
  static {
    this.shadowRootOptions = { mode: "open", delegatesFocus: !0 };
  }
  static {
    this.styles = F;
  }
  async goTo(e) {
    switch (e) {
      case "start":
        this.startItem = 1;
        break;
      case "end":
        this.startItem = this.lastStartItem;
        break;
      default:
        e >= Math.ceil(this.totalPages) ? this.startItem = this.lastStartItem : e <= 0 ? this.startItem = 1 : this.startItem = (e - 1) * this.pageSize + 1;
    }
  }
  async nextPage() {
    this.startItem = Math.min(this.lastStartItem, this.startItem + this.pageSize);
  }
  async previousPage() {
    this.startItem = Math.max(1, this.startItem - this.pageSize);
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver?.observe(this.el);
  }
  async load() {
    this.handleTotalPages(), this.handleLastStartItemChange(), this.handleIsXXSmall();
  }
  willUpdate(e) {
    (e.has("totalItems") && (this.hasUpdated || this.totalItems !== 0) || e.has("pageSize") && (this.hasUpdated || this.pageSize !== 20)) && this.handleTotalPages(), (e.has("totalItems") && (this.hasUpdated || this.totalItems !== 0) || e.has("pageSize") && (this.hasUpdated || this.pageSize !== 20) || e.has("totalPages")) && this.handleLastStartItemChange(), e.has("maxItems") && (this.hasUpdated || this.maxItems !== m.xxsmall) && this.handleIsXXSmall(), e.has("messages") && this.effectiveLocaleChange();
  }
  loaded() {
    this.setMaxItemsToBreakpoint(this.el.clientWidth);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.resizeObserver?.disconnect();
  }
  handleTotalPages() {
    this.pageSize = Math.max(1, this.pageSize), this.totalPages = Math.max(1, this.totalItems / this.pageSize);
  }
  effectiveLocaleChange() {
    f.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    };
  }
  handleLastStartItemChange() {
    const { totalItems: e, pageSize: t } = this;
    this.lastStartItem = Math.max(1, Math.floor((e - 1) / t) * t + 1);
  }
  handleIsXXSmall() {
    this.isXXSmall = this.maxItems === m.xxsmall;
  }
  setMaxItemsToBreakpoint(e) {
    if (!(!g || !e)) {
      if (e >= g.width.medium) {
        this.maxItems = m.large;
        return;
      }
      if (e >= g.width.small) {
        this.maxItems = m.medium;
        return;
      }
      if (e >= g.width.xsmall) {
        this.maxItems = m.small;
        return;
      }
      if (e >= g.width.xxsmall) {
        this.maxItems = m.xsmall;
        return;
      }
      this.maxItems = m.xxsmall;
    }
  }
  firstClicked() {
    this.startItem = 1, this.emitUpdate();
  }
  lastClicked() {
    this.startItem = this.lastStartItem, this.emitUpdate();
  }
  async previousClicked() {
    await this.previousPage(), this.emitUpdate();
  }
  async nextClicked() {
    await this.nextPage(), this.emitUpdate();
  }
  showStartEllipsis() {
    return this.totalPages > this.maxItems && Math.floor(this.startItem / this.pageSize) > this.maxItems - I - z;
  }
  showEndEllipsis() {
    return this.totalPages > this.maxItems && (this.totalItems - this.startItem) / this.pageSize > this.maxItems - I - (z - 1);
  }
  emitUpdate() {
    this.calcitePaginationChange.emit();
  }
  handlePageClick(e) {
    const t = e.target;
    this.startItem = parseInt(t.value, 10), this.emitUpdate();
  }
  renderEllipsis(e) {
    return h`<li aria-hidden=true role=presentation>${p(e, h`<span class=${l(s.ellipsis)}>&hellip;</span>`)}</li>`;
  }
  renderItems() {
    const { totalItems: e, pageSize: t, startItem: a, maxItems: i, totalPages: r, lastStartItem: v, isXXSmall: $ } = this, o = [];
    if ($)
      return o.push(this.renderPage(a)), o;
    const C = e > t, x = this.showStartEllipsis(), S = this.showEndEllipsis();
    C && o.push(this.renderPage(1)), x && o.push(this.renderEllipsis("start"));
    const c = i - I - (S ? 1 : 0) - (x ? 1 : 0);
    let d, n;
    r - 1 <= c ? (n = 1 + t, d = v - t) : a / t < c ? (n = 1 + t, d = 1 + c * t) : a + c * t >= e ? (n = v - c * t, d = v - t) : (n = a - t * ((c - 1) / 2), d = a + t * ((c - 1) / 2));
    for (let k = 0; k < c && n <= d; k++)
      o.push(this.renderPage(n)), n = n + t;
    return S && o.push(this.renderEllipsis("end")), o.push(this.renderPage(v)), o;
  }
  renderPage(e) {
    const { pageSize: t } = this, a = Math.floor(e / t) + (t === 1 ? 0 : 1);
    f.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    };
    const i = f.localize(a.toString()), r = e === this.startItem;
    return h`<li class=${l(s.listItem)}><button .ariaCurrent=${r ? "page" : "false"} class=${l({
      [s.page]: !0,
      [s.selected]: r
    })} @click=${this.handlePageClick} value=${e ?? E}>${i}</button></li>`;
  }
  renderPreviousChevron() {
    const { pageSize: e, startItem: t, messages: a } = this, i = e === 1 ? t <= e : t < e;
    return p("previous", h`<button .ariaLabel=${a.previous} class=${l({
      [s.chevron]: !0,
      [s.disabled]: i
    })} .disabled=${i} @click=${this.previousClicked}><calcite-icon flip-rtl .icon=${b.previous} .scale=${u(this.scale)}></calcite-icon></button>`);
  }
  renderNextChevron() {
    const { totalItems: e, pageSize: t, startItem: a, messages: i } = this, r = a + t > e;
    return p("next-button", h`<button .ariaLabel=${i.next} class=${l({
      [s.chevron]: !0,
      [s.disabled]: r
    })} .disabled=${r} @click=${this.nextClicked}><calcite-icon flip-rtl .icon=${b.next} .scale=${u(this.scale)}></calcite-icon></button>`);
  }
  renderFirstChevron() {
    const { messages: e, startItem: t, isXXSmall: a } = this, i = t === 1;
    return a ? p("first-button", h`<button .ariaLabel=${e.first} class=${l({
      [s.chevron]: !0,
      [s.disabled]: i
    })} .disabled=${i} @click=${this.firstClicked}><calcite-icon flip-rtl .icon=${b.first} .scale=${u(this.scale)}></calcite-icon></button>`) : null;
  }
  renderLastChevron() {
    const { messages: e, startItem: t, isXXSmall: a, lastStartItem: i } = this, r = t === i;
    return a ? p("last-button", h`<button .ariaLabel=${e.last} class=${l({
      [s.chevron]: !0,
      [s.disabled]: r
    })} .disabled=${r} @click=${this.lastClicked}><calcite-icon flip-rtl .icon=${b.last} .scale=${u(this.scale)}></calcite-icon></button>`) : null;
  }
  render() {
    const e = this.renderFirstChevron(), t = this.renderLastChevron();
    return h`<ul class=${l(s.list)}><li class=${l({
      [s.listItem]: !0,
      [s.hiddenItem]: !e
    })}>${e}</li><li class=${l(s.listItem)}>${this.renderPreviousChevron()}</li>${this.renderItems()}<li class=${l(s.listItem)}>${this.renderNextChevron()}</li><li class=${l({
      [s.listItem]: !0,
      [s.hiddenItem]: !t
    })}>${t}</li></ul>`;
  }
}
w("calcite-pagination", O);
export {
  O as Pagination
};
