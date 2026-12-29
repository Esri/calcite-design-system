import { PropertyValues } from "lit";
import {
  LitElement,
  property,
  state,
  createEvent,
  h,
  method,
  JsxNode,
  stringOrBoolean,
} from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { useDirection } from "@arcgis/lumina/controllers";
import { LogicalPlacement, OverlayPositioning } from "../../controllers/useFloatingUi";
import { getLabelText } from "../../utils/label";
import { type LabelableComponent, useLabel } from "../../controllers/useLabel";
import { NumberingSystem } from "../../utils/locale";
import { HourFormat, TimePart } from "../../utils/time";
import { Scale, Status } from "../types";
import { decimalPlaces } from "../../utils/math";
import { getIconScale } from "../../utils/component";
import { ClearButton } from "../functional/ClearButton";
import { InternalLabel } from "../functional/InternalLabel";
import { Validation } from "../functional/Validation";
import { IconName } from "../icon/types";
import { useT9n } from "../../controllers/useT9n";
import type { TimePicker } from "../time-picker/time-picker";
import type { Popover } from "../popover/popover";
import type { Label } from "../label/label";
import { isValidNumber } from "../../utils/number";
import { useFocusable } from "../../controllers/useFocusable";
import { TimeComponent, useTime } from "../../controllers/useTime";
import { useInteractive } from "../../controllers/useInteractive";
import { useForm } from "../../controllers/useForm";
import { toAriaBoolean } from "../../utils/aria";
import { styles } from "./input-time-picker.scss";
import T9nStrings from "./assets/t9n/messages.en.json";
import type CommonT9nStrings from "../../../assets/common/t9n/messages.en.json";
import { CSS, IDS, ICONS } from "./resources";

declare global {
  interface DeclareElements {
    "calcite-input-time-picker": InputTimePicker;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-input-time-picker-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-input-time-picker-border-color": "*";
    /**
     * Specifies the component's icon color.
     *
     * @public
     */
    "--calcite-input-time-picker-icon-color": "*";
    /**
     * Specifies the component's icon color when hovered.
     *
     * @public
     */
    "--calcite-input-time-picker-icon-color-hover": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-input-time-picker-shadow": "*";
    /**
     * Specifies the component's border radius.
     *
     * @public
     */
    "--calcite-input-time-picker-corner-radius": "*";
    /**
     * Specifies the component's input background color.
     *
     * @public
     */
    "--calcite-input-time-picker-input-background-color": "*";
    /**
     * Specifies the component's input text color.
     *
     * @public
     */
    "--calcite-input-time-picker-input-text-color": "*";
    /**
     * Specifies the component's input shadow.
     *
     * @public
     */
    "--calcite-input-time-picker-input-shadow": "*";
    /**
     * Specifies the component's input border radius.
     *
     * @public
     */
    "--calcite-input-time-picker-input-corner-radius": "*";
    /**
     * Specifies the component's input border color.
     *
     * @public
     */
    "--calcite-input-time-picker-input-border-color": "*";
    /**
     * Specifies the component's digit text color.
     *
     * @public
     */
    "--calcite-input-time-picker-digit-text-color": "*";
    /**
     * Specifies the component's digit icon color.
     *
     * @public
     */
    "--calcite-input-time-picker-digit-icon-color": "*";
    /**
     * Specifies the component's digit border color when pressed.
     *
     * @public
     */
    "--calcite-input-time-picker-digit-border-color-press": "*";
    /**
     * Specifies the component's digit border color when hovered.
     *
     * @public
     */
    "--calcite-input-time-picker-digit-border-color-hover": "*";
    /**
     * Specifies the background color of the component's actions when hovered.
     *
     * @public
     */
    "--calcite-input-time-picker-action-background-color-hover": "*";
    /**
     * Specifies the background color of the component's actions when active.
     *
     * @public
     */
    "--calcite-input-time-picker-action-background-color-press": "*";
    /**
     * Specifies the background color of the input's `clearable` element.
     *
     * @public
     */
    "--calcite-input-time-picker-input-action-background-color": "*";
    /**
     * Specifies the background color of the input's `clearable` element when hovered.
     *
     * @public
     */
    "--calcite-input-time-picker-input-action-background-color-hover": "*";
    /**
     * Specifies the background color of the input's `clearable` element when pressed.
     *
     * @public
     */
    "--calcite-input-time-picker-input-action-background-color-press": "*";
    /**
     * Specifies the icon color of the input's `clearable` and toggle elements.
     *
     * @public
     */
    "--calcite-input-time-picker-input-action-icon-color": "*";
    /**
     * Specifies the icon color of the input's `clearable` and toggle elements when hovered.
     *
     * @public
     */
    "--calcite-input-time-picker-input-action-icon-color-hover": "*";
    /**
     * Specifies the icon color of the input's `clearable` and toggle elements when pressed.
     *
     * @public
     */
    "--calcite-input-time-picker-input-action-icon-color-press": "*";
  }
}

