/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as w, L as p, c as m, b as i, s as f, F as C, d as R } from "./index.js";
import { i as n } from "./keyed.js";
import { e as d, n as a } from "./ref.js";
import { h, b as g } from "./dom.js";
import { i as y } from "./key.js";
import { g as $ } from "./component.js";
import { i as T } from "./resources31.js";
import { i as k } from "./resources30.js";
import { u as S } from "./useInteractive.js";
import { I as b, C as v } from "./resources29.js";
const A = w`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:contents}:host([hidden]){display:none}[hidden]{display:none}:host([disabled]) tr{opacity:var(--calcite-opacity-disabled);pointer-events:none}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}calcite-table-cell{--calcite-internal-table-cell-background-color: var( --calcite-table-row-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)) )}:host([slot=table-header]) tr{position:var(--calcite-internal-table-header-row-position);inset-block-start:var(--calcite-internal-table-header-offset, 0);z-index:var(--calcite-internal-table-header-z-index, calc(var(--calcite-z-index) + 1))}:host([selected]) calcite-table-cell{--calcite-internal-table-cell-background-color: var( --calcite-table-row-background-color-selected, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)) )}tr{--calcite-internal-table-row-border-block-end-width: var(--calcite-border-width-sm);--calcite-internal-table-row-border-block-end-color: var(--calcite-table-row-border-color, transparent);background-color:var(--calcite-table-row-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}tr.last-visible-row{--calcite-internal-table-row-border-block-end-width: 0;--calcite-internal-table-row-border-block-end-color: transparent}:host([item-hidden]){display:none}`;
class I extends p {
  constructor() {
    super(...arguments), this.numberedCellRef = d(), this.numberedHeaderRef = d(), this.rowCells = [], this.rowSlotRef = d(), this.selectionCellRef = d(), this.selectionHeaderRef = d(), this.userTriggered = !1, this._selected = !1, this.clickHandler = () => {
      this.handleRowSelection();
    }, this.handleKeyboardSelection = (e) => {
      y(e.key) && (e.key === " " && e.preventDefault(), this.handleRowSelection());
    }, this.interactiveContainer = S(this), this.itemHidden = !1, this.disabled = !1, this.interactionMode = "interactive", this.lastVisibleRow = !1, this.numbered = !1, this.stickyHeaderEnabled = !1, this.selectionMode = "none", this.calciteInternalTableRowFocusRequest = m({
      cancelable: !1
    }), this.calciteInternalTableRowSelect = m({ cancelable: !1 }), this.calciteTableRowSelect = m({ cancelable: !1 });
  }
  static {
    this.properties = { alignment: 3, itemHidden: 135, bodyRowCount: 9, cellCount: 9, disabled: 135, interactionMode: 129, lastVisibleRow: 133, messages: 0, numbered: 133, positionAll: 9, positionSection: 9, positionSectionLocalized: 1, readCellContentsToAT: 5, rowType: 1, scale: 1, stickyHeaderEnabled: 133, selected: 135, selectedRowCount: 9, selectedRowCountLocalized: 1, selectionMode: 129 };
  }
  static {
    this.styles = A;
  }
  get selected() {
    return this._selected;
  }
  set selected(e) {
    const l = this._selected;
    e !== l && (this._selected = e, this.handleCellChanges());
  }
  load() {
    this.listenOn(document, "calciteInternalTableRowFocusChange", this.calciteInternalTableRowFocusChangeHandler), this.listenOn(this.el.shadowRoot, "slotchange", this.handleSlotChange);
  }
  willUpdate(e) {
    (e.has("bodyRowCount") || e.has("messages") || e.has("scale") || e.has("selectedRowCount") || e.has("interactionMode") && (this.hasUpdated || this.interactionMode !== "interactive")) && this.handleCellChanges(), (e.has("numbered") && (this.hasUpdated || this.numbered !== !1) || e.has("selectionMode") && (this.hasUpdated || this.selectionMode !== "none")) && this.handleDelayedCellChanges(), e.has("selected") && (this.hasUpdated || this.selected !== !1) && !this.userTriggered && this.calciteInternalTableRowSelect.emit();
  }
  loaded() {
    this.rowCells.length > 0 && this.updateCells();
  }
  handleSlotChange() {
    this.updateCells();
  }
  handleCellChanges() {
    this.rowCells.length > 0 && this.updateCells();
  }
  handleDelayedCellChanges() {
    this.rowCells.length > 0 && requestAnimationFrame(() => this.updateCells());
  }
  calciteInternalTableRowFocusChangeHandler(e) {
    if (e.target.contains(this.el)) {
      const l = e.detail.cellPosition, o = e.detail.rowPosition, s = e.detail.destination, t = e.detail.lastCell;
      if (o === this.positionAll) {
        if (this.disabled) {
          const r = s === "last" ? "previous" : s === "first" ? "next" : s;
          this.emitTableRowFocusRequest(l, this.positionAll, r);
          return;
        }
        const c = t ? this.rowCells[this.rowCells.length - 1] : this.rowCells?.find((r, u) => u + 1 === l);
        c && c.setFocus();
      }
    }
  }
  keyDownHandler(e) {
    if (this.interactionMode !== "interactive")
      return;
    const l = e.target, o = e.key, s = e.ctrlKey, t = this.rowCells;
    if (k(l) || T(l))
      switch (o) {
        case "ArrowUp":
          this.emitTableRowFocusRequest(l.positionInRow, this.positionAll, "previous"), e.preventDefault();
          break;
        case "ArrowDown":
          this.emitTableRowFocusRequest(l.positionInRow, this.positionAll, "next"), e.preventDefault();
          break;
        case "PageUp":
          this.emitTableRowFocusRequest(l.positionInRow, this.positionAll, "first"), e.preventDefault();
          break;
        case "PageDown":
          this.emitTableRowFocusRequest(l.positionInRow, this.positionAll, "last"), e.preventDefault();
          break;
        case "ArrowLeft":
          h(t, l, "previous", !1, !1), e.preventDefault();
          break;
        case "ArrowRight":
          h(t, l, "next", !1, !1), e.preventDefault();
          break;
        case "Home":
          s ? (this.emitTableRowFocusRequest(1, this.positionAll, "first"), e.preventDefault()) : (h(t, l, "first", !1, !1), e.preventDefault());
          break;
        case "End":
          s ? (this.emitTableRowFocusRequest(this.rowCells?.length, this.positionAll, "last", !0), e.preventDefault()) : (h(t, l, "last", !1, !1), e.preventDefault());
          break;
      }
  }
  emitTableRowFocusRequest(e, l, o, s = !1) {
    this.calciteInternalTableRowFocusRequest.emit({
      cellPosition: e,
      rowPosition: l,
      destination: o,
      lastCell: s
    });
  }
  updateCells() {
    const e = this.alignment ? this.alignment : this.rowType !== "head" ? "center" : "start", l = this.rowSlotRef.value ? g(this.rowSlotRef.value, "calcite-table-cell, calcite-table-header") : [], s = [
      this.numberedCellRef.value,
      this.numberedHeaderRef.value,
      this.selectionCellRef.value,
      this.selectionHeaderRef.value
    ].filter((t) => t != null).concat(l);
    s.length > 0 && s?.forEach((t, c) => {
      if (t.interactionMode = this.interactionMode, t.lastCell = c === s.length - 1, t.messages = this.messages, t.parentRowAlignment = e, t.parentRowIsSelected = this.selected, t.parentRowType = this.rowType, t.positionInRow = c + 1, t.scale = this.scale, t.nodeName === "CALCITE-TABLE-CELL") {
        const r = t.rowSpan || 1, u = this.rowType === "body" && r > 1 && this.positionSection + r >= this.bodyRowCount;
        t.readCellContentsToAT = this.readCellContentsToAT, t.disabled = this.disabled, t.reachesBodyEnd = u;
      }
    }), this.rowCells = s || [], this.cellCount = s?.length;
  }
  async handleRowSelection() {
    (this.rowType === "body" || this.rowType === "head" && this.selectionMode === "multiple") && (this.userTriggered = !0, this.selected = !this.selected, await this.updateComplete, this.calciteTableRowSelect.emit());
  }
  renderSelectionIcon() {
    const e = this.selectionMode === "multiple" && this.selected ? b.checkSquare : this.selectionMode === "multiple" ? b.square : this.selected ? b.circleF : b.circle;
    return i`<calcite-icon .icon=${e} .scale=${$(this.scale)}></calcite-icon>`;
  }
  renderSelectableCell() {
    return this.rowType === "head" ? n("selection-head", i`<calcite-table-header alignment=center .bodyRowCount=${this.bodyRowCount} .messages=${this.messages} @click=${this.clickHandler} @keydown=${this.handleKeyboardSelection} .parentRowAlignment=${this.alignment} .selectedRowCount=${this.selectedRowCount} .selectedRowCountLocalized=${this.selectedRowCountLocalized} .selectionCell=${!0} .selectionMode=${this.selectionMode} ${a(this.selectionHeaderRef)}></calcite-table-header>`) : this.rowType === "body" ? n("selection-body", i`<calcite-table-cell alignment=center .messages=${this.messages} @click=${this.clickHandler} @keydown=${this.handleKeyboardSelection} .parentRowAlignment=${this.alignment} .parentRowIsSelected=${this.selected} .parentRowPositionLocalized=${this.positionSectionLocalized} .selectionCell=${!0} ${a(this.selectionCellRef)}>${this.renderSelectionIcon()}</calcite-table-cell>`) : n("selection-foot", i`<calcite-table-cell alignment=center .messages=${this.messages} .parentRowAlignment=${this.alignment} .selectionCell=${!0} ${a(this.selectionCellRef)}></calcite-table-cell>`);
  }
  renderNumberedCell() {
    return this.rowType === "head" ? n("numbered-head", i`<calcite-table-header alignment=center .messages=${this.messages} .numberCell=${!0} .parentRowAlignment=${this.alignment} ${a(this.numberedHeaderRef)}></calcite-table-header>`) : this.rowType === "body" ? n("numbered-body", i`<calcite-table-cell alignment=center .messages=${this.messages} .numberCell=${!0} .parentRowAlignment=${this.alignment} ${a(this.numberedCellRef)}>${this.positionSectionLocalized}</calcite-table-cell>`) : n("numbered-foot", i`<calcite-table-cell alignment=center .messages=${this.messages} .numberCell=${!0} .parentRowAlignment=${this.alignment} ${a(this.numberedCellRef)}></calcite-table-cell>`);
  }
  render() {
    return this.interactiveContainer({ disabled: this.disabled, children: i`<tr .ariaRowIndex=${this.positionAll + 1} .ariaSelected=${this.selected} class=${f({ [v.lastVisibleRow]: this.lastVisibleRow })} @keydown=${this.keyDownHandler} ${a((e) => {
      e && C(i`${this.numbered && this.renderNumberedCell() || ""}${this.selectionMode !== "none" && this.renderSelectableCell() || ""}<slot ${a(this.rowSlotRef)}></slot>`, e);
    })}></tr>` });
  }
}
R("calcite-table-row", I);
export {
  I as TableRow
};
