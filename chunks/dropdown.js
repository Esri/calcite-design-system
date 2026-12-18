/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as q, L as K, c as I, s as T, b as R, d as Y } from "./index.js";
import { n as D } from "./ref.js";
import { m as j, u as J } from "./index2.js";
import { a as Q, t as X, r as Z, K as L, L as O } from "./dom.js";
import { u as ee, d as H, F as $ } from "./useFloatingUi.js";
import { i as P } from "./key.js";
import { c as z, u as U } from "./observers.js";
import { t as te } from "./openCloseComponent.js";
import { g as ie } from "./dynamicClasses.js";
import { i as se } from "./resources16.js";
import { u as M } from "./useFocusable.js";
import { u as ne } from "./useInteractive.js";
import { u as oe } from "./useTopLayer.js";
import { u as re, r as ae } from "./manager.js";
const w = /* @__PURE__ */ new WeakMap();
function le(d, e) {
  if (!d)
    return [];
  const t = X(d, { ...Z, includeContainer: !0 }).filter(
    L
  );
  return t.push(
    ...e.filter((s) => (w.get(s)?.tabIndex ?? -1) >= 0)
  ), L(d) && d.tabIndex >= 0 && t.push(d), [...new Set(t)];
}
const ce = (d = {}) => j((e, t) => {
  const s = M()(e), r = /* @__PURE__ */ new Set();
  let f = [], u = null, b = -1, g = [], h, x = !1, l, m = null;
  const C = /* @__PURE__ */ new WeakSet();
  function v() {
    return d.getTraversableElements?.() ?? d.getElements?.() ?? f;
  }
  function y(i) {
    const o = w.get(i);
    !o || !r.delete(i) || (o.referenceCount--, !(o.referenceCount > 0) && (o.attribute === null ? i.removeAttribute("tabindex") : i.setAttribute("tabindex", o.attribute), w.delete(i)));
  }
  function W(i) {
    const o = v(), a = i.composedPath(), n = o.find((E) => a.includes(E));
    n && (l = n, p.setActiveIndex(o.indexOf(n)));
  }
  function B(i) {
    const o = i.composedPath();
    if (!f.some((n) => o.includes(n)))
      return;
    const a = i.relatedTarget;
    if (m = a, !(a instanceof Node && v().some((n) => n.contains(a)))) {
      if (a instanceof Element)
        l = void 0;
      else if (l) {
        const n = l;
        queueMicrotask(() => {
          l === n && n.isConnected && !n.matches(":focus-within") && v().includes(n) && (l = void 0);
        });
      }
    }
  }
  t.onLoaded(() => {
    e.listenOn(e.renderRoot, "focusin", W), e.listenOn(e.renderRoot, "focusout", B, { capture: !0 });
  }), e.listenOn(
    e.el.ownerDocument,
    "focusin",
    (i) => {
      if (!l && !m)
        return;
      const o = i.composedPath();
      m && o.includes(m) && C.add(i), m = null, l && !o.includes(l) && (l = void 0);
    },
    { capture: !0 }
  ), t.onDisconnected(() => {
    l = void 0, m = null, r.forEach(y);
  });
  const p = {
    get activeElement() {
      return u;
    },
    get activeIndex() {
      return b;
    },
    get hasFocus() {
      return s.hasFocus || (d.getEntryElement?.()?.matches(":focus-within") ?? !1);
    },
    isFocusFromItem(i) {
      return C.has(i);
    },
    get isRestoringFocus() {
      return x;
    },
    get shouldRecoverFocus() {
      if (!l)
        return !1;
      const i = Q(e.el);
      return !(e.el.ownerDocument.activeElement === e.el.ownerDocument.body || i instanceof ShadowRoot && !i.activeElement && i.host.matches(":focus-within")) && !l.matches(":focus-within") ? (l = void 0, !1) : !l.isConnected || !v().includes(l);
    },
    update(i, o) {
      const a = d.getEntryElement?.();
      g.forEach(y);
      const n = s.getFocusableElements(a), E = le(a, n), G = E.length > 0 ? E : g.filter((c) => c.isConnected && a?.contains(c));
      f = i;
      const V = d.getTraversableElements?.() ?? i;
      b = o && d.isActive?.() !== !1 && i.includes(o) ? V.indexOf(o) : -1, u = b >= 0 ? o : null;
      const N = s.getDeepActiveElement();
      h = n.find((c) => c === N) ?? (h && n.includes(h) ? h : n[0]), g = G;
      const F = u ? [...i, ...g] : i, _ = new Set(F);
      r.forEach((c) => {
        _.has(c) || y(c);
      }), F.forEach((c) => {
        if (!r.has(c)) {
          const S = w.get(c);
          S ? S.referenceCount++ : w.set(c, {
            attribute: c.getAttribute("tabindex"),
            tabIndex: c.tabIndex,
            referenceCount: 1
          }), r.add(c);
        }
        const k = c === u ? 0 : -1;
        c.getAttribute("tabindex") !== String(k) && (c.tabIndex = k);
      });
    },
    setActiveIndex(i) {
      const o = d.getElements?.() ?? f, a = d.getTraversableElements?.() ?? o, n = i >= 0 ? a[i] ?? null : null;
      p.update(o, n);
    },
    navigate(i) {
      const o = v(), a = o.length;
      if (!a)
        return p.setActiveIndex(-1), null;
      let n = b;
      return n < 0 || n >= a ? n = i === "previous" || i === "last" ? a - 1 : 0 : i === "next" ? n = (n + 1) % a : i === "previous" ? n = (n - 1 + a) % a : i === "first" ? n = 0 : i === "last" && (n = a - 1), p.update(d.getElements?.() ?? f, o[n]), u;
    },
    reconcile() {
      const i = v(), o = u ? i.indexOf(u) : -1, a = o >= 0 ? o : i.findIndex((n) => n.matches(":focus-within"));
      return p.setActiveIndex(
        a >= 0 ? a : Math.min(Math.max(b, 0), i.length - 1)
      ), u;
    },
    restoreFocus(i = "within") {
      const o = f.some(s.isFocusedWithin) || g.some(s.isFocusedWithin) || h !== void 0 && s.isFocusedWithin(h);
      if (!(!(i === "force" || o || i === "recover" && p.shouldRecoverFocus) || !h || !h.isConnected)) {
        x = !0;
        try {
          h.focus(), l = void 0;
        } finally {
          x = !1;
        }
      }
    }
  };
  return p;
}), de = {
  trigger: "trigger"
}, A = {
  content: "content",
  wrapper: "wrapper",
  triggerContainer: "trigger-container"
}, he = q`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:inline-block}.wrapper{inline-size:max-content;display:none;max-inline-size:100vw;max-block-size:100vh;inset-block-start:0;left:0;z-index:var(--calcite-floating-ui-z-index)}@starting-style{.wrapper{opacity:0;inset-block-start:0;left:0}}:host([top-layer-disabled]) .wrapper{--calcite-floating-ui-z-index: var(--calcite-z-index-dropdown)}.wrapper[popover]{padding:0;margin:0;border:none;background-color:transparent;overflow:visible;display:none}.wrapper:popover-open{display:block}.wrapper .calcite-floating-ui-anim{position:relative;transition-duration:var(--calcite-floating-ui-transition);transition-property:inset-block-start,left,opacity,display;transition-behavior:allow-discrete;opacity:0;box-shadow:0 0 16px #00000029;border-radius:var(--calcite-corner-radius-sm);z-index:var(--calcite-z-index)}.wrapper[data-placement^=bottom] .calcite-floating-ui-anim{inset-block-start:-5px}.wrapper[data-placement^=top] .calcite-floating-ui-anim{inset-block-start:5px}.wrapper[data-placement^=left] .calcite-floating-ui-anim{left:5px}.wrapper[data-placement^=right] .calcite-floating-ui-anim{left:-5px}.wrapper[data-placement] .calcite-floating-ui-anim--active{opacity:1;inset-block-start:0;left:0}@starting-style{.wrapper[data-placement] .calcite-floating-ui-anim--active{opacity:0}}.wrapper .calcite-floating-ui-anim{box-shadow:var(--calcite-shadow-md)}.content{overflow-y:auto;overflow-x:hidden;inline-size:var(--calcite-dropdown-width, var(--calcite-internal-dropdown-width));background-color:var(--calcite-dropdown-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));max-block-size:var(--calcite-dropdown-max-height, 45vh)}.trigger-container{position:relative;display:flex;flex:1 1 auto;block-size:100%;overflow-wrap:break-word;word-break:break-word}.width-s{--calcite-internal-dropdown-width: 12rem}.width-m{--calcite-internal-dropdown-width: 14rem}.width-l{--calcite-internal-dropdown-width: 16rem}@media(forced-colors:active){:host([open]) .wrapper{border:var(--calcite-border-width-sm) solid canvasText}}:host([hidden]){display:none}[hidden]{display:none}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}`, ue = ae({ click: !0, hover: !0 });
class pe extends K {
  constructor() {
    super(), this.referenceElementController = re({ manager: ue })(this), this.direction = J(), this.floatingUi = ee({
      type: "menu"
    })(this), this.focusLastDropdownItem = !1, this.focusActiveItemOnOpen = !0, this.focusedElementOnOpen = null, this._open = !1, this.groups = [], this.items = [], this.mutationObserver = z("mutation", () => this.updateItems()), this.transitionProp = "opacity", this.resizeObserver = z("resize", (e) => this.resizeObserverCallback(e)), this.onReferenceElementKeyDown = (e) => this.keyDownHandler(e), this.onReferenceElementFocusIn = (e) => this.openHoverDropdown(e), this.onReferenceElementPointerOpen = () => {
      this.open || (this.focusActiveItemOnOpen = !1);
    }, this.focusable = M()(this), this.rovingTabIndex = ce({
      getElements: () => this.items,
      getEntryElement: () => this.referenceEl instanceof Element ? this.referenceEl : void 0,
      getTraversableElements: () => this.getTraversableItems(),
      isActive: () => this.open && !this.disabled && this.focusActiveItemOnOpen
    })(this), this.interactiveContainer = ne(this), this.topLayer = oe({
      target: () => this.floatingEl
    })(this), this.closeOnSelectDisabled = !1, this.disabled = !1, this.maxItems = 0, this.offsetDistance = 0, this.offsetSkidding = 0, this.overlayPositioning = "absolute", this.placement = H, this.scale = "m", this.selectedItems = [], this.topLayerDisabled = !1, this.type = "click", this.calciteDropdownBeforeClose = I({ cancelable: !1 }), this.calciteDropdownBeforeOpen = I({ cancelable: !1 }), this.calciteDropdownClose = I({ cancelable: !1 }), this.calciteDropdownOpen = I({ cancelable: !1 }), this.calciteDropdownSelect = I({ cancelable: !1 }), this.listen("pointerenter", this.pointerEnterHandler), this.listen("pointerleave", this.pointerLeaveHandler), this.listen("calciteInternalDropdownItemSelect", this.handleItemSelect);
  }
  static {
    this.properties = { referenceEl: 16, closeOnSelectDisabled: 135, disabled: 135, flipPlacements: 0, maxItems: 139, offsetDistance: 139, offsetSkidding: 139, open: 135, overlayPositioning: 131, placement: 131, referenceElement: 1, scale: 131, selectedItems: 128, topLayerDisabled: 135, type: 131, width: 3 };
  }
  static {
    this.shadowRootOptions = {
      mode: "open",
      delegatesFocus: !0
    };
  }
  static {
    this.styles = he;
  }
  get referenceElementType() {
    return this.referenceElement ? this.type : void 0;
  }
  get autoClose() {
    return !0;
  }
  get isRestoringFocus() {
    return this.rovingTabIndex.isRestoringFocus;
  }
  get open() {
    return this._open;
  }
  set open(e) {
    e && !this._open && (this.focusedElementOnOpen = this.focusable.getDeepActiveElement()), this._open = e;
  }
  async reposition(e = !1) {
    return this.floatingUi.reposition(e);
  }
  async setFocus(e) {
    return this.focusable.setFocus(() => {
      const t = this.referenceEl instanceof HTMLElement ? this.referenceEl : this.floatingEl;
      return t ? { target: t, strategy: "focusable" } : void 0;
    }, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.mutationObserver?.observe(this.el, {
      attributeFilter: ["disabled", "hidden", "inert"],
      attributes: !0,
      childList: !0,
      subtree: !0
    }), this.updateItems();
  }
  load() {
    this.listenOn(document, "click", this.closeCalciteDropdownOnClick), this.listenOn(document, "calciteDropdownOpen", this.closeCalciteDropdownOnOpenEvent);
  }
  willUpdate(e) {
    e.has("disabled") && (this.hasUpdated || this.disabled !== !1) && this.handleDisabledChange(this.disabled), e.has("open") && e.get("open") !== this.open && (this.hasUpdated || this.open !== !1) && this.openHandler(), e.has("maxItems") && this.hasUpdated && this.setMaxScrollerHeight(), this.hasUpdated && (e.has("offsetDistance") && this.offsetDistance !== 0 || e.has("offsetSkidding") && this.offsetSkidding !== 0 || e.has("overlayPositioning") && this.overlayPositioning !== "absolute" || e.has("placement") && this.placement !== H) && this.reposition(!0), e.has("scale") && (this.hasUpdated || this.scale !== "m") && this.handlePropsChange(), e.has("referenceElement") && !this.referenceElement && this.open && this.topLayer.hide();
  }
  updated(e) {
    e.has("referenceEl") && this.referenceElementType && (this.syncTabStops(), this.floatingUi.connect());
  }
  loaded() {
    this.updateSelectedItems(), this.floatingUi.connect();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.mutationObserver?.disconnect(), this.resizeObserver?.disconnect();
  }
  openHandler() {
    if (this.disabled && this.open) {
      this.open = !1, this.focusActiveItemOnOpen = !0, this.rovingTabIndex.setActiveIndex(-1);
      return;
    }
    this.open || (this.focusActiveItemOnOpen = !0), te(this), this.open || this.rovingTabIndex.setActiveIndex(-1), this.reposition(!0);
  }
  handleDisabledChange(e) {
    e && (this.open = !1, this.rovingTabIndex.setActiveIndex(-1));
  }
  handlePropsChange() {
    this.updateItems(), this.updateGroupProps();
  }
  closeCalciteDropdownOnClick(e) {
    this.referenceElementType || this.disabled || !this.open || e.composedPath().includes(this.el) || this.closeCalciteDropdown();
  }
  closeCalciteDropdownOnOpenEvent(e) {
    this.referenceElementType || e.composedPath().includes(this.el) || this.closeCalciteDropdown();
  }
  pointerEnterHandler() {
    this.referenceElementType || this.disabled || this.type !== "hover" || (this.open || (this.focusActiveItemOnOpen = !1), this.open = !0);
  }
  pointerLeaveHandler() {
    this.referenceElementType || this.disabled || this.type !== "hover" || this.closeCalciteDropdown();
  }
  getTraversableItems() {
    return this.items.filter((e) => !e.disabled && !e.closest("[hidden], [inert]"));
  }
  async handleItemSelect(e) {
    this.updateSelectedItems(), this.syncActiveItemFromTraversableItems();
    const t = this.focusable.getDeepActiveElement();
    if (e.stopPropagation(), this.calciteDropdownSelect.emit(), !this.closeOnSelectDisabled)
      this.closeCalciteDropdown(), this.rovingTabIndex.restoreFocus("recover");
    else {
      const { requestedDropdownItem: s } = e.detail, r = this.getTraversableItems().indexOf(s);
      if (r < 0 || !s.isConnected) {
        this.updateItems();
        return;
      }
      s.matches(":focus-within") && this.focusable.isFocusUnchanged(t) && (this.rovingTabIndex.setActiveIndex(r), await this.scrollActiveItemIntoView(s, t));
    }
  }
  updateItems() {
    this.items = this.groups.flatMap((e) => Array.from(e.querySelectorAll("calcite-dropdown-item"))), this.updateSelectedItems(), this.syncActiveItemFromTraversableItems(), this.reposition(!0), this.items.forEach((e) => e.scale = this.scale);
  }
  updateGroups(e) {
    const t = e.target.assignedElements({ flatten: !0 }).filter(se);
    this.groups = t, this.updateItems(), this.updateGroupProps();
  }
  updateGroupProps() {
    this.groups.forEach((e, t) => {
      e.scale = this.scale, e.position = t;
    });
  }
  resizeObserverCallback(e) {
    e.forEach(({ target: t }) => {
      t === this.referenceEl ? this.setDropdownWidth() : t === this.scrollerEl && this.setMaxScrollerHeight();
    });
  }
  setDropdownWidth() {
    const { referenceEl: e, scrollerEl: t } = this;
    !t || !(e instanceof HTMLElement) || (t.style.minWidth = `${e.clientWidth}px`);
  }
  setMaxScrollerHeight() {
    const { maxItems: e, items: t, scrollerEl: s } = this;
    if (!s)
      return;
    const r = t.length >= e && e > 0 ? this.getYDistanceFromScroller(t.at(e - 1)) : 0;
    s.style.maxBlockSize = r > 0 ? `${r}px` : "", this.reposition(!0);
  }
  setScrollerAndTransitionEl(e) {
    U(this.resizeObserver, this.scrollerEl, e), this.scrollerEl = e, this.transitionEl = e;
  }
  onBeforeOpen() {
    this.setInitialActiveItem(), this.calciteDropdownBeforeOpen.emit();
  }
  onOpen() {
    this.calciteDropdownOpen.emit();
  }
  onBeforeClose() {
    this.rovingTabIndex.restoreFocus("recover"), this.calciteDropdownBeforeClose.emit();
  }
  onClose() {
    this.calciteDropdownClose.emit(), this.floatingUi.hide(), this.topLayer.hide();
  }
  setReferenceEl(e) {
    const t = this.referenceEl instanceof HTMLElement ? this.referenceEl : void 0, s = e instanceof HTMLElement ? e : void 0;
    U(this.resizeObserver, t, s), !(this.referenceElementType || !s) && (this.referenceEl = e, this.syncTabStops(), this.floatingUi.connect());
  }
  setFloatingEl(e) {
    this.floatingEl = e, this.floatingUi.connect();
  }
  handleTriggerSlotChange() {
    this.syncTabStops();
  }
  keyDownHandler(e) {
    const t = e.composedPath();
    if (this.disabled || !t.includes(this.floatingEl) && (!(this.referenceEl instanceof Element) || !t.includes(this.referenceEl)))
      return;
    const { defaultPrevented: s, key: r } = e;
    if (!s) {
      if (this.open && r === "Escape") {
        this.closeCalciteDropdown(), this.rovingTabIndex.restoreFocus(), e.preventDefault();
        return;
      }
      if (!this.open && P(r)) {
        this.focusActiveItemOnOpen = !0, this.open = !0, e.preventDefault();
        return;
      }
      if (!this.open && (r === "ArrowDown" || r === "ArrowUp")) {
        e.preventDefault(), this.focusActiveItemOnOpen = !0, this.focusLastDropdownItem = r === "ArrowUp", this.open = !0;
        return;
      }
      if (this.open) {
        if (r === "Tab") {
          this.rovingTabIndex.restoreFocus(), this.closeCalciteDropdown();
          return;
        }
        if (r === "ArrowDown") {
          e.preventDefault(), this.navigateActiveItem("next");
          return;
        }
        if (r === "ArrowUp") {
          e.preventDefault(), this.navigateActiveItem("previous");
          return;
        }
        if (r === "Home") {
          e.preventDefault(), this.navigateActiveItem("first");
          return;
        }
        if (r === "End") {
          e.preventDefault(), this.navigateActiveItem("last");
          return;
        }
        P(r) && (e.preventDefault(), this.activateActiveItem());
      }
    }
  }
  updateSelectedItems() {
    this.selectedItems = this.items.filter((e) => e.selected);
  }
  getYDistanceFromScroller(e) {
    const { scrollerEl: t } = this;
    return !e || !t ? NaN : e.getBoundingClientRect().bottom - t.getBoundingClientRect().top + t.scrollTop;
  }
  closeCalciteDropdown() {
    this.open = !1, this.rovingTabIndex.setActiveIndex(-1);
  }
  async setInitialActiveItem() {
    const e = this.getTraversableItems(), t = this.focusLastDropdownItem ? e.length - 1 : 0, s = !e.length && this.focusLastDropdownItem ? "last" : void 0;
    this.focusLastDropdownItem = !1, this.rovingTabIndex.setActiveIndex(e.length ? t : -1), await this.topLayer.show(), this.focusActiveItemOnOpen && await this.scrollActiveItemIntoView(void 0, this.focusedElementOnOpen, s);
  }
  syncActiveItemFromTraversableItems() {
    const e = this.getTraversableItems(), t = this.rovingTabIndex.activeElement, s = this.rovingTabIndex.shouldRecoverFocus;
    if (!this.open || !e.length) {
      this.rovingTabIndex.setActiveIndex(-1), this.open && t && s && this.rovingTabIndex.restoreFocus("force");
      return;
    }
    const r = this.rovingTabIndex.reconcile();
    t && r && s && this.scrollActiveItemIntoView(r);
  }
  syncTabStops() {
    this.rovingTabIndex.update(this.items, this.rovingTabIndex.activeElement);
  }
  handleItemFocus() {
    this.focusActiveItemOnOpen = !0;
  }
  handleItemFocusOut(e) {
    !e.relatedTarget && this.rovingTabIndex.shouldRecoverFocus || this.closeHoverDropdown(e);
  }
  navigateActiveItem(e) {
    this.focusActiveItemOnOpen = !0;
    const t = this.rovingTabIndex.navigate(e);
    t && this.scrollActiveItemIntoView(t);
  }
  async scrollActiveItemIntoView(e, t = this.focusable.getDeepActiveElement(), s) {
    await this.updateComplete, await O(), await O(), e ??= this.rovingTabIndex.activeElement ?? void 0, !(!e || !this.open || this.rovingTabIndex.activeElement !== e || !e.isConnected || !this.focusable.isFocusUnchanged(t)) && (s && (e = this.rovingTabIndex.navigate(s) ?? e), await e.setFocus({ preventScroll: !0 }), e.scrollIntoView({ block: "nearest" }));
  }
  activateActiveItem() {
    const e = this.getTraversableItems(), t = this.rovingTabIndex.activeIndex, s = t >= 0 && t < e.length ? t : 0, r = e[s];
    r && (this.rovingTabIndex.setActiveIndex(s), r.activateItem());
  }
  openHoverDropdown(e) {
    if (!(this.disabled || this.type !== "hover" || this.isRestoringFocus) && !(this.rovingTabIndex.isFocusFromItem(e) || e.relatedTarget instanceof Node && this.el.contains(e.relatedTarget))) {
      if (this.focusActiveItemOnOpen = !0, this.open) {
        this.rovingTabIndex.activeElement || this.rovingTabIndex.setActiveIndex(0), this.scrollActiveItemIntoView(this.rovingTabIndex.activeElement ?? void 0);
        return;
      }
      this.open = !0;
    }
  }
  async closeHoverDropdown(e) {
    if (!this.open || this.disabled || this.type !== "hover")
      return;
    const t = e.relatedTarget;
    t && (this.el.contains(t) || this.referenceEl instanceof Element && this.referenceEl.contains(t)) || t instanceof Element && t.shadowRoot && (await O(), !this.open || this.rovingTabIndex.hasFocus) || this.closeCalciteDropdown();
  }
  toggleClickDropdown() {
    this.disabled || this.type !== "click" || (this.focusActiveItemOnOpen = !0, this.open = !this.open);
  }
  render() {
    const { open: e } = this;
    return this.interactiveContainer({ disabled: this.disabled, children: R`${this.referenceElementType ? null : R`<div class=${T(A.triggerContainer)} @click=${this.toggleClickDropdown} @focusin=${this.openHoverDropdown} @focusout=${this.closeHoverDropdown} @keydown=${this.keyDownHandler} ${D(this.setReferenceEl)}><slot .ariaControlsElements=${this.scrollerEl ? [this.scrollerEl] : void 0} .ariaExpanded=${e} aria-haspopup=menu name=${de.trigger} @slotchange=${this.handleTriggerSlotChange}></slot></div>`}<div class=${T({
      [A.wrapper]: !0,
      [ie("width", this.width)]: !!this.width
    })} .inert=${!e} @focusin=${this.handleItemFocus} @focusout=${this.handleItemFocusOut} @keydown=${this.keyDownHandler} popover=manual ${D(this.setFloatingEl)}><div .ariaLabelledByElements=${this.referenceEl instanceof HTMLElement ? [this.referenceEl] : void 0} class=${T({
      [A.content]: !0,
      [$.animation]: !0,
      [$.animationActive]: e
    })} role=menu ${D(this.setScrollerAndTransitionEl)}><slot @slotchange=${this.updateGroups}></slot></div></div>` });
  }
}
Y("calcite-dropdown", pe);
export {
  pe as Dropdown
};
