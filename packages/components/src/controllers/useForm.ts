import { Writable } from "type-fest";
import { LitElement } from "@arcgis/lumina";
import { bypassReadOnly, makeGenericController } from "@arcgis/lumina/controllers";
import { PropertyValues } from "lit";
import { kebabToPascal, uncapitalize } from "@arcgis/toolkit/string";
import type { IconName } from "../components/icon/types";
import { Status } from "../components/types";
import { InputComponent, isSupportedType, syncInputDelegate } from "../components/input/common/input";
import { isCalciteFocusable, SetFocusable } from "../utils/dom";
import { logger } from "../utils/logger";
import { validate } from "./useForm/validation";

/** Any form <Component> with a `calcite<Component>Input` event needs to be included in this array. */
export const componentsWithInputEvent = [
  "calcite-input",
  "calcite-input-number",
  "calcite-input-text",
  "calcite-text-area",
];

/**
 * Get the event name to listen for that, when emitted, will clear the
 * validation message that displays after form submission. Only validation
 * messages that are set by the browser will be cleared. If a user sets
 * validationMessage to a custom value, they are responsible for clearing it.
 *
 * Exported for testing purposes.
 *
 * @returns the event name
 */
export function getClearValidationEventName(componentTag: string): string {
  const componentTagCamelCase = uncapitalize(kebabToPascal(componentTag));
  return `${componentTagCamelCase}${componentsWithInputEvent.includes(componentTag) ? "Input" : "Change"}`;
}

export type MutableValidityState = Writable<ValidityState>;

/**
 * Defines interface for form owning components.
 *
 * Allows calling submit/reset methods on the form.
 */
export interface FormOwnerComponent extends LitElement {
  /**
   * The ID of the form to associate with the component.
   *
   * When not set, the component will be associated with its ancestor form element, if any.
   *
   * Note that this prop should use the `@property` decorator.
   */
  form?: string;
}

/**
 * Defines interface for form-associated components.
 *
 * Along with the interface, use the matching form utils to help set up the component behavior.
 */
export interface FormComponent<T = any>
  extends
    FormOwnerComponent,
    LitElement,
    SetFocusable,
    // 👇 needed, otherwise types don't come through when using FormComponent | CheckableFormComponent
    Partial<Pick<CheckableFormComponent, "checked" | "defaultChecked">> {
  /** When true, this component's value will not be submitted in the form. */
  disabled: boolean;

  /**
   * When true, form submit requests will enforce field requirement.
   *
   * @todo remove optional in follow-up PR
   */
  required?: boolean;

  /**
   * The name used to submit the value to the associated form.
   *
   * Note that this prop should use the `@property` decorator.
   */
  name?: string;

  /**
   * This form component's value.
   *
   * Note that this prop should use the `@property` decorator.
   */
  value: T;

  /**
   * The initial value for this form component.
   *
   * When the form is reset, the value will be set to this property.
   *
   * Note: this property will be initialized in the first update cycle, so make sure that the component's value is set before then to ensure defaultValue is properly initialized.
   */
  defaultValue?: T;

  /**
   * Sets the component's form validity state.
   *
   * This is needed specifically for radio-type elements whose validity state is synced with other elements in the same group.
   */
  setValidity?: (validity: ValidityStateFlags, validationMessage: string) => void;

  /** The validation icon to display. */
  validationIcon?: IconName | boolean;

  /** The validation message to display. */
  validationMessage?: string;

  /** The validity state of the form component. */
  validity?: MutableValidityState;
}

/**
 * Defines interface for checkable form-associated components.
 *
 * Along with the interface, use the matching form utils to help set up the component behavior.
 */
export interface CheckableFormComponent<T = any> extends FormComponent<T> {
  /** For boolean-valued components, this property defines whether the associated value is submitted to the form or not. */
  checked: boolean;

  /**
   * The initial checked value for this form component.
   *
   * When the form is reset, the checked property will be set to this value.
   *
   * Note: this property will be initialized in the first update cycle, so make sure that the component's value is set before then to ensure defaultValue is properly initialized.
   */
  defaultChecked: boolean;
}

/**
 * exported for test purposes only
 */
export interface ValidationProps {
  status: Status;
  message: string;
  icon: IconName | boolean;
}

interface ValidationComponent {
  status?: Status;
  validationIcon?: IconName | boolean;
  validationMessage?: string;
}

function isFormComponentEl(el: HTMLElement): el is FormComponent["el"] {
  return "form" in el && "name" in el && isCalciteFocusable(el);
}

export function displayValidationMessage(
  component: ValidationComponent,
  { status, message, icon }: ValidationProps,
): void {
  if ("status" in component) {
    component.status = status;
  }

  if ("validationIcon" in component && typeof component.validationIcon !== "string") {
    component.validationIcon = icon;
  }

  if ("validationMessage" in component && !component.validationMessage) {
    component.validationMessage = message;
  }
}

