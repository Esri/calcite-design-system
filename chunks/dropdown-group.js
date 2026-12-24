/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as d, L as p, c as h, s as c, b as r, d as m } from "./index.js";
import { c as u } from "./observers.js";
import { C as g } from "./resources17.js";
import { C as l } from "./resources16.js";
const v = d`:host{display:block}.container{text-align:start}.title{margin-block-end:calc(-1 * var(--calcite-space-px));display:block;cursor:default;overflow-wrap:break-word;border-width:var(--calcite-border-width-none);font-weight:var(--calcite-font-weight-semibold);color:var(--calcite-dropdown-group-title-text-color, var(--calcite-color-text-1))}.separator{display:block;block-size:var(--calcite-space-px);background-color:var(--calcite-dropdown-group-border-color, var(--calcite-color-border-3))}:host([scale=s]){font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm)}:host([scale=s]) .title{padding-block:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));padding-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .first-title{padding-block-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .separator{margin-block:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs));margin-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))){font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-base)}:host(:is([scale=m],:not([scale]))) .title{padding-block:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));padding-inline:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))) .first-title{padding-block-start:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host(:is([scale=m],:not([scale]))) .separator{margin-block:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));margin-inline:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]){font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md)}:host([scale=l]) .title{padding-block:var(--calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus));padding-inline:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .first-title{padding-block-start:var(--calcite-theme-space-xl, var(--calcite-spacing-xl))}:host([scale=l]) .separator{margin-block:var(--calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus));margin-inline:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}@media(forced-colors:active){.separator{border-block-start:var(--calcite-border-width-sm) solid CanvasText}}:host([hidden]){display:none}[hidden]{display:none}`;
class b extends p {
  constructor() {
    super(), this.mutationObserver = u("mutation", () => this.updateItems()), this.items = [], this.describedItems = /* @__PURE__ */ new Set(), this.currentItems = /* @__PURE__ */ new Set(), this.position = -1, this.scale = "m", this.selectionMode = "single", this.calciteInternalDropdownItemChange = h({
      cancelable: !1
    }), this.listen("calciteInternalDropdownItemSelect", this.updateActiveItemOnChange);
  }
  static {
    this.properties = { groupTitle: 3, position: 137, scale: 131, selectionMode: 131 };
  }
  static {
    this.shadowRootOptions = {
      mode: "open",
      delegatesFocus: !0
    };
  }
  static {
    this.styles = v;
  }
  connectedCallback() {
    super.connectedCallback(), this.updateItems(), this.mutationObserver?.observe(this.el, { childList: !0 });
  }
  willUpdate(e) {
    e.has("selectionMode") && (this.hasUpdated || this.selectionMode !== "single") && this.updateItems();
  }
  updated(e) {
    e.has("groupTitle") && this.syncItemGroupDescriptions(this.getItems());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.mutationObserver?.disconnect(), this.describedItems.forEach((e) => {
      e.ariaDescribedByElements = e.ariaDescribedByElements?.filter((s) => s !== this.el) ?? null;
    }), this.describedItems.clear(), this.currentItems.clear(), this.items = [];
  }
  updateActiveItemOnChange(e) {
    this.requestedDropdownGroup = e.detail.requestedDropdownGroup, this.requestedDropdownItem = e.detail.requestedDropdownItem, this.calciteInternalDropdownItemChange.emit({
      requestedDropdownGroup: this.requestedDropdownGroup,
      requestedDropdownItem: this.requestedDropdownItem
    });
  }
  updateItems() {
    const e = this.getItems();
    this.items = e, e.forEach((s) => {
      s.selectionMode = this.selectionMode;
    }), this.syncItemGroupDescriptions(e);
  }
  getItems() {
    return Array.from(this.el.querySelectorAll("calcite-dropdown-item"));
  }
  syncItemGroupDescriptions(e = this.items) {
    const s = this.groupTitle ? this.el : null, i = this.currentItems;
    i.clear(), e.forEach((t) => i.add(t));
    const o = [];
    this.describedItems.forEach((t) => {
      i.has(t) || (t.ariaDescribedByElements = t.ariaDescribedByElements?.filter((a) => a !== this.el) ?? null, o.push(t));
    }), o.forEach((t) => this.describedItems.delete(t)), i.forEach((t) => {
      const a = t.ariaDescribedByElements?.filter((n) => n !== this.el) ?? [];
      t.ariaDescribedByElements = s ? [...a, s] : a, this.describedItems.add(t);
    }), this.items = e;
  }
  render() {
    const e = this.groupTitle ? r`<span aria-hidden=true class=${c({ [l.title]: !0, [l.firstTitle]: this.position === 0 })}>${this.groupTitle}</span>` : null, s = this.position > 0 ? r`<div class=${c(l.separator)} role=separator></div>` : null;
    return this.el.ariaLabel = this.groupTitle ?? null, this.el.role = "group", r`<div class=${c({
      [g.container]: !0
    })}>${s}${e}<slot></slot></div>`;
  }
}
m("calcite-dropdown-group", b);
export {
  b as DropdownGroup
};
