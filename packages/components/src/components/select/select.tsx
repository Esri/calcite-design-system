import { PropertyValues } from "lit";
import {
  LitElement,
  property,
  createEvent,
  h,
  method,
  JsxNode,
  stringOrBoolean,
} from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { useT9n } from "../../controllers/useT9n";
import { getLabelText } from "../../utils/label";
import { type LabelableComponent, useLabel } from "../../controllers/useLabel";
import { createObserver } from "../../utils/observers";
import { Scale, Status, Width } from "../types";
import { getIconScale } from "../../utils/component";
import { InternalLabel } from "../functional/InternalLabel";
import { Validation } from "../functional/Validation";
import { IconName } from "../icon/types";
import type { Option } from "../option/option";
import { isOption } from "../option/resources";
import type { OptionGroup } from "../option-group/option-group";
import { isOptionGroup } from "../option-group/resources";
import type { Label } from "../label/label";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { useForm } from "../../controllers/useForm";
import { styles } from "./select.scss";
import T9nStrings from "./assets/t9n/messages.en.json";
import { CSS, IDS } from "./resources";

declare global {
  interface DeclareElements {
    "calcite-select": Select;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the font size of `calcite-option`s in the component.
     *
     * @public
     */
    "--calcite-select-font-size": "*";
    /**
     * Specifies the text color of `calcite-option`s in the component.
     *
     * @public
     */
    "--calcite-select-text-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-select-border-color": "*";
    /**
     * Specifies the component's icon color.
     *
     * @public
     */
    "--calcite-select-icon-color": "*";
    /**
     * Specifies the component's icon color when hovered or active.
     *
     * @public
     */
    "--calcite-select-icon-color-hover": "*";
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-select-background-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-select-corner-radius": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-select-shadow": "*";
  }
}

/** @public */
interface SelectSlots {
  /**
   * A slot for adding `calcite-option`s.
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

type OptionOrGroup = Option["el"] | OptionGroup["el"];
type NativeOptionOrGroup = HTMLOptionElement | HTMLOptGroupElement;

/**
 * @public
 * @docGroup Select
 */
export class Select extends LitElement implements LabelableComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: SelectSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private componentToNativeEl = new Map<OptionOrGroup, NativeOptionOrGroup>();

  defaultValue?: Select["value"];

  formSupport = useForm<this>({ inputType: "text" })(this);

  labelEl?: Label["el"];

  private mutationObserver = createObserver("mutation", () => this.populateInternalSelect());

  private selectRef = createRef<HTMLSelectElement>();

