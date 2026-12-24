/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as w, L as x, c as u, s as o, b as c, n as s, z as k, d as I } from "./index.js";
import { e as $, n as y } from "./ref.js";
import { t as D } from "./aria.js";
import { g as l } from "./component.js";
import { u as C } from "./useFocusable.js";
import { u as E } from "./useInteractive.js";
import { C as t, I as S } from "./resources17.js";
const q = w`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md);position:relative;display:flex;flex-grow:1;align-items:center}.container{position:relative;display:flex;flex-grow:1;cursor:pointer;align-items:center;text-decoration-line:none;color:var(--calcite-dropdown-item-text-color, var(--calcite-color-text-1));text-align:start;min-inline-size:0}.container a{outline:none;position:relative;display:flex;flex-grow:1;cursor:pointer;align-items:center;text-decoration-line:none;color:var(--calcite-dropdown-item-text-color, var(--calcite-color-text-1))}.content{flex:1 1 auto}.content,.link{min-inline-size:0}.icon{position:relative;opacity:0;transition-timing-function:var(--calcite-animation-easing-function);transform:scale(.9)}.icon--start,.icon--end{--calcite-icon-color: var(--calcite-dropdown-item-text-color, var(--calcite-color-text-3))}:host([scale=s]) .container{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm);padding-block:var(--calcite-space-2xs);padding-inline:var(--calcite-space-sm)}:host([scale=s]) .icon,:host([scale=s]) .icon--start{padding-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .icon--end{padding-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .container{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-base);padding-block:var(--calcite-space-sm);padding-inline:var(--calcite-space-md)}:host(:is([scale=m],:not([scale]))) .icon,:host(:is([scale=m],:not([scale]))) .icon--start{padding-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))) .icon--end{padding-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .container{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md);padding-block:var(--calcite-space-sm-plus);padding-inline:var(--calcite-space-lg)}:host([scale=l]) .icon,:host([scale=l]) .icon--start{padding-inline-end:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .icon--end{padding-inline-start:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host(:focus) .container{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)));outline-offset:calc(-1 * var(--calcite-space-base) * (1 - 2 * clamp(0,var(--calcite-offset-invert-focus),1)));text-decoration-line:none}:host(:hover:not([disabled])) .container{background-color:var(--calcite-dropdown-item-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)))}:host(:active:not([disabled])) .container{background-color:var(--calcite-dropdown-item-background-color-press, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}:host(:hover:not([disabled])) .container,:host(:active:not([disabled])) .container{text-decoration-line:none;color:var(--calcite-dropdown-item-text-color-press, var(--calcite-color-text-1))}:host(:hover:not([disabled])) .icon--start,:host(:hover:not([disabled])) .icon--end,:host(:active:not([disabled])) .icon--start,:host(:active:not([disabled])) .icon--end{--calcite-icon-color: var(--calcite-dropdown-item-text-color-press, var(--calcite-color-text-1))}:host(:hover:not([disabled])) .link,:host(:active:not([disabled])) .link{color:var(--calcite-dropdown-item-text-color-press, var(--calcite-color-text-1))}:host([selected]) .container:not(.container--none-selection),:host([selected]) .link{font-weight:var(--calcite-font-weight-medium);--calcite-internal-dropdown-item-text-color: var( --calcite-dropdown-item-text-color-press, var(--calcite-color-text-1) );color:var(--calcite-internal-dropdown-item-text-color)}:host([selected]) .container:not(.container--none-selection) .icon,:host([selected]) .link .icon{--calcite-icon-color: var(--calcite-dropdown-item-icon-color-press, var(--calcite-color-brand))}:host([selected]) .container:not(.container--none-selection) .icon--start,:host([selected]) .container:not(.container--none-selection) .icon--end,:host([selected]) .link .icon--start,:host([selected]) .link .icon--end{--calcite-icon-color: var(--calcite-internal-dropdown-item-text-color)}:host([selected]) .icon{opacity:var(--calcite-opacity-full)}@media(forced-colors:active){:host{outline-width:0}:host(:focus) .container,:host(:hover:not([disabled])) .container,:host(:active:not([disabled])) .container{outline-offset:-1px;outline:var(--calcite-border-width-sm) solid CanvasText}:host(:focus) .container{outline-color:Highlight}}:host([hidden]){display:none}[hidden]{display:none}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}`;
class z extends x {
  constructor() {
    super(), this.childLinkRef = $(), this.focusSetter = C()(this).setFocus, this.interactiveContainer = E(this), this.disabled = !1, this.scale = "m", this.selected = !1, this.selectionMode = "single", this.calciteDropdownItemSelect = u({ cancelable: !1 }), this.calciteInternalDropdownItemSelect = u({
      cancelable: !1
    }), this.listen("click", this.onClick), this.listenOn(document.body, "calciteInternalDropdownItemChange", this.updateActiveItemOnChange);
  }
  static {
    this.properties = { disabled: 135, href: 3, iconEnd: 3, iconFlipRtl: 3, iconStart: 3, label: 1, rel: 3, scale: 131, selected: 135, selectionMode: 129, target: 3 };
  }
  static {
    this.styles = q;
  }
  async activateItem() {
    if (!this.disabled) {
      if (this.href) {
        this.childLinkRef.value?.click();
        return;
      }
      this.emitRequestedItem();
    }
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.initialize();
  }
  load() {
    this.initialize();
  }
  onClick(e) {
    this.href && e.defaultPrevented && e.composedPath()[0] === this.el || this.emitRequestedItem();
  }
  updateActiveItemOnChange(e) {
    this.parentDropdownGroupEl && e.composedPath().includes(this.parentDropdownGroupEl) && (this.requestedDropdownGroup = e.detail.requestedDropdownGroup, this.requestedDropdownItem = e.detail.requestedDropdownItem, this.determineActiveItem()), e.stopPropagation();
  }
  initialize() {
    this.parentDropdownGroupEl = this.el.closest("calcite-dropdown-group") ?? void 0, this.selectionMode === "none" && (this.selected = !1);
  }
  determineActiveItem() {
    switch (this.selectionMode) {
      case "multiple":
        this.el === this.requestedDropdownItem && (this.selected = !this.selected);
        break;
      case "single":
        this.el === this.requestedDropdownItem ? this.selected = !0 : this.requestedDropdownGroup === this.parentDropdownGroupEl && (this.selected = !1);
        break;
      case "none":
        this.selected = !1;
        break;
    }
  }
  emitRequestedItem() {
    this.calciteDropdownItemSelect.emit(), this.calciteInternalDropdownItemSelect.emit({
      requestedDropdownItem: this.el,
      requestedDropdownGroup: this.parentDropdownGroupEl
    });
  }
  render() {
    const { href: e, selectionMode: i, label: r, iconFlipRtl: n } = this, d = c`<calcite-icon class=${o(t.iconStart)} .flipRtl=${n === "start" || n === "both"} .icon=${this.iconStart} .scale=${l(this.scale)}></calcite-icon>`, a = c`<span class=${o(t.itemContent)}><slot></slot></span>`, h = c`<calcite-icon class=${o(t.iconEnd)} .flipRtl=${n === "end" || n === "both"} .icon=${this.iconEnd} .scale=${l(this.scale)}></calcite-icon>`, p = this.iconStart && this.iconEnd ? [d, a, h] : this.iconStart ? [d, a] : this.iconEnd ? [a, h] : a, v = e ? c`<a .ariaLabel=${r} class=${o(t.link)} href=${e ?? s} rel=${this.rel ?? s} tabindex=-1 target=${this.target ?? s} ${y(this.childLinkRef)}>${p}</a>` : p, f = e ? "menuitem" : i === "single" ? "menuitemradio" : i === "multiple" ? "menuitemcheckbox" : "menuitem", m = !e && i !== "none", b = D(m && this.selected, m ? "false" : null), { disabled: g } = this;
    return this.el.ariaChecked = b, this.el.ariaLabel = r ?? null, this.el.role = f, this.el.hasAttribute("tabindex") || k(this.el, "tabIndex", -1), this.interactiveContainer({ disabled: g, children: c`<div class=${o({
      [t.container]: !0,
      [t.containerNone]: i === "none"
    })}>${i !== "none" ? c`<calcite-icon class=${o(t.icon)} .icon=${S.check} .scale=${l(this.scale)}></calcite-icon>` : null}${v}</div>` });
  }
}
I("calcite-dropdown-item", z);
export {
  z as DropdownItem
};
