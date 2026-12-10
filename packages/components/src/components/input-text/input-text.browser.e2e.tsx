import { describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import { Fragment, h } from "@arcgis/lumina";
import { createControlledPromise } from "../../tests/utils/promises";
import { afterNextFrame } from "../../tests/utils/timing";
import {
  defaults,
  disabled,
  focusable,
  formAssociated,
  globalProps,
  hidden,
  internalLabel,
  labelable,
  reflects,
  renders,
  scalePropagates,
  t9n,
  themed,
} from "../../tests/common";
import { CSS as ClearButtonCSS } from "../functional/ClearButton";
import { CSS as InlineEditControlsCSS } from "../functional/InlineEditControls";
import { CSS as ActionCSS } from "../action/resources";
import { defaultValidity } from "../../tests/common/defaults";
import { InputText } from "./input-text";
import { CSS } from "./resources";

it("emits events when value is modified", async () => {
  const inputSpy = vi.fn();
  const changeSpy = vi.fn();
  const { el } = await mount<InputText>(
    <>
      <calcite-input-text oncalciteInputTextChange={changeSpy} oncalciteInputTextInput={inputSpy} />
      <button type="button">Next field</button>
    </>,
  );
  const input = page.getByRole("textbox");
  const nextField = page.getByRole("button", { name: "Next field" });

  await userEvent.tab();
  await expect.element(input).toHaveFocus();

  const inputFirstPart = "12345";
  await userEvent.keyboard(inputFirstPart);

  await expect.element(el).toHaveProperty("value", inputFirstPart);
  expect(inputSpy).toHaveBeenCalledTimes(5);
  expect(changeSpy).not.toHaveBeenCalled();

  await userEvent.keyboard("{Enter}");

  expect(inputSpy).toHaveBeenCalledTimes(5);
  expect(changeSpy).toHaveBeenCalledTimes(1);

  await userEvent.keyboard("{Enter}");

  expect(inputSpy).toHaveBeenCalledTimes(5);
  expect(changeSpy).toHaveBeenCalledTimes(1);

  const inputSecondPart = "67890";
  await userEvent.keyboard(inputSecondPart);

  await expect.element(el).toHaveProperty("value", `${inputFirstPart}${inputSecondPart}`);
  expect(inputSpy).toHaveBeenCalledTimes(10);
  expect(changeSpy).toHaveBeenCalledTimes(1);

  await userEvent.tab();
  await expect.element(nextField).toHaveFocus();

  expect(inputSpy).toHaveBeenCalledTimes(10);
  expect(changeSpy).toHaveBeenCalledTimes(2);
  await expect.element(el).toHaveProperty("value", `${inputFirstPart}${inputSecondPart}`);

  await userEvent.tab({ shift: true });
  await expect.element(input).toHaveFocus();
  await userEvent.tab();
  await expect.element(nextField).toHaveFocus();

  expect(inputSpy).toHaveBeenCalledTimes(10);
  expect(changeSpy).toHaveBeenCalledTimes(2);
  await expect.element(el).toHaveProperty("value", `${inputFirstPart}${inputSecondPart}`);

  const programmaticSetValue = "1337";
  el.value = programmaticSetValue;

  await expect.element(el).toHaveProperty("value", programmaticSetValue);
  await expect.element(input).toHaveValue(programmaticSetValue);
  expect(inputSpy).toHaveBeenCalledTimes(10);
  expect(changeSpy).toHaveBeenCalledTimes(2);

  await userEvent.tab({ shift: true });
  await expect.element(input).toHaveFocus();
  await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}{Backspace}");
  await userEvent.tab();
  await expect.element(nextField).toHaveFocus();

  await expect.element(el).toHaveProperty("value", "");
  expect(inputSpy).toHaveBeenCalledTimes(11);
  expect(changeSpy).toHaveBeenCalledTimes(3);
});

describe("global props", () => {
  globalProps(
    () => mount<InputText>(<calcite-input-text />),
    () => page.getByRole("textbox"),
    {
      autofocus: true,
      enterKeyHint: "go",
      inputMode: "email",
      spellcheck: false,
    },
  );
});

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-input-text", mountOptions));
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-input-text"),
    [
      {
        propertyName: "status",
        defaultValue: "idle",
      },
      {
        propertyName: "alignment",
        defaultValue: "start",
      },
      {
        propertyName: "inlineEdit",
        defaultValue: false,
      },
      {
        propertyName: "inlineEditing",
        defaultValue: false,
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "value",
        defaultValue: "",
      },
      {
        propertyName: "validationIcon",
        defaultValue: undefined,
      },
      {
        propertyName: "validationMessage",
        defaultValue: undefined,
      },
      {
        propertyName: "validity",
        defaultValue: defaultValidity,
      },
    ],
  );
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) => mount(<calcite-input-text clearable value="value" />, mountOptions),
    {
      targetSelector: "calcite-action",
    },
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-input-text"),
    [
      {
        propertyName: "status",
        value: "valid",
      },
      {
        propertyName: "alignment",
        value: "center",
      },
      {
        propertyName: "inlineEdit",
        value: true,
      },
      {
        propertyName: "inlineEditing",
        value: true,
      },
      {
        propertyName: "scale",
        value: "s",
      },
      {
        propertyName: "validationIcon",
        value: true,
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-input-text"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-input-text`));
});