export function clearValidationMessage(component: ValidationComponent, validationMessage?: string): void {
  if ("status" in component) {
    component.status = "idle";
  }

  // only clear icon if not set by user
  if ("validationIcon" in component && (!component.validationIcon || component.validationIcon === true)) {
    component.validationIcon = false;
  }

  if ("validationMessage" in component && component.validationMessage === validationMessage) {
    component.validationMessage = "";
  }
}

function syncInternalInput(component: FormComponent, input: HTMLInputElement): void {
  const { disabled, name, required } = component;

  input.disabled = disabled;
  input.name = name || "";
  input.required = !!required;

  if (isCheckable(component)) {
    input.checked = component.checked;
  } else if (isInputComponent(component, input)) {
    syncInputDelegate(input.type, component, input);
  }
}

function isCheckable(component: FormComponent): component is CheckableFormComponent {
  return "checked" in component;
}

function isInputComponent(
  component: FormComponent,
  input: HTMLInputElement,
): component is FormComponent & InputComponent {
  return component && isSupportedType(input.type);
}

export function focusFirstInvalidFormElement(form: HTMLFormElement): void {
  const formElements = Array.from(form.elements);

  requestAnimationFrame(() => {
    const invalidEls = formElements.filter(
      (el): el is FormComponent["el"] => el.matches("[status=invalid]") && isFormComponentEl(el as HTMLElement),
    );

    // focus the first invalid element that has a validation message
    for (const el of invalidEls) {
      if (el.validationMessage) {
        el.setFocus();
        break;
      }
    }
  });
}

interface UseForm {
  /**
   * When true, this component is associated with a form and will have its value submitted when the form is submitted.
   */
  active: boolean;

  /**
   * Helper for overriding the initial default value if not finalized by the first `willUpdate` pass.
   */
  overrideDefaultValue: (value: any) => void;

  /**
   * For components that support multiple input types (e.g. "text", "email", etc.), this method allows changing the input type.
   */
  overrideInputType: (type: HTMLInputElement["type"]) => void;

  /**
   * Calls `requestSubmit()` on the associated form, if there is one.
   */
  requestSubmit: () => void;

  /**
   * Sets the custom validity of the component.
   */
  setCustomValidity: (message: string) => void;

  /**
   * Replaces the component-owned validation failures without clearing delegate or custom errors.
   *
   * A nonempty message is required when any flag is true. Pass empty flags to clear only the
   * component-owned failures. Components must refresh these failures when their editing state resets.
   */
  setValidity: (validity: ValidityStateFlags, validationMessage?: string) => void;
}

export interface UseFormOptions {
  /**
   * A function that returns the value to be submitted for this component. If not provided, the controller will attempt to determine the value based on the component's `value` property and, if applicable, `checked` property.
   *
   * Note: this is mostly intended for components that need to map their value differently (e.g., file type input passing its `files` property instead of `value`)
   */
  getValue?: () => any;

  /**
   * When set, the component will validate as if it were the specified input type (e.g. "email").
   */
  inputType?: HTMLInputElement["type"];
}

/**
 * A controller for managing form-associated components.
 */
