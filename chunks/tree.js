/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as y, L as S, c as C, z as E, b as M, d as T } from "./index.js";
import { f as A, n as I, d as w } from "./dom.js";
import { t as D } from "./aria.js";
import { i as b } from "./resources33.js";
function k(g) {
  return Array.from(g.querySelectorAll("calcite-tree-item:not([disabled])")).filter(
    (e) => {
      let t = e;
      for (; t !== g && t !== null; ) {
        const s = t.parentElement;
        if (!(!b(s) || !s.hasChildren || s.expanded))
          return !1;
        t = t.parentElement;
      }
      return !0;
    }
  );
}
const O = y`:host{display:block}:host(:focus){outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md)}:host([hidden]){display:none}[hidden]{display:none}`;
class q extends S {
  constructor() {
    super(), this.items = [], this.child = !1, this.lines = !1, this.parentExpanded = !1, this.scale = "m", this.selectedItems = [], this.selectionMode = "single", this.calciteTreeSelect = C({ cancelable: !1 }), this.listen("focus", this.onFocus), this.listen("focusin", this.onFocusIn), this.listen("focusout", this.onFocusOut), this.listen("calciteInternalTreeItemSelect", this.onInternalTreeItemSelect), this.listen("keydown", this.keyDownHandler);
  }
  static {
    this.properties = { child: 135, lines: 135, parentExpanded: 133, scale: 131, selectedItems: 128, selectionMode: 131 };
  }
  static {
    this.styles = O;
  }
  connectedCallback() {
    super.connectedCallback(), this.hasUpdated && this.requestUpdate();
  }
  willUpdate(e) {
    e.has("parentExpanded") && (this.hasUpdated || this.parentExpanded !== !1) && this.updateItems();
    const t = this.el.parentElement?.closest("calcite-tree") ?? void 0;
    t && (this.lines !== t.lines && (this.lines = t.lines), this.scale !== t.scale && (this.scale = t.scale), this.selectionMode !== t.selectionMode && (this.selectionMode = t.selectionMode)), this.child = !!t;
  }
  onFocus() {
    if (!this.child) {
      const e = (this.el.querySelector("calcite-tree-item[selected]:not([disabled])") || this.el.querySelector("calcite-tree-item:not([disabled])")) ?? void 0;
      A(e, !0, "focusable");
    }
  }
  onFocusIn(e) {
    (e.relatedTarget === this.el || !this.el.contains(e.relatedTarget)) && this.el.removeAttribute("tabindex");
  }
  onFocusOut(e) {
    !this.el.contains(e.relatedTarget) && (this.el.tabIndex = this.getRootTabIndex());
  }
  onInternalTreeItemSelect(e) {
    if (this.child)
      return;
    const t = e.target, s = I(t.querySelectorAll("calcite-tree-item")), r = this.selectionMode === "none", n = r ? [] : this.getSelectedItems();
    if (e.preventDefault(), e.stopPropagation(), this.selectionMode === "ancestors") {
      this.updateAncestorTree(e, n);
      return;
    }
    const l = this.selectionMode !== null && (!t.hasChildren || t.hasChildren && (this.selectionMode === "children" || this.selectionMode === "multichildren")), o = this.selectionMode === "multichildren" && t.hasChildren, a = !r && e.detail.modifyCurrentSelection && (this.selectionMode === "multiple" || this.selectionMode === "multichildren"), x = !a && ((this.selectionMode === "single" || this.selectionMode === "multiple") && s.length <= 0 || this.selectionMode === "children" || this.selectionMode === "multichildren" || this.selectionMode === "single-persist" && !t.hasChildren), d = ["multiple", "none", "single", "single-persist"].includes(this.selectionMode) && t.hasChildren, h = [];
    l && h.push(t), x && I(this.el.querySelectorAll("calcite-tree-item[selected]")).forEach((c) => {
      h.includes(c) || (c.selected = !1);
    }), d && ["multiple", "none", "single", "single-persist"].includes(this.selectionMode) && (t.expanded = !t.expanded), o && s.forEach((i) => {
      i.selected = !1, i.hasChildren && (i.expanded = !1);
    }), a && window.getSelection().removeAllRanges(), a && t.selected ? h.forEach((i) => {
      i.disabled || (i.selected = !1);
    }) : r || h.forEach((i) => {
      i.disabled || (i.selected = this.selectionMode !== "single" || !i.selected);
    }), this.selectedItems = r ? [] : this.getSelectedItems(), this.selectionChanged(n) && this.calciteTreeSelect.emit(), e.stopPropagation();
  }
  keyDownHandler(e) {
    if (this.child)
      return;
    const t = this.el, s = e.target, r = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End", "Tab"];
    if (!(b(s) && this.el.contains(s)) || !r.includes(e.key))
      return;
    const n = k(t);
    if (e.key === "Tab") {
      n.forEach((l) => l.tabIndex = -1);
      return;
    }
    if (e.key === "ArrowDown") {
      const l = n.indexOf(s);
      n[l + 1]?.focus(), e.preventDefault();
      return;
    }
    if (e.key === "ArrowUp") {
      const l = n.indexOf(s);
      n[l - 1]?.focus(), e.preventDefault();
      return;
    }
    if (e.key === "ArrowLeft") {
      if (s.hasChildren && s.expanded) {
        s.expanded = !1, e.preventDefault();
        return;
      }
      n.slice(0, n.indexOf(s)).reverse().find((a) => a.depth === s.depth - 1)?.focus(), e.preventDefault();
      return;
    }
    if (e.key === "ArrowRight") {
      if (!s.disabled && s.hasChildren)
        if (!s.expanded)
          s.expanded = !0, e.preventDefault();
        else {
          const l = n.indexOf(s);
          n[l + 1]?.focus(), e.preventDefault();
        }
      return;
    }
    if (e.key === "Home") {
      const l = n.shift();
      l && (l.focus(), e.preventDefault());
      return;
    }
    if (e.key === "End") {
      const l = n.pop();
      l && (l.focus(), e.preventDefault());
      return;
    }
  }
  updateAncestorTree(e, t) {
    const s = e.target, r = e.detail.updateItem;
    if (s.disabled || s.indeterminate && !r)
      return;
    const n = [];
    let l = s.parentElement.closest("calcite-tree-item");
    for (; l; )
      n.push(l), l = l.parentElement.closest("calcite-tree-item");
    const o = Array.from(s.querySelectorAll("calcite-tree-item:not([disabled])")), a = o.filter((i) => !i.hasChildren), x = o.filter((i) => i.hasChildren);
    let d;
    r ? d = s.hasChildren ? !(s.selected || s.indeterminate) : !s.selected : d = s.selected, a.forEach((i) => {
      i.selected !== d && (i.selected = d), i.indeterminate = !1;
    });
    function h(i, c) {
      const u = i.filter((m) => m.selected), p = i.filter((m) => !m.selected), f = u.length === i.length;
      c.selected !== f && (c.selected = f), c.indeterminate = u.length > 0 && p.length > 0;
    }
    x.reverse().forEach((i) => {
      const c = Array.from(i.querySelectorAll(":scope > calcite-tree > calcite-tree-item"));
      h(c, i);
    }), r && (s.hasChildren ? h(o, s) : (s.selected !== d && (s.selected = d), s.indeterminate = !1)), n.forEach((i) => {
      const c = I(i.querySelectorAll("calcite-tree-item")), u = c.filter((m) => m.selected);
      if (u.length === 0) {
        i.selected &&= !1, i.indeterminate = !1;
        return;
      }
      const p = u.length < c.length;
      i.indeterminate = p;
      const f = !p;
      i.selected !== f && (i.selected = f);
    }), this.selectedItems = this.getSelectedItems(), r && this.selectionChanged(t) && this.calciteTreeSelect.emit();
  }
  getSelectedItems() {
    return I(this.el.querySelectorAll("calcite-tree-item")).filter((e) => e.selected);
  }
  selectionChanged(e) {
    return e.length !== this.selectedItems.length || this.selectedItems.some((t) => !e.includes(t));
  }
  updateItems() {
    this.items.forEach((e) => e.parentExpanded = this.parentExpanded);
  }
  handleDefaultSlotChange(e) {
    const t = w(e).filter(b);
    this.items = t, this.updateItems();
  }
  getRootTabIndex() {
    return this.child ? -1 : 0;
  }
  render() {
    const e = !this.child, t = this.selectionMode === "multiple" || this.selectionMode === "multichildren";
    return this.el.ariaMultiSelectable = D(e && t, e ? "false" : null), this.el.role = this.child ? null : "tree", E(this.el, "tabIndex", this.getRootTabIndex()), M`<slot @slotchange=${this.handleDefaultSlotChange}></slot>`;
  }
}
T("calcite-tree", q);
export {
  q as Tree
};