describe("renders", () => {
  renders(() => mount("calcite-input-text"), { display: "block" });
});

describe("is focusable", () => {
  focusable(() => mount(`calcite-input-text`), {
    shadowFocusTargetSelector: "input",
  });
});

describe("inline edit", () => {
  it("preserves the caret position when editing is enabled by clicking the input", async () => {
    await mount<InputText>(<calcite-input-text inline-edit value="abc" />);
    const input = page.getBySelector("calcite-input-text input");

    await userEvent.click(input, {
      position: { x: 10, y: input.element().clientHeight / 2 },
    });
    await afterNextFrame();

    await expect.element(input).toHaveFocus();
    await userEvent.keyboard("d");

    await expect.element(input).toHaveValue("adbc");
  });

  it("places the caret at the end when editing is enabled with the edit button", async () => {
    await mount<InputText>(<calcite-input-text inline-edit value="Starting value" />);
    const input = page.getBySelector("calcite-input-text input");

    await userEvent.click(
      page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.enableEditing}`),
    );

    await expect.element(input).toHaveFocus();
    await userEvent.keyboard(" changed");

    await expect.element(input).toHaveValue("Starting value changed");
  });

  it("restores the starting value when externally controlled inline editing is cancelled", async () => {
    const { el } = await mount<InputText>(
      <calcite-input-text inline-edit inline-editing value="Starting value" />,
    );
    const input = page.getBySelector("calcite-input-text input");

    await userEvent.click(input);
    await userEvent.keyboard(" changed");
    await userEvent.click(
      page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.cancelEditing}`),
    );

    await expect.element(el).toHaveProperty("value", "Starting value");
    await expect.element(input).toHaveValue("Starting value");
  });

  it("clears value on the first clear button click without controls", async () => {
    const { el } = await mount<InputText>(
      <calcite-input-text clearable inline-edit="controls-disabled" value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.click(page.getBySelector(`.${ClearButtonCSS.container} calcite-action`));

    await expect.element(input).toHaveValue("");
    await expect.element(el).toHaveValue("John Doe");
  });

  it("clears value on first Escape when clearable is set", async () => {
    const { el } = await mount<InputText>(
      <calcite-input-text clearable inline-edit value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);

    await expect.element(el).toHaveAttribute("inline-editing");

    await userEvent.keyboard("{Escape}");

    await expect.element(input).toHaveValue("");
    await expect.element(el).toHaveValue("John Doe");
    await expect.element(el).toHaveProperty("inlineEditing", true);
  });

  it("cancels editing on first Escape when clearable is not set", async () => {
    const { el } = await mount<InputText>(<calcite-input-text inline-edit value="John Doe" />);
    const input = page.getByRole("textbox");

    await userEvent.click(input);

    await expect.element(el).toHaveAttribute("inline-editing");

    await userEvent.keyboard("X");

    await expect.element(input).toHaveValue("John DoeX");
    await expect.element(el).toHaveValue("John Doe");

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveValue("John Doe");
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("emits a change only when inline editing is saved", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text
        clearable
        inline-edit
        oncalciteInputTextChange={changeSpy}
        value="John Doe"
      />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.keyboard("X");

    await expect.element(el).toHaveProperty("value", "John Doe");
    expect(changeSpy).not.toHaveBeenCalled();

    await userEvent.click(
      page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.confirmChanges}`),
    );

    await expect.element(el).toHaveProperty("value", "John DoeX");
    expect(changeSpy).toHaveBeenCalledTimes(1);
  });

  it("commits inline editing on Enter when controls are present", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text inline-edit oncalciteInputTextChange={changeSpy} value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveProperty("value", "John DoeX");
    expect(changeSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(input).not.toHaveFocus();
    await expect
      .element(page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("commits inline editing on Enter when controls are not present", async () => {
    const confirmSpy = vi.fn();
    const changeSpy = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text
        inline-edit="controls-disabled"
        oncalciteInputTextChange={changeSpy}
        oncalciteInputTextInlineEditingConfirm={confirmSpy}
        value="John Doe"
      />,
    );
    const input = page.getByRole("textbox");

    el.inlineEditingBeforeConfirm = vi.fn().mockResolvedValue(undefined);

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveProperty("value", "John DoeX");
    expect(changeSpy).toHaveBeenCalledTimes(1);
    expect(confirmSpy).not.toHaveBeenCalled();
    expect(el.inlineEditingBeforeConfirm).not.toHaveBeenCalled();
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(input).not.toHaveFocus();
  });

  it("does not emit a change when inline editing is cancelled", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text inline-edit oncalciteInputTextChange={changeSpy} value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "John Doe");
    expect(changeSpy).not.toHaveBeenCalled();
  });

  it("does not emit input while built-in inline editing is active", async () => {
    const inputSpy = vi.fn();
    await mount<InputText>(
      <calcite-input-text inline-edit oncalciteInputTextInput={inputSpy} value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.keyboard("X");

    expect(inputSpy).not.toHaveBeenCalled();
  });

  it("emits enable editing change when built-in inline edit is activated", async () => {
    const enableEditingSpy = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text
        inline-edit
        oncalciteInputTextInlineEditingChange={enableEditingSpy}
        value="John Doe"
      />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);

    expect(enableEditingSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", true);
  });

  it("emits confirm when save is clicked without inlineEditingBeforeConfirm", async () => {
    const confirmSpy = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text
        inline-edit
        oncalciteInputTextInlineEditingConfirm={confirmSpy}
        value="John Doe"
      />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await expect.element(el).toHaveProperty("value", "John Doe");
    await userEvent.click(
      page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.confirmChanges}`),
    );

    expect(confirmSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("value", "John DoeX");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect
      .element(page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("focuses enable editing action after cancel is clicked", async () => {
    const { el } = await mount<InputText>(<calcite-input-text inline-edit value="John Doe" />);
    const input = page.getByRole("textbox");
    const cancelButton = page.getBySelector(
      `calcite-input-text .${InlineEditControlsCSS.cancelEditing}`,
    );

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.click(cancelButton);

    await expect.element(el).toHaveProperty("value", "John Doe");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect
      .element(page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("disables editing when inlineEditingBeforeConfirm resolves successfully", async () => {
    const confirm = vi.fn().mockResolvedValue(undefined);

    const { el } = await mount<InputText>(
      <calcite-input-text inline-edit inlineEditingBeforeConfirm={confirm} value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.click(
      page.getBySelector(`calcite-input-text .${InlineEditControlsCSS.confirmChanges}`),
    );

    expect(el.inlineEditingBeforeConfirm).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("disables inline editing controls while inlineEditingBeforeConfirm is pending", async () => {
    const { el } = await mount<InputText>(<calcite-input-text inline-edit value="John Doe" />);
    const controlledPromise = createControlledPromise<void>();
    el.inlineEditingBeforeConfirm = () => controlledPromise.promise;
    const input = page.getByRole("textbox");
    const confirmButton = page.getBySelector(
      `calcite-input-text .${InlineEditControlsCSS.confirmChanges}`,
    );
    const cancelButton = page.getBySelector(
      `calcite-input-text .${InlineEditControlsCSS.cancelEditing}`,
    );

    await userEvent.click(input);
    await userEvent.click(confirmButton);

    await expect.element(confirmButton).toHaveProperty("disabled", true);
    await expect.element(cancelButton).toHaveProperty("disabled", true);

    controlledPromise.resolve();

    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("saves changes on blur and disables editing when inline edit controls are off", async () => {
    const { el } = await mount<InputText>(
      <calcite-input-text inline-edit="controls-disabled" value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);

    await expect.element(el).toHaveAttribute("inline-editing");

    await userEvent.keyboard("X");
    await userEvent.tab();

    await expect.element(el).toHaveValue("John DoeX");
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });
});

describe("clearable", () => {
  it("renders clear button", async () => {
    await mount<InputText>(<calcite-input-text clearable value="John Doe" />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toHaveAttribute("title", "Clear value");
  });

  it("does not render clear button when clearable is not requested", async () => {
    await mount<InputText>(<calcite-input-text />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);
    await expect.element(clearButton).not.toBeInTheDocument();
  });

  it("does not render clear button when clearable is requested and value is not populated", async () => {
    await mount<InputText>(<calcite-input-text clearable value="" />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);
    await expect.element(clearButton).not.toBeInTheDocument();
  });

  it("clears value on clear button click", async () => {
    const { el } = await mount<InputText>(<calcite-input-text clearable value="John Doe" />);
    const input = page.getByRole("textbox");
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(input);
    await userEvent.click(clearButton);

    await expect.element(el).toHaveValue("");
  });

  it("clears value on escape key press", async () => {
    const { el } = await mount<InputText>(<calcite-input-text clearable value="John Doe" />);
    const input = page.getByRole("textbox");

    await userEvent.click(input);
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveValue("");
  });

  it("receives event when clear button is clicked", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text clearable oncalciteInputTextInput={inputEventHandler} value="John Doe" />,
    );

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(clearButton);

    await expect.element(el).toHaveValue("");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("receives event when input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text clearable oncalciteInputTextInput={inputEventHandler} value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveValue("");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("does not receive event when clearable is not requested and input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputText>(
      <calcite-input-text oncalciteInputTextInput={inputEventHandler} value="John Doe" />,
    );
    const input = page.getByRole("textbox");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveValue("John Doe");
    expect(inputEventHandler).toHaveBeenCalledTimes(0);
  });

  it("disables clear button when input-text is disabled", async () => {
    await mount<InputText>(<calcite-input-text clearable disabled value="John Doe" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toBeDisabled();
  });

  it("disables clear button when input-text is readOnly", async () => {
    await mount<InputText>(<calcite-input-text clearable readOnly value="John Doe" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toBeDisabled();
  });
});

describe("is form-associated", () => {
  formAssociated(() => mount("calcite-input-text"), {
    testValue: "test",
    submitsOnEnter: true,
    validation: true,
    inputType: "text",
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-input-text"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-input-text"));
});

describe("prefix and suffix", () => {
  it("does not apply an inline affix width when used standalone", async () => {
    const { el } = await mount<InputText>(
      <calcite-input-text prefix-text="prefix" suffix-text="suffix" />,
    );
    const prefix = page.getBySelector(`.${CSS.prefix}`);
    const suffix = page.getBySelector(`.${CSS.suffix}`);

    await expect.element(prefix).toBeInTheDocument();
    await expect.element(suffix).toBeInTheDocument();
    await expect.element(prefix).toHaveProperty("style.width", "");
    await expect.element(suffix).toHaveProperty("style.width", "");

    el.prefixText = undefined;
    el.suffixText = undefined;

    await expect.element(prefix).not.toBeInTheDocument();
    await expect.element(suffix).not.toBeInTheDocument();
  });
});

describe("theme", () => {
  describe("default", () => {
    themed(() => mount("calcite-input-text"), {
      "--calcite-input-text-corner-radius": {
        shadowSelector: `input`,
        targetProp: "borderRadius",
      },
    });
  });

  describe("with placeholder", () => {
    themed(() => mount(<calcite-input-text placeholder="placeholder" />), {
      "--calcite-input-text-placeholder-text-color": {
        shadowSelector: `input::placeholder`,
        targetProp: "color",
      },
    });
  });

  describe("with prefix & suffix", () => {
    themed(
      () =>
        mount(
          <calcite-input-text
            icon="layers"
            prefix-text="prefix"
            suffix-text="suffix"
            value="Value"
          />,
        ),
      {
        "--calcite-input-text-icon-color": {
          shadowSelector: `.${CSS.inputIcon}`,
          targetProp: "color",
        },
        "--calcite-input-prefix-size-x": {
          shadowSelector: `.${CSS.prefix}`,
          targetProp: "inlineSize",
        },
        "--calcite-input-suffix-size-x": {
          shadowSelector: `.${CSS.suffix}`,
          targetProp: "inlineSize",
        },
        "--calcite-input-prefix-text-color": {
          shadowSelector: `.${CSS.prefix}`,
          targetProp: "color",
        },
        "--calcite-input-suffix-text-color": {
          shadowSelector: `.${CSS.suffix}`,
          targetProp: "color",
        },
        "--calcite-input-text-background-color": {
          shadowSelector: `input`,
          targetProp: "backgroundColor",
        },
        "--calcite-input-text-border-color": [
          {
            shadowSelector: `input`,
            targetProp: "borderColor",
          },
          {
            shadowSelector: `.${CSS.prefix}`,
            targetProp: "borderColor",
          },
          {
            shadowSelector: `.${CSS.suffix}`,
            targetProp: "borderColor",
          },
        ],
        "--calcite-input-text-corner-radius": [
          {
            shadowSelector: `.${CSS.prefix}`,
            targetProp: "borderStartStartRadius",
          },
          {
            shadowSelector: `.${CSS.prefix}`,
            targetProp: "borderEndStartRadius",
          },
          {
            shadowSelector: `.${CSS.suffix}`,
            targetProp: "borderStartEndRadius",
          },
          {
            shadowSelector: `.${CSS.suffix}`,
            targetProp: "borderEndEndRadius",
          },
          {
            shadowSelector: `input`,
            targetProp: "borderStartStartRadius",
            expectedValue: "0px",
          },
          {
            shadowSelector: `input`,
            targetProp: "borderStartEndRadius",
            expectedValue: "0px",
          },
          {
            shadowSelector: `input`,
            targetProp: "borderEndStartRadius",
            expectedValue: "0px",
          },
          {
            shadowSelector: `input`,
            targetProp: "borderEndEndRadius",
            expectedValue: "0px",
          },
        ],
        "--calcite-input-text-text-color": {
          shadowSelector: `input`,
          targetProp: "color",
        },
        "--calcite-input-text-text-color-focus": {
          shadowSelector: `input`,
          targetProp: "color",
          state: "focus",
        },
      },
    );
  });

  describe("clearable", () => {
    themed(() => mount(<calcite-input-text clearable value="Value" />), {
      "--calcite-input-action-background-color": {
        shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-action-background-color-hover": {
        shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
        state: "hover",
      },
      "--calcite-input-action-background-color-press": {
        shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
        state: { press: `calcite-input-text >>> .${CSS.clearButton} >>> .${ActionCSS.button}` },
      },
      "--calcite-input-action-icon-color": {
        shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
        targetProp: "color",
      },
      "--calcite-input-action-icon-color-hover": {
        shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
        targetProp: "color",
        state: "hover",
      },
      "--calcite-input-action-icon-color-press": {
        shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
        targetProp: "color",
        state: { press: `calcite-input-text >>> .${CSS.clearButton} >>> calcite-icon ` },
      },
      "--calcite-input-text-border-color": {
        shadowSelector: `.${CSS.clearButton}`,
        targetProp: "borderColor",
      },
    });
  });

  describe("readOnly", () => {
    themed(() => mount(<calcite-input-text read-only value="Value" />), {
      "--calcite-input-text-background-color": {
        shadowSelector: `input`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-text-text-color-focus": {
        shadowSelector: `input`,
        targetProp: "color",
        state: "focus",
      },
    });
  });

  describe("loading", () => {
    themed(() => mount(<calcite-input-text loading />), {
      "--calcite-input-loading-background-color": {
        shadowSelector: "calcite-progress",
        targetProp: "--calcite-progress-background-color",
      },
      "--calcite-input-loading-fill-color": {
        shadowSelector: "calcite-progress",
        targetProp: "--calcite-progress-fill-color",
      },
    });
  });

  describe("inline edit", () => {
    describe("without controls", () => {
      themed(() => mount(<calcite-input-text inline-edit="controls-disabled" value="Value" />), {
        "--calcite-input-text-inline-edit-background-color-hover": {
          shadowSelector: `.${CSS.inlineEdit}`,
          targetProp: "backgroundColor",
          state: "hover",
        },
      });
    });

    describe("with controls", () => {
      themed(
        async () => {
          const component = await mount(<calcite-input-text inline-edit value="Value" />);

          const input = page.getByRole("textbox");
          await userEvent.click(input);

          return component;
        },
        {
          "--calcite-input-text-inline-edit-control-background-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color",
          },
          "--calcite-input-text-inline-edit-control-background-color-hover": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color-hover",
            state: "hover",
          },
          "--calcite-input-text-inline-edit-control-background-color-press": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color-press",
            state: { press: `calcite-input-text >>> .${InlineEditControlsCSS.confirmChanges}` },
          },
          "--calcite-input-text-inline-edit-control-corner-radius": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-corner-radius",
          },
          "--calcite-input-text-inline-edit-control-loader-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-loader-color",
          },
          "--calcite-input-text-inline-edit-control-text-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-text-color",
          },
          "--calcite-input-text-inline-edit-control-text-color-press": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-text-color-press",
            state: { press: `calcite-input-text >>> .${InlineEditControlsCSS.confirmChanges}` },
          },
        },
      );
    });
  });
});

it("renders an icon when explicit Calcite UI is requested, and is a type without a default icon", async () => {
  await mount(<calcite-input-text icon="key" />);
  const icon = page.getBySelector(`calcite-input-text .${CSS.inputIcon}`);
  await expect.element(icon).toBeInTheDocument();
});

it("does not render an icon when requested without an explicit Calcite UI, and is a type without a default icon", async () => {
  await mount(<calcite-input-text icon />);
  const icon = page.getBySelector(`calcite-input-text .${CSS.inputIcon}`);
  await expect.element(icon).not.toBeInTheDocument();
});
