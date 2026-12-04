import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { h, JsxNode, LitElement, method, property } from "@arcgis/lumina";
import { useForm, type ValidationProps } from "./useForm";
import { html, PropertyValues } from "lit";
import { createRef } from "lit/directives/ref.js";
import { createValidity, validValidity } from "../tests/utils/validity";
import { page, userEvent } from "vitest/browser";

describe(useForm, () => {
  class TestComponent extends LitElement {
    static formAssociated = true;

    @property({ type: Boolean })
    disabled = false;

    @property()
    value = "";

    @property()
    name?: string;

    @property()
    form?: string;

    @property({ type: Boolean })
    required: boolean = false;

    @property()
    validity!: ValidityState;

    @property()
    validationMessage = "";

    @property()
    validationIcon: ValidationProps["icon"] = false;

    @property()
    status: ValidationProps["status"] = "idle";

    @property({ type: Number })
    min = 0;

    @property({ type: Number })
    max = 10;

    @property({ type: Number })
    step = 2;

    defaultValue?: TestComponent["value"];

    @method()
    async setFocus(): Promise<void> {}

    formSupport = useForm<this>({ inputType: "text" })(this);
  }

  let form: HTMLFormElement;

  beforeEach(() => {
    form = document.createElement("form");
    document.body.append(form);
  });

  afterEach(() => {
    form.remove();
  });

  describe("reset behavior", () => {
    it("restores value to defaultValue on form reset", async () => {
      const { el, reRender } = await mount(TestComponent, {
        parent: form,
      });

      el.value = "foo";
      await reRender();

      form.reset();
      await reRender();

      await expect.element(el).toHaveProperty("value", "");
    });
  });

  describe("disabled", () => {
    it("doesn't validate disabled components", async () => {
      const { el } = await mount(html`<test-component disabled required></test-component>`, {
        dynamicComponents: [TestComponent],
        parent: form,
      });

      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));
    });
  });

  describe("component validity", () => {
    it.each([
      ["-2", "rangeUnderflow"],
      ["12", "rangeOverflow"],
      ["3", "stepMismatch"],
    ] as const)(
      "preserves the native constraint for %s when component errors clear",
      async (value, flag) => {
        const { component, el } = await mount(TestComponent, { parent: form });
        component.value = value;
        component.formSupport.overrideInputType("number");
        component.formSupport.setValidity({ badInput: true }, "Enter a number.");
        await expect.element(el).toHaveProperty(
          "validity",
          expect.objectContaining({
            ...validValidity,
            badInput: true,
            [flag]: true,
            valid: false,
          }),
        );

        component.formSupport.setValidity({ badInput: false });
        await expect
          .element(el)
          .toHaveProperty(
            "validity",
            expect.objectContaining({ ...validValidity, [flag]: true, valid: false }),
          );
      },
    );

    it("preserves native constraints when setting and clearing component errors", async () => {
      const { component, el } = await mount(TestComponent, { parent: form });
      component.required = true;
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");

      await expect.element(el).toHaveProperty(
        "validity",
        expect.objectContaining({
          ...validValidity,
          badInput: true,
          valid: false,
          valueMissing: true,
        }),
      );

      component.name = "updated";
      await expect.element(el).toHaveProperty(
        "validity",
        expect.objectContaining({
          ...validValidity,
          badInput: true,
          valid: false,
          valueMissing: true,
        }),
      );

      component.formSupport.setValidity({ badInput: false });
      await expect
        .element(el)
        .toHaveProperty(
          "validity",
          expect.objectContaining({ ...validValidity, valid: false, valueMissing: true }),
        );

      component.value = "2";
      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));
    });

    it("keeps component and custom errors independent and prioritizes the custom message", async () => {
      const { component, el } = await mount(TestComponent, { parent: form });
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");
      component.formSupport.setCustomValidity("Application error.");

      await expect.element(el).toHaveProperty(
        "validity",
        expect.objectContaining({
          ...validValidity,
          badInput: true,
          customError: true,
          valid: false,
        }),
      );
      await expect
        .element(el)
        .toHaveProperty("elementInternals.validationMessage", "Application error.");

      component.formSupport.setCustomValidity("");
      await expect
        .element(el)
        .toHaveProperty(
          "validity",
          expect.objectContaining({ ...validValidity, badInput: true, valid: false }),
        );
      await expect
        .element(el)
        .toHaveProperty("elementInternals.validationMessage", "Enter a number.");

      component.formSupport.setCustomValidity("Application error.");
      component.formSupport.setValidity({});
      await expect
        .element(el)
        .toHaveProperty(
          "validity",
          expect.objectContaining({ ...validValidity, customError: true, valid: false }),
        );
      await expect
        .element(el)
        .toHaveProperty("elementInternals.validationMessage", "Application error.");

      component.formSupport.setCustomValidity("");
      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));
    });

    it("displays the component message on validation without replacing caller-owned presentation", async () => {
      const { component, el } = await mount(TestComponent, { parent: form });
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");
      await expect.element(el).toHaveProperty("status", "idle");
      await expect.element(el).toHaveProperty("validationIcon", false);
      expect(form.checkValidity()).toBe(false);
      await expect.element(el).toHaveProperty("validationMessage", "Enter a number.");
      await expect.element(el).toHaveProperty("status", "invalid");
      await expect.element(el).toHaveProperty("validationIcon", true);

      component.validationMessage = "Caller message.";
      component.validationIcon = "exclamation-mark-triangle";
      component.formSupport.setValidity({ badInput: true }, "Updated number message.");
      expect(form.checkValidity()).toBe(false);
      await expect.element(el).toHaveProperty("validationMessage", "Caller message.");
      await expect.element(el).toHaveProperty("validationIcon", "exclamation-mark-triangle");
    });

    it("retains owned errors while disabled and across reconnects", async () => {
      const { component, el } = await mount(TestComponent, { parent: form });
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");
      component.formSupport.setCustomValidity("Application error.");
      component.disabled = true;
      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));

      component.disabled = false;
