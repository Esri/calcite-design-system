import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Fragment, h } from "@arcgis/lumina";
import { createControlledPromise } from "../../tests/utils/promises";
import { afterNextFrame } from "../../tests/utils/timing";
import { supportedLocales } from "@arcgis/toolkit/intl";
import { Locator, page, userEvent } from "vitest/browser";
import { mount } from "@arcgis/lumina-compiler/testing";
import { commands } from "../../tests/utils/commands";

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
import { numberStringFormatter } from "../../utils/locale";
import { CSS as ClearButtonCSS } from "../functional/ClearButton";
import { CSS as InlineEditControlsCSS } from "../functional/InlineEditControls";
import { CSS as ActionCSS } from "../action/resources";
import {
  badInputOptionalValidity,
  badInputRequiredValidity,
  createValidity,
  valueMissingValidity,
  validValidity,
} from "../../tests/utils/validity";
import { CSS, DIRECTION, NUDGE_DELAY_IN_MS } from "./resources";
import type { InputNumber } from "./input-number";

describe("global props", () => {
  globalProps(
    () => mount("calcite-input-number"),
    () => page.getByRole("textbox"),
    {
      autofocus: true,
      enterKeyHint: "done",
      inputMode: "numeric",
    },
    {
      inputMode: "decimal",
    },
  );
});

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-input-number", mountOptions));
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-input-number"),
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
        propertyName: "numberButtonType",
        defaultValue: "vertical",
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
        defaultValue: validValidity,
      },
    ],
  );
});

describe("propagates", () => {
  scalePropagates((mountOptions) => mount(<calcite-input-number />, mountOptions), {
    targetSelector: "calcite-action",
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-input-number"),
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
        propertyName: "numberButtonType",
        value: "horizontal",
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
  hidden(() => mount("calcite-input-number"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-input-number`));
});

describe("renders", () => {
  renders(() => mount("calcite-input-number"), { display: "block" });
});

describe("is focusable", () => {
  focusable(() => mount(`calcite-input-number`), {
    shadowFocusTargetSelector: "input",
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-input-number"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-input-number"));
});

describe("inline edit", () => {
  it("preserves the caret position when editing is enabled by clicking the input", async () => {
    await mount<InputNumber>(<calcite-input-number inline-edit value="123" />);
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input, {
      position: { x: 10, y: input.element().clientHeight / 2 },
    });
    await afterNextFrame();

    await expect.element(input).toHaveFocus();
    await userEvent.keyboard("4");

    await expect.element(input).toHaveValue("1423");
  });

  it("places the caret at the end when editing is enabled with the edit button", async () => {
    await mount<InputNumber>(<calcite-input-number inline-edit value="123" />);
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(
      page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.enableEditing}`),
    );

    await expect.element(input).toHaveFocus();
    await userEvent.keyboard("4");

    await expect.element(input).toHaveValue("1234");
  });

  it("restores the starting value when externally controlled inline editing is cancelled", async () => {
    const { el } = await mount<InputNumber>(
      <calcite-input-number inline-edit inline-editing value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.keyboard("4");
    await userEvent.click(
      page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.cancelEditing}`),
    );

    await expect.element(el).toHaveProperty("value", "123");
    await expect.element(input).toHaveValue("123");
  });

  it.each([true, "controls-disabled"] as const)(
    "allows decimal entry when inlineEdit is %s",
    async (inlineEdit) => {
      const { el } = await mount<InputNumber>(<calcite-input-number inlineEdit={inlineEdit} />);
      const input = page.getBySelector("calcite-input-number input");

      await userEvent.click(input);
      await userEvent.keyboard("1.5");

      await expect.element(input).toHaveValue("1.5");
      await expect.element(el).toHaveProperty("value", "");

      await userEvent.keyboard("{Enter}");

      await expect.element(el).toHaveProperty("value", "1.5");
    },
  );

  it("clears value on the first clear button click without controls", async () => {
    const { el } = await mount<InputNumber>(
      <calcite-input-number clearable inline-edit="controls-disabled" value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.click(page.getBySelector(`.${ClearButtonCSS.container} calcite-action`));

    await expect.element(input).toHaveValue("");
    await expect.element(el).toHaveProperty("value", "123");
  });

  it("clears value on first Escape when clearable is set", async () => {
    const { el } = await mount<InputNumber>(
      <calcite-input-number clearable inline-edit value="123" />,
    );

    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await expect
      .element(page.getBySelector("calcite-input-number"))
      .toHaveAttribute("inline-editing");

    await userEvent.keyboard("{Escape}");

    await expect.element(input).toHaveValue("");
    await expect.element(el).toHaveProperty("value", "123");
    await expect.element(el).toHaveProperty("inlineEditing", true);
  });

  it("cancels editing on first Escape when clearable is not set", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number inline-edit value="123" />);

    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await expect
      .element(page.getBySelector("calcite-input-number"))
      .toHaveAttribute("inline-editing");

    await userEvent.keyboard("4");
    await expect.element(input).toHaveValue("1234");
    await expect.element(el).toHaveProperty("value", "123");

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "123");
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("emits a change only when inline editing is saved", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        clearable
        inline-edit
        oncalciteInputNumberChange={changeSpy}
        value="123"
      />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.keyboard("4");

    await expect.element(el).toHaveProperty("value", "123");
    expect(changeSpy).not.toHaveBeenCalled();

    await userEvent.click(
      page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.confirmChanges}`),
    );

    await expect.element(el).toHaveProperty("value", "1234");
    expect(changeSpy).toHaveBeenCalledTimes(1);
  });

  it("commits inline editing on Enter when controls are present", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number inline-edit oncalciteInputNumberChange={changeSpy} value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.keyboard("4");
    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveProperty("value", "1234");
    expect(changeSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(input).not.toHaveFocus();
    await expect
      .element(page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("commits inline editing on Enter when controls are not present", async () => {
    const confirmSpy = vi.fn();
    const changeSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        inline-edit="controls-disabled"
        oncalciteInputNumberChange={changeSpy}
        oncalciteInputNumberInlineEditingConfirm={confirmSpy}
        value="123"
      />,
    );
    const input = page.getBySelector("calcite-input-number input");

    el.inlineEditingBeforeConfirm = vi.fn().mockResolvedValue(undefined);

    await userEvent.click(input);
    await userEvent.keyboard("4");
    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveProperty("value", "1234");
    expect(changeSpy).toHaveBeenCalledTimes(1);
    expect(confirmSpy).not.toHaveBeenCalled();
    expect(el.inlineEditingBeforeConfirm).not.toHaveBeenCalled();
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(input).not.toHaveFocus();
  });

  it("does not emit a change when inline editing is cancelled", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number inline-edit oncalciteInputNumberChange={changeSpy} value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.keyboard("4");
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "123");
    expect(changeSpy).not.toHaveBeenCalled();
  });

  it("does not emit input while built-in inline editing is active", async () => {
    const inputSpy = vi.fn();
    await mount<InputNumber>(
      <calcite-input-number inline-edit oncalciteInputNumberInput={inputSpy} value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.keyboard("4");

    expect(inputSpy).not.toHaveBeenCalled();
  });

  it("emits enable editing change when built-in inline edit is activated", async () => {
    const enableEditingSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        inline-edit
        oncalciteInputNumberInlineEditingChange={enableEditingSpy}
        value="123"
      />,
    );

    const input = page.getBySelector("calcite-input-number input");
    await userEvent.click(input);

    expect(enableEditingSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", true);
  });

  it("emits confirm when save is clicked without inlineEditingBeforeConfirm", async () => {
    const confirmSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        inline-edit
        oncalciteInputNumberInlineEditingConfirm={confirmSpy}
        value="123"
      />,
    );

    const input = page.getBySelector("calcite-input-number input");
    await userEvent.click(input);
    await userEvent.keyboard("4");
    await expect.element(el).toHaveProperty("value", "123");
    await userEvent.click(
      page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.confirmChanges}`),
    );

    expect(confirmSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("value", "1234");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect
      .element(page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("focuses enable editing action after cancel is clicked", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number inline-edit value="123" />);
    const input = page.getBySelector("calcite-input-number input");
    const cancelButton = page.getBySelector(
      `calcite-input-number .${InlineEditControlsCSS.cancelEditing}`,
    );

    await userEvent.click(input);
    await userEvent.keyboard("4");
    await userEvent.click(cancelButton);

    await expect.element(el).toHaveProperty("value", "123");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect
      .element(page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("disables editing when inlineEditingBeforeConfirm resolves successfully", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number inline-edit value="123" />);
    el.inlineEditingBeforeConfirm = vi.fn().mockResolvedValue(undefined);

    const input = page.getBySelector("calcite-input-number input");
    await userEvent.click(input);
    await userEvent.click(
      page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.confirmChanges}`),
    );

    expect(el.inlineEditingBeforeConfirm).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("disables inline editing controls while inlineEditingBeforeConfirm is pending", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number inline-edit value="123" />);
    const controlledPromise = createControlledPromise<void>();
    el.inlineEditingBeforeConfirm = () => controlledPromise.promise;
    const input = page.getBySelector("calcite-input-number input");
    const confirmButton = page.getBySelector(
      `calcite-input-number .${InlineEditControlsCSS.confirmChanges}`,
    );
    const cancelButton = page.getBySelector(
      `calcite-input-number .${InlineEditControlsCSS.cancelEditing}`,
    );

    await userEvent.click(input);
    await userEvent.click(confirmButton);

    await expect.element(confirmButton).toHaveProperty("disabled", true);
    await expect.element(cancelButton).toHaveProperty("disabled", true);

    controlledPromise.resolve();

    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("saves changes on blur and disables editing when inline edit controls are off", async () => {
    const { el } = await mount<InputNumber>(
      <calcite-input-number inline-edit="controls-disabled" value="123" />,
    );

    const input = page.getBySelector("calcite-input-number input");
    await userEvent.click(input);

    await expect
      .element(page.getBySelector("calcite-input-number"))
      .toHaveAttribute("inline-editing");

    await userEvent.keyboard("4");
    await userEvent.tab();

    await expect.element(el).toHaveProperty("value", "1234");
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("nudges repeatedly from staged value while inline editing", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number inline-edit value="0" />);

    const input = page.getBySelector("calcite-input-number input");
    const upButton = page.getByTestId("number-button-up");
    const downButton = page.getByTestId("number-button-down");

    await userEvent.click(input);
    await expect
      .element(page.getBySelector("calcite-input-number"))
      .toHaveAttribute("inline-editing");

    await userEvent.click(upButton, { clickCount: 3 });
    await expect.element(input).toHaveValue("3");
    await expect.element(el).toHaveProperty("value", "0");

    await userEvent.click(downButton, { clickCount: 2 });
    await expect.element(input).toHaveValue("1");
    await expect.element(el).toHaveProperty("value", "0");

    await userEvent.click(
      page.getBySelector(`calcite-input-number .${InlineEditControlsCSS.confirmChanges}`),
    );

    await expect.element(el).toHaveProperty("value", "1");
  });
});

