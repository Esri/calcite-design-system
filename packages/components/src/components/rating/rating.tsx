import {
  LitElement,
  property,
  createEvent,
  h,
  method,
  state,
  JsxNode,
  stringOrBoolean,
} from "@arcgis/lumina";
import { useDirection } from "@arcgis/lumina/controllers";
import { guid } from "../../utils/guid";
import { getLabelText } from "../../utils/label";
import { type LabelableComponent, useLabel } from "../../controllers/useLabel";
import { Scale, Status } from "../types";
import { InternalLabel } from "../functional/InternalLabel";
import { Validation } from "../functional/Validation";
import { IconName } from "../icon/types";
import { useT9n } from "../../controllers/useT9n";
import type { Label } from "../label/label";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { useForm } from "../../controllers/useForm";
import T9nStrings from "./assets/t9n/messages.en.json";
import type CommonT9nStrings from "../../../assets/common/t9n/messages.en.json";
import { StarIcon } from "./functional/star";
import { Star } from "./types";
import { IDS, CSS } from "./resources";
import { styles } from "./rating.scss";
import { styles as screenReaderStyles } from "../../styles/component/screen-reader.scss";
import { CSS_UTILITY } from "../../utils/resources";

declare global {
  interface DeclareElements {
    "calcite-rating": Rating;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the amount of left and right margin spacing between each item.
     *
     * @public
     */
    "--calcite-rating-spacing": "*";
    /**
     * Specifies the component's item color when hovered.
     *
     * @public
     */
    "--calcite-rating-color-hover": "*";
    /**
     * Specifies the component's item color when active.
     *
     * @public
     */
    "--calcite-rating-color-press": "*";
    /**
     * Specifies the component's item color.
     *
     * @public
     */
    "--calcite-rating-color": "*";
    /**
     * When `average` is set, specifies the component's item color.
     *
     * @public
     */
    "--calcite-rating-average-color": "*";
    /**
     * When `average` is set, specifies the component's `average` text color.
     *
     * @public
     */
    "--calcite-rating-average-text-color": "*";
    /**
     * Specifies the component's text color for `count`.
     *
     * @public
     */
    "--calcite-rating-count-text-color": "*";
  }
}

/** @public */
interface RatingSlots {
  /**
   * A slot for rendering content next to the component's `labelText`.
   *
   * @public
   */
  "label-content": Node[];
}

