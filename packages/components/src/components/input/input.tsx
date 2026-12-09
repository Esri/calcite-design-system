import { PropertyValues } from "lit";
import { createRef } from "lit/directives/ref.js";
import {
  createEvent,
  h,
  JsxNode,
  LitElement,
  LuminaJsx,
  method,
  property,
  state,
  stringOrBoolean,
} from "@arcgis/lumina";
import { useDirection, useWatchAttributes } from "@arcgis/lumina/controllers";
import { isPrimaryPointerButton, setRequestedIcon } from "../../utils/dom";
import { Alignment, AriaAttributesCamelCased, Scale, Status } from "../types";
import { numberKeys } from "../../utils/key";
import { getLabelText } from "../../utils/label";
import { NumberingSystem, numberStringFormatter } from "../../utils/locale";
import { type LabelableComponent, useLabel } from "../../controllers/useLabel";
import {
  addLocalizedTrailingDecimalZeros,
  BigDecimal,
  isValidNumber,
  parseNumberString,
  sanitizeNumberCharacters,
  sanitizeNumberString,
} from "../../utils/number";
import { CSS_UTILITY } from "../../utils/resources";
import { getIconScale } from "../../utils/component";
import { InternalLabel } from "../functional/InternalLabel";
import { CSS as InlineEditControlsCSS, InlineEditControls } from "../functional/InlineEditControls";
import { Validation } from "../functional/Validation";
import { IconName } from "../icon/types";
import { useT9n } from "../../controllers/useT9n";
import {
  INLINE_EDIT_ACTIVATION_SOURCE,
  inlineEditConverter,
  UseInlineEdit,
} from "../../controllers/useInlineEdit";
import type { Action } from "../action/action";
import type { InlineEditable } from "../inline-editable/inline-editable"; // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
import type { Label } from "../label/label";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { type UseAffixWidth, useAffixWidth } from "../../controllers/useAffixWidth";
import { ClearButton } from "../functional/ClearButton";
import { useForm } from "../../controllers/useForm";
import T9nStrings from "./assets/t9n/messages.en.json";
import { InputPlacement, NumberNudgeDirection, SetValueOrigin } from "./types";
import {
  CSS,
  DIRECTION,
  ICONS,
  IDS,
  INPUT_TYPE_ICONS,
  NUDGE_DELAY_IN_MS,
  SLOTS,
} from "./resources";
import { NumericInputComponent, TextualInputComponent } from "./common/input";
import { styles } from "./input.scss";
import { logger } from "../../utils/logger";

declare global {
  interface DeclareElements {
    "calcite-input": Input;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * When `prefixText` is provided, specifies the width of the component's prefix element.
     *
     * @public
     */
    "--calcite-input-prefix-size": "*";
    /**
     * When `suffixText` is provided, specifies the width of the component's suffix element.
     *
     * @public
     */
    "--calcite-input-suffix-size": "*";
    /**
     * When `prefixText` is provided, specifies the text color of the component's prefix element.
     *
     * @public
     */
    "--calcite-input-prefix-text-color": "*";
    /**
     * When `suffixText` is provided, specifies the text color of the component's suffix element.
     *
     * @public
     */
    "--calcite-input-suffix-text-color": "*";
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-input-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-input-border-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-input-corner-radius": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-input-shadow": "*";
    /**
     * Specifies the component's `icon` color.
     *
     * @public
     */
    "--calcite-input-icon-color": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-input-text-color": "*";
    /**
     * Specifies the component's placeholder text color.
     *
     * @public
     */
    "--calcite-input-placeholder-text-color": "*";
    /**
     * Specifies the background color of the component's `clearable` and `number-button-type` elements.
     *
     * @public
     */
    "--calcite-input-actions-background-color": "*";
    /**
     * Specifies the background color of the component's `clearable` and `number-button-type` elements when hovered.
     *
     * @public
     */
    "--calcite-input-actions-background-color-hover": "*";
    /**
     * Specifies the background color of the component's `clearable` and `number-button-type` elements when pressed.
     *
     * @public
     */
    "--calcite-input-actions-background-color-press": "*";
    /**
     * Specifies the icon color of the component's `clearable` and `number-button-type` elements.
     *
     * @public
     */
    "--calcite-input-actions-icon-color": "*";
    /**
     * Specifies the icon color of the component's `clearable` and `number-button-type` elements when hovered.
     *
     * @public
     */
    "--calcite-input-actions-icon-color-hover": "*";
    /**
     * Specifies the icon color of the component's `clearable` and `number-button-type` elements when pressed.
     *
     * @public
     */
    "--calcite-input-actions-icon-color-press": "*";
    /**
     * When `loading`, specifies the background color of the component's `loading` element.
     *
     * @public
     */
    "--calcite-input-loading-background-color": "*";
    /**
     * When `loading`, specifies the fill color of the component's `loading` element.
     *
     * @public
     */
    "--calcite-input-loading-fill-color": "*";
    /**
     * When `inlineEdit` is defined and `inlineEditing` is not set, specifies the component's background color when hovered.
     *
     * @public
     */
    "--calcite-input-inline-edit-background-color-hover": "*";
    /**
     * When `inlineEdit` is defined, specifies the background color of the component's editing controls.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-background-color": "*";
    /**
     * When `inlineEdit` is defined, specifies the background color of the component's editing controls when hovered.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-background-color-hover": "*";
    /**
     * When `inlineEdit` is defined, specifies the background color of the component's editing controls when pressed.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-background-color-press": "*";
    /**
     * When `inlineEdit` is defined, specifies the corner radius of the component's editing controls.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-corner-radius": "*";
    /**
     * When `inlineEdit` is `true`, specifies the loader color of the component's confirm control.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-loader-color": "*";
    /**
     * When `inlineEdit` is defined, specifies the text color of the component's editing controls.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-text-color": "*";
    /**
     * When `inlineEdit` is defined, specifies the text color of the component's editing controls when pressed or hovered.
     *
     * @public
     */
    "--calcite-input-inline-edit-control-text-color-press": "*";
  }
}

