import { type PropertyValues, isServer } from "lit";
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  type JsxNode,
  stringOrBoolean,
  type ToEvents,
} from "@arcgis/lumina";
import { useDirection } from "@arcgis/lumina/controllers";
import { slotChangeGetAssignedElements } from "../../utils/dom";
import { getLabelText } from "../../utils/label";
import { type LabelableComponent, useLabel } from "../../controllers/useLabel";
import type { Layout, Scale, SelectionAppearance, Status, Width } from "../types";
import { InternalLabel } from "../functional/InternalLabel";
import { Validation } from "../functional/Validation";
import type { IconName } from "../icon/types";
import type { SegmentedControlItem } from "../segmented-control-item/segmented-control-item";
import { isSegmentedControlItem } from "../segmented-control-item/resources";
import type { Label } from "../label/label";
import { useT9n } from "../../controllers/useT9n";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { useForm } from "../../controllers/useForm";
import { CSS, IDS } from "./resources";
import T9nStrings from "./assets/t9n/messages.en.json";
import { styles } from "./segmented-control.scss";

declare global {
  interface DeclareElements {
    "calcite-segmented-control": SegmentedControl;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-segmented-control-background-color": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-segmented-control-shadow": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-segmented-control-corner-radius": "*";
  }
}

/** @public */
interface SegmentedControlSlots {
  /**
   * A slot for adding `calcite-segmented-control-item`s.
   *
   * @public
   */
  "": Node[];
  /**
   * A slot for rendering content next to the component's `labelText`.
   *
   * @public
   */
  "label-content": Node[];
}

/**
 * @public
 * @docGroup Segmented Control
 */