await expect.element(el).toHaveProperty(
        "validity",
        expect.objectContaining({
          ...validValidity,
          badInput: true,
          customError: true,
          valid: false,
        }),
      );
      await expect
        .element(el)
        .toHaveProperty("elementInternals.validationMessage", "Application error.");

      el.remove();
      form.append(el);
      await expect.element(el).toHaveProperty(
        "validity",
        expect.objectContaining({
          ...validValidity,
          badInput: true,
          customError: true,
          valid: false,
        }),
      );
      await expect
        .element(el)
        .toHaveProperty("elementInternals.validationMessage", "Application error.");
    });

    it("requires a message for failures without replacing the previous component state", async () => {
      const { component, el } = await mount(TestComponent, { parent: form });
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");
      expect(() => component.formSupport.setValidity({ badInput: true })).toThrow(TypeError);
      await expect
        .element(el)
        .toHaveProperty("elementInternals.validationMessage", "Enter a number.");

      component.formSupport.setValidity({});
      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));
    });

    it("allows component reset handling to clear only its own errors when the value is unchanged", async () => {
      const { component, el } = await mount(TestComponent, { parent: form });
      component.listen("luminaFormResetCallback", () => component.formSupport.setValidity({}));
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");
      component.formSupport.setCustomValidity("Application error.");

      form.reset();
      await expect.element(el).toHaveProperty("value", "");
      await expect
        .element(el)
        .toHaveProperty(
          "validity",
          expect.objectContaining({ ...validValidity, customError: true, valid: false }),
        );
    });

    it("supports validation without an input delegate", async () => {
      class ComponentWithoutDelegate extends LitElement {
        static formAssociated = true;

        @property({ type: Boolean })
        disabled = false;

        @property()
        value = "";

        @property()
        validity!: ValidityState;

        formSupport = useForm<this>({})(this);

        @method()
        async setFocus(): Promise<void> {}
      }

      const { component, el } = await mount(ComponentWithoutDelegate, { parent: form });
      component.formSupport.setValidity({ badInput: true }, "Enter a number.");
      await expect
        .element(el)
        .toHaveProperty(
          "validity",
          expect.toEqualValidity(createValidity({ badInput: true, valid: false })),
        );
      expect(form.checkValidity()).toBe(false);

      component.formSupport.setValidity({});
      await expect.element(el).toHaveProperty("validity", expect.toEqualValidity(createValidity()));
      expect(form.checkValidity()).toBe(true);
    });
  });

  it("allows mapping value when the component's value is different than the form submit value", async () => {
    class MappedValueFormComponent extends LitElement {
      static formAssociated = true;

      @property({ type: Boolean })
      disabled = false;

      @property()
      value = "";

      @property()
      name?: string;

      @property()
      form?: string;

      @property({ type: Boolean })
      required: boolean = false;

      @property()
      validity!: ValidityState;

      defaultValue?: TestComponent["value"];

      @method()
      async setFocus(): Promise<void> {}

      formSupport = useForm<this>({
        inputType: "text",
        getValue: () => `mapped-${this.value}`,
      })(this);
    }

    await mount(
      html`<mapped-value-form-component
        name="mapped-value"
        value="test"
      ></mapped-value-form-component>`,
      {
        dynamicComponents: [MappedValueFormComponent],
        parent: form,
      },
    );

    const formData = new FormData(form);
    expect(formData.get("mapped-value")).toBe("mapped-test");
  });

  describe("input types", () => {
    class FileTypeFormComponent extends LitElement {
      static formAssociated = true;

      inputRef = createRef<HTMLInputElement>();

      @property({ type: Boolean })
      disabled = false;

      @property()
      value = "";

      @property()
      name?: string;

      @property()
      form?: string;

      @property({ type: Boolean })
      required: boolean = false;

      @property()
      type!: HTMLInputElement["type"];

      @property()
      validity!: ValidityState;

      defaultValue?: TestComponent["value"];

      formSupport = useForm<this>({
        inputType: "text",
        getValue: () =>
          this.type === "file" ? this.inputRef.value?.files || this.value : this.value,
      })(this);

      @method()
      async setFocus(): Promise<void> {}

      private handleChange(event: Event): void {
        this.value = (event.target as HTMLInputElement).value;
      }

      protected willUpdate(changes: PropertyValues) {
        if (changes.has("type")) {
          this.formSupport.overrideInputType(this.type);
        }
      }

      protected render(): JsxNode {
        return (
          <input
            data-testid="internal-input"
            onChange={this.handleChange}
            ref={this.inputRef}
            type={this.type}
          />
        );
      }
    }

    it("supports file type", async () => {
      const { el, reRender } = await mount(
        html`<file-type-form-component name="file-type" type="file"></file-type-form-component>`,
        {
          dynamicComponents: [FileTypeFormComponent],
          parent: form,
        },
      );

      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));

      el.required = true;
      await reRender();

      await expect
        .element(el)
        .toHaveProperty(
          "validity",
          expect.objectContaining({ ...validValidity, valid: false, valueMissing: true }),
        );

      const input = page.getByTestId("internal-input");
      const file = new File(["file"], "fake-file.png", { type: "image/png" });
      await userEvent.upload(input, file);
      await reRender();

      await expect.element(el).toHaveProperty("validity", expect.objectContaining(validValidity));

      const formData = new FormData(form);

      const submittedFile = formData.get("file-type");

      expect(submittedFile).toBeInstanceOf(File);
      expect((submittedFile as File).name).toBe(file.name);
    });
  });
});