describe("clearable", () => {
  it("renders clear button", async () => {
    await mount<InputNumber>(<calcite-input-number clearable value="123" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toHaveAttribute("title", "Clear value");
  });

  it("does not render clear button when clearable is not requested", async () => {
    await mount<InputNumber>(<calcite-input-number />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);
    await expect.element(clearButton).not.toBeInTheDocument();
  });

  it("does not render clear button when clearable is requested and value is not populated", async () => {
    await mount<InputNumber>(<calcite-input-number clearable value="" />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);
    await expect.element(clearButton).not.toBeInTheDocument();
  });

  it("clears value on clear button click", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number clearable value="123" />);
    const input = page.getBySelector("calcite-input-number input");
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(input);
    await userEvent.click(clearButton);

    await expect.element(el).toHaveProperty("value", "");
  });

  it("clears value on escape key press", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number clearable value="123" />);
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "");
  });

  it("receives event when clear button is clicked", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number clearable oncalciteInputNumberInput={inputEventHandler} value="123" />,
    );

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(clearButton);

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("receives event when input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number clearable oncalciteInputNumberInput={inputEventHandler} value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("does not receive event when clearable is not requested and input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="123" />,
    );
    const input = page.getBySelector("calcite-input-number input");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "123");
    expect(inputEventHandler).toHaveBeenCalledTimes(0);
  });

  it("emits change event when value set directly and then cleared in 'de' locale", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        clearable
        lang="de"
        oncalciteInputNumberChange={inputEventHandler}
        value="0"
      />,
    );

    el.value = "49.173126";

    await expect.element(el).toHaveProperty("value", "49.173126");

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(clearButton);

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("disables clear button when input is disabled", async () => {
    await mount<InputNumber>(<calcite-input-number clearable disabled value="123" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toBeDisabled();
  });

  it("disables clear button when input is readOnly", async () => {
    await mount<InputNumber>(<calcite-input-number clearable readOnly value="123" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toBeDisabled();
  });
});

describe("is form-associated", () => {
  formAssociated(() => mount("calcite-input-number"), {
    testValue: "5",
    submitsOnEnter: true,
    inputType: "number",
    validation: true,
  });
});

it("renders number buttons in default vertical alignment", async () => {
  await mount("calcite-input-number");

  const numberVerticalWrapper = page.getBySelector(
    `calcite-input-number .${CSS.numberButtonWrapper}`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.down}']`,
  );
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.up}']`,
  );

  await expect.element(numberVerticalWrapper).toBeInTheDocument();
  await expect.element(numberHorizontalItemDown).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).not.toBeInTheDocument();
});

it("renders number buttons in horizontal vertical alignment and number button type is horizontal", async () => {
  await mount<InputNumber>(<calcite-input-number numberButtonType="horizontal" />);
  const numberVerticalWrapper = page.getBySelector(
    `calcite-input-number .${CSS.numberButtonWrapper}`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.down}']`,
  );
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.up}']`,
  );

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemDown).toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).toBeInTheDocument();
});

it("does not render number buttons in default vertical alignment and read-only", async () => {
  await mount<InputNumber>(<calcite-input-number readOnly />);
  const numberVerticalWrapper = page.getBySelector(
    `calcite-input-number .${CSS.numberButtonWrapper}`,
  );

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
});

it("does not render number buttons in horizontal alignment, number button type is horizontal, and read-only", async () => {
  await mount<InputNumber>(<calcite-input-number numberButtonType="horizontal" readOnly />);
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.down}']`,
  );
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.up}']`,
  );

  await expect.element(numberHorizontalItemDown).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).not.toBeInTheDocument();
});

