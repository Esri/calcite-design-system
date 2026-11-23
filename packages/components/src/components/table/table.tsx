import { PropertyValues } from "lit";
import { render } from "lit";
import { createRef } from "lit/directives/ref.js";
import { createEvent, h, Fragment, JsxNode, LitElement, property, state } from "@arcgis/lumina";
import { Scale, SelectionMode } from "../types";
import { NumberingSystem, numberStringFormatter } from "../../utils/locale";
import { getUserAgentString } from "../../utils/browser";
import { CSS_UTILITY } from "../../utils/resources";
import { useT9n } from "../../controllers/useT9n";
import type { TableRow } from "../table-row/table-row";
import { isTableRow } from "../table-row/resources";
import type { Pagination } from "../pagination/pagination";
import { isHidden } from "../../utils/component";
import { createObserver } from "../../utils/observers";
import {
  TableInteractionMode,
  TableLayout,
  TableRowFocusEvent,
  TableSelectionDisplay,
} from "./types";
import { CSS, ICONS, SLOTS } from "./resources";
import T9nStrings from "./assets/t9n/messages.en.json";
import { styles } from "./table.scss";
import { styles as screenReaderStyles } from "../../styles/component/screen-reader.scss";

declare global {
  interface DeclareElements {
    "calcite-table": Table;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-table-border-color": "*";
    /**
     * Specifies the component's border radius.
     *
     * @public
     */
    "--calcite-table-corner-radius": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-table-shadow": "*";
    /**
     * Specifies the background color of the component's `numbered` cell.
     *
     * @public
     */
    "--calcite-table-number-cell-background-color": "*";
    /**
     * Specifies the text color of the component's `numbered` cell.
     *
     * @public
     */
    "--calcite-table-number-cell-text-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, specifies the background color of cells containing selection icons.
     *
     * @public
     */
    "--calcite-table-selection-cell-background-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, specifies the background color of cells containing selection icons on `selected` `calcite-table-row`s.
     *
     * @public
     */
    "--calcite-table-selection-cell-background-color-selected": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, specifies the icon color of the component's selection icon on `calcite-table-row`s where `selected` is `false`.
     *
     * @public
     */
    "--calcite-table-selection-cell-icon-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, specifies the icon color of the component's selection icon on `selected` `calcite-table-row`s.
     *
     * @public
     */
    "--calcite-table-selection-cell-icon-color-selected": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are not `selected`, specifies the background color of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-background-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are not `selected`, specifies the border color of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-border-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, specifies the corner radius of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-corner-radius": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, specifies the shadow of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-shadow": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are not `selected`, specifies the text color of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-text-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the background color of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-background-color-selected": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the border color of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-border-color-selected": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the text color of the component's selection chip.
     *
     * @public
     */
    "--calcite-table-selection-chip-text-color-selected": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, `pageSize` is set,  and `calcite-table-row`s are `selected` on non-current pages, specifies the background color of the component's selection out of view chip.
     *
     * @public
     */
    "--calcite-table-selection-out-of-view-chip-background-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, `pageSize` is set,  and `calcite-table-row`s are `selected` on non-current pages, specifies the border color of the component's selection out of view chip.
     *
     * @public
     */
    "--calcite-table-selection-out-of-view-chip-border-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, `pageSize` is set,  and `calcite-table-row`s are `selected` on non-current pages, specifies the corner radius of the component's selection out of view chip.
     *
     * @public
     */
    "--calcite-table-selection-out-of-view-chip-corner-radius": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, `pageSize` is set,  and `calcite-table-row`s are `selected` on non-current pages, specifies the icon color of the component's selection out of view chip.
     *
     * @public
     */
    "--calcite-table-selection-out-of-view-chip-icon-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, `pageSize` is set,  and `calcite-table-row`s are `selected` on non-current pages, specifies the shadow of the component's selection out of view chip.
     *
     * @public
     */
    "--calcite-table-selection-out-of-view-chip-shadow": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"`, `pageSize` is set,  and `calcite-table-row`s are `selected` on non-current pages, specifies the text color of the component's selection out of view chip.
     *
     * @public
     */
    "--calcite-table-selection-out-of-view-chip-text-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the background color of the component's selection dismiss chip when active.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-background-color-active": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the background color of the component's selection dismiss chip when hovered.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-background-color-hover": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the background color of the component's selection dismiss chip.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-background-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the border color of the component's selection dismiss chip when active.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-border-color-active": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the border color of the component's selection dismiss chip when hovered.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-border-color-hover": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the border color of the component's selection dismiss chip.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-border-color": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the corner radius of the component's selection dismiss chip.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-corner-radius": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the shadow of the component's selection dismiss chip.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-shadow": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the text color of the component's selection dismiss chip when active.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-text-color-active": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the text color of the component's selection dismiss chip when hovered.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-text-color-hover": "*";
    /**
     * When `selectionMode` is `"multiple"` or `"single"` and `calcite-table-row`s are `selected`, specifies the text color of the component's selection dismiss chip.
     *
     * @public
     */
    "--calcite-table-selection-dismiss-button-text-color": "*";
    /**
     * When `pageSize` is set, specifies the component's pagination item color.
     *
     * @public
     */
    "--calcite-table-pagination-color": "*";
    /**
     * When `pageSize` is set, specifies the component's pagination item color when hovered or selected.
     *
     * @public
     */
    "--calcite-table-pagination-color-hover": "*";
    /**
     * When `pageSize` is set, specifies the component's pagination item bottom border color when hovered.
     *
     * @public
     */
    "--calcite-table-pagination-color-border-hover": "*";
    /**
     * When `pageSize` is set, specifies the component's pagination item bottom border color when selected.
     *
     * @public
     */
    "--calcite-table-pagination-color-border-active": "*";
    /**
     * When `pageSize` is set, specifies the component's pagination item background color when active.
     *
     * @public
     */
    "--calcite-table-pagination-background-color": "*";
    /**
     * When `pageSize` is set, specifies the component's pagination chevron item background color when hovered.
     *
     * @public
     */
    "--calcite-table-pagination-icon-color-background-hover": "*";
  }
}

