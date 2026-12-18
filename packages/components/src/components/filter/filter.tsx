import { debounce } from "es-toolkit";
import { PropertyValues } from "lit";
import { createRef } from "lit/directives/ref.js";
import { LitElement, property, createEvent, h, method, JsxNode } from "@arcgis/lumina";
import { filter } from "../../utils/filter";
import { Scale } from "../types";
import { DEBOUNCE } from "../../utils/resources";
import { useCancelable } from "../../controllers/useCancelable";
import { useT9n } from "../../controllers/useT9n";
import type { Input } from "../input/input";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, ICONS } from "./resources";
import { styles } from "./filter.scss";

declare global {
  interface DeclareElements {
    "calcite-filter": Filter;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the padding of the component's content.
     *
     * @public
     */
    "--calcite-filter-content-space": "*";
    /**
     * Specifies the component's input background color.
     *
     * @public
     */
    "--calcite-filter-input-background-color": "*";
    /**
     * Specifies the component's input border color.
     *
     * @public
     */
    "--calcite-filter-input-border-color": "*";
    /**
     * Specifies the component's input corner radius.
     *
     * @public
     */
    "--calcite-filter-input-corner-radius": "*";
    /**
     * Specifies the component's input shadow.
     *
     * @public
     */
    "--calcite-filter-input-shadow": "*";
    /**
     * Specifies the component's input icon color.
     *
     * @public
     */
    "--calcite-filter-input-icon-color": "*";
    /**
     * Specifies the component's input text color.
     *
     * @public
     */
    "--calcite-filter-input-text-color": "*";
    /**
     * Specifies the component's input placeholder text color.
     *
     * @public
     */
    "--calcite-filter-input-placeholder-text-color": "*";
    /**
     * Specifies the background color of the component's input `clearable` element.
     *
     * @public
     */
    "--calcite-filter-input-actions-background-color": "*";
    /**
     * Specifies the background color of the component's input `clearable` element when hovered.
     *
     * @public
     */
    "--calcite-filter-input-actions-background-color-hover": "*";
    /**
     * Specifies the background color of the component's input `clearable` element when pressed.
     *
     * @public
     */
    "--calcite-filter-input-actions-background-color-press": "*";
    /**
     * Specifies the icon color of the component's input `clearable` element.
     *
     * @public
     */
    "--calcite-filter-input-actions-icon-color": "*";
    /**
     * Specifies the icon color of the component's input `clearable` element when hovered.
     *
     * @public
     */
    "--calcite-filter-input-actions-icon-color-hover": "*";
    /**
     * Specifies the icon color of the component's input `clearable` element when pressed.
     *
     * @public
     */
    "--calcite-filter-input-actions-icon-color-press": "*";
  }
}

/** @public */
export class Filter extends LitElement {
  //#region Static Members

  static override shadowRootOptions = { mode: "open" as const, delegatesFocus: true };

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private cancelable = useCancelable<this>()(this);

  private filterDebounced = debounce(
    (value: string, emit = false, onFilter?: () => void): void =>
      this.updateFiltered(filter(this.items ?? [], value, this.filterProps), emit, onFilter),
    DEBOUNCE.filter,
  );

  private textInputRef = createRef<Input["el"]>();

  private _value = "";

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region Public Properties

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * When `value` is an object, specifies the properties to match against when filtering. If not set, all properties will be matched.
   *
   * @public
   */
  @property() filterProps?: string[];

  /**
   * The component's resulting items after filtering.
   *
   * @public
   * @readonly
   */
  @property({ useDefault: true }) filteredItems: object[] = [];

  /**
   * Specifies the items to filter. The component uses the values as the starting point, and returns items
   *
   * that contain the string entered in the input, using a partial match and recursive search.
   *
   * This property is needed to conduct filtering.
   *
   * @public
   */
  @property({ useDefault: true }) items: object[] = [];

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * Specifies the component's input placeholder text.
   *
   * @public
   * @see [MDN - placeholder](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#placeholder)
   */
  @property() placeholder?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies the component's value.
   *
   * @public
   */
  @property({ useDefault: true })
  get value(): string {
    return this._value;
  }
  set value(value: string) {
    const oldValue = this._value;
    if (value !== oldValue) {
      this._value = value;
      this.valueHandler(value);
    }
  }

  //#endregion

  //#region Public Methods

  /**
   * Performs a filter on the component.
   *
   * This method can be useful because filtering is delayed and asynchronous.
   *
   * @public
   * @param value - The filter text value.
   */
  @method()
  async filter(value: string = this.value): Promise<void> {
    return new Promise((resolve) => {
      this.value = value;
      /** TODO: [MIGRATION] we bypass the debounced function to work around an issue with debounce using the last args passed when invoking the debounced fn, causing the promise to not resolve */
      this.updateFiltered(filter(this.items ?? [], value, this.filterProps), false, resolve);
    });
  }

  /**
   * Sets focus on the component.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => this.textInputRef.value, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the filter text changes.
   *
   * @public
   */
  calciteFilterChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  override connectedCallback(): void {
    this.cancelable.add(this.filterDebounced);
  }

  async load(): Promise<void> {
    this.updateFiltered(filter(this.items ?? [], this.value, this.filterProps));
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("items") && (this.hasUpdated || this.items?.length > 0)) ||
      changes.has("filterProps")
    ) {
      this.filterDebounced(this.value);
    }
  }

  //#endregion

  //#region Private Methods

  private valueHandler(value: string): void {
    this.filterDebounced(value);
  }

  private inputHandler(event: CustomEvent): void {
    const target = event.target as Input["el"];
    this.value = target.value;
    this.filterDebounced(target.value, true);
  }

  private keyDownHandler(event: KeyboardEvent): void {
    if (event.defaultPrevented) {
      return;
    }

    if (event.key === "Escape") {
      if (this.value.length > 0) {
        this.clear();
        event.preventDefault();
      }
    }

    if (event.key === "Enter") {
      event.preventDefault();
    }
  }

  private clear(): void {
    this.value = "";
    this.filterDebounced("", true);
    this.setFocus();
  }

  private updateFiltered(filtered: object[], emit = false, callback?: () => void): void {
    this.filteredItems = filtered;
    if (emit) {
      this.calciteFilterChange.emit();
    }
    callback?.();
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { disabled, scale } = this;

    return (
      <this.interactiveContainer disabled={disabled}>
        <div class={CSS.container}>
          <label>
            <calcite-input
              clearable={true}
              disabled={disabled}
              icon={ICONS.search}
              label={this.label ?? this.messages.label}
              messageOverrides={{ clear: this.messages.clear }}
              oncalciteInputInput={this.inputHandler}
              onKeyDown={this.keyDownHandler}
              placeholder={this.placeholder}
              ref={this.textInputRef}
              scale={scale}
              type="text"
              value={this.value}
            />
          </label>
        </div>
      </this.interactiveContainer>
    );
  }

  //#endregion
}