it("renders no buttons and number button type is none", async () => {
  await mount<InputNumber>(<calcite-input-number numberButtonType="none" />);
  const numberVerticalWrapper = page.getBySelector(
    `calcite-input-number .${CSS.numberButtonWrapper}`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.down}']`,
  );
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input-number .${CSS.buttonItemHorizontal}[data-adjustment='${DIRECTION.up}']`,
  );

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemDown).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).not.toBeInTheDocument();
});

describe("increment/decrement functionality", () => {
  let upButton: Locator;
  let downButton: Locator;

  beforeEach(() => {
    upButton = page.getByTestId("number-button-up");
    downButton = page.getByTestId("number-button-down");
  });

  async function pressAndHold(target: Locator, ms: number): Promise<void> {
    const rect = await target.element().getBoundingClientRect();
    await commands.mouseMove(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await commands.mouseDown();
    await new Promise((resolve) => setTimeout(resolve, ms));
    await commands.mouseUp();
  }

  it("correctly increments/decrements numbers greater than MAX_SAFE_INTEGER", async () => {
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        step={10}
        value="100000000000000000000000000000000000000000000000000."
      />,
    );

    await expect
      .element(el)
      .toHaveProperty("value", "100000000000000000000000000000000000000000000000000");

    await userEvent.click(upButton);
    await expect
      .element(el)
      .toHaveProperty("value", "100000000000000000000000000000000000000000000000010");

    el.step = 0.1;
    await userEvent.click(downButton, { clickCount: 10 });

    await expect
      .element(el)
      .toHaveProperty("value", "100000000000000000000000000000000000000000000000009");
  });

  it("correctly increments/decrements exponential notation numbers without losing precision", async () => {
    const { el } = await mount("calcite-input-number");
    el.value = "1.23e-60";

    await expect.element(el).toHaveProperty("value", "1.23e-60");

    await userEvent.click(upButton);
    await expect
      .element(el)
      .toHaveProperty("value", "1.00000000000000000000000000000000000000000000000000000000000123");

    el.step = 0.1;
    await userEvent.click(downButton, { clickCount: 5 });

    await expect
      .element(el)
      .toHaveProperty("value", "0.50000000000000000000000000000000000000000000000000000000000123");
  });

  it("correctly increments and decrements decimal value when step precision matches initial value precision", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number step={0.001} value="3.123" />);

    await expect.element(el).toHaveProperty("value", "3.123");

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "3.122");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "3.123");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "3.124");

    await userEvent.click(upButton, { clickCount: 10 });
    await expect.element(el).toHaveProperty("value", "3.134");
  });

  it("correctly increments and decrements initial decimal value by 1 when step is default", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number value="3.123" />);

    await expect.element(el).toHaveProperty("value", "3.123");

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "2.123");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "3.123");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "4.123");

    await userEvent.click(upButton, { clickCount: 10 });
    await expect.element(el).toHaveProperty("value", "14.123");
  });

  it("correctly increments and decrements value when step is an integer", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number step={10} value="15" />);

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "5");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "15");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "25");
  });

  it("correctly increments and decrements on long hold on mousedown when step is decimal", async () => {
    const inputEventSpy = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number oncalciteInputNumberInput={inputEventSpy} step={0.01} value="0" />,
    );

    await pressAndHold(upButton, NUDGE_DELAY_IN_MS * 4);
    const totalNudgesUp = inputEventSpy.mock.calls.length;
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp * 0.01}`);

    await pressAndHold(downButton, NUDGE_DELAY_IN_MS * 4);
    const totalNudgesDown = inputEventSpy.mock.calls.length - totalNudgesUp;
    const finalNudgedValue = totalNudgesUp - totalNudgesDown;
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue * 0.01}`);
  });

  it("decrements to max when value is higher", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number max={10} value="20" />);

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "10");

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "9");
  });

  it("increments to min when value is lower", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number min={20} value="11" />);

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "20");

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "20");
  });

  it("correctly increments and decrements value by one when step is any", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number step="any" value="5.5" />);

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "4.5");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "5.5");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "6.5");
  });

  it("correctly increments and decrements value by one when step is undefined", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number value="5" />);

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "4");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "5");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "6");
  });

  it("correctly stops decrementing value when min is set", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number min={10} value="11" />);

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "10");

    await userEvent.click(downButton);
    await expect.element(el).toHaveProperty("value", "10");
  });

  it("correctly stops incrementing value when max is set", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number max={10} value="9" />);

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "10");

    await userEvent.click(upButton);
    await expect.element(el).toHaveProperty("value", "10");
  });

  it("should emit event when up or down clicked", async () => {
    const inputEventHandler = vi.fn();
    await mount<InputNumber>(
      <calcite-input-number max={0} oncalciteInputNumberInput={inputEventHandler} value="-2" />,
    );

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.click(upButton);
    expect(inputEventHandler).toHaveBeenCalledTimes(1);

    await userEvent.click(downButton);
    expect(inputEventHandler).toHaveBeenCalledTimes(2);

    await userEvent.click(downButton);
    expect(inputEventHandler).toHaveBeenCalledTimes(3);
  });

  it("should emit an event on an interval when ArrowUp/ArrowDown keys are down and stop on key up", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<InputNumber>(
      <calcite-input-number
        oncalciteInputNumberInput={inputEventHandler}
        onKeyDown={(event: KeyboardEvent) => keydownEvents.push(event)}
        value="0"
      />,
    );

    const keydownEvents: KeyboardEvent[] = [];

    await userEvent.keyboard("{Tab}");

    await userEvent.keyboard("{ArrowUp>}");
    await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));
    await userEvent.keyboard("{/ArrowUp}");

    const totalNudgesUp = inputEventHandler.mock.calls.length;
    expect(totalNudgesUp).toBeGreaterThan(0);
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);

    await userEvent.keyboard("{ArrowDown>}");
    await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));
    await userEvent.keyboard("{/ArrowDown}");

    const totalNudgesDown = inputEventHandler.mock.calls.length - totalNudgesUp;
    const finalNudgedValue = totalNudgesUp - totalNudgesDown;
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue}`);

    expect(keydownEvents.length).toBeGreaterThanOrEqual(2);
    expect(keydownEvents.at(-1)?.defaultPrevented).toBe(true);
  });

  describe("mouse events on arrow buttons", () => {
    it("data-adjustment='up': should emit an event regularly on mousedown", async () => {
      const inputEventHandler = vi.fn();
      const { el } = await mount<InputNumber>(
        <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="0" />,
      );

      expect(inputEventHandler).toHaveBeenCalledTimes(0);

      await pressAndHold(upButton, NUDGE_DELAY_IN_MS * 2);

      const totalNudgesUp = inputEventHandler.mock.calls.length;
      expect(totalNudgesUp).toBeGreaterThan(0);
      await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);
    });

    it("data-adjustment='up': should stop emitting an event on mouseleave", async () => {
      const inputEventHandler = vi.fn();
      const { el } = await mount<InputNumber>(
        <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="0" />,
      );

      const rect = await upButton.element().getBoundingClientRect();
      await commands.mouseMove(rect.x + rect.width / 2, rect.y + rect.height / 2);
      await commands.mouseDown();
      await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));
      await commands.mouseMove(rect.x - 1, rect.y - 1);

      const totalNudgesUp = inputEventHandler.mock.calls.length;
      await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));
      await commands.mouseUp();

      await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);
    });

    it("data-adjustment='down': should emit an event regularly on mousedown", async () => {
      const inputEventHandler = vi.fn();
      const { el } = await mount<InputNumber>(
        <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="0" />,
      );

      expect(inputEventHandler).toHaveBeenCalledTimes(0);

      await pressAndHold(downButton, NUDGE_DELAY_IN_MS * 2);

      const totalNudgesDown = inputEventHandler.mock.calls.length;
      expect(totalNudgesDown).toBeGreaterThan(0);
      await expect.element(el).toHaveProperty("value", `-${totalNudgesDown}`);
    });

    it("data-adjustment='down': should stop emitting an event on mouseleave", async () => {
      const inputEventHandler = vi.fn();
      const { el } = await mount<InputNumber>(
        <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="0" />,
      );

      const rect = await downButton.element().getBoundingClientRect();
      await commands.mouseMove(rect.x + rect.width / 2, rect.y + rect.height / 2);
      await commands.mouseDown();
      await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));
      await commands.mouseMove(rect.x - 1, rect.y - 1);

      const totalNudgesDown = inputEventHandler.mock.calls.length;
      await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));
      await commands.mouseUp();

      await expect.element(el).toHaveProperty("value", `-${totalNudgesDown}`);
    });
  });

  it("when both 'ArrowUp' and 'ArrowDown' are pressed at the same time most recently pressed key takes over", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number value="0" />);

    await userEvent.keyboard("{Tab}");
    await Promise.all([userEvent.keyboard("{ArrowUp}"), userEvent.keyboard("{ArrowDown}")]);
    await new Promise((resolve) => setTimeout(resolve, NUDGE_DELAY_IN_MS * 2));

    await expect.element(el).toHaveProperty("value", "0");
  });

  it("should emit event only twice when toggled fast between up/down arrows", async () => {
    const inputEventHandler = vi.fn();
    await mount<InputNumber>(
      <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="0" />,
    );

    await userEvent.keyboard("{Tab}");
    await Promise.all([
      userEvent.keyboard("{ArrowUp>}{/ArrowUp}"),
      userEvent.keyboard("{ArrowDown>}{/ArrowDown}"),
    ]);

    expect(inputEventHandler).toHaveBeenCalledTimes(2);
  });

  it("up/down arrow keys increments and decrements correctly when the step is a decimal", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number step={0.1} />);

    await userEvent.keyboard("{Tab}{ArrowUp}");
    await expect.element(el).toHaveProperty("value", "0.1");

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(el).toHaveProperty("value", "0.2");

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(el).toHaveProperty("value", "0.1");

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(el).toHaveProperty("value", "0");
  });

  it("up/down arrow keys increments and decrements correctly when the step is an integer and the value is a decimal", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number step={5} value="1.008" />);

    await userEvent.keyboard("{Tab}{ArrowUp}");
    await expect.element(el).toHaveProperty("value", "6.008");

    await userEvent.keyboard("{ArrowUp}");
    await expect.element(el).toHaveProperty("value", "11.008");

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(el).toHaveProperty("value", "6.008");

    await userEvent.keyboard("{ArrowDown}");
    await expect.element(el).toHaveProperty("value", "1.008");
  });
});