export class SegmentedControl extends LitElement implements LabelableComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: SegmentedControlSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override styles = styles;

  //#endregion

  //#region Private Properties

  defaultValue?: SegmentedControl["value"];

  private direction = useDirection();

  formSupport = useForm({ inputType: "text" })(this);

  private items: SegmentedControlItem["el"][] = [];

  labelEl?: Label["el"];

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region Public Properties

  /**
   * Specifies the appearance style of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true })
  selectionAppearance: Extract<"brand" | "highlight" | "neutral", SelectionAppearance> = "neutral";

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) form?: string;

  /**
   * Defines the layout of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) layout: Extract<
    "horizontal" | "vertical",
    Layout
  > = "horizontal";

  /**
   * @public
   * @copyDoc
   */
  @property() labelText?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) name?: string;

  /**
   * When `true` and the component resides in a form,
   * the component must have a value in order for the form to submit.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) required = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * @public
   * @readonly
   * @copyDoc
   */
  @property() selectedItem?: SegmentedControlItem["el"];

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) status: Status = "idle";

  /**
   * Specifies the validation icon to display under the component.
   *
   * @public
   */
  @property({ reflect: true, converter: stringOrBoolean }) validationIcon?: IconName | boolean;

  /**
   * Specifies the validation message to display under the component.
   *
   * @public
   */
  @property() validationMessage?: string;

  /**
   * @public
   * @copyDoc
   * @see [MDN - ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState)
   */
  @property({ readOnly: true }) validity!: ValidityState;

  /**
   * The component's `selectedItem` value, or `undefined` when no item is selected.
   *
   * @public
   */
  @property() value: string | undefined;

  /**
   * Specifies the width of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) width: Extract<"auto" | "full", Width> = "auto";

  //#endregion

  //#region Public Methods

  /**
   * Sets focus on the component.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => this.selectedItem || this.items[0], options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the `calcite-segmented-control-item` selection changes.
   *
   * @public
   */
  calciteSegmentedControlChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useLabel(this);
    this.listen<ToEvents<SegmentedControlItem>["calciteInternalSegmentedControlItemChange"]>(
      "calciteInternalSegmentedControlItemChange",
      this.handleSelected,
    );
    this.listen("keydown", this.handleKeyDown);
    this.listen("click", this.handleClick);
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("selectionAppearance") &&
        (this.hasUpdated || this.selectionAppearance !== "neutral")) ||
      (changes.has("layout") && (this.hasUpdated || this.layout !== "horizontal")) ||
      (changes.has("scale") && (this.hasUpdated || this.scale !== "m"))
    ) {
      this.handleItemPropChange();
    }

    if (changes.has("value") && (this.hasUpdated || this.value !== undefined)) {
      this.valueHandler(this.value);
    }

    if (changes.has("selectedItem")) {
      this.handleSelectedItemChange(this.selectedItem, changes.get("selectedItem"));
    }
  }

  loaded(): void {
    this.formSupport.overrideDefaultValue(this.value);
  }

  //#endregion

  //#region Private Methods

  private valueHandler(value: string | undefined): void {
    if (value === undefined) {
      this.selectItem(undefined);
      return;
    }

    const { items } = this;
    items.forEach((item) => (item.checked = item.value === value));
  }

  private handleSelectedItemChange<T extends SegmentedControlItem["el"]>(
    newItem: T | undefined,
    oldItem?: T,
  ): void {
    this.value = newItem?.value;
    if (newItem === oldItem) {
      return;
    }
    const { items } = this;
    const match = items.filter((item) => item === newItem).pop();

    if (match) {
      this.selectItem(match);
    } else if (items[0]) {
      items[0].tabIndex = 0;
    }
  }

  private handleClick(event: MouseEvent): void {
    if (this.disabled) {
      return;
    }

    if (isSegmentedControlItem(event.target)) {
      this.selectItem(event.target, true);
    }
  }

  private handleSelected(event: CustomEvent<void>): void {
    event.preventDefault();
    const el = event.target as SegmentedControlItem["el"];
    if (el.checked) {
      this.selectItem(el);
    } else if (
      el === this.selectedItem &&
      this.value === el.value &&
      !this.items.some((item) => item.checked)
    ) {
      this.selectItem(undefined);
    }
    event.stopPropagation();
  }

  protected handleKeyDown(event: KeyboardEvent): void {
    const keys = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", " "];
    const { key } = event;
    const { selectedItem } = this;

    if (keys.indexOf(key) === -1) {
      return;
    }

    let adjustedKey = key;

    if (this.direction === "rtl") {
      if (key === "ArrowRight") {
        adjustedKey = "ArrowLeft";
      }
      if (key === "ArrowLeft") {
        adjustedKey = "ArrowRight";
      }
    }

    const { items } = this;
    let selectedIndex = -1;

    items.forEach((item, index) => {
      if (item === selectedItem) {
        selectedIndex = index;
      }
    });

    switch (adjustedKey) {
      case "ArrowLeft":
      case "ArrowUp": {
        event.preventDefault();
        const previous = selectedIndex < 1 ? items[items.length - 1] : items[selectedIndex - 1];
        this.selectItem(previous, true);
        return;
      }
      case "ArrowRight":
      case "ArrowDown": {
        event.preventDefault();
        const next = selectedIndex === -1 ? items[1] : items[selectedIndex + 1] || items[0];
        this.selectItem(next, true);
        return;
      }
      case " ":
        event.preventDefault();
        this.selectItem(event.target as SegmentedControlItem["el"], true);
        return;
      default:
        return;
    }
  }

  private handleItemPropChange(): void {
    const { items } = this;

    items.forEach((item) => {
      item.appearance = this.selectionAppearance;
      item.layout = this.layout;
      item.scale = this.scale;
    });
  }

  private handleSelectedItem(): void {
    const { items } = this;

    const lastChecked = items.filter((item) => item.checked).pop();

    if (lastChecked) {
      this.selectItem(lastChecked);
    } else if (items[0]) {
      items[0].tabIndex = 0;
    }
  }

  private async handleDefaultSlotChange(event: Event): Promise<void> {
    const items = slotChangeGetAssignedElements(event).filter(isSegmentedControlItem);

    await Promise.all(items.map((item) => item.componentOnReady()));
    this.items = items;
    this.handleSelectedItem();
    this.handleItemPropChange();
  }

  onLabelClick(): void {
    this.setFocus();
  }

  private async selectItem(
    selected: SegmentedControlItem["el"] | undefined,
    emit = false,
  ): Promise<void> {
    if (selected && selected === this.selectedItem) {
      return;
    }

    const { items } = this;
    const tabStop = selected ?? items[0];
    let match: SegmentedControlItem["el"] | undefined;

    items.forEach((item) => {
      const matches = item === selected;

      if ((matches && !item.checked) || (!matches && item.checked)) {
        item.checked = matches;
      }

      item.tabIndex = item === tabStop ? 0 : -1;

      if (matches) {
        match = item;
      }
    });

    this.selectedItem = match;

    if (match && emit) {
      await this.updateComplete;
      this.calciteSegmentedControlChange.emit();

      if (!isServer) {
        match.focus();
      }
    }
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, replace "=" here with "??=" */
    this.el.role = "radiogroup";
    return (
      <>
        {this.labelText && (
          <InternalLabel
            labelText={this.labelText}
            onClick={this.onLabelClick}
            required={this.required}
            tooltipText={this.messages.required}
          />
        )}
        <div
          aria-errormessage={IDS.validationMessage}
          aria-label={getLabelText(this)}
          ariaInvalid={this.status === "invalid"}
          ariaRequired={this.required}
          class={CSS.itemWrapper}
        >
          <this.interactiveContainer disabled={this.disabled}>
            <slot onSlotChange={this.handleDefaultSlotChange} />
          </this.interactiveContainer>
        </div>
        {this.validationMessage && this.status === "invalid" ? (
          <Validation
            icon={this.validationIcon}
            id={IDS.validationMessage}
            message={this.validationMessage}
            scale={this.scale}
            status={this.status}
          />
        ) : null}
      </>
    );
  }

  //#endregion
}
