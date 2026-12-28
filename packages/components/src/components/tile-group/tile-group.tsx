import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, JsxNode } from "@arcgis/lumina";
import { Alignment, Layout, Scale, SelectionAppearance, SelectionMode } from "../types";
import { createObserver } from "../../utils/observers";
import { focusElementInGroup } from "../../utils/dom";
import { SelectableGroupComponent } from "../../utils/selectableComponent";
import type { Tile } from "../tile/tile";
import { isTile } from "../tile/resources";
import { useInteractive } from "../../controllers/useInteractive";
import { CSS } from "./resources";
import { styles } from "./tile-group.scss";

declare global {
  interface DeclareElements {
    "calcite-tile-group": TileGroup;
  }
}

/** @public */
interface TileGroupSlots {
  /**
   * A slot for adding `calcite-tile` elements.
   *
   * @public
   */
  "": Node[];
}

/**
 * @public
 * @docGroup Tiles
 */
export class TileGroup extends LitElement implements SelectableGroupComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: TileGroupSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private items: Tile["el"][] = [];

  private mutationObserver = createObserver("mutation", () => this.updateTiles());

  private slotEl?: HTMLSlotElement;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region Public Properties

  /**
   * Specifies the alignment of each `calcite-tile`'s content.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) alignment: Exclude<Alignment, "end"> = "start";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * @public
   * @copyDoc
   * @required
   */
  @property() label!: string;

  /**
   * Defines the layout of the component.
   *
   * Use `"horizontal"` for rows, and `"vertical"` for a single column.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) layout: Extract<
    Layout,
    "horizontal" | "vertical"
  > = "horizontal";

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
  @property({ useDefault: true }) selectedItems: Tile["el"][] = [];

  /**
   * Specifies the component's selection appearance.
   *
   * - `"icon"` displays a checkmark or dot.
   * - `"highlight"` changes the background color.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionAppearance: Extract<
    "icon" | "highlight",
    SelectionAppearance
  > = "icon";

  /**
   * Specifies the selection mode of the component.
   *
   * - `"multiple"` allows any number of selections.
   * - `"single"` allows only one selection.
   * - `"single-persist"` allows one selection and prevents de-selection.
   * - `"none"` does not allow any selections.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) selectionMode: Extract<
    "multiple" | "none" | "single" | "single-persist",
    SelectionMode
  > = "none";

  //#endregion

  //#region Events

  /**
   * Fires when the component's selection changes.
   *
   * @public
   */
  calciteTileGroupSelect = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("keydown", this.keyDownHandler);
    this.listen("calciteTileSelect", this.calciteTileSelectHandler);
  }

  override connectedCallback(): void {
    this.mutationObserver?.observe(this.el, { childList: true });
    this.updateTiles();
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("scale") && (this.hasUpdated || this.scale !== "m")) ||
      (changes.has("selectionMode") && (this.hasUpdated || this.selectionMode !== "none")) ||
      (changes.has("selectionAppearance") &&
        (this.hasUpdated || this.selectionAppearance !== "icon"))
    ) {
      this.updateTiles();
    }
  }

  loaded(): void {
    this.updateSelectedItems();
  }

  override disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
  }

  //#endregion

  //#region Private Methods

  private getSlottedTiles(): Tile["el"][] {
    return this.slotEl?.assignedElements({ flatten: true }).filter(isTile) ?? [];
  }

  private selectItem(item: Tile["el"]): void {
    if (!item) {
      return;
    }
    this.items?.forEach((el) => {
      const matchingEl = item === el;
      switch (this.selectionMode) {
        case "multiple":
          if (matchingEl) {
            el.selected = !el.selected;
          }
          break;

        case "single":
          el.selected = matchingEl && !el.selected;
          break;

        case "single-persist":
          el.selected = !!matchingEl;
          break;
      }
    });
    this.updateSelectedItems();
    this.calciteTileGroupSelect.emit();
  }

  private setSlotEl(el: HTMLSlotElement): void {
    this.slotEl = el;
  }

  private updateSelectedItems(): void {
    const selectedItems = this.items?.filter((el) => el.selected);
    if (
      (this.selectionMode === "single" || this.selectionMode === "single-persist") &&
      selectedItems?.length > 1
    ) {
      this.selectedItems = [selectedItems.pop()!];
      this.items?.forEach((el) => {
        if (this.selectedItems.indexOf(el) === -1) {
          el.selected = false;
        }
      });
    } else {
      this.selectedItems = selectedItems ?? [];
    }
  }

  private updateTiles(): void {
    this.items = this.getSlottedTiles();
    this.items?.forEach((el) => {
      el.alignment = this.alignment;
      el.interactive = true;
      el.layout = this.layout;
      el.scale = this.scale;
      el.selectionAppearance = this.selectionAppearance;
      el.selectionMode = this.selectionMode;
    });
    this.updateSelectedItems();
  }

  private keyDownHandler(event: KeyboardEvent): void {
    const composedPath = event.composedPath();
    if (event.defaultPrevented || this.disabled || !composedPath.includes(this.el)) {
      return;
    }

    const target = this.items.find((item) => item === event.target);

    if (!target || target.disabled) {
      return;
    }

    const interactiveItems = this.items?.filter((el) => !el.disabled);
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusElementInGroup(interactiveItems, target, "next", true, false);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusElementInGroup(interactiveItems, target, "previous", true, false);
        break;
      case "Home":
        event.preventDefault();
        focusElementInGroup(interactiveItems, target, "first", true, false);
        break;
      case "End":
        event.preventDefault();
        focusElementInGroup(interactiveItems, target, "last", true, false);
        break;
    }
  }

  private calciteTileSelectHandler(event: CustomEvent): void {
    if (event.composedPath().includes(this.el)) {
      this.selectItem(event.target as Tile["el"]);
    }
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const role =
      this.selectionMode === "none" || this.selectionMode === "multiple" ? "group" : "radiogroup";
    return (
      <this.interactiveContainer disabled={this.disabled}>
        <div ariaLabel={this.label} class={CSS.container} role={role}>
          <slot onSlotChange={this.updateTiles} ref={this.setSlotEl} />
        </div>
      </this.interactiveContainer>
    );
  }

  //#endregion
}