export const useForm = <T extends FormComponent>(
  options: UseFormOptions,
): ReturnType<typeof makeGenericController<UseForm, T>> => {
  return makeGenericController<UseForm, T>((component, controller) => {
    let customValidityMessage = "";
    let componentValidity: ReturnType<typeof validate> | undefined;
    let inputDelegate: HTMLInputElement | undefined;
    let lastAssociatedForm: HTMLFormElement | null = null;
    let effectiveInputType = options.inputType;

    if (effectiveInputType) {
      // intentionally not appended to the DOM, we just need it for validation
      inputDelegate = document.createElement("input");
    }

    function invalidFormHandler(event: Event): void {
      if (event.defaultPrevented) {
        return;
      }

      // prevent the browser from showing the native validation popover
      event.preventDefault();

      const form = event.currentTarget as HTMLFormElement;
      focusFirstInvalidFormElement(form);
    }

    function onFormReset(): void {
      if ("status" in component) {
        component.status = "idle";
      }

      if ("validationIcon" in component) {
        component.validationIcon = false;
      }

      if ("validationMessage" in component) {
        component.validationMessage = "";
      }

      if (isCheckable(component)) {
        component.checked = component.defaultChecked;
      }

      component.value = component.defaultValue;
    }

    component.listen("luminaFormResetCallback", () => {
      onFormReset();
    });

    component.listen("luminaFormAssociatedCallback", ({ detail: [form] }) => {
      if (form) {
        form.addEventListener("invalid", invalidFormHandler, { capture: true });
      } else {
        lastAssociatedForm?.removeEventListener("invalid", invalidFormHandler, { capture: true });
      }

      lastAssociatedForm = form;
    });

    function handleInvalidInput(): void {
      const validationMessage = componentValidity
        ? component.elementInternals.validationMessage
        : customValidityMessage || inputDelegate?.validationMessage || "";

      displayValidationMessage(component, {
        message: validationMessage,
        icon: true,
        status: "invalid",
      });

      component.el.dispatchEvent(
        // allows users to set custom validation messages
        new CustomEvent("calciteInvalid", { bubbles: true, composed: true }),
      );

      const clearValidationEvent = getClearValidationEventName(component.el.tagName.toLowerCase());

      component.listen(
        clearValidationEvent,
        () => {
          clearValidationMessage(component, validationMessage);

          if (inputDelegate?.type === "radio") {
            const item = component.elementInternals.form?.elements.namedItem(component.name!);

            if (item) {
              const elements = "length" in item ? Array.from(item) : [item];
              const group = elements.filter(
                (element): element is CheckableFormComponent["el"] =>
                  (element as HTMLElement).tagName === component.el.tagName,
              );
              const others = group.filter((radioTypeElement) => radioTypeElement !== component.el);
              if (others?.length > 0) {
                others.forEach((other) => {
                  clearValidationMessage(other);
                });
              }
            }
          }
        },
        { once: true },
      );
    }

    controller.onConnected(() => {
      component.el.addEventListener("invalid", handleInvalidInput);
    });

    controller.onDisconnected(() => {
      component.el.removeEventListener("invalid", handleInvalidInput);
    });

    controller.onUpdate((changes: PropertyValues<typeof component>) => {
      if (!component.hasUpdated) {
        component.defaultValue = component.value;

        if (isCheckable(component)) {
          component.defaultChecked = component.checked;
        }
      }

      if (changes.has("name") || changes.has("value") || (isCheckable(component) && changes.has("checked"))) {
        component.elementInternals.setFormValue(getFormValue());
      }

      if (component.hasUpdated) {
        updateValidity();
      }
    });

    controller.onLoaded(() => updateValidity());

    function updateValidity(): void {
      const { disabled, elementInternals } = component;

      let validity: ValidityStateFlags = {};
      let validationMessage = "";

      if (!disabled) {
        if (inputDelegate) {
          inputDelegate.type = effectiveInputType!;
          syncInternalInput(component, inputDelegate);
          ({ validity, validationMessage } = validate({ component, input: inputDelegate, value: getComponentValue() }));
        }

        if (componentValidity) {
          validity = { ...validity, ...componentValidity.validity };
          validationMessage = componentValidity.validationMessage;
        }

        if (customValidityMessage) {
          validity = { ...validity, customError: true };
          validationMessage = customValidityMessage;
        }
      }

      elementInternals.setValidity(validity, validationMessage);

      if ("validity" in component) {
        bypassReadOnly(() => {
          component.validity = elementInternals.validity;
        });
      }
    }

    function getComponentValue(): any {
      if (options.getValue) {
        return options.getValue();
      }

      return component.value;
    }

    function getFormValue(): any {
      const value = getComponentValue();

      if (Array.isArray(value) || value instanceof FileList) {
        const formData = new FormData();
        for (const item of value) {
          formData.append(component.name!, item);
        }
        return formData;
      }

      if (isCheckable(component)) {
        if (component.checked) {
          // matches https://html.spec.whatwg.org/multipage/input.html#dom-input-value-default-on
          return value || "on";
        }

        return null;
      }

      return value;
    }

    let defaultValueOverridden = false;

    return {
      get active() {
        return !!component.elementInternals.form;
      },
      overrideDefaultValue: (value) => {
        if (import.meta.env.DEV) {
          if (defaultValueOverridden) {
            logger.warn("Default value override has already been set.");
            return;
          }

          if (!component.hasUpdated) {
            logger.warn("Overriding before first update is not necessary.");
            return;
          }
        }

        component.defaultValue = value;
        defaultValueOverridden = true;
      },
      overrideInputType: (type) => {
        if (import.meta.env.DEV && !inputDelegate) {
          throw new Error("Cannot override input type because no input delegate is configured.");
        }

        effectiveInputType = type;
        updateValidity();
      },
      requestSubmit: () => {
        component.elementInternals.form?.requestSubmit();
      },
      setCustomValidity: (message) => {
        customValidityMessage = message;
        updateValidity();
      },
      setValidity: (validity, validationMessage = "") => {
        const failures = Object.fromEntries(Object.entries(validity).filter(([, value]) => value));

        if (Object.keys(failures).length > 0) {
          if (!validationMessage) {
            throw new TypeError("Component validation failures require a nonempty message.");
          }

          componentValidity = { validity: failures, validationMessage };
        } else {
          componentValidity = undefined;
        }

        updateValidity();
      },
    };
  });
};