/** @public */
export class Rating extends LitElement implements LabelableComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: RatingSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override styles = [styles, screenReaderStyles];

  //#endregion

  //#region Private Properties

  defaultValue?: Rating["value"];

  private direction = useDirection();

  private emit = false;

  formSupport = useForm<this>({
    inputType: "number",
    getValue: () => {
      return this.value === 0 ? "" : this.value;
    },
  })(this);

  private guid = IDS.host(guid());

  private isKeyboardInteraction = true;

  labelEl?: Label["el"];

  private labelElements: HTMLLabelElement[] = [];

  private max = 5;

  private starsMap!: Star[];

  private _value = 0;

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  /**
   * @private
   */
  messagesCommon = useT9n<typeof CommonT9nStrings>({ name: "common" });

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  @state() hoverValue?: number;

  //#endregion

  //#region Public Properties

  /**
   * Specifies a cumulative average from previous ratings to display.
   *
   * @public
   */
  @property({ reflect: true }) average?: number;

  /**
   * Specifies the number of previous ratings to display.
   *
   * @public
   */
  @property({ reflect: true }) count?: number;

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
   * @public
   * @copyDoc
   */
  @property() labelText?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides &
    Pick<typeof this.messagesCommon._overrides, "required">;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) name?: string;

  /**
   * When `true`, the component's value can be read, but cannot be modified.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) readOnly = false;

  /**
   * When `true` and the component resides in a form,
   * the component must have a value in order for the form to submit.
   */
  @property({ reflect: true, useDefault: true }) required = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * When `true`, and if available, displays the `average` and/or `count` data summary in a `calcite-chip`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) showChip = false;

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
   * Specifies the component's value.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true })
  get value(): number {
    return this._value;
  }
  set value(value: number) {
    const oldValue = this._value;
    if (value !== oldValue) {
      this._value = value;
      if (this.hasUpdated) {
        this.handleValueUpdate(value);
      }
    }
  }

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
    return this.focusSetter(() => this.el, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component's value changes.
   *
   * @public
   */
  calciteRatingChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useLabel(this);
    this.listen("keydown", this.handleHostKeyDown);
    this.listen("pointerout", this.handleRatingPointerOut);
    this.listen("pointerover", this.handleRatingPointerOver);
  }

  async load(): Promise<void> {
    this.requestUpdate("value");
  }

  override willUpdate(): void {
    this.starsMap = Array.from({ length: this.max }, (_, i) => {
      const value = i + 1;
      const hoverValue = this.hoverValue ?? 0;
      const hasHoverValue = hoverValue > 0;
      const hasAverage = this.average != null;
      const averageValue = this.average ?? 0;
      const average = !hasHoverValue && hasAverage && !this.value && value <= averageValue;
      const checked = value === this.value;
      const fraction = hasAverage ? averageValue + 1 - value : 0;
      const hovered = hasHoverValue && value <= hoverValue;
      const id = `${this.guid}-${value}`;
      const partial =
        !hasHoverValue && !this.value && hasAverage && !hovered && fraction > 0 && fraction < 1;
      const selected = this.value >= value;
      const tabIndex = this.getTabIndex(value);
      return {
        average,
        checked,
        fraction,
        hovered,
        id,
        partial,
        selected,
        value,
        tabIndex,
      };
    });
  }

  loaded(): void {
    this.labelElements = Array.from(this.renderRoot.querySelectorAll("label"));
  }

  //#endregion

  //#region Private Methods

  private handleValueUpdate(newValue: number): void {
    this.hoverValue = newValue;
    if (this.emit) {
      this.calciteRatingChange.emit();
    }

    this.emit = false;
  }

  onLabelClick(): void {
    this.setFocus();
  }

  private handleRatingPointerOver() {
    this.isKeyboardInteraction = false;
  }

  private handleRatingPointerOut() {
    this.isKeyboardInteraction = true;
    this.hoverValue = undefined;
  }

  private handleHostKeyDown() {
    this.isKeyboardInteraction = true;
  }

  private handleLabelKeyDown(event: KeyboardEvent) {
    const inputValue = this.getValueFromLabelEvent(event);
    const key = event.key;
    const numberKey = key == " " ? NaN : Number(key);
    const isRtl = this.direction === "rtl";

    this.emit = true;
    if (isNaN(numberKey)) {
      switch (key) {
        case "Enter":
        case " ":
          this.value = !this.required && this.value === inputValue ? 0 : inputValue;
          break;
        case "ArrowLeft":
        case "ArrowRight": {
          const isLeft = key === "ArrowLeft";
          const shouldIncrement = isLeft === isRtl;

          this.value = shouldIncrement
            ? this.getNextRatingValue(inputValue)
            : this.getPreviousRatingValue(inputValue);

          this.updateFocus();
          event.preventDefault();
          break;
        }
        case "Tab":
          this.hoverValue = undefined;
          break;
      }
    } else {
      if (!this.required && numberKey >= 0 && numberKey <= this.max) {
        this.value = numberKey;
      } else if (this.required && numberKey > 0 && numberKey <= this.max) {
        this.value = numberKey;
      }
      this.updateFocus();
    }
  }

  private handleInputChange(event: Event) {
    if (this.isKeyboardInteraction === true) {
      const inputVal = Number((event.target as HTMLInputElement).value);
      this.hoverValue = inputVal;
      this.value = inputVal;
    }
  }

  private handleLabelPointerOver(event: PointerEvent) {
    this.hoverValue = this.getValueFromLabelEvent(event);
  }

  private handleLabelPointerDown(event: PointerEvent) {
    const target = event.currentTarget as HTMLLabelElement;
    const inputValue = this.getValueFromLabelEvent(event);
    this.hoverValue = inputValue;
    this.emit = true;
    this.value = !this.required && this.value === inputValue ? 0 : inputValue;
    target.focus();
  }

  private handleLabelClick(event: MouseEvent) {
    //preventing pointerdown event will suppress any compatibility mouse events except for click event.
    event.preventDefault();
  }

  private handleLabelFocus(event: FocusEvent) {
    const inputValue = this.getValueFromLabelEvent(event);
    this.hoverValue = inputValue;
  }

  private updateFocus(): void {
    this.hoverValue = this.value;
    this.labelElements[this.value - 1]?.focus();
  }

  private getTabIndex(value: number): number {
    if (this.readOnly || (this.value !== value && (this.value || value !== 1))) {
      return -1;
    }
    return 0;
  }

  private getValueFromLabelEvent(event: FocusEvent | PointerEvent | KeyboardEvent): number {
    const target = event.currentTarget as HTMLLabelElement;
    return Number(target.getAttribute("data-value"));
  }

  private getNextRatingValue(currentValue: number): number {
    return currentValue === 5 ? 1 : currentValue + 1;
  }

  private getPreviousRatingValue(currentValue: number): number {
    return currentValue === 1 ? 5 : currentValue - 1;
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const countString = this.count?.toString();

    return (
      <this.interactiveContainer disabled={this.disabled}>
        <span class={CSS.wrapper}>
          {this.labelText && (
            <InternalLabel
              labelText={this.labelText}
              onClick={this.onLabelClick}
              required={this.required}
              tooltipText={this.messagesCommon.required}
            />
          )}
          <fieldset class={CSS.fieldSet} disabled={this.disabled}>
            <legend class={CSS_UTILITY.screenReaderText}>{this.messages.rating}</legend>
            {this.starsMap.map(
              ({ average, checked, fraction, hovered, id, partial, selected, value, tabIndex }) => {
                return (
                  <label
                    class={{
                      [CSS.star]: true,
                      selected,
                      hovered,
                      average,
                      partial,
                    }}
                    data-value={value}
                    htmlFor={id}
                    onClick={this.handleLabelClick}
                    onFocus={this.handleLabelFocus}
                    onKeyDown={this.handleLabelKeyDown}
                    onPointerDown={this.handleLabelPointerDown}
                    onPointerOver={this.handleLabelPointerOver}
                    tabIndex={tabIndex}
                  >
                    <input
                      aria-errormessage={IDS.validationMessage}
                      ariaInvalid={this.status === "invalid"}
                      ariaLabel={getLabelText(this)}
                      ariaRequired={this.required}
                      checked={checked}
                      class={CSS_UTILITY.screenReaderText}
                      disabled={this.disabled || this.readOnly}
                      id={id}
                      name={this.guid}
                      onChange={this.handleInputChange}
                      tabIndex={-1}
                      type="radio"
                      value={value}
                    />
                    <StarIcon full={selected || average || hovered} scale={this.scale} />
                    {partial && (
                      <div class={CSS.fraction} style={{ width: `${fraction * 100}%` }}>
                        <StarIcon full partial scale={this.scale} />
                      </div>
                    )}
                    <span class={CSS_UTILITY.screenReaderText}>
                      {this.messages.stars.replace("{num}", `${value}`)}
                    </span>
                  </label>
                );
              },
            )}

            {(this.count || this.average) && this.showChip ? (
              <calcite-chip label={countString} scale={this.scale} value={countString}>
                {!!this.average && <span class={CSS.numberAverage}>{this.average.toString()}</span>}
                {!!this.count && <span class={CSS.numberCount}>({countString})</span>}
              </calcite-chip>
            ) : null}
          </fieldset>
          {this.validationMessage && this.status === "invalid" ? (
            <Validation
              icon={this.validationIcon}
              id={IDS.validationMessage}
              message={this.validationMessage}
              scale={this.scale}
              status={this.status}
            />
          ) : null}
        </span>
      </this.interactiveContainer>
    );
  }

  //#endregion
}