describe("nudging", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  function nudgeReadOnlyToggle(el: InputNumber["el"]): Promise<void> {
    return new Promise<void>((resolve) => {
      el.addEventListener(
        "calciteInputNumberInput",
        () => {
          el.readOnly = true;
          window.setTimeout(() => {
            el.readOnly = false;
            resolve();
          }, NUDGE_DELAY_IN_MS * 2);
        },
        { once: true },
      );
    });
  }

  it("stops nudging if readOnly is modified", async () => {
    const { el } = await mount("calcite-input-number");

    const nudgeUpReadOnlyToggle = nudgeReadOnlyToggle(el);
    const nudgeUpButton = page.getByTestId("number-button-up");
    await userEvent.click(nudgeUpButton);
    await nudgeUpReadOnlyToggle;

    await expect.element(el).toHaveProperty("value", "1");

    const nudgeDownReadOnlyToggle = nudgeReadOnlyToggle(el);

    const nudgeDownButton = page.getByTestId("number-button-down");
    await userEvent.click(nudgeDownButton);
    await nudgeDownReadOnlyToggle;

    await expect.element(el).toHaveProperty("value", "0");
  });

  it("should stop increasing the value when pointer is moved away from the increment button", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number />);
    const nudgeUpButton = page.getByTestId("number-button-up");
    const nudgeUpButtonRect = await nudgeUpButton.element().getBoundingClientRect();

    vi.useFakeTimers();

    await expect.element(el).toHaveProperty("value", "");

    await userEvent.hover(nudgeUpButton);
    await commands.mouseDown();
    vi.advanceTimersByTime(NUDGE_DELAY_IN_MS * 4);

    await expect.element(el).not.toHaveProperty("value", "");

    const value = el.value;
    await commands.mouseMove(nudgeUpButtonRect.x - 1, nudgeUpButtonRect.y);
    vi.advanceTimersByTime(NUDGE_DELAY_IN_MS * 4);

    await expect.element(el).toHaveProperty("value", value);

    await commands.mouseUp();
    vi.advanceTimersByTime(NUDGE_DELAY_IN_MS * 2);
    await expect.element(el).toHaveProperty("value", value);
  });
});

it("input event fires when number ends with a decimal", async () => {
  const inputEventHandler = vi.fn();
  const { el } = await mount<InputNumber>(
    <calcite-input-number oncalciteInputNumberInput={inputEventHandler} value="1.2" />,
  );

  await userEvent.keyboard("{Tab}{ArrowRight}{Backspace}");

  await expect.element(el).toHaveProperty("value", "1");
  expect(inputEventHandler).toHaveBeenCalledTimes(1);
});