  private selectionCleared = false;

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
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) form?: string;

  /**
   * @public
   * @copyDoc
   * @required
   */
  @property() label!: string;

  /**
   * @public
   * @copyDoc
   */
  @property() labelText?: string;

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
   * The component's selected option `HTMLElement`, or `undefined` when no option is selected.
   *
   * @public
   * @readonly
   */
  @property() selectedOption?: Option["el"];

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
   * The component's `selectedOption` value, or `undefined` when no option is selected.
   *
   * @public
   */
  @property() value: string | undefined;

  /**
   * Specifies the width of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) width: Extract<Width, "auto" | "full"> = "auto";

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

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
    return this.focusSetter(() => this.selectRef.value, options);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the `selectedOption` changes.
   *
   * @public
   */
  calciteSelectChange = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useLabel(this);
    this.listen("calciteInternalOptionChange", this.handleOptionOrGroupChange);
    this.listen("calciteInternalOptionGroupChange", this.handleOptionOrGroupChange);
  }

  override connectedCallback(): void {
    this.mutationObserver?.observe(this.el, {
      subtree: true,
      childList: true,
    });
  }

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (changes.has("value") && (this.hasUpdated || this.value !== undefined)) {
      if (this.value === undefined) {
        this.setSelectedOption(undefined);
        this.keepNativeSelectionCleared();
      } else {
        this.updateItemsFromValue(this.value);
      }
    }

    if (changes.has("selectedOption")) {
      this.value = this.selectedOption?.value;
    }
  }

  loaded(): void {
    if (typeof this.value === "string") {
      this.updateItemsFromValue(this.value);
    }

    this.populateInternalSelect();

    const selected = this.selectRef.value?.selectedOptions[0];
    this.selectFromNativeOption(selected);
    this.formSupport.overrideDefaultValue(this.selectedOption?.value ?? "");
  }

  override disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
  }

  //#endregion

  //#region Private Methods

  private handleInternalSelectChange(): void {
    const selected = this.selectRef.value!.selectedOptions[0];
    this.selectFromNativeOption(selected);
    requestAnimationFrame(() => this.emitChangeEvent());
  }

  protected handleOptionOrGroupChange(event: CustomEvent): void {
    event.stopPropagation();

    const optionOrGroup = event.target as OptionOrGroup;
    const nativeEl = this.componentToNativeEl.get(optionOrGroup);

    if (!nativeEl) {
      return;
    }

    this.updateNativeElement(optionOrGroup, nativeEl);

    if (isOption(optionOrGroup)) {
      if (optionOrGroup.selected) {
        this.setSelectedOption(optionOrGroup);
      } else if (
        optionOrGroup === this.selectedOption &&
        this.value === optionOrGroup.value &&
        !Array.from(this.componentToNativeEl.keys()).some(
          (option) => isOption(option) && option.selected,
        )
      ) {
        this.setSelectedOption(undefined);
      }
    }

    this.keepNativeSelectionCleared();
  }

  onLabelClick(): void {
    this.setFocus();
  }

  private updateItemsFromValue(value: string): void {
    this.el
      .querySelectorAll("calcite-option")
      .forEach((item) => (item.selected = item.value === value));
  }

  private setSelectedOption(selectedOption: Option["el"] | undefined): void {
    this.selectionCleared = selectedOption === undefined;
    this.el.querySelectorAll("calcite-option").forEach((option) => {
      option.selected = option === selectedOption;
    });
    this.selectedOption = selectedOption;
  }

  private keepNativeSelectionCleared(): void {
    const select = this.selectRef.value;
    if (select && this.selectionCleared) {
      // Updating options can make a native single-select pick the first available option again.
      select.selectedIndex = -1;
    }
  }

  private updateNativeElement(
    optionOrGroup: OptionOrGroup,
    nativeOptionOrGroup: NativeOptionOrGroup,
  ): void {
    nativeOptionOrGroup.disabled = optionOrGroup.disabled;
    nativeOptionOrGroup.label = optionOrGroup.label!;

    if (isOption(optionOrGroup)) {
      const option = nativeOptionOrGroup as HTMLOptionElement;
      option.selected = optionOrGroup.selected;
      option.value = optionOrGroup.value;

      // need to set innerText for mobile
      // @see [iOS Safari now showing all options for select menu](https://stackoverflow.com/questions/35021620/ios-safari-not-showing-all-options-for-select-menu/41749701).
      option.innerText = optionOrGroup.label!;
    }
  }

  private populateInternalSelect(): void {
    const optionsAndGroups = Array.from(
      this.el.children as HTMLCollectionOf<OptionOrGroup | HTMLSlotElement>,
    ).filter((child) => isOption(child) || isOptionGroup(child));

    this.clearInternalSelect();

    optionsAndGroups.forEach((optionOrGroup) =>
      this.selectRef.value?.append(this.toNativeElement(optionOrGroup)),
    );
    this.keepNativeSelectionCleared();
  }

  private clearInternalSelect(): void {
    this.componentToNativeEl.forEach((value) => value.remove());
    this.componentToNativeEl.clear();
  }

  private selectFromNativeOption(nativeOption: HTMLOptionElement | undefined): void {
    if (!nativeOption) {
      return;
    }

    for (const [optionOrGroup, nativeOptionOrGroup] of this.componentToNativeEl) {
      if (isOption(optionOrGroup) && nativeOptionOrGroup === nativeOption) {
        this.setSelectedOption(optionOrGroup);
        return;
      }
    }
  }

  private toNativeElement(optionOrGroup: Option["el"] | OptionGroup["el"]): NativeOptionOrGroup {
    if (isOption(optionOrGroup)) {
      const option = document.createElement("option");
      this.updateNativeElement(optionOrGroup, option);
      this.componentToNativeEl.set(optionOrGroup, option);

      return option;
    }

    if (isOptionGroup(optionOrGroup)) {
      const group = document.createElement("optgroup");
      this.updateNativeElement(optionOrGroup, group);

      Array.from(optionOrGroup.children as HTMLCollectionOf<Option["el"]>).forEach((option) => {
        const nativeOption = this.toNativeElement(option);
        group.append(nativeOption);
        this.componentToNativeEl.set(optionOrGroup, nativeOption);
      });

      this.componentToNativeEl.set(optionOrGroup, group);

      return group;
    }

    throw new Error("unsupported element child provided");
  }

  private emitChangeEvent(): void {
    this.calciteSelectChange.emit();
  }

  //#endregion

  //#region Rendering

  private renderChevron(): JsxNode {
    return (
      <div class={CSS.iconContainer}>
        <calcite-icon class={CSS.icon} icon="chevron-down" scale={getIconScale(this.scale)} />
      </div>
    );
  }

  override render(): JsxNode {
    const { disabled } = this;

    return (
      <this.interactiveContainer disabled={disabled}>
        {this.labelText && (
          <InternalLabel
            labelText={this.labelText}
            onClick={this.onLabelClick}
            required={this.required}
            tooltipText={this.messages.required}
          />
        )}
        <div class={CSS.wrapper}>
          <select
            aria-errormessage={IDS.validationMessage}
            ariaInvalid={this.status === "invalid"}
            ariaLabel={getLabelText(this)}
            class={CSS.select}
            disabled={disabled}
            onChange={this.handleInternalSelectChange}
            ref={this.selectRef}
            required={this.required}
          >
            <slot />
          </select>
          {this.renderChevron()}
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