/** @public */
interface InputSlots {
  /**
   * A slot for positioning a `calcite-action` or other interactive content adjacent to the component.
   *
   * @public
   */
  action: Node[];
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
export class Input
  extends LitElement
  implements LabelableComponent, NumericInputComponent, TextualInputComponent
{
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: InputSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private actionWrapperRef = createRef<HTMLDivElement>();

  attributeWatch = useWatchAttributes(
    ["autofocus", "enterkeyhint", "inputmode", "spellcheck"],
    this.handleGlobalAttributesChanged,
  );

  /** keep track of the rendered child type */
  private childRef = createRef<HTMLInputElement>();

  /** number text input element for locale */
  private childNumberRef = createRef<HTMLInputElement>();

  prefixRef = createRef<HTMLDivElement>();

  suffixRef = createRef<HTMLDivElement>();

  private _affixWidth = useAffixWidth<Input>({
    getTrailingWidth: (affix) =>
      affix === "suffix"
        ? Math.ceil(this.numberButtonWrapperRef.value?.getBoundingClientRect().width ?? 0)
        : 0,
    trailingWidthReady: async () => {
      const actions = this.numberButtonWrapperRef.value?.querySelectorAll("calcite-action") ?? [];
      await Promise.all(Array.from(actions, (action) => action.componentOnReady()));
    },
    trailingWidthProperties: ["numberButtonType", "readOnly", "type"],
  })(this);

  private numberButtonWrapperRef = createRef<HTMLDivElement>();

  /** @private */
  @property({ attribute: false }) get affixWidth(): UseAffixWidth {
    return this._affixWidth;
  }

  private enableInlineEditingButtonRef = createRef<Action["el"]>();

  defaultValue?: Input["value"];

  private direction = useDirection();

  formSupport = useForm<this>({
    inputType: "text",
    getValue: () => (this.type === "file" ? (this.childRef.value?.files ?? null) : this.value),
  })(this);

  // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
  private inlineEditableEl?: InlineEditable["el"];

  private inputWrapperRef = createRef<HTMLDivElement>();

  labelEl?: Label["el"];

  private maxString?: string;

  private minString?: string;

  private nudgeNumberValueIntervalId?: number;

  private previousEmittedValue?: string;

  private previousValue!: string;

  private previousValueOrigin: SetValueOrigin = "initial";

  /** the computed icon to render */
  private requestedIcon?: IconName;

  private userChangedValue = false;

  private _value = "";

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>({ blocking: true });

  private focusSetter = useFocusable<this>()(this).setFocus;

  private interactiveContainer = useInteractive(this);

  private inlineEditManager = new UseInlineEdit({
    getInlineEditing: () => this.inlineEditing,
    setInlineEditing: (inlineEditing) => {
      this.inlineEditing = inlineEditing;
    },
    getValue: () => this.value,
    restoreValue: (value) => {
      this.restoreInlineEditingValue(value);
    },
    commitValue: () => this.commitInlineEditingValue(),
    setFocus: async (source) => {
      await this.setFocus();
      const input = this.type === "number" ? this.childNumberRef.value : this.childRef.value;
      this.inlineEditManager.setCaretPosition(input, source);
    },
    emitCancel: () => {
      this.calciteInputInlineEditingCancel.emit();
    },
    emitConfirm: () => {
      this.calciteInputInlineEditingConfirm.emit();
    },
    emitEnableEditingChange: () => {
      this.calciteInputInlineEditingChange.emit();
    },
  });

  // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0 (remove !this.inlineEditableEl)
  private get selfManagedInlineEdit(): boolean {
    return !!this.inlineEdit && !this.inlineEditableEl;
  }

  // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0 (remove !!this.inlineEditableEl)
  private get hasInlineEditContext(): boolean {
    return !!this.inlineEdit || !!this.inlineEditableEl;
  }

  private get inlineEditControlsDisabled(): boolean {
    return this.inlineEdit === "controls-disabled";
  }

  // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0 (remove this.inlineEditableEl ? this.inlineEditableEl.editingEnabled)
  private get inlineEditingEnabledInContext(): boolean {
    return this.inlineEditableEl ? this.inlineEditableEl.editingEnabled : this.inlineEditing;
  }

  private get isStagingInlineEditingValue(): boolean {
    return this.selfManagedInlineEdit && this.inlineEditing;
  }

  private get valueForEditing(): string {
    return this.draftValue ?? this.value;
  }

  get isClearable(): boolean {
    return (this.clearable || this.type === "search") && this.valueForEditing.length > 0;
  }

  //#endregion

  //#region State Properties

  @state() private draftValue?: string;

  @state() displayedValue!: string;

  @state() inlineEditingLoading = false;

  @state() slottedActionElDisabledInternally = false;

  //#endregion

  //#region Public Properties

  /**
   * When `type` is `"file"`, specifies a comma separated list of unique file type specifiers for limiting accepted file types.
   * Read the native attribute's documentation on MDN for more info.
   *
   * @public
   * @see [MDN - step](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/pattern)
   */
  @property() accept?: string;

  /**
   * Specifies the text alignment of the component's `value`.
   *
   * @public
   */
  @property({ reflect: true }) alignment: Extract<"start" | "end", Alignment> = "start";

  /**
   * Specifies ARIA properties for the component's native input.
   */
  @property() aria?: Partial<
    Pick<
      AriaAttributesCamelCased,
      | "activeDescendantElement"
      | "autoComplete"
      | "controlsElements"
      | "expanded"
      | "hasPopup"
      | "label"
    >
  >;

  /**
   * @public
   * @copyDoc
   */
  @property() autocomplete?: AutoFill;

  /**
   * Specifies the role for the component's native input.
   */
  @property() inputRole?: LuminaJsx.HTMLAttributes["role"];

  /**
   * When `true` and the component has a `value`, a clear button is displayed. The clear button shows by default for `"search"`, `"time"`, and `"date"` types.
   *
   * @public
   */
  @property({ reflect: true }) clearable = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) disabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) inlineEditing = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, converter: inlineEditConverter }) inlineEdit:
    | boolean
    | "controls-disabled" = false;

  /**
   * @public
   * @copyDoc
   */
  @property() inlineEditingBeforeConfirm?: () => Promise<void>;

  /**
   * When `type` is `"file"`, specifies the component's selected files.
   *
   * @public
   * @see [MDN - files](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/files)
   */
  @property() files: FileList | undefined;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) form?: string;

  /**
   * When `true`, number values are displayed with a group separator corresponding to the language and country format.
   *
   * @public
   */
  @property({ reflect: true }) groupSeparator = false;

  /**
   * When `true`, displays a default recommended icon. Alternatively, pass a Calcite UI Icon name to display a specific icon.
   *
   * @public
   */
  @property({ reflect: true, converter: stringOrBoolean }) icon?: IconName | boolean;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconFlipRtl = false;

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
   * When `true`, a busy indicator is displayed.
   *
   * @public
   */
  @property({ reflect: true }) loading = false;

  /**
   * When `true`, uses locale formatting for numbers.
   */
  @property() localeFormat = false;

  /**
   * When the component resides in a form,
   * specifies the maximum value for `type="number"`.
   *
   * @public
   * @see [MDN - max](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#max)
   */
  @property({ reflect: true }) max?: number;

  /**
   * When the component resides in a form,
   * specifies the maximum length of text for the component's `value`.
   *
   * @public
   * @see [MDN - maxlength](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#maxlength)
   */
  @property({ reflect: true }) maxLength?: number;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: Omit<typeof this.messages._overrides, "invalidNumber">;

  /**
   * When the component resides in a form,
   * specifies the minimum value for `type="number"`.
   *
   * @public
   * @see [MDN - min](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#min)
   */
  @property({ reflect: true }) min?: number;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) minLength?: number;

  /**
   * When `true` and `type` is `"email"` or `"file"`, the component can accept more than one value.
   * Read the native attribute's documentation on MDN for more info.
   *
   * @public
   * @see [MDN - step](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/multiple)
   */
  @property() multiple = false;

  /**
   * @public
   * @copyDoc
   * @see [MDN - name](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#name)
   */
  @property({ reflect: true }) name?: string;

  /**
   * When `type="number"`, specifies the placement of the buttons.
   *
   * @public
   */
  @property({ reflect: true }) numberButtonType: InputPlacement = "vertical";

  /**
   * Specifies the Unicode numeral system used by the component for localization.
   *
   * @public
   */
  @property({ reflect: true }) numberingSystem?: NumberingSystem;

  /**
   * When the component resides in a form,
   * specifies a regular expression (regex) pattern the component's `value` must match for validation.
   * Read the native attribute's documentation on MDN for more info.
   *
   * @public
   * @see [MDN - step](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/pattern)
   */
  @property() pattern?: string;

  /**
   * Specifies the component's placeholder text.
   *
   * @public
   * @see [MDN - placeholder](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#placeholder)
   */
  @property() placeholder?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() prefixText?: string;

  /**
   * When `true`, the component's `value` can be read, but cannot be modified.
   *
   * @public
   * @see [MDN - readOnly](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/readonly)
   */
  @property({ reflect: true }) readOnly = false;

  /**
   * When `true` and the component resides in a form,
   * the component must have a `value` in order for the form to submit.
   *
   * @public
   */
  @property({ reflect: true }) required = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) scale: Scale = "m";

  /**
   * Specifies the input field's status, which determines message and icons.
   *
   * @public
   */
  @property({ reflect: true }) status: Status = "idle";

  /**
   * Specifies the granularity the component's `value` must adhere to.
   *
   * @public
   * @see [MDN - step](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/step)
   */
  @property({ reflect: true }) step?: number | "any";

  /**
   * @public
   * @copyDoc
   */
  @property() suffixText?: string;

  /**
   * Specifies the component type.
   *
   * Note that the following `type`s add type-specific icons by default: `"date"`, `"email"`, `"password"`, `"search"`, `"tel"`, `"time"`.
   *
   * @public
   */
  @property({ reflect: true }) type:
    | "color"
    | "date"
    | "datetime-local"
    | "email"
    | "file"
    | "image"
    | "month"
    | "number"
    | "password"
    | "search"
    | "tel"
    | "text"
    | "time"
    | "url"
    | "week" = "text";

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
  @property()
  get value(): string {
    return this._value;
  }
  set value(value: string) {
    const oldValue = this._value;
    if (value !== oldValue) {
      this._value = value;
      this.valueWatcher(value, oldValue);
      if (value && this._value === "") {
        this.setValue({
          origin: "reset",
          value: oldValue,
        });
      }
    }
  }

  //#endregion

  //#region Public Methods

  /**
   * Selects the text of the component's `value`.
   *
   * @public
   */
  @method()
  async selectText(): Promise<void> {
    const selectTarget = this.type === "number" ? this.childNumberRef : this.childRef;
    selectTarget.value?.select();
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
    return this.focusSetter(
      () => (this.type === "number" ? this.childNumberRef.value : this.childRef.value),
      options,
    );
  }

  //#endregion

  //#region Events

  /**
   * Fires each time a new `value` is committed.
   *
   * @public
   */
  calciteInputChange = createEvent({ cancelable: false });

  /**
   * When `inlineEdit` is defined, fires when editing is cancelled.
   *
   * @public
   */
  calciteInputInlineEditingCancel = createEvent({ cancelable: false });

  /**
   * When `inlineEdit` is defined, fires when `inlineEditing` is enabled or disabled.
   *
   * @public
   */
  calciteInputInlineEditingChange = createEvent({ cancelable: false });

  /**
   * When `inlineEdit` is `true`, fires after editing is confirmed.
   *
   * @public
   */
  calciteInputInlineEditingConfirm = createEvent({ cancelable: false });

  /**
   * When `inlineEdit` is `false`, fires each time a new `value` is typed.
   *
   * @public
   */
  calciteInputInput = createEvent();

  calciteInternalInputBlur = createEvent({ cancelable: false });

  /** @private */
  calciteInternalAffixChange = createEvent({ cancelable: false });

  /** @private */
  calciteInternalInputFocus = createEvent({ cancelable: false });

  /** @private */
  calciteInternalInputClear = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useLabel(this);
    this.listen("click", this.clickHandler);
    this.listen("keydown", this.keyDownHandler);
    this.listen("luminaFormResetCallback", () => {
      if (this.defaultValue === "") {
        this.setValue({ origin: "direct", value: "" });
      }
    });
  }

  override connectedCallback(): void {
    // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
    this.inlineEditableEl = this.el.closest("calcite-inline-editable") ?? undefined;
  }

  async load(): Promise<void> {
    this.maxString = this.max?.toString();
    this.minString = this.min?.toString();
    this.requestedIcon = setRequestedIcon(INPUT_TYPE_ICONS, this.icon, this.type);
    this.setPreviousEmittedValue(this.value);
    this.setPreviousValue(this.value);

    if (this.type === "number") {
      if (this.value === "Infinity" || this.value === "-Infinity") {
        this.displayedValue = this.value;
        this.previousEmittedValue = this.value;
      } else {
        this.warnAboutInvalidNumberValue(this.value);
        this.setValue({
          origin: "connected",
          value: isValidNumber(this.value) ? this.value : "",
        });
      }
    }
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (changes.has("inlineEditing") && this.inlineEditing) {
      this.inlineEditManager.captureValuePriorToEditing();
    }

    if (changes.has("max")) {
      this.maxString = this.max?.toString() ?? undefined;
    }

    if (changes.has("min")) {
      this.minString = this.min?.toString() ?? undefined;
    }

    if (changes.has("icon") || (changes.has("type") && (this.hasUpdated || this.type !== "text"))) {
      this.requestedIcon = setRequestedIcon(INPUT_TYPE_ICONS, this.icon, this.type);
    }

    if (changes.has("readOnly")) {
      this.stopNudging();
    }

    if (changes.has("type") && (this.hasUpdated || this.type !== "text")) {
      if (changes.get("type") === "number") {
        this.formSupport.setValidity({});
      }

      this.formSupport.overrideInputType(this.type);
    }
  }

  override disconnectedCallback(): void {
    this.stopNudging();
  }

  //#endregion

  //#region Private Methods

  private stopNudging() {
    window.clearInterval(this.nudgeNumberValueIntervalId);
  }

  private handleGlobalAttributesChanged(): void {
    this.requestUpdate();
  }

  private valueWatcher(newValue: string, previousValue: string): void {
    if (!this.userChangedValue) {
      if (this.type === "number" && (newValue === "Infinity" || newValue === "-Infinity")) {
        this.displayedValue = newValue;
        this.previousEmittedValue = newValue;
        return;
      }

      this.setValue({
        origin: "direct",
        previousValue,
        value:
          newValue == null || newValue == ""
            ? ""
            : this.type === "number"
              ? isValidNumber(newValue)
                ? newValue
                : this.previousValue || ""
              : newValue,
      });
      this.warnAboutInvalidNumberValue(newValue);
    }
    this.userChangedValue = false;
  }

  private keyDownHandler(event: KeyboardEvent): void {
    if (this.readOnly || this.disabled || event.defaultPrevented) {
      return;
    }

    if (this.selfManagedInlineEdit && this.inlineEditing && event.key === "Escape") {
      event.preventDefault();

      if (this.isClearable) {
        this.clearInputValue(event);
        return;
      }

      this.inlineEditManager.cancelEditing();
      requestAnimationFrame(() => {
        this.enableInlineEditingButtonRef.value?.setFocus();
      });
      return;
    }

    if (
      this.isClearable &&
      event.key === "Escape" &&
      (!this.hasInlineEditContext || this.inlineEditingEnabledInContext)
    ) {
      this.clearInputValue(event);
      event.preventDefault();
    }
    if (event.key === "Enter" && this.formSupport.active) {
      event.preventDefault();
      this.formSupport.requestSubmit();
    }
  }

  onLabelClick(): void {
    if (this.selfManagedInlineEdit && !this.inlineEditing) {
      this.inlineEditManager.enable();
      return;
    }

    this.setFocus();
  }

  private incrementOrDecrementNumberValue(
    direction: NumberNudgeDirection,
    inputMax: number | null,
    inputMin: number | null,
    nativeEvent: KeyboardEvent | MouseEvent,
  ): void {
    const value = this.valueForEditing;

    if (value === "Infinity" || value === "-Infinity") {
      return;
    }

    const adjustment = direction === "up" ? 1 : -1;
    const inputStep = this.step === "any" ? 1 : Math.abs(this.step || 1);
    const inputVal = new BigDecimal(value !== "" ? value : "0");
    const nudgedValue = inputVal.add(`${inputStep * adjustment}`);

    const nudgedValueBelowInputMin = () =>
      typeof inputMin === "number" &&
      !isNaN(inputMin) &&
      nudgedValue.subtract(`${inputMin}`).isNegative;

    const nudgedValueAboveInputMax = () =>
      typeof inputMax === "number" &&
      !isNaN(inputMax) &&
      !nudgedValue.subtract(`${inputMax}`).isNegative;

    const finalValue = nudgedValueBelowInputMin()
      ? `${inputMin}`
      : nudgedValueAboveInputMax()
        ? `${inputMax}`
        : nudgedValue.toString();

    this.setValue({
      committing: true,
      nativeEvent,
      origin: "user",
      value: finalValue,
    });
  }

  private clearInputValue(nativeEvent: KeyboardEvent | MouseEvent): void {
    this.setValue({
      committing: true,
      nativeEvent,
      origin: "user",
      value: "",
    });
  }

  private clearButtonPointerDownHandler(event: PointerEvent): void {
    event.preventDefault();
  }

  private clearButtonClickHandler(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.clearInputValue(event);
    this.calciteInternalInputClear.emit();
    const target = this.type === "number" ? this.childNumberRef.value : this.childRef.value;
    target?.focus();
  }

  private commitInlineEditingValue(): void {
    const draftValue = this.draftValue;

    if (draftValue === undefined) {
      return;
    }

    this.draftValue = undefined;
    if (draftValue !== this.value) {
      this.previousValueOrigin = "user";
      this.userChangedValue = true;
      this.value = draftValue;
      this.calciteInputChange.emit();
      this.setPreviousEmittedValue(draftValue);
    }
  }

  private emitChangeIfUserModified(): void {
    if (this.isStagingInlineEditingValue) {
      return;
    }

    if (this.previousValueOrigin === "user" && this.value !== this.previousEmittedValue) {
      this.calciteInputChange.emit();
      this.setPreviousEmittedValue(this.value);
    }
  }

  private inputBlurHandler() {
    this.stopNudging();

    if (this.isStagingInlineEditingValue && this.inlineEditControlsDisabled) {
      this.commitInlineEditingValue();
    }

    this.calciteInternalInputBlur.emit();

    if (this.selfManagedInlineEdit && this.inlineEditing && this.inlineEditControlsDisabled) {
      this.inlineEditManager.disable();
      this.calciteInputInlineEditingChange.emit();
    }

    this.emitChangeIfUserModified();
  }

  private clickHandler(event: MouseEvent): void {
    if (this.disabled) {
      return;
    }

    const composedPath = event.composedPath();
    const clickedInlineEditControls = composedPath.some(
      (element) =>
        element instanceof HTMLElement &&
        element.classList.contains(InlineEditControlsCSS.container),
    );

    if (
      !composedPath.includes(this.inputWrapperRef.value!) ||
      composedPath.includes(this.actionWrapperRef.value!) ||
      clickedInlineEditControls
    ) {
      return;
    }

    if (this.selfManagedInlineEdit && !this.inlineEditing) {
      event.preventDefault();
      this.inlineEditManager.enable();
      return;
    }

    this.setFocus();
  }

  private inputFocusHandler(): void {
    this.calciteInternalInputFocus.emit();
  }

  private focusEnableInlineEditingButton(): void {
    void this.updateComplete.then(() => {
      requestAnimationFrame(() => {
        void this.enableInlineEditingButtonRef.value?.setFocus();
      });
    });
  }

  private inlineEditCancelEditingHandler(): void {
    this.inlineEditManager.cancelEditing();
    this.focusEnableInlineEditingButton();
  }

  private async inlineEditConfirmChangesHandler(): Promise<void> {
    await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (loading) => {
      this.inlineEditingLoading = loading;
    });
    this.focusEnableInlineEditingButton();
  }

  private inputInputHandler(nativeEvent: InputEvent): void {
    if (this.disabled || this.readOnly) {
      return;
    }

    if (this.type === "file") {
      this.files = (this.childRef.value as HTMLInputElement).files ?? undefined;
    }

    this.setValue({
      nativeEvent,
      origin: "user",
      value: (nativeEvent.target as HTMLInputElement).value,
    });
  }

  private async inputKeyDownHandler(event: KeyboardEvent): Promise<void> {
    if (this.disabled || this.readOnly) {
      return;
    }
    if (event.key === "Enter") {
      if (this.isStagingInlineEditingValue) {
        event.preventDefault();
        const input = event.currentTarget as HTMLInputElement;
        if (!this.inlineEditControlsDisabled) {
          await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (loading) => {
            this.inlineEditingLoading = loading;
          });
          this.focusEnableInlineEditingButton();
        } else {
          input.blur();
        }
        return;
      }
      this.emitChangeIfUserModified();
    }
  }

  private inputNumberInputHandler(nativeEvent: InputEvent): void {
    if (this.disabled || this.readOnly) {
      return;
    }

    if (this.value === "Infinity" || this.value === "-Infinity") {
      return;
    }

    const value = (nativeEvent.target as HTMLInputElement).value;
    numberStringFormatter.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator,
    };
    const delocalizedValue = numberStringFormatter.delocalize(value);
    if (nativeEvent.inputType === "insertFromPaste") {
      if (!isValidNumber(delocalizedValue)) {
        nativeEvent.preventDefault();
      }
      this.setValue({
        nativeEvent,
        origin: "user",
        value: parseNumberString(delocalizedValue),
      });
      if (this.childNumberRef.value) {
        this.childNumberRef.value.value = this.displayedValue;
      }
    } else {
      this.setValue({
        nativeEvent,
        origin: "user",
        value: delocalizedValue,
      });
    }
  }

  private async inputNumberKeyDownHandler(event: KeyboardEvent): Promise<void> {
    if (this.type !== "number" || this.disabled || this.readOnly) {
      return;
    }

    const inputElement = this.childNumberRef.value;
    const value = this.valueForEditing;

    if (value === "Infinity" || value === "-Infinity") {
      event.preventDefault();
      if (event.key === "Backspace" || event.key === "Delete") {
        this.clearInputValue(event);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      /* prevent default behavior of moving cursor to the beginning of the input when holding down ArrowUp */
      event.preventDefault();
      this.nudgeNumberValue("up", event);
      return;
    }
    if (event.key === "ArrowDown") {
      this.nudgeNumberValue("down", event);
      return;
    }
    const supportedKeys = [
      ...numberKeys,
      "ArrowLeft",
      "ArrowRight",
      "Backspace",
      "Delete",
      "Enter",
      "Escape",
      "Tab",
    ];
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    const isShiftTabEvent = event.shiftKey && event.key === "Tab";
    if (supportedKeys.includes(event.key) || isShiftTabEvent) {
      if (event.key === "Enter") {
        if (this.isStagingInlineEditingValue) {
          event.preventDefault();
          const input = event.currentTarget as HTMLInputElement;
          if (!this.inlineEditControlsDisabled) {
            await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (loading) => {
              this.inlineEditingLoading = loading;
            });
            this.focusEnableInlineEditingButton();
          } else {
            input.blur();
          }
          return;
        }
        this.emitChangeIfUserModified();
      }
      return;
    }
    numberStringFormatter.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator,
    };
    if (event.key === numberStringFormatter.decimal) {
      const decimalIndex = inputElement?.value.indexOf(numberStringFormatter.decimal);
      if (!value && !inputElement?.value) {
        return;
      }
      if (value && decimalIndex === -1) {
        return;
      }
      if (
        value &&
        inputElement?.selectionStart == 0 &&
        inputElement?.selectionEnd == inputElement?.value.length
      ) {
        return;
      }
      if (
        value &&
        Number(decimalIndex) >= Number(inputElement?.selectionStart) &&
        Number(decimalIndex) < Number(inputElement?.selectionEnd)
      ) {
        return;
      }
    }
    if (/[eE]/.test(event.key)) {
      if (!value && !inputElement?.value) {
        return;
      }
      if (value && inputElement && !/[eE]/.test(inputElement.value)) {
        return;
      }
    }
    if (event.key === "-") {
      if (inputElement && inputElement.value.split("-").length <= 2) {
        return;
      }
      if (value && inputElement && inputElement.value.split("-").length <= 2) {
        return;
      }
    }
    event.preventDefault();
  }

  private nudgeNumberValue(
    direction: NumberNudgeDirection,
    nativeEvent: KeyboardEvent | MouseEvent,
  ): void {
    if ((nativeEvent instanceof KeyboardEvent && nativeEvent.repeat) || this.type !== "number") {
      return;
    }

    const inputMax = this.maxString ? parseFloat(this.maxString) : null;
    const inputMin = this.minString ? parseFloat(this.minString) : null;

    this.incrementOrDecrementNumberValue(direction, inputMax, inputMin, nativeEvent);

    if (this.nudgeNumberValueIntervalId) {
      this.stopNudging();
    }
    let firstValueNudge = true;
    this.nudgeNumberValueIntervalId = window.setInterval(() => {
      if (firstValueNudge) {
        firstValueNudge = false;
        return;
      }

      this.incrementOrDecrementNumberValue(direction, inputMax, inputMin, nativeEvent);
    }, NUDGE_DELAY_IN_MS);
  }

  private numberButtonPointerUpAndOutHandler(): void {
    this.stopNudging();
  }

  private numberButtonPointerDownHandler(event: PointerEvent): void {
    if (!isPrimaryPointerButton(event)) {
      return;
    }

    event.preventDefault();
    const direction = (event.currentTarget as HTMLDivElement).dataset
      .adjustment as NumberNudgeDirection;
    if (!this.disabled) {
      this.nudgeNumberValue(direction, event);
    }
  }

  private setInputValue(newInputValue: string): void {
    const target = this.type === "number" ? this.childNumberRef : this.childRef;
    if (target.value) {
      target.value.value = newInputValue;
    }
  }

  private setPreviousEmittedValue(value: string): void {
    this.previousEmittedValue = this.normalizeValue(value);
  }

  private normalizeValue(value: string): string {
    return this.type === "number" ? (isValidNumber(value) ? value : "") : value;
  }

  private setPreviousValue(value: string): void {
    this.previousValue = this.normalizeValue(value);
  }

  private restoreInlineEditingValue(value: string): void {
    this.draftValue = undefined;
    this.setValue({ origin: "direct", value });
  }

  private setValue({
    committing = false,
    nativeEvent,
    origin,
    previousValue,
    value,
  }: {
    committing?: boolean;
    nativeEvent?: MouseEvent | KeyboardEvent | InputEvent;
    origin: SetValueOrigin;
    previousValue?: string;
    value: string;
  }): void {
    const previousDraftValue = this.valueForEditing;
    const shouldStageValue = origin === "user" && this.isStagingInlineEditingValue;

    this.setPreviousValue(previousValue ?? previousDraftValue);
    this.previousValueOrigin = origin;

    if (this.type === "number") {
      numberStringFormatter.numberFormatOptions = {
        locale: this.messages._lang,
        numberingSystem: this.numberingSystem,
        useGrouping: this.groupSeparator,
        signDisplay: "never",
      };

      value = sanitizeNumberCharacters(value);

      const hasTrailingDecimalSeparator = value.length > 1 && value.endsWith(".");
      const sanitizedValue = sanitizeNumberString(value);

      const newValue =
        value && !sanitizedValue
          ? isValidNumber(this.previousValue)
            ? this.previousValue
            : ""
          : isValidNumber(value)
            ? sanitizedValue
            : "";

      let newLocalizedValue =
        value === "." ? numberStringFormatter.decimal : numberStringFormatter.localize(value);

      if (origin !== "connected" && !hasTrailingDecimalSeparator) {
        newLocalizedValue = addLocalizedTrailingDecimalZeros(
          newLocalizedValue,
          newValue,
          numberStringFormatter,
        );
      }

      // adds back localized trailing decimal separator removed by numberStringFormatter.localize()
      if (hasTrailingDecimalSeparator) {
        newLocalizedValue = `${newLocalizedValue}${numberStringFormatter.decimal}`;
      }

      this.displayedValue = newLocalizedValue;
      // don't sanitize the start of negative/decimal numbers, but
      // don't set value to an invalid number
      const validNewValue = ["-", "."].includes(newValue) ? "" : newValue;

      if (shouldStageValue) {
        this.draftValue = validNewValue;
      } else {
        this.userChangedValue = origin === "user" && this.value !== validNewValue;
        this.value = validNewValue;
      }

      this.updateValidity(value);
    } else {
      if (shouldStageValue) {
        this.draftValue = value;
      } else {
        this.userChangedValue = origin === "user" && this.value !== value;
        this.value = value;
      }
    }

    if (origin === "direct") {
      this.draftValue = undefined;
      this.setInputValue(value);
      this.previousEmittedValue = value;
    }

    if (nativeEvent && !shouldStageValue) {
      const calciteInputInputEvent = this.calciteInputInput.emit();
      if (calciteInputInputEvent.defaultPrevented) {
        this.value = this.previousValue;
        this.displayedValue =
          this.type === "number"
            ? numberStringFormatter.localize(this.previousValue)
            : this.previousValue;
        if (this.type === "number") {
          this.updateValidity();
        }
      } else if (committing && !shouldStageValue) {
        this.emitChangeIfUserModified();
      }
    }
  }

  private updateValidity(value: string = this.value): void {
    const badInput = !!value && !isValidNumber(value);
    const message = badInput ? this.messages.invalidNumber : undefined;
    this.formSupport.setValidity({ badInput }, message);
  }

  private inputKeyUpHandler(): void {
    this.stopNudging();
  }

  private warnAboutInvalidNumberValue(value: string): void {
    if (this.type === "number" && value && !isValidNumber(value)) {
      logger.warn(`The specified value "${value}" cannot be parsed, or is out of range.`);
    }
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const dir = this.direction;
    const loader = (
      <div class={CSS.loader}>
        <calcite-progress label={this.messages.loading} type="indeterminate" />
      </div>
    );

    const clearButton = (
      <div
        class={CSS.clearButton}
        onClick={this.disabled || this.readOnly ? undefined : this.clearButtonClickHandler}
        onPointerDown={
          this.disabled || this.readOnly ? undefined : this.clearButtonPointerDownHandler
        }
      >
        <ClearButton
          ariaLabel={this.messages.clear}
          disabled={this.disabled || this.readOnly}
          scale={this.scale}
          title={this.messages.clear}
        />
      </div>
    );

    const iconEl = (
      <div class={CSS.inputIcon}>
        <calcite-icon
          flipRtl={this.iconFlipRtl}
          icon={this.requestedIcon}
          scale={getIconScale(this.scale)}
        />
      </div>
    );

    const isHorizontalNumberButton = this.numberButtonType === "horizontal";

    const numberButtonsHorizontalUp = (
      <div
        ariaHidden="true"
        class={{
          [CSS.numberButtonItem]: true,
          [CSS.buttonItemHorizontal]: isHorizontalNumberButton,
        }}
        data-adjustment={DIRECTION.up}
        data-testid="number-button-up"
        onPointerDown={this.numberButtonPointerDownHandler}
        onPointerOut={this.numberButtonPointerUpAndOutHandler}
        onPointerUp={this.numberButtonPointerUpAndOutHandler}
      >
        <calcite-action
          disabled={this.disabled || this.readOnly}
          icon={ICONS.chevronUp}
          scale={this.scale}
          tabIndex={-1}
          text=""
        />
      </div>
    );

    const numberButtonsHorizontalDown = (
      <div
        ariaHidden="true"
        class={{
          [CSS.numberButtonItem]: true,
          [CSS.buttonItemHorizontal]: isHorizontalNumberButton,
        }}
        data-adjustment={DIRECTION.down}
        data-testid="number-button-down"
        onPointerDown={this.numberButtonPointerDownHandler}
        onPointerOut={this.numberButtonPointerUpAndOutHandler}
        onPointerUp={this.numberButtonPointerUpAndOutHandler}
      >
        <calcite-action
          disabled={this.disabled || this.readOnly}
          icon={ICONS.chevronDown}
          scale={this.scale}
          tabIndex={-1}
          text=""
        />
      </div>
    );

    const numberButtonsVertical = (
      <div class={CSS.numberButtonWrapper} ref={this.numberButtonWrapperRef}>
        {numberButtonsHorizontalUp}
        {numberButtonsHorizontalDown}
      </div>
    );

    const prefixText = (
      <div class={CSS.prefix} ref={this.prefixRef}>
        {this.prefixText}
      </div>
    );
    const suffixText = (
      <div class={CSS.suffix} ref={this.suffixRef}>
        {this.suffixText}
      </div>
    );

    const autofocus = this.el.autofocus;
    const enterKeyHint = this.el.enterKeyHint as LuminaJsx.HTMLElementTags["input"]["enterKeyHint"];
    const inputMode = this.el.inputMode as LuminaJsx.HTMLElementTags["input"]["inputMode"];

    const localeNumberInput =
      this.type === "number" ? (
        <input
          accept={this.accept}
          aria-errormessage={IDS.validationMessage}
          ariaActiveDescendantElement={this.aria?.activeDescendantElement}
          ariaAutoComplete={this.aria?.autoComplete}
          ariaControlsElements={this.aria?.controlsElements}
          ariaExpanded={this.aria?.expanded}
          ariaHasPopup={this.aria?.hasPopup}
          ariaInvalid={this.status === "invalid"}
          ariaLabel={this.aria?.label ?? getLabelText(this)}
          autocomplete={this.autocomplete}
          autofocus={autofocus}
          class={{
            [CSS.inlineEditing]: this.inlineEditingEnabledInContext,
            [CSS.inlineChild]: this.hasInlineEditContext,
            [CSS.inlineEditableChild]: !!this.inlineEditableEl, // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
          }}
          defaultValue={this.defaultValue}
          disabled={this.disabled}
          enterKeyHint={enterKeyHint}
          inputMode={inputMode}
          key="localized-input"
          maxLength={this.maxLength}
          minLength={this.minLength}
          multiple={this.multiple}
          onBlur={this.inputBlurHandler}
          onFocus={this.inputFocusHandler}
          onInput={this.inputNumberInputHandler}
          onKeyDown={this.inputNumberKeyDownHandler}
          // eslint-disable-next-line @eslint-react/kit/forbid-dom-props -- intentional onKeyUp usage
          onKeyUp={this.inputKeyUpHandler}
          pattern={this.pattern}
          placeholder={this.placeholder || ""}
          readOnly={this.readOnly}
          ref={this.childNumberRef}
          required={this.required}
          role={this.inputRole}
          tabIndex={
            this.disabled || (this.hasInlineEditContext && !this.inlineEditingEnabledInContext)
              ? -1
              : undefined
          }
          type="text"
          value={this.displayedValue}
        />
      ) : null;

    const childEl =
      this.type !== "number" ? (
        <input
          accept={this.accept}
          aria-errormessage={IDS.validationMessage}
          ariaActiveDescendantElement={this.aria?.activeDescendantElement}
          ariaAutoComplete={this.aria?.autoComplete}
          ariaControlsElements={this.aria?.controlsElements}
          ariaExpanded={this.aria?.expanded}
          ariaHasPopup={this.aria?.hasPopup}
          ariaInvalid={this.status === "invalid"}
          ariaLabel={this.aria?.label ?? getLabelText(this)}
          autocomplete={this.autocomplete}
          autofocus={autofocus}
          class={{
            [CSS.inlineEditing]: this.inlineEditingEnabledInContext,
            [CSS.inlineChild]: this.hasInlineEditContext,
            [CSS.inlineEditableChild]: !!this.inlineEditableEl, // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
          }}
          defaultValue={this.defaultValue}
          disabled={this.disabled}
          enterKeyHint={enterKeyHint}
          inputMode={inputMode}
          max={this.maxString}
          maxLength={this.maxLength}
          min={this.minString}
          minLength={this.minLength}
          multiple={this.multiple}
          name={this.name}
          onBlur={this.inputBlurHandler}
          onFocus={this.inputFocusHandler}
          onInput={this.inputInputHandler}
          onKeyDown={this.inputKeyDownHandler}
          // eslint-disable-next-line @eslint-react/kit/forbid-dom-props -- intentional onKeyUp usage
          onKeyUp={this.inputKeyUpHandler}
          pattern={this.pattern}
          placeholder={this.placeholder || ""}
          readOnly={this.readOnly}
          ref={this.childRef}
          required={this.required}
          role={this.inputRole}
          spellcheck={this.el.spellcheck}
          step={this.step}
          tabIndex={
            this.disabled || (this.hasInlineEditContext && !this.inlineEditingEnabledInContext)
              ? -1
              : undefined
          }
          type={this.type}
          value={this.valueForEditing}
        />
      ) : null;

    return (
      <this.interactiveContainer disabled={this.disabled}>
        {this.labelText && (
          <InternalLabel
            labelText={this.labelText}
            onClick={this.onLabelClick}
            required={this.required}
            tooltipText={this.messages.required}
          />
        )}
        <div
          class={{
            [CSS.inputWrapper]: true,
            [CSS_UTILITY.rtl]: dir === "rtl",
            [CSS.hasSuffix]: this.suffixText,
            [CSS.hasPrefix]: this.prefixText,
          }}
          ref={this.inputWrapperRef}
        >
          <div class={CSS.wrapper}>
            {this.loading ? loader : null}
            {this.type === "number" && this.numberButtonType === "horizontal" && !this.readOnly
              ? numberButtonsHorizontalDown
              : null}
            {this.prefixText ? prefixText : null}
            {this.requestedIcon ? iconEl : null}
            {localeNumberInput}
            {childEl}
            {this.isClearable ? clearButton : null}
            {this.suffixText ? suffixText : null}
            {this.type === "number" && this.numberButtonType === "horizontal" && !this.readOnly
              ? numberButtonsHorizontalUp
              : null}
            {this.type === "number" && this.numberButtonType === "vertical" && !this.readOnly
              ? numberButtonsVertical
              : null}
          </div>
          {this.selfManagedInlineEdit && (
            <div class={CSS.inlineEdit}>
              <InlineEditControls
                cancelEditingLabel={this.messages.cancelInlineEditing}
                confirmChangesLabel={this.messages.confirmInlineEditingChanges}
                enableEditingButtonRef={this.enableInlineEditingButtonRef}
                enableEditingLabel={this.messages.enableInlineEditing}
                inlineEditing={this.inlineEditing}
                loading={this.inlineEditingLoading}
                onCancelEditing={this.inlineEditCancelEditingHandler}
                onConfirmChanges={this.inlineEditConfirmChangesHandler}
                onEnableEditing={() =>
                  this.inlineEditManager.enable(INLINE_EDIT_ACTIVATION_SOURCE.editButton)
                }
                scale={this.scale}
                showControls={this.inlineEditing && !this.inlineEditControlsDisabled}
              />
            </div>
          )}
          <div class={CSS.actionWrapper} ref={this.actionWrapperRef}>
            <slot name={SLOTS.action} />
          </div>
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
      </this.interactiveContainer>
    );
  }

  //#endregion
}