/** @public */
interface InputTimePickerSlots {
  /**
   * A slot for rendering content next to the component's `labelText`.
   *
   * @public
   */
  "label-content": Node[];
}

/**
 * @public
 * @docGroup Inputs
 */
export class InputTimePicker extends LitElement implements LabelableComponent, TimeComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: InputTimePickerSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override shadowRootOptions = {
    mode: "open" as const,
    delegatesFocus: true,
  };

  static override styles = styles;

  //#endregion

  //#region Private Properties

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  /**
   * @private
   */
  messagesCommon = useT9n<typeof CommonT9nStrings>({ name: "common" });

  private activeEl?: HTMLSpanElement;

  private containerRef = createRef<HTMLDivElement>();

  defaultValue?: InputTimePicker["value"];

  private direction = useDirection();

  private focusSetter = useFocusable<this>()(this).setFocus;

  formSupport = useForm<this>({
    inputType: "time",
  })(this);

  private fractionalSecondRef = createRef<HTMLSpanElement>();

  private hourRef = createRef<HTMLSpanElement>();

  labelEl?: Label["el"];

  private meridiemRef = createRef<HTMLSpanElement>();

  private minuteRef = createRef<HTMLSpanElement>();

  private popoverEl?: Popover["el"];

  private previousEmittedValue?: string;

  private secondRef = createRef<HTMLSpanElement>();

  private get showPlaceholder() {
    return (this.placeholder && !this.hasFocus && !this.time.hasValue) ?? false;
  }

  private time = useTime(this);

  private interactiveContainer = useInteractive(this);

  private timePickerRef = createRef<TimePicker>();

  //#endregion

  //#region State Properties

  @state() hasFocus = false;

  //#endregion

  //#region Public Properties

  /**
   * When `true`, displays a clear button when the component has a value.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) clearable = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * When `true`, prevents focus trapping.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) focusTrapDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) form?: string;

  /**
   * Specifies the component's hour format.
   *
   * - `"user"` displays the user's locale format.
   * - `"12"` displays a 12-hour format.
   * - `"24"` displays a 24-hour format.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) hourFormat: HourFormat = "user";

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() labelText?: string;

  /**
   * When the component resides in a form,
   * specifies the maximum `value`.
   *
   * @public
   * @see [MDN - max](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/time#max)
   */
  @property({ reflect: true }) max?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides &
    Pick<typeof this.messagesCommon._overrides, "clearValue" | "required"> &
    TimePicker["messageOverrides"];

  /**
   * When the component resides in a form,
   * specifies the minimum `value`.
   *
   * @public
   * @see [MDN - min](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/time#min)
   */
  @property({ reflect: true }) min?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() name?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) numberingSystem!: NumberingSystem;

  /**
   * When `true`, displays the `calcite-time-picker` component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) open = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ useDefault: true }) overlayPositioning: OverlayPositioning = "absolute";

  /**
   * Specifies the component's placeholder text.
   *
   * @public
   */
  @property() placeholder?: string;

  /**
   * Determines the `calcite-time-picker`'s position relative to the input.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) placement: LogicalPlacement = "auto";

  /**
   * When `true`, the component's `value` can be read, but controls are not accessible and the `value` cannot be modified.
   *
   * @public
   * @see [MDN - readOnly](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/readonly)
   */
  @property({ reflect: true, useDefault: true }) readOnly = false;

  /**
   * When `true` and the component resides in a form,
   * the component must have a `value` in order for the form to submit.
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
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) status: Status = "idle";

  /**
   * Specifies the granularity the component's `value` must adhere to (in seconds).
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) step: number = 60;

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
   * The time value in ISO (24-hour) format.
   *
   * @public
   */
  @property() value!: string;

  //#endregion

  //#region Public Methods

  /**
   * @public
   * @copyDoc
   * @param delayed
   */
  @method()
  async reposition(delayed = false): Promise<void> {
    this.popoverEl?.reposition(delayed);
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
    return this.focusSetter(() => this.el, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component is requested to be closed and before the closing transition begins.
   *
   * @public
   */
  calciteInputTimePickerBeforeClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is added to the DOM but not rendered, and before the opening transition begins.
   *
   * @public
   */
  calciteInputTimePickerBeforeOpen = createEvent({ cancelable: false });

  /**
   * Fires when the component's `value` is modified by the user.
   *
   * @public
   */
  calciteInputTimePickerChange = createEvent();

  /**
   * Fires when the component is closed and animation is complete.
   *
   * @public
   */
  calciteInputTimePickerClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is opened and animation is complete.
   *
   * @public
   */
  calciteInputTimePickerOpen = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useLabel(this);
    this.listen("blur", this.blurHandler);
    this.listen("focus", this.focusHandler);
    this.listen("focusout", this.focusOutHandler);
    this.listen("keydown", this.keyDownHandler);
    this.listen("calciteTimeChange", this.timeChangeHandler);
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      changes.has("open") &&
      changes.get("open") !== this.open &&
      (this.hasUpdated || this.open !== false)
    ) {
      this.openHandler();
    }

    if (changes.has("disabled") && (this.hasUpdated || this.disabled !== false)) {
      if (!this.disabled) {
        this.open = false;
      }
    }

    if (changes.has("readOnly") && (this.hasUpdated || this.readOnly !== false)) {
      if (!this.readOnly) {
        this.open = false;
      }
    }

    if (changes.has("value")) {
      if (this.hasUpdated) {
        if (!this.time.userChangedValue) {
          this.previousEmittedValue = this.value;
        }
        this.time.setValue(this.value);
        this.requestTimePickerUpdate();
      } else {
        this.previousEmittedValue = this.value;
      }
    }
  }

  //#endregion

  //#region Private Methods

  private blurHandler(): void {
    this.changeEventHandler();
  }

  private focusHandler(): void {
    this.hasFocus = true;
  }

  private focusOutHandler(): void {
    this.hasFocus = false;
  }

  /**
   * Emits a change event and resets to previous value if the event's default behavior is prevented.
   */
  private changeEventHandler(): void {
    const { previousEmittedValue, value } = this;
    if (previousEmittedValue !== value) {
      const changeEvent = this.calciteInputTimePickerChange.emit();
      if (changeEvent.defaultPrevented) {
        this.time.setValue(this.previousEmittedValue ?? null);
      } else {
        this.previousEmittedValue = value;
      }
    }
  }

  private keyDownHandler(event: KeyboardEvent): void {
    const { defaultPrevented, key } = event;
    const { hourFormat, meridiemOrder } = this.time;

    if (defaultPrevented) {
      return;
    }

    if (key === "Enter") {
      if (this.formSupport.active) {
        this.formSupport.requestSubmit();
        event.preventDefault();
      }
      this.changeEventHandler();
    } else if (this.open && key === "Escape") {
      this.open = false;
      event.preventDefault();
    } else if (
      !this.disabled &&
      !this.readOnly &&
      this.clearable &&
      this.value &&
      key === "Escape"
    ) {
      this.clearValue();
      event.preventDefault();
    } else {
      const showFractionalSecond = decimalPlaces(this.step) > 0;
      const showSecond = this.step < 60;
      switch (this.activeEl) {
        case this.hourRef.value:
          if (key === "ArrowRight") {
            this.setFocusPart("minute");
          } else if (key === "ArrowLeft" && hourFormat === "12" && meridiemOrder === 0) {
            this.setFocusPart("meridiem");
          }
          break;
        case this.minuteRef.value:
          switch (key) {
            case "ArrowLeft":
              this.setFocusPart("hour");
              break;
            case "ArrowRight":
              if (this.step !== 60) {
                this.setFocusPart("second");
              } else if (hourFormat === "12") {
                this.setFocusPart("meridiem");
              }
              break;
          }
          break;
        case this.secondRef.value:
          switch (key) {
            case "ArrowLeft":
              this.setFocusPart("minute");
              break;
            case "ArrowRight":
              if (decimalPlaces(this.step) > 0) {
                this.setFocusPart("fractionalSecond");
              } else if (hourFormat === "12") {
                this.setFocusPart("meridiem");
              }
              break;
          }
          break;
        case this.fractionalSecondRef.value:
          switch (key) {
            case "ArrowLeft":
              this.setFocusPart("second");
              break;
            case "ArrowRight":
              if (hourFormat === "12" && meridiemOrder !== 0) {
                this.setFocusPart("meridiem");
              }
              break;
          }
          break;
        case this.meridiemRef.value:
          if (key === "ArrowLeft" && meridiemOrder !== 0) {
            if (showFractionalSecond) {
              this.setFocusPart("fractionalSecond");
            } else if (showSecond) {
              this.setFocusPart("second");
            } else {
              this.setFocusPart("minute");
            }
          } else if (key === "ArrowRight" && meridiemOrder === 0) {
            this.setFocusPart("hour");
          }
          break;
      }
    }
  }

  private mouseDownHandler(event: MouseEvent): void {
    if (this.showPlaceholder) {
      event.preventDefault();
      this.setFocus();
    }
  }

  onLabelClick(): void {
    this.setFocus();
  }

  private openHandler(): void {
    if (this.disabled || this.readOnly) {
      return;
    }

    if (this.popoverEl) {
      // we set the property instead of the attribute to ensure popover's open/close events are emitted properly
      this.popoverEl.open = this.open;
    }
  }

  private popoverBeforeOpenHandler(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteInputTimePickerBeforeOpen.emit();
  }

  private popoverOpenHandler(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteInputTimePickerOpen.emit();
  }

  private popoverBeforeCloseHandler(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteInputTimePickerBeforeClose.emit();
  }

  private popoverCloseHandler(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.calciteInputTimePickerClose.emit();
    this.open = false;
  }

  private requestTimePickerUpdate(): void {
    this.timePickerRef.value?.manager?.component.requestUpdate();
  }

  private setCalcitePopoverEl(el: Popover["el"]): void {
    this.popoverEl = el;
    this.openHandler();
  }

  private async setFocusPart(target: TimePart): Promise<void> {
    const ref =
      target === "hour"
        ? this.hourRef
        : target === "minute"
          ? this.minuteRef
          : target === "second"
            ? this.secondRef
            : target === "fractionalSecond"
              ? this.fractionalSecondRef
              : this.meridiemRef;
    ref.value?.focus();
  }

  private timeChangeHandler(event: CustomEvent<string>): void {
    event.stopPropagation();

    if (this.disabled) {
      return;
    }

    const newValue = event.detail;
    if (newValue !== this.value) {
      this.value = newValue;
    } else {
      this.requestTimePickerUpdate();
    }
  }

  private timePartFocusHandler(event: FocusEvent): void {
    this.activeEl = event.currentTarget as HTMLSpanElement;
  }

  private timePickerChangeHandler(event: CustomEvent): void {
    event.stopPropagation();
  }

  private toggleIconClickHandler() {
    this.open = !this.open;
  }

  private clearValue(): void {
    this.time.setValue(null, true);
    this.open = false;
    this.changeEventHandler();
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { messages, readOnly, scale } = this;
    const {
      fractionalSecond,
      handleHourKeyDownEvent,
      handleMinuteKeyDownEvent,
      handleSecondKeyDownEvent,
      handleFractionalSecondKeyDownEvent,
      hour,
      hourFormat,
      localizedDecimalSeparator,
      localizedFractionalSecond,
      localizedHour,
      localizedHourSuffix,
      localizedMinute,
      localizedMinuteSuffix,
      localizedSecond,
      localizedSecondSuffix,
      meridiemOrder,
      minute,
      second,
    } = this.time;
    const emptyPlaceholder = "--";
    const fractionalSecondIsNumber = isValidNumber(fractionalSecond);
    const hourIsNumber = isValidNumber(hour);
    const minuteIsNumber = isValidNumber(minute);
    const secondIsNumber = isValidNumber(second);
    const showFractionalSecond = decimalPlaces(this.step) > 0;
    const showMeridiem = hourFormat === "12";
    const showSecond = this.step < 60;
    const meridiemStart = meridiemOrder === 0 || this.direction === "rtl";
    const isInteractive = !this.disabled && !this.readOnly;
    const isClearable = this.clearable && !!this.value && isInteractive;
    return (
      <this.interactiveContainer disabled={this.disabled}>
        {this.labelText && (
          <InternalLabel
            labelText={this.labelText}
            onClick={this.onLabelClick}
            required={this.required}
            tooltipText={this.messagesCommon.required}
          />
        )}
        <div
          aria-controls={IDS.inputContainer}
          aria-expanded={toAriaBoolean(this.open)}
          aria-labelledby={IDS.inputContainer}
          class={{
            [CSS.container]: true,
            [CSS.readOnly]: readOnly,
          }}
          ref={this.containerRef}
          role="combobox"
        >
          <calcite-icon
            class={CSS.clockIcon}
            icon={ICONS.clock}
            scale={scale === "l" ? "m" : "s"}
          />
          <div class={CSS.contentContainer}>
            {this.showPlaceholder && <div class={CSS.placeholder}>{this.placeholder}</div>}
            <div
              aria-label={getLabelText(this) || this.placeholder || undefined}
              ariaRequired={this.required}
              class={{
                [CSS.inputContainer]: true,
                [CSS.inputContainerHidden]: this.showPlaceholder,
              }}
              dir="ltr"
              id={IDS.inputContainer}
              role="group"
            >
              {showMeridiem && meridiemStart && this.renderMeridiem()}
              <span
                aria-label={this.messages.hour}
                aria-valuemax="23"
                aria-valuemin="1"
                aria-valuenow={(hourIsNumber && parseInt(hour!, 10)) || "0"}
                aria-valuetext={hour}
                class={{
                  [CSS.empty]: !localizedHour,
                  [CSS.hour]: true,
                  [CSS.input]: true,
                }}
                onFocus={this.timePartFocusHandler}
                onKeyDown={isInteractive ? handleHourKeyDownEvent : undefined}
                onMouseDown={this.mouseDownHandler}
                ref={this.hourRef}
                role="spinbutton"
                tabIndex={0}
              >
                {localizedHour || emptyPlaceholder}
              </span>
              <span class={CSS.hourSuffix}>{localizedHourSuffix}</span>
              <span
                aria-label={this.messages.minute}
                aria-valuemax="12"
                aria-valuemin="1"
                aria-valuenow={(minuteIsNumber && parseInt(minute!, 10)) || "0"}
                aria-valuetext={minute}
                class={{
                  [CSS.empty]: !localizedMinute,
                  [CSS.input]: true,
                  [CSS.minute]: true,
                }}
                onFocus={this.timePartFocusHandler}
                onKeyDown={isInteractive ? handleMinuteKeyDownEvent : undefined}
                onMouseDown={this.mouseDownHandler}
                ref={this.minuteRef}
                role="spinbutton"
                tabIndex={0}
              >
                {localizedMinute || emptyPlaceholder}
              </span>
              <span class={CSS.minuteSuffix}>{localizedMinuteSuffix}</span>
              {showSecond && (
                <span
                  aria-label={this.messages.second}
                  aria-valuemax="59"
                  aria-valuemin="0"
                  aria-valuenow={(secondIsNumber && parseInt(second!, 10)) || "0"}
                  aria-valuetext={second}
                  class={{
                    [CSS.empty]: !localizedSecond,
                    [CSS.input]: true,
                    [CSS.second]: true,
                  }}
                  onFocus={this.timePartFocusHandler}
                  onKeyDown={isInteractive ? handleSecondKeyDownEvent : undefined}
                  onMouseDown={this.mouseDownHandler}
                  ref={this.secondRef}
                  role="spinbutton"
                  tabIndex={0}
                >
                  {localizedSecond || emptyPlaceholder}
                </span>
              )}
              {showFractionalSecond && (
                <span class={CSS.decimalSeparator}>{localizedDecimalSeparator}</span>
              )}
              {showFractionalSecond && (
                <span
                  aria-label={this.messages.fractionalSecond}
                  aria-valuemax="999"
                  aria-valuemin="1"
                  aria-valuenow={
                    (fractionalSecondIsNumber && parseInt(fractionalSecond!, 10)) || "0"
                  }
                  aria-valuetext={localizedFractionalSecond}
                  class={{
                    [CSS.empty]: !localizedFractionalSecond,
                    [CSS.fractionalSecond]: true,
                    [CSS.input]: true,
                  }}
                  onFocus={this.timePartFocusHandler}
                  onKeyDown={isInteractive ? handleFractionalSecondKeyDownEvent : undefined}
                  onMouseDown={this.mouseDownHandler}
                  ref={this.fractionalSecondRef}
                  role="spinbutton"
                  tabIndex={0}
                >
                  {localizedFractionalSecond || "".padStart(decimalPlaces(this.step), "-")}
                </span>
              )}
              {localizedSecondSuffix && (
                <span class={CSS.secondSuffix}>{localizedSecondSuffix}</span>
              )}
              {showMeridiem && !meridiemStart && this.renderMeridiem()}
            </div>
          </div>
          {isClearable && (
            <div class={CSS.clearButton} onClick={this.clearValue}>
              <ClearButton
                ariaLabel={this.messagesCommon.clearValue}
                scale={this.scale}
                title={this.messagesCommon.clearValue}
              />
            </div>
          )}
          {!this.readOnly && this.renderToggleIcon(this.open)}
        </div>
        <calcite-popover
          autoClose={true}
          focusTrapDisabled={this.focusTrapDisabled}
          focusTrapOptions={{ initialFocus: false }}
          label={messages.chooseTime}
          lang={this.messages._lang}
          offsetDistance={0}
          oncalcitePopoverBeforeClose={this.popoverBeforeCloseHandler}
          oncalcitePopoverBeforeOpen={this.popoverBeforeOpenHandler}
          oncalcitePopoverClose={this.popoverCloseHandler}
          oncalcitePopoverOpen={this.popoverOpenHandler}
          overlayPositioning={this.overlayPositioning}
          placement={this.placement}
          pointer-disabled={true}
          ref={this.setCalcitePopoverEl}
          referenceElement={this.containerRef.value}
          triggerDisabled={true}
        >
          <calcite-time-picker
            hourFormat={this.time.hourFormat ?? undefined}
            lang={this.messages._lang}
            messageOverrides={this.messageOverrides}
            numberingSystem={this.numberingSystem}
            oncalciteTimePickerChange={this.timePickerChangeHandler}
            ref={this.timePickerRef}
            scale={this.scale}
            step={this.step}
            tabIndex={this.open ? undefined : -1}
            time={this.time}
            value={this.value}
          />
        </calcite-popover>
        {this.validationMessage && this.status === "invalid" ? (
          <Validation
            icon={this.validationIcon}
            id={IDS.validationMessage}
            message={this.validationMessage}
            scale={this.scale}
            status={this.status}
          />
        ) : null}
      </this.interactiveContainer>
    );
  }

  private renderMeridiem(): JsxNode {
    const { handleMeridiemKeyDownEvent, localizedMeridiem, meridiem } = this.time;
    const isInteractive = !this.disabled && !this.readOnly;
    return (
      <span
        aria-label={this.messages.meridiem}
        aria-valuemax="2"
        aria-valuemin="1"
        aria-valuenow={(meridiem === "PM" && "2") || "1"}
        aria-valuetext={meridiem}
        class={{
          [CSS.empty]: !localizedMeridiem,
          [CSS.input]: true,
          [CSS.meridiem]: true,
        }}
        onFocus={this.timePartFocusHandler}
        onKeyDown={isInteractive ? handleMeridiemKeyDownEvent : undefined}
        onMouseDown={this.mouseDownHandler}
        ref={this.meridiemRef}
        role="spinbutton"
        tabIndex={0}
      >
        {localizedMeridiem || "--"}
      </span>
    );
  }

  private renderToggleIcon(open: boolean): JsxNode {
    return (
      <span class={CSS.toggleIcon} onClick={this.toggleIconClickHandler}>
        <calcite-icon
          icon={open ? ICONS.chevronUp : ICONS.chevronDown}
          scale={getIconScale(this.scale)}
        />
      </span>
    );
  }

  //#endregion
}