describe("number locale support", () => {
  supportedLocales.forEach((locale) => {
    it(`displays decimal separator on initial load for ${locale} locale`, async () => {
      const expectedValue = "1234.56";
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: false,
      };
      const expectedFormattedValue = numberStringFormatter.localize(expectedValue);
      const { el } = await mount<InputNumber>(
        <calcite-input-number lang={locale} value={expectedValue} />,
      );
      const input = page.getBySelector("calcite-input-number input");

      await expect.element(el).toHaveProperty("value", expectedValue);
      await expect.element(input).toHaveProperty("value", expectedFormattedValue);
    });

    it(`displays group and decimal separator on initial load for ${locale} locale using opt-in prop`, async () => {
      const expectedValue = "1234.56";
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: true,
      };
      const expectedFormattedValue = numberStringFormatter.localize(expectedValue);
      const { el } = await mount<InputNumber>(
        <calcite-input-number group-separator lang={locale} value={expectedValue} />,
      );
      const input = page.getBySelector("calcite-input-number input");

      await expect.element(el).toHaveProperty("value", expectedValue);
      await expect.element(input).toHaveProperty("value", expectedFormattedValue);
    });

    it(`allows typing valid decimal characters for ${locale} locale`, async () => {
      const expectedValue = "1234.56";
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: false,
      };
      const expectedFormattedValue = numberStringFormatter.localize(expectedValue);
      const decimalSeparator = numberStringFormatter.decimal;
      const { el } = await mount<InputNumber>(<calcite-input-number lang={locale} />);
      const input = page.getBySelector("calcite-input-number input");

      await userEvent.keyboard(`{Tab}`);
      await userEvent.keyboard(`1234${decimalSeparator}56`);

      await expect.element(el).toHaveProperty("value", expectedValue);
      await expect.element(input).toHaveProperty("value", expectedFormattedValue);
    });

    it(`displays correct formatted value when using exponential numbers for ${locale} locale`, async () => {
      const expectedValue = "1.5e-6";
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: false,
      };
      const expectedFormattedValue = numberStringFormatter.localize(expectedValue);
      const decimalSeparator = numberStringFormatter.decimal;
      const { el } = await mount<InputNumber>(<calcite-input-number lang={locale} />);
      const input = page.getBySelector("calcite-input-number input");

      await userEvent.keyboard(`{Tab}1${decimalSeparator}5e-6`);

      await expect.element(el).toHaveProperty("value", expectedValue);
      await expect.element(input).toHaveProperty("value", expectedFormattedValue);
    });

    it(`displays correct formatted value when the value is changed programmatically for ${locale} locale`, async () => {
      const expectedValue = "1234567.891011";
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: false,
      };
      const expectedFormattedValue = numberStringFormatter.localize(expectedValue);
      const handleExternalInput = (event: InputEvent): void => {
        const value = (event.target as HTMLInputElement).value;
        if (value.endsWith(".")) {
          return;
        }
        el.value = value;
      };
      const { el } = await mount<InputNumber>(
        <div>
          <calcite-input-number lang={locale} />
          <input id="external" onInput={handleExternalInput} />
        </div>,
      );
      const external = page.getBySelector("#external");
      const internalInput = page.getBySelector("calcite-input-number input");

      await userEvent.click(external);
      await userEvent.keyboard(expectedValue);

      await expect.element(el).toHaveProperty("value", expectedValue);
      await expect.element(internalInput).toHaveProperty("value", expectedFormattedValue);
    });

    it(`should be able to append values after Backspace for ${locale} locale`, async () => {
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: false,
      };
      const decimalSeparator = numberStringFormatter.decimal;
      await mount<InputNumber>(<calcite-input-number lang={locale} />);
      const input = page.getBySelector("calcite-input-number input");

      await userEvent.keyboard(`{Tab}0${decimalSeparator}0000`);

      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}0000`);

      await userEvent.keyboard("{ArrowRight>6/}{Backspace}1");

      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}0001`);

      await userEvent.keyboard("01");
      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}000101`);
    });

    it(`should keep leading decimal separator while input is focused on Backspace ${locale} locale `, async () => {
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: false,
      };
      const decimalSeparator = numberStringFormatter.decimal;
      const { el } = await mount<InputNumber>(<calcite-input-number lang={locale} />);
      const input = page.getBySelector("calcite-input-number input");

      await userEvent.keyboard(`{Tab}0${decimalSeparator}01`);

      await expect.element(el).toHaveProperty("value", "0.01");
      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}01`);

      await userEvent.keyboard("{Backspace}");

      await expect.element(el).toHaveProperty("value", "0.0");
      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}0`);

      await userEvent.keyboard("{Backspace}");

      await expect.element(el).toHaveProperty("value", "0");
      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}`);

      await userEvent.keyboard("01");

      await expect.element(el).toHaveProperty("value", "0.01");
      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}01`);
    });

    it(`should sanitize leading decimal zeros on initial render ${locale} locale`, async () => {
      await mount<InputNumber>(<calcite-input-number lang={locale} value="0.0000" />);
      const input = page.getBySelector("calcite-input-number input");

      await expect.element(input).toHaveProperty("value", "0");
    });

    describe.each([false, true])("group-separator=%s", (useGrouping) => {
      it.each([
        "12345",
        "-12345",
        "12.34",
        "-12345.67",
        "1234e5",
        "-1234e5",
        "12.34e5",
        "-12.34e5",
      ])(
        `replaces entire selection of "%s" with localized decimal for ${locale} locale with group-separator=${useGrouping}`,
        async (value) => {
          numberStringFormatter.numberFormatOptions = {
            locale,
            numberingSystem: "latn",
            useGrouping,
          };
          const decimalSeparator = numberStringFormatter.decimal;
          const localizedValue = numberStringFormatter.localize(value);
          const { el } = await mount<InputNumber>(
            <calcite-input-number groupSeparator={useGrouping} lang={locale} value={value} />,
          );
          const input = page.getByRole("textbox");

          await expect.element(el).toHaveProperty("value", value);
          await expect.element(input).toHaveValue(localizedValue);

          await el.selectText();
          await userEvent.keyboard(decimalSeparator);

          await expect.element(el).toHaveProperty("value", "");
          await expect.element(input).toHaveValue(decimalSeparator);

          await userEvent.keyboard("5");

          await expect.element(el).toHaveProperty("value", "0.5");
          await expect.element(input).toHaveValue(`0${decimalSeparator}5`);
        },
      );

      it(`replaces selection of last integer digit with localized decimal for ${locale} locale with group-separator=${useGrouping}`, async () => {
        numberStringFormatter.numberFormatOptions = {
          locale,
          numberingSystem: "latn",
          useGrouping,
        };
        const groupSeparator = useGrouping ? numberStringFormatter.group : "";
        const decimalSeparator = numberStringFormatter.decimal;
        const minusSign = numberStringFormatter.minusSign;
        const integerValue = "12345";
        const localizedInteger = numberStringFormatter.localize(integerValue);
        const localizedNegativeInteger = `${minusSign}${localizedInteger}`;

        const { el } = await mount(
          <calcite-input-number groupSeparator={useGrouping} lang={locale} value={integerValue} />,
        );
        const input = page.getByRole("textbox");

        await expect.element(input).toHaveDisplayValue(`12${groupSeparator}345`);

        await userEvent.keyboard(`{Tab}{ArrowRight}{Shift>}{ArrowLeft}{Shift/}${decimalSeparator}`);

        await expect.element(el).toHaveProperty("value", "1234");
        await expect.element(input).toHaveDisplayValue(`1${groupSeparator}234${decimalSeparator}`);

        await userEvent.fill(input, localizedNegativeInteger);
        await userEvent.keyboard(`{Shift>}{ArrowLeft}{Shift/}${decimalSeparator}`);

        await expect.element(el).toHaveProperty("value", "-1234");
        await expect
          .element(input)
          .toHaveDisplayValue(`${minusSign}1${groupSeparator}234${decimalSeparator}`);
      });

      it(`replaces a decimal-including partial selection of a decimal with localized decimal for ${locale} locale with group-separator=${useGrouping}`, async () => {
        numberStringFormatter.numberFormatOptions = {
          locale,
          numberingSystem: "latn",
          useGrouping,
        };
        const groupSeparator = useGrouping ? numberStringFormatter.group : "";
        const decimalSeparator = numberStringFormatter.decimal;

        const { el } = await mount<InputNumber>(
          <calcite-input-number groupSeparator={useGrouping} lang={locale} value="12345.67" />,
        );
        const input = page.getByRole("textbox");

        await userEvent.keyboard(
          `{Tab}{End}{ArrowLeft}{Shift>}{ArrowLeft}{ArrowLeft}{ArrowLeft}{Shift/}${decimalSeparator}`,
        );

        await expect.element(el).toHaveProperty("value", "1234.7");
        await expect.element(input).toHaveDisplayValue(`1${groupSeparator}234${decimalSeparator}7`);
      });

      it(`replaces a decimal-including partial selection of a negative decimal with localized decimal for ${locale} locale with group-separator=${useGrouping}`, async () => {
        numberStringFormatter.numberFormatOptions = {
          locale,
          numberingSystem: "latn",
          useGrouping,
        };
        const groupSeparator = useGrouping ? numberStringFormatter.group : "";
        const decimalSeparator = numberStringFormatter.decimal;
        const minusSign = numberStringFormatter.minusSign;

        const { el } = await mount<InputNumber>(
          <calcite-input-number groupSeparator={useGrouping} lang={locale} value="-12345.67" />,
        );
        const input = page.getByRole("textbox");

        await userEvent.keyboard(
          `{Tab}{End}{ArrowLeft}{Shift>}{ArrowLeft}{ArrowLeft}{ArrowLeft}{Shift/}${decimalSeparator}`,
        );

        await expect.element(el).toHaveProperty("value", "-1234.7");
        await expect
          .element(input)
          .toHaveDisplayValue(`${minusSign}1${groupSeparator}234${decimalSeparator}7`);
      });

      it(`does not replace selection if a decimal resides outside the selection for ${locale} locale with group-separator=${useGrouping}`, async () => {
        numberStringFormatter.numberFormatOptions = {
          locale,
          numberingSystem: "latn",
          useGrouping,
        };
        const groupSeparator = useGrouping ? numberStringFormatter.group : "";
        const decimalSeparator = numberStringFormatter.decimal;
        const minusSign = numberStringFormatter.minusSign;
        const value = "-12345.67";
        const localizedValue = `${minusSign}12${groupSeparator}345${decimalSeparator}67`;

        const { el } = await mount<InputNumber>(
          <calcite-input-number groupSeparator={useGrouping} lang={locale} value={value} />,
        );
        const input = page.getByRole("textbox");

        await expect.element(el).toHaveProperty("value", value);
        await expect.element(input).toHaveDisplayValue(localizedValue);

        await userEvent.keyboard(
          `{Tab}{Home}{ArrowRight}{Shift>}{ArrowRight}{ArrowRight}{ArrowRight}{Shift/}${decimalSeparator}`,
        );

        await expect.element(el).toHaveProperty("value", value);
        await expect.element(input).toHaveDisplayValue(localizedValue);

        await userEvent.keyboard(
          `{ArrowRight}{ArrowRight}{Shift>}{ArrowRight}{Shift/}${decimalSeparator}`,
        );

        await expect.element(el).toHaveProperty("value", value);
        await expect.element(input).toHaveDisplayValue(localizedValue);

        await userEvent.keyboard(`{ArrowRight}${decimalSeparator}`);

        await expect.element(el).toHaveProperty("value", value);
        await expect.element(input).toHaveDisplayValue(localizedValue);
      });
    });

    it(`preserves grouping when deleting the final fractional digit for ${locale} locale`, async () => {
      numberStringFormatter.numberFormatOptions = {
        locale,
        numberingSystem: "latn",
        useGrouping: true,
      };
      const groupSeparator = numberStringFormatter.group;
      const decimalSeparator = numberStringFormatter.decimal;

      await mount(<calcite-input-number group-separator lang={locale} value="12345.6" />);

      const input = page.getByRole("textbox");

      await expect.element(input).toHaveValue(`12${groupSeparator}345${decimalSeparator}6`);

      await userEvent.keyboard("{Tab}{ArrowRight}{Backspace}");

      await expect.element(input).toHaveValue(`12${groupSeparator}345${decimalSeparator}`);
    });

    it.each(["", "123.4"])(
      `prevents typing disallowed latin letters and symbols for ${locale} locale when starting from %j`,
      async (value) => {
        const numberingSystem = locale.startsWith("ar") ? "arab" : "latn";
        numberStringFormatter.numberFormatOptions = {
          locale,
          numberingSystem,
          useGrouping: false,
        };
        const expectedDisplayValue = numberStringFormatter.localize(value);
        const { el } = await mount<InputNumber>(
          <calcite-input-number lang={locale} numbering-system={numberingSystem} value={value} />,
        );
        const input = page.getByRole("textbox").element();

        await userEvent.keyboard(`{Tab}abcdfghijklmnopqrstuvwxyz~!@#$%^&*()_+=|"':;?`);

        await expect.element(el).toHaveProperty("value", value);
        await expect.element(input).toHaveDisplayValue(expectedDisplayValue);
      },
    );
  });

  it(`allows negative, decimal numbers for ar locale`, async () => {
    const value = "-0001.0001";
    const { el } = await mount<InputNumber>(<calcite-input-number lang="ar" />);

    await userEvent.keyboard(`{Tab}${value}{Tab}`);

    await expect.element(el).toHaveProperty("value", "-1.0001");
  });
});