/** @public */
interface TableSlots {
  /**
   * A slot for adding `calcite-table-row` elements containing `calcite-table-cell` and/or `calcite-table-header` elements.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for adding `calcite-table-row` elements containing `calcite-table-header` elements.
   *
   * @public
   */
  "table-header": Node[];
  /**
   * A slot for adding `calcite-table-row` elements containing `calcite-table-cell` and/or `calcite-table-header` elements.
   *
   * @public
   */
  "table-footer": Node[];
  /**
   * A slot for adding `calcite-actions` or other elements to display when `selectionMode` is not `"none"` and `selectionDisplay` is not `"none"`.
   *
   * @public
   */
  "selection-actions": Node[];
}

/**
 * @public
 * @docGroup Table
 */
export class Table extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: TableSlots;

  //#endregion

  //#region Static Members

  static override styles = [styles, screenReaderStyles];

  //#endregion

  //#region Private Properties

  private allRows: TableRow["el"][] = [];

  private bodyRows: TableRow["el"][] = [];

  private footRows: TableRow["el"][] = [];

  private headRows: TableRow["el"][] = [];

  private paginationRef = createRef<Pagination["el"]>();

  private tableContainerRef = createRef<HTMLDivElement>();

  private tableEl: HTMLTableElement | null = null;

  private tableBodySlotRef = createRef<HTMLSlotElement>();

  private tableFootSlotRef = createRef<HTMLSlotElement>();

  private tableHeadSlotRef = createRef<HTMLSlotElement>();

  private tableContainerOverflowAnimationFrame: number | null = null;

  private tableContainerResizeObserver = createObserver("resize", () =>
    this.scheduleTableContainerOverflowUpdate(),
  );

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  //#endregion

  //#region State Properties

  @state() colCount = 0;

  @state() pageStartRow = 1;

  @state() readCellContentsToAT = false;

  @state() selectedCount = 0;

  @state() tableContainerHasOverflow = false;

  @state() _selectedItems: TableRow["el"][] = [];

  //#endregion

  //#region Public Properties

  /**
   * When `true`, displays borders between `calcite-table-rows`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) bordered = false;

  /**
   * Specifies an accessible title for the component.
   *
   * @public
   * @required
   */
  @property() caption!: string;

  /**
   * Sets/gets the current page
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) currentPage = 0;

  /**
   * When `true`, number values are displayed with a group separator corresponding to the language and country format.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) groupSeparator = false;

  /**
   * When `"interactive"`, allows focus and keyboard navigation of `table-header`s and `table-cell`s.  When `"static"`, prevents focus and keyboard navigation of `table-header`s and `table-cell`s when assistive technologies are not active. Selection affordances and slotted content within `table-cell`s remain focusable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) interactionMode: TableInteractionMode =
    "interactive";

  /**
   * Specifies the layout of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) layout: TableLayout = "auto";

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * When `true`, displays the position of the row in numeric form.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) numbered = false;

  /**
   * Specifies the Unicode numeral system used by the component for localization.
   *
   * @public
   */
  @property({ reflect: true }) numberingSystem?: NumberingSystem;

  /**
   * Specifies the page size of the component. When present, renders `calcite-pagination`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) pageSize = 0;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the component's selected items.
   *
   * @public
   * @readonly
   */
  @property({ useDefault: true }) get selectedItems(): TableRow["el"][] {
    return this._selectedItems;
  }

  /**
   * When `selectionMode` is `"single"` or `"multiple"`, specifies the display of the selection interface. When  `selectionMode` is `"none"`, content slotted in the `selection-actions` slot will not be displayed.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionDisplay: TableSelectionDisplay = "top";

  /**
   * Specifies the selection mode of the component.
   *
   * - `"multiple"` allows any number of selections.
   * - `"single"` allows only one selection.
   * - `"none"` does not allow any selections.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionMode: Extract<
    "none" | "multiple" | "single",
    SelectionMode
  > = "none";

  /**
   * When `true`, displays striped styling on the component's `calcite-table-rows`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) striped = false;

  /**
   * When `true`, displays the component's `table-header` slot as sticky while the component remains in view.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) stickyHeader = false;

  //#endregion

  //#region Events

  calciteInternalTableRowFocusChange = createEvent<TableRowFocusEvent>({
    cancelable: false,
  });

  /**
   * Emits when the component's page selection changes.
   *
   * @public
   */
  calciteTablePageChange = createEvent({ cancelable: false });

  /**
   * Emits when the component's selected rows change.
   *
   * @public
   */
  calciteTableSelect = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("calciteTableRowSelect", this.calciteTableRowSelectListener);
    this.listen("calciteInternalTableRowSelect", this.calciteInternalTableRowSelectListener);
    this.listen<CustomEvent<TableRowFocusEvent>>(
      "calciteInternalTableRowFocusRequest",
      this.calciteInternalTableRowFocusEvent,
    );
  }

  async load(): Promise<void> {
    /* Workaround for Safari https://bugs.webkit.org/show_bug.cgi?id=258430 https://bugs.webkit.org/show_bug.cgi?id=239478 */
    // ⚠️ browser-sniffing is not a best practice and should be avoided ⚠️
    this.readCellContentsToAT = /safari/i.test(getUserAgentString());

    this.listenOn(this.el.shadowRoot, "slotchange", this.handleSlotChange);
  }

  override disconnectedCallback(): void {
    if (this.tableContainerOverflowAnimationFrame !== null) {
      cancelAnimationFrame(this.tableContainerOverflowAnimationFrame);
      this.tableContainerOverflowAnimationFrame = null;
    }

    this.tableContainerResizeObserver?.disconnect();
  }

  override updated(): void {
    this.allRows.forEach((row) => {
      row.messages = this.messages;
    });
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("groupSeparator") && (this.hasUpdated || this.groupSeparator !== false)) ||
      (changes.has("interactionMode") &&
        (this.hasUpdated || this.interactionMode !== "interactive")) ||
      (changes.has("numbered") && (this.hasUpdated || this.numbered !== false)) ||
      changes.has("numberingSystem") ||
      (changes.has("pageSize") && (this.hasUpdated || this.pageSize !== 0)) ||
      (changes.has("scale") && (this.hasUpdated || this.scale !== "m")) ||
      (changes.has("selectionMode") && (this.hasUpdated || this.selectionMode !== "none")) ||
      (changes.has("currentPage") && (this.hasUpdated || this.currentPage > 1) && this.pageSize > 0)
    ) {
      this.updateRows();
    }

    if (changes.has("stickyHeader") && (this.hasUpdated || this.stickyHeader !== false)) {
      this.allRows?.forEach((row) => {
        row.stickyHeaderEnabled = this.stickyHeader;
      });

      if (this.stickyHeader) {
        this.applyHeaderRowPositionStyles();
      } else {
        this.resetStickyHeaderState();
      }
    }
  }

  //#endregion

  //#region Private Methods

  private handleSlotChange(): void {
    this.updateRows();
  }

  private clearStickyHeaderRowStyles(): void {
    this.headRows?.forEach((row) => {
      row.style.removeProperty("--calcite-internal-table-header-offset");
      row.style.removeProperty("--calcite-internal-table-header-z-index");
      row.style.removeProperty("--calcite-internal-table-header-row-position");
    });
  }

  private resetStickyHeaderState(): void {
    this.clearStickyHeaderRowStyles();
  }

  private calciteTableRowSelectListener(event: CustomEvent): void {
    if (event.composedPath().includes(this.el)) {
      this.setSelectedItems(event.target as TableRow["el"]);
    }
  }

  private calciteInternalTableRowSelectListener(event: CustomEvent): void {
    if (!event.composedPath().includes(this.el)) {
      return;
    }

    this.updateSelectedItems(false);
    event.stopPropagation();
  }

  private calciteInternalTableRowFocusEvent(event: CustomEvent<TableRowFocusEvent>): void {
    const cellPosition = event.detail.cellPosition;
    const rowPos = event.detail.rowPosition;
    const destination = event.detail.destination;
    const lastCell = event.detail.lastCell;

    const visibleBody = this.bodyRows?.filter((row) => !isHidden(row));
    const visibleAll = this.allRows?.filter((row) => !isHidden(row));

    const lastHeadRow = this.headRows[this.headRows.length - 1]?.positionAll;
    const firstBodyRow = visibleBody[0]?.positionAll;
    const lastBodyRow = visibleBody[visibleBody.length - 1]?.positionAll;
    const firstFootRow = this.footRows[0]?.positionAll;
    const lastTableRow = visibleAll[visibleAll.length - 1]?.positionAll;

    const leavingHeader = destination === "next" && rowPos === lastHeadRow;
    const leavingFooter = destination === "previous" && rowPos === firstFootRow;
    const enteringHeader = destination === "previous" && rowPos === firstBodyRow;
    const enteringFooter = destination === "next" && rowPos === lastBodyRow;

    let rowPosition: number;

    switch (destination) {
      case "first":
        rowPosition = 0;
        break;
      case "last":
        rowPosition = lastTableRow;
        break;
      case "next":
        rowPosition = leavingHeader ? firstBodyRow : enteringFooter ? firstFootRow : rowPos + 1;
        break;
      case "previous":
        rowPosition = leavingFooter ? lastBodyRow : enteringHeader ? lastHeadRow : rowPos - 1;
        break;
    }

    const destinationCount = this.allRows.find((row) => row.positionAll === rowPosition)?.cellCount;

    const adjustedPos =
      destinationCount && cellPosition > destinationCount ? destinationCount : cellPosition;

    if (rowPosition !== undefined) {
      this.calciteInternalTableRowFocusChange.emit({
        cellPosition: adjustedPos,
        rowPosition,
        destination,
        lastCell,
      });
    }
  }

  private getSlottedRows(el: HTMLSlotElement | undefined): TableRow["el"][] {
    if (!el) {
      return [];
    }

    return el.assignedElements({ flatten: true }).filter(isTableRow);
  }

  private observeTableContainer(): void {
    this.tableContainerResizeObserver?.disconnect();

    const tableContainer = this.tableContainerRef.value;
    const table = this.tableEl;

    if (tableContainer) {
      this.tableContainerResizeObserver?.observe(tableContainer);
    }

    if (table) {
      this.tableContainerResizeObserver?.observe(table);
    }
  }

  private scheduleTableContainerOverflowUpdate(): void {
    if (this.tableContainerOverflowAnimationFrame !== null) {
      cancelAnimationFrame(this.tableContainerOverflowAnimationFrame);
    }

    this.tableContainerOverflowAnimationFrame = requestAnimationFrame(() => {
      this.tableContainerOverflowAnimationFrame = null;
      this.updateTableContainerOverflow();
    });
  }

  private applyHeaderRowPositionStyles(): void {
    this.clearStickyHeaderRowStyles();

    const firstHeadRow = this.headRows?.[0];

    if (!firstHeadRow) {
      return;
    }

    firstHeadRow.style.setProperty("--calcite-internal-table-header-offset", "0");
    firstHeadRow.style.setProperty("--calcite-internal-table-header-z-index", "2");
    firstHeadRow.style.setProperty(
      "--calcite-internal-table-header-row-position",
      this.stickyHeader ? "sticky" : "static",
    );
  }

  private updateTableContainerOverflow(): void {
    const tableContainer = this.tableContainerRef.value;

    this.tableContainerHasOverflow =
      !!tableContainer &&
      (tableContainer.scrollHeight > tableContainer.clientHeight ||
        tableContainer.scrollWidth > tableContainer.clientWidth);
  }

  private updateRows(): void {
    const headRows = this.getSlottedRows(this.tableHeadSlotRef.value);
    const bodyRows = this.getSlottedRows(this.tableBodySlotRef.value);
    const footRows = this.getSlottedRows(this.tableFootSlotRef.value);
    const allRows = [...headRows, ...bodyRows, ...footRows];

    headRows.forEach((row) => {
      const position = headRows.indexOf(row);
      row.rowType = "head";
      row.positionSection = position;
      row.positionSectionLocalized = this.localizeNumber((position + 1).toString());
    });

    bodyRows.forEach((row) => {
      const position = bodyRows.indexOf(row);
      row.rowType = "body";
      row.positionSection = position;
      row.positionSectionLocalized = this.localizeNumber((position + 1).toString());
    });

    footRows.forEach((row) => {
      const position = footRows.indexOf(row);
      row.rowType = "foot";
      row.positionSection = position;
      row.positionSectionLocalized = this.localizeNumber((position + 1).toString());
    });

    allRows.forEach((row) => {
      row.interactionMode = this.interactionMode;
      row.messages = this.messages;
      row.selectionMode = this.selectionMode;
      row.bodyRowCount = bodyRows?.length;
      row.positionAll = allRows?.indexOf(row);
      row.numbered = this.numbered;
      row.scale = this.scale;
      row.readCellContentsToAT = this.readCellContentsToAT;
      row.lastVisibleRow = allRows?.indexOf(row) === allRows.length - 1;
    });

    const colCount = headRows[0]?.cellCount || 0;

    this.colCount = colCount;
    this.headRows = headRows;
    this.bodyRows = bodyRows;
    this.footRows = footRows;
    this.allRows = allRows;

    this.applyHeaderRowPositionStyles();

    this.observeTableContainer();
    this.scheduleTableContainerOverflowUpdate();

    this.handleCurrentPageRange();
    this.updateSelectedItems();
  }

  private handleCurrentPageRange(): void {
    const requestedPage = this.currentPage;
    const totalRows = this.bodyRows?.length || 0;
    const totalPages = this.pageSize > 0 ? Math.ceil(totalRows / this.pageSize) : 1;

    if (totalPages > 0) {
      const page = Math.min(Math.max(requestedPage, 1), totalPages);
      this.currentPage = page;
      this.pageStartRow = (page - 1) * this.pageSize + 1;
    }
    this.paginateRows();
  }

  private handlePaginationChange(): void {
    const requestedItem = this.paginationRef.value?.startItem;
    this.pageStartRow = requestedItem || 1;
    this.currentPage = Math.ceil(this.pageStartRow / this.pageSize);
    this.calciteTablePageChange.emit();
    this.updateRows();
  }

  private paginateRows(): void {
    this.bodyRows?.forEach((row) => {
      const rowPos = row.positionSection + 1;
      const inView = rowPos >= this.pageStartRow && rowPos < this.pageStartRow + this.pageSize;
      row.itemHidden = this.pageSize > 0 && !inView && !this.footRows.includes(row);
      row.lastVisibleRow =
        rowPos === this.pageStartRow + this.pageSize - 1 || rowPos === this.bodyRows.length;
    });
  }

  private async updateSelectedItems(emit?: boolean): Promise<void> {
    const selectedItems = this.bodyRows?.filter((el) => el.selected);
    this._selectedItems = selectedItems;
    this.selectedCount = selectedItems?.length;
    this.allRows?.forEach((row) => {
      row.selectedRowCount = this.selectedCount;
      row.selectedRowCountLocalized = this.localizeNumber(this.selectedCount);
    });
    if (emit) {
      this.calciteTableSelect.emit();
    }
  }

  private handleDeselectAllRows(): void {
    this.bodyRows?.forEach((row) => {
      row.selected = false;
    });
    this.updateSelectedItems(true);
  }

  private setSelectedItems(elToMatch?: TableRow["el"]): void {
    this.bodyRows?.forEach((el) => {
      if (elToMatch?.rowType === "head") {
        el.selected = this.selectedCount !== this.bodyRows?.length;
      } else {
        el.selected = this.selectionMode === "multiple" || elToMatch === el ? el.selected : false;
      }
    });
    this.updateSelectedItems(true);
  }

  private localizeNumber(value: number | string): string {
    numberStringFormatter.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator,
    };

    return numberStringFormatter.localize(value.toString());
  }

  //#endregion

  //#region Rendering

  private renderSelectionArea(): JsxNode {
    const outOfViewCount = this._selectedItems?.filter((el) => isHidden(el))?.length;
    const localizedOutOfView = this.localizeNumber(outOfViewCount?.toString());
    const localizedSelectedCount = this.localizeNumber(this.selectedCount?.toString());
    const selectionText = `${localizedSelectedCount} ${this.messages.selected}`;
    const outOfView = `${localizedOutOfView} ${this.messages.hiddenSelected}`;

    return (
      <div class={CSS.selectionArea}>
        <calcite-chip
          class={{
            [CSS.selectionCountChip]: true,
            [CSS.selectionChipActive]: this.selectedCount > 0,
          }}
          kind={this.selectedCount > 0 ? "brand" : "neutral"}
          label={selectionText}
          scale={this.scale}
          value={selectionText}
        >
          {selectionText}
        </calcite-chip>
        {outOfViewCount > 0 && (
          <calcite-chip
            class={CSS.selectionOutOfViewChip}
            icon={ICONS.hideEmpty}
            label={outOfView}
            scale={this.scale}
            title={outOfView}
            value={outOfView}
          >
            {localizedOutOfView}
          </calcite-chip>
        )}
        {this.selectedCount > 0 && (
          <calcite-button
            class={CSS.dismissButton}
            iconStart={ICONS.clear}
            kind="neutral"
            onClick={this.handleDeselectAllRows}
            round
            scale={this.scale}
            title={`${this.messages.clear} ${selectionText} ${this.messages.row}`}
          >
            {this.messages.clear}
          </calcite-button>
        )}
        <div class={CSS.selectionActions}>
          <slot name={SLOTS.selectionActions} />
        </div>
      </div>
    );
  }

  private renderPaginationArea(): JsxNode {
    return (
      <div class={CSS.paginationArea}>
        <calcite-pagination
          groupSeparator={this.groupSeparator}
          numberingSystem={this.numberingSystem}
          oncalcitePaginationChange={this.handlePaginationChange}
          pageSize={this.pageSize}
          ref={this.paginationRef}
          scale={this.scale}
          startItem={this.pageStartRow}
          totalItems={this.bodyRows?.length}
        />
      </div>
    );
  }

  renderTHead(): JsxNode {
    return (
      <thead>
        <slot name={SLOTS.tableHeader} ref={this.tableHeadSlotRef} />
      </thead>
    );
  }

  renderTBody(): JsxNode {
    return (
      <tbody>
        <slot ref={this.tableBodySlotRef} />
      </tbody>
    );
  }

  renderTFoot(): JsxNode {
    return (
      <tfoot>
        <slot name={SLOTS.tableFooter} ref={this.tableFootSlotRef} />
      </tfoot>
    );
  }

  override render(): JsxNode {
    return (
      <div class={CSS.container}>
        {this.selectionMode !== "none" &&
          this.selectionDisplay !== "none" &&
          this.renderSelectionArea()}
        <div
          class={{
            [CSS.bordered]: this.bordered,
            [CSS.striped]: this.striped,
            [CSS.tableContainer]: true,
            [CSS.tableContainerOverflow]: this.tableContainerHasOverflow,
          }}
          ref={this.tableContainerRef}
        >
          <table
            ariaColCount={this.colCount}
            ariaMultiSelectable={
              /* workaround to ensure the attr gets removed; we should be able to avoid the ternary when fixed */
              this.selectionMode === "multiple" ? "true" : undefined
            }
            ariaRowCount={this.allRows?.length}
            class={{ [CSS.tableFixed]: this.layout === "fixed" }}
            ref={(el) => {
              if (!el) {
                return;
              }

              this.tableEl = el;

              /* work around for https://github.com/Esri/calcite-design-system/issues/10495 */
              render(
                <>
                  <caption class={CSS_UTILITY.screenReaderText}>{this.caption}</caption>
                  {this.renderTHead()}
                  {this.renderTBody()}
                  {this.renderTFoot()}
                </>,
                el,
              );
            }}
            role={this.interactionMode === "interactive" ? "grid" : "table"}
          />
        </div>
        {this.pageSize > 0 && this.renderPaginationArea()}
      </div>
    );
  }

  //#endregion
}