it("integer property prevents decimals and exponential notation", async () => {
  const { el } = await mount<InputNumber>(<calcite-input-number integer step={0.01} value="1.2" />);
  const input = page.getByRole("textbox");
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input-number .${CSS.numberButtonItem}[data-adjustment='${DIRECTION.up}']`,
  );

  await userEvent.click(el);

  await expect.element(el).toHaveProperty("value", "12"); // test initial value

  await userEvent.keyboard("3.4e5");

  await expect.element(el).toHaveProperty("value", "12345"); // test user input

  await userEvent.fill(input, "");
  await userEvent.keyboard("3.4e-5");

  await expect.element(el).toHaveProperty("value", ""); // test user input
  await expect.element(input).toHaveDisplayValue("34-5"); // test user input

  el.value = "-9.8e-7";
  await expect.element(el).toHaveProperty("value", "-987"); // test directly setting value

  await userEvent.click(numberHorizontalItemUp);
  await expect.element(el).toHaveProperty("value", "-986"); // test incrementing
});

it("emits events when value is modified", async () => {
  const calciteInputNumberChange = vi.fn();
  const calciteInputNumberInput = vi.fn();
  const { el } = await mount<InputNumber>(
    <>
      <calcite-input-number
        oncalciteInputNumberChange={calciteInputNumberChange}
        oncalciteInputNumberInput={calciteInputNumberInput}
      />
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
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(5);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(0);

  await userEvent.keyboard("{Enter}");
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(5);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(1);

  await userEvent.keyboard("{Enter}");
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(5);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(1);

  const textSecondPart = "67890";
  await userEvent.keyboard("{Enter}");
  await userEvent.keyboard(textSecondPart);

  await expect.element(el).toHaveProperty("value", `${inputFirstPart}${textSecondPart}`);
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(10);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(1);

  await userEvent.keyboard("{Enter}");
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(10);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(2);
  await expect.element(el).toHaveProperty("value", `${inputFirstPart}${textSecondPart}`);

  await userEvent.tab();
  await expect.element(nextField).toHaveFocus();

  expect(calciteInputNumberInput).toHaveBeenCalledTimes(10);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(2);
  await expect.element(el).toHaveProperty("value", `${inputFirstPart}${textSecondPart}`);

  const programmaticSetValue = "1337";
  el.value = programmaticSetValue;

  await expect.element(el).toHaveProperty("value", programmaticSetValue);
  await expect.element(input).toHaveValue(programmaticSetValue);
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(10);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(2);

  await userEvent.tab({ shift: true });
  await expect.element(input).toHaveFocus();
  await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}{Backspace}");
  await userEvent.tab();
  await expect.element(nextField).toHaveFocus();

  await expect.element(el).toHaveProperty("value", "");
  expect(calciteInputNumberInput).toHaveBeenCalledTimes(11);
  expect(calciteInputNumberChange).toHaveBeenCalledTimes(3);
});

describe("prefix and suffix", () => {
  it("does not apply an inline affix width when used standalone", async () => {
    const { el } = await mount<InputNumber>(
      <calcite-input-number prefix-text="prefix" suffix-text="suffix" />,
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
    themed(() => mount("calcite-input-number"), {
      "--calcite-input-number-background-color": {
        shadowSelector: `input`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-number-border-color": [
        {
          shadowSelector: `input`,
          targetProp: "borderColor",
        },
        {
          shadowSelector: `.${CSS.numberButtonItem}`,
          targetProp: "borderColor",
        },
      ],
      "--calcite-input-number-corner-radius": [
        {
          shadowSelector: `[data-adjustment="${DIRECTION.up}"]`,
          targetProp: "borderStartEndRadius",
        },
        {
          shadowSelector: `[data-adjustment="${DIRECTION.down}"]`,
          targetProp: "borderEndEndRadius",
        },
      ],
      "--calcite-input-number-height": [
        {
          shadowSelector: `input`,
          targetProp: "blockSize",
        },
        {
          shadowSelector: `.${CSS.numberButtonWrapper}`,
          targetProp: "blockSize",
        },
      ],
      "--calcite-input-number-text-color": {
        shadowSelector: `input`,
        targetProp: "color",
      },
      "--calcite-input-number-text-color-focus": {
        shadowSelector: `input`,
        targetProp: "color",
        state: "focus",
      },
    });
  });

  describe("with prefix and suffix", () => {
    themed(() => mount(<calcite-input-number prefix-text="prefix" suffix-text="suffix" />), {
      "--calcite-input-number-border-color": [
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
        {
          shadowSelector: `.${CSS.numberButtonItem}`,
          targetProp: "borderColor",
        },
      ],
      "--calcite-input-number-corner-radius": [
        {
          shadowSelector: `.${CSS.prefix}`,
          targetProp: "borderStartStartRadius",
        },
        {
          shadowSelector: `.${CSS.prefix}`,
          targetProp: "borderEndStartRadius",
        },
        {
          shadowSelector: `[data-adjustment="${DIRECTION.up}"]`,
          targetProp: "borderStartEndRadius",
        },
        {
          shadowSelector: `[data-adjustment="${DIRECTION.down}"]`,
          targetProp: "borderEndEndRadius",
        },
      ],
      "--calcite-input-number-height": [
        {
          shadowSelector: `input`,
          targetProp: "blockSize",
        },
        {
          shadowSelector: `.${CSS.prefix}`,
          targetProp: "blockSize",
        },
        {
          shadowSelector: `.${CSS.suffix}`,
          targetProp: "blockSize",
        },
        {
          shadowSelector: `.${CSS.numberButtonWrapper}`,
          targetProp: "blockSize",
        },
      ],
      "--calcite-input-prefix-size": {
        shadowSelector: `.${CSS.prefix}`,
        targetProp: "inlineSize",
      },
      "--calcite-input-suffix-size": {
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
    });
  });

  describe("loading", () => {
    themed(() => mount(<calcite-input-number loading />), {
      "--calcite-input-loading-background-color": {
        shadowSelector: `calcite-progress`,
        targetProp: "--calcite-progress-background-color",
      },
      "--calcite-input-loading-fill-color": {
        shadowSelector: `calcite-progress`,
        targetProp: "--calcite-progress-fill-color",
      },
    });
  });

  describe("inline edit", () => {
    describe("without controls", () => {
      themed(() => mount(<calcite-input-number inline-edit="controls-disabled" value="42" />), {
        "--calcite-input-number-inline-edit-background-color-hover": {
          shadowSelector: `.${CSS.inlineEdit}`,
          targetProp: "backgroundColor",
          state: "hover",
        },
      });
    });

    describe("with controls", () => {
      themed(
        async () => {
          const component = await mount(<calcite-input-number inline-edit value="42" />);

          const input = page.getBySelector("calcite-input-number input");
          await userEvent.click(input);

          return component;
        },
        {
          "--calcite-input-number-inline-edit-control-background-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color",
          },
          "--calcite-input-number-inline-edit-control-background-color-hover": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color-hover",
            state: "hover",
          },
          "--calcite-input-number-inline-edit-control-background-color-press": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color-press",
            state: { press: `calcite-input-number >>> .${InlineEditControlsCSS.confirmChanges}` },
          },
          "--calcite-input-number-inline-edit-control-corner-radius": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-corner-radius",
          },
          "--calcite-input-number-inline-edit-control-loader-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-loader-color",
          },
          "--calcite-input-number-inline-edit-control-text-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-text-color",
          },
          "--calcite-input-number-inline-edit-control-text-color-press": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-text-color-press",
            state: { press: `calcite-input-number >>> .${InlineEditControlsCSS.confirmChanges}` },
          },
        },
      );
    });
  });

  describe("clearable", () => {
    themed(() => mount(<calcite-input-number clearable value="2" />), {
      "--calcite-input-actions-background-color": [
        {
          shadowSelector: `.${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
          targetProp: "backgroundColor",
        },
        {
          shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
          targetProp: "backgroundColor",
        },
      ],
      "--calcite-input-actions-background-color-hover": [
        {
          shadowSelector: `.${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
          targetProp: "backgroundColor",
          state: "hover",
        },
        {
          shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
          targetProp: "backgroundColor",
          state: "hover",
        },
      ],
      "--calcite-input-actions-background-color-press": [
        {
          shadowSelector: `.${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
          targetProp: "backgroundColor",
          state: {
            press: `calcite-input-number >>> .${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
          },
        },
        {
          shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
          targetProp: "backgroundColor",
          state: { press: `calcite-input-number >>> .${CSS.clearButton} >>> .${ActionCSS.button}` },
        },
      ],
      "--calcite-input-actions-icon-color": [
        {
          shadowSelector: `.${CSS.numberButtonItem} >>> calcite-icon`,
          targetProp: "color",
        },
        {
          shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
          targetProp: "color",
        },
      ],
      "--calcite-input-actions-icon-color-hover": [
        {
          shadowSelector: `.${CSS.numberButtonItem} >>> calcite-icon`,
          targetProp: "color",
          state: "hover",
        },
        {
          shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
          targetProp: "color",
          state: "hover",
        },
      ],
      "--calcite-input-actions-icon-color-press": [
        {
          shadowSelector: `.${CSS.numberButtonItem} >>> calcite-icon`,
          targetProp: "color",
          state: { press: `calcite-input-number >>> .${CSS.numberButtonItem} >>> calcite-icon` },
        },
        {
          shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
          targetProp: "color",
          state: { press: `calcite-input-number >>> .${CSS.clearButton} >>> calcite-icon` },
        },
      ],
    });
  });

  describe("with icon", () => {
    themed(() => mount(<calcite-input-number icon="layers" />), {
      "--calcite-input-number-icon-color": {
        shadowSelector: `calcite-icon`,
        targetProp: "color",
      },
    });
  });

  describe("with placeholder", () => {
    themed(() => mount(<calcite-input-number placeholder="placeholder" />), {
      "--calcite-input-number-placeholder-text-color": {
        shadowSelector: `input::placeholder`,
        targetProp: "color",
      },
    });
  });

  describe("readOnly", () => {
    themed(() => mount(<calcite-input-number read-only />), {
      "--calcite-input-number-background-color": {
        shadowSelector: `input`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-number-text-color-focus": {
        shadowSelector: `input`,
        targetProp: "color",
        state: "focus",
      },
    });
  });
});

it("renders an icon when explicit Calcite UI is requested, and is a type without a default icon", async () => {
  await mount(<calcite-input-number icon="key" />);
  const icon = page.getBySelector(`calcite-input-number .${CSS.inputIcon}`);
  await expect.element(icon).toBeInTheDocument();
});

it("does not render an icon when requested without an explicit Calcite UI, and is a type without a default icon", async () => {
  await mount(<calcite-input-number icon />);
  const icon = page.getBySelector(`calcite-input-number .${CSS.inputIcon}`);
  await expect.element(icon).not.toBeInTheDocument();
});

describe("validation", () => {
  it("should not focus when clicking validation message", async () => {
    await mount(
      <form>
        <calcite-input-number required />
        <button type="submit">Submit</button>
      </form>,
    );
    const el = page.getBySelector("calcite-input-number");
    const button = page.getByRole("button");
    const inputMessage = page.getBySelector("calcite-input-message");

    await expect.element(el).not.toHaveFocus();

    await button.click();
    await userEvent.click(inputMessage);

    await expect.element(el).not.toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}");

    await expect.element(el).toHaveFocus();
  });

  it("typed expressions with trailing e triggers valid:false", async () => {
    const { el } = await mount(<calcite-input-number required />);

    await expect.element(el).toHaveValidity(valueMissingValidity);

    await userEvent.keyboard("{Tab}");
    await userEvent.keyboard("2");

    await expect.element(el).toHaveValidity(validValidity);

    await userEvent.keyboard("e");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);

    await userEvent.keyboard("2");

    await expect.element(el).toHaveValidity(validValidity);

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveValidity(validValidity);
  });

  it("allows deleting exponential number from decimal and adding trailing zeros", async () => {
    const { el } = await mount(<calcite-input-number required />);
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}");
    await userEvent.keyboard("2.100e10");

    await expect.element(el).toHaveProperty("value", "2.1e10");
    await expect.element(input).toHaveDisplayValue("2.1e10");

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveProperty("value", "2.1e1");
    await expect.element(input).toHaveDisplayValue("2.1e1");

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveProperty("value", "");
    await expect.element(input).toHaveDisplayValue("2.1e");

    await userEvent.keyboard("000");

    await expect.element(el).toHaveProperty("value", "2.1e0");
    await expect.element(input).toHaveDisplayValue("2.1e000");
  });

  it("user-entered invalid minus sign expressions trigger valid:false", async () => {
    await mount(
      <form>
        <calcite-input-number required />
        <button type="submit">Submit</button>
      </form>,
    );
    const el = page.getBySelector("calcite-input-number");
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}");
    await userEvent.keyboard("1-");

    await expect.element(input).toHaveDisplayValue("1-");
    await expect.element(el).toHaveProperty("value", "");

    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);
    await expect.element(el).toHaveProperty("value", "");
    await expect.element(input).toHaveDisplayValue("1-");

    await userEvent.keyboard("-");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);
    await expect.element(input).toHaveDisplayValue("1--");
    await expect.element(el).toHaveProperty("value", "");

    await userEvent.keyboard("{Backspace}2");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);
    await expect.element(input).toHaveDisplayValue("1-2");
    await expect.element(el).toHaveProperty("value", "");

    await userEvent.fill(input, "-1-");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);
    await expect.element(input).toHaveDisplayValue("-1-");
    await expect.element(el).toHaveProperty("value", "");
  });

  it("sanitizes numbers when using exponential format", async () => {
    const { el } = await mount<InputNumber>(<calcite-input-number />);

    await userEvent.keyboard("{Tab}-000005eeee00005");
    await expect.element(el).toHaveProperty("value", "-5e5");
  });

  it.each(["", "4"])("clears invalid text on form reset to %j", async (defaultValue) => {
    await mount(
      <form>
        <calcite-input-number value={defaultValue} />
        <button type="reset">Reset</button>
      </form>,
    );
    const el = page.getBySelector("calcite-input-number");
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}");
    await input.fill("1e");

    await expect.element(input).toHaveDisplayValue("1e");
    await expect.element(el).toHaveProperty("value", "");
    await expect.element(el).toHaveValidity(badInputOptionalValidity);

    await page.getByRole("button").click();

    await expect.element(input).toHaveDisplayValue(defaultValue);
    await expect.element(el).toHaveProperty("value", defaultValue);
    await expect.element(el).toHaveValidity(validValidity);
  });

  it("filters unsupported characters but preserves invalid numeric expressions", async () => {
    const { el } = await mount(<calcite-input-number />);
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}12是3");

    await expect.element(input).toHaveDisplayValue("123");
    await expect.element(el).toHaveProperty("value", "123");
    await expect.element(el).toHaveValidity(validValidity);

    await userEvent.fill(input, "1--2");

    await expect.element(input).toHaveDisplayValue("1--2");
    await expect.element(el).toHaveProperty("value", "");
    await expect.element(el).toHaveValidity(badInputOptionalValidity);
  });

  it("clears numeric errors when built-in inline editing is cancelled", async () => {
    const { el } = await mount(<calcite-input-number inline-edit value="4" />);
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}");
    await input.click();
    await input.fill("1e");
    await expect.element(el).toHaveValidity(badInputOptionalValidity);
    await userEvent.keyboard("{Escape}");

    await expect.element(input).toHaveDisplayValue("4");
    await expect.element(el).toHaveProperty("value", "4");
    await expect.element(el).toHaveValidity(validValidity);
  });

  it("preserves custom and range errors when correcting invalid numeric text", async () => {
    const { component, el } = await mount<InputNumber>(<calcite-input-number min={5} />);
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}1e");
    await expect.element(el).toHaveValidity(badInputOptionalValidity);
    component.formSupport.setCustomValidity("Application error.");

    await input.fill("2");
    await expect.element(el).toHaveProperty("value", "2");
    await expect
      .element(el)
      .toHaveValidity(createValidity({ rangeUnderflow: true, customError: true, valid: false }));

    component.formSupport.setCustomValidity("");
    await expect.element(el).toHaveValidity(createValidity({ rangeUnderflow: true, valid: false }));
  });

  it("exposes correct validity in the input handler", async () => {
    const inputSpy = vi.fn(({ target }: Event) => {
      const el = target as InputNumber["el"];
      return {
        value: el.value,
        valid: el.validity.valid,
        valueMissing: el.validity.valueMissing,
        customError: el.validity.customError,
        badInput: el.validity.badInput,
      };
    });
    const { el } = await mount(
      <calcite-input-number oncalciteInputNumberInput={inputSpy} required />,
    );
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}1");

    await expect.element(el).toHaveValidity(validValidity);
    expect(inputSpy).toHaveReturnedWith({
      value: "1",
      valid: true,
      valueMissing: false,
      customError: false,
      badInput: false,
    });

    await userEvent.keyboard("-");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);
    expect(inputSpy).toHaveReturnedWith({
      value: "",
      valid: false,
      valueMissing: true,
      customError: false,
      badInput: true,
    });

    inputSpy.mockClear();

    await input.fill("2");

    expect(inputSpy).toHaveReturnedWith({
      value: "2",
      valid: true,
      valueMissing: false,
      customError: false,
      badInput: false,
    });
  });

  it("exposes correct validity in the change handler", async () => {
    const changeSpy = vi.fn(({ target }: Event) => {
      const el = target as InputNumber["el"];
      return {
        value: el.value,
        valid: el.validity.valid,
        valueMissing: el.validity.valueMissing,
        customError: el.validity.customError,
        badInput: el.validity.badInput,
      };
    });
    const { el } = await mount(
      <calcite-input-number oncalciteInputNumberChange={changeSpy} required />,
    );
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}1{Enter}");

    await expect.element(el).toHaveValidity(validValidity);
    expect(changeSpy).toHaveReturnedWith({
      value: "1",
      valid: true,
      valueMissing: false,
      customError: false,
      badInput: false,
    });

    await userEvent.keyboard("-{Enter}");

    await expect.element(el).toHaveValidity(badInputRequiredValidity);
    expect(changeSpy).toHaveReturnedWith({
      value: "",
      valid: false,
      valueMissing: true,
      customError: false,
      badInput: true,
    });

    changeSpy.mockClear();

    await input.fill("2");
    await userEvent.keyboard("{Enter}");

    expect(changeSpy).toHaveReturnedWith({
      value: "2",
      valid: true,
      valueMissing: false,
      customError: false,
      badInput: false,
    });
  });

  it.each(["-", ".", ",", "+", "e", "1.", "1.3e", "2-"])(
    "resets validity for invalid value %s when default input event is prevented and input is optional",
    async (value) => {
      const inputSpy = vi.fn((event: Event) => {
        event.preventDefault();
      });
      const { el } = await mount(<calcite-input-number oncalciteInputNumberInput={inputSpy} />);

      await expect.element(el).toHaveProperty("value", "");
      await expect.element(el).toHaveValidity(validValidity);

      await userEvent.keyboard(`{Tab}${value}`);

      await expect.element(el).toHaveProperty("value", "");
      await expect.element(el).toHaveValidity(validValidity);
    },
  );
});

it("doesn't restrict where minus signs can be typed, but caps them at 2 in the input", async () => {
  const { el } = await mount(<calcite-input-number />);
  const input = await page.getByRole("textbox");

  await userEvent.keyboard("{Tab}1--2---3");

  await expect.element(el).toHaveProperty("value", "");
  await expect.element(input).toHaveDisplayValue("1--23");

  await userEvent.keyboard("{Home}");
  await userEvent.keyboard("----");

  await expect.element(el).toHaveProperty("value", "");
  await expect.element(input).toHaveDisplayValue("1--23");
});
