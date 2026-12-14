import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Fragment, h } from "@arcgis/lumina";
import { supportedLocales } from "@arcgis/toolkit/intl";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import { commands } from "../../tests/utils/commands";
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
import { letterKeys, numberKeys } from "../../utils/key";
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
import { Input } from "./input";
import { CSS, NUDGE_DELAY_IN_MS } from "./resources";

const delayFor2UpdatesInMs = 2 * NUDGE_DELAY_IN_MS;

describe("emits events when value is modified", () => {
  it.each(["text", "number"] as const)("emits when type is %s", async (type) => {
    const inputSpy = vi.fn();
    const changeSpy = vi.fn();
    const { el } = await mount<Input>(
      <>
        <calcite-input
          oncalciteInputChange={changeSpy}
          oncalciteInputInput={inputSpy}
          type={type}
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
});

describe("global props", () => {
  globalProps(
    () => mount<Input>(<calcite-input />),
    () => page.getByRole("textbox"),
    {
      autofocus: true,
      enterKeyHint: "next",
      inputMode: "numeric",
      spellcheck: false,
    },
  );
});

describe("accessibility", () => {
  it("forwards the active descendant element to the native input", async () => {
    const activeDescendantElement = document.createElement("div");
    activeDescendantElement.id = "active-option";
    activeDescendantElement.role = "option";
    document.body.append(activeDescendantElement);

    await mount<Input>(
      <calcite-input aria={{ activeDescendantElement }} label="Search" type="search" />,
    );

    const input = page.getByRole("searchbox", { name: "Search" });

    await expect
      .element(input)
      .toHaveProperty("ariaActiveDescendantElement", activeDescendantElement);

    activeDescendantElement.remove();
  });
});

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-input", mountOptions));
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-input"),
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
        propertyName: "type",
        defaultValue: "text",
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
  scalePropagates((mountOptions) => mount(<calcite-input type="number" />, mountOptions), {
    targetSelector: "calcite-action",
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-input"),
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
        propertyName: "type",
        value: "color",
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
  hidden(() => mount("calcite-input"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-input`));
});

describe("renders", () => {
  renders(() => mount("calcite-input"), { display: "block" });
});

describe("is focusable", () => {
  focusable(() => mount(`calcite-input`), {
    shadowFocusTargetSelector: "input",
  });
});

describe("inline edit", () => {
  it.each(["text", "number"] as const)(
    "preserves the caret position when editing type %s is enabled by clicking the input",
    async (type) => {
      await mount<Input>(<calcite-input inline-edit type={type} value="123" />);
      const input = page.getBySelector("calcite-input input");

      await userEvent.click(input, {
        position: { x: 10, y: input.element().clientHeight / 2 },
      });
      await afterNextFrame();

      await expect.element(input).toHaveFocus();
      await userEvent.keyboard("4");

      await expect.element(input).toHaveValue("1423");
    },
  );

  it.each(["text", "number"] as const)(
    "places the caret at the end when editing type %s is enabled with the edit button",
    async (type) => {
      await mount<Input>(<calcite-input inline-edit type={type} value="123" />);
      const input = page.getBySelector("calcite-input input");

      await userEvent.click(
        page.getBySelector(`calcite-input .${InlineEditControlsCSS.enableEditing}`),
      );

      await expect.element(input).toHaveFocus();
      await userEvent.keyboard("4");

      await expect.element(input).toHaveValue("1234");
    },
  );

  it("restores the starting value when externally controlled inline editing is cancelled", async () => {
    const { el } = await mount<Input>(
      <calcite-input inline-edit inline-editing value="Starting value" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard(" changed");
    await userEvent.click(
      page.getBySelector(`calcite-input .${InlineEditControlsCSS.cancelEditing}`),
    );

    await expect.element(el).toHaveProperty("value", "Starting value");
    await expect.element(input).toHaveValue("Starting value");
  });

  it.each([true, "controls-disabled"] as const)(
    "allows decimal entry when inlineEdit is %s",
    async (inlineEdit) => {
      const { el } = await mount<Input>(<calcite-input inlineEdit={inlineEdit} type="number" />);
      const input = page.getBySelector("calcite-input input");

      await userEvent.click(input);
      await userEvent.keyboard("1.5");

      await expect.element(input).toHaveValue("1.5");
      await expect.element(el).toHaveProperty("value", "");

      await userEvent.keyboard("{Enter}");

      await expect.element(el).toHaveProperty("value", "1.5");
    },
  );

  it("clears value on first Escape and restores value on second Escape for built-in inline edit when clearable is set", async () => {
    const { el } = await mount<Input>(<calcite-input clearable inline-edit value="John Doe" />);

    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await expect.element(page.getBySelector("calcite-input")).toHaveAttribute("inline-editing");

    await userEvent.keyboard("{Escape}");

    await expect.element(input).toHaveValue("");
    await expect.element(el).toHaveProperty("value", "John Doe");
    await expect.element(el).toHaveProperty("inlineEditing", true);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(el).toHaveProperty("value", "John Doe");
  });

  it("cancels built-in inline editing on first Escape when clearable is not set", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input inline-edit oncalciteInputInlineEditingChange={changeSpy} value="John Doe" />,
    );

    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await expect.element(page.getBySelector("calcite-input")).toHaveAttribute("inline-editing");

    await userEvent.keyboard("X");
    await expect.element(input).toHaveValue("John DoeX");
    await expect.element(el).toHaveProperty("value", "John Doe");

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(el).toHaveProperty("value", "John Doe");
    expect(changeSpy).toHaveBeenCalledTimes(2);
  });

  it("emits a change only when inline editing is saved", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input inline-edit oncalciteInputChange={changeSpy} value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard("X");

    await expect.element(input).toHaveValue("John DoeX");
    await expect.element(el).toHaveProperty("value", "John Doe");
    expect(changeSpy).not.toHaveBeenCalled();

    await userEvent.click(
      page.getBySelector(`calcite-input .${InlineEditControlsCSS.confirmChanges}`),
    );

    await expect.element(el).toHaveProperty("value", "John DoeX");
    expect(changeSpy).toHaveBeenCalledTimes(1);
  });

  it("commits inline editing on Enter when controls are present", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input inline-edit oncalciteInputChange={changeSpy} value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveProperty("value", "John DoeX");
    expect(changeSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(input).not.toHaveFocus();
    await expect
      .element(page.getBySelector(`calcite-input .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("commits inline editing on Enter when controls are not present", async () => {
    const confirmSpy = vi.fn();
    const changeSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input
        inline-edit="controls-disabled"
        oncalciteInputChange={changeSpy}
        oncalciteInputInlineEditingConfirm={confirmSpy}
        value="John Doe"
      />,
    );
    const input = page.getBySelector("calcite-input input");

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
    const { el } = await mount<Input>(
      <calcite-input inline-edit oncalciteInputChange={changeSpy} value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(el).toHaveProperty("value", "John Doe");
    expect(changeSpy).not.toHaveBeenCalled();
  });

  it("does not emit input while built-in inline editing is active", async () => {
    const inputSpy = vi.fn();
    await mount<Input>(
      <calcite-input inline-edit oncalciteInputInput={inputSpy} value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard("X");

    await expect.element(input).toHaveValue("John DoeX");
    expect(inputSpy).not.toHaveBeenCalled();
  });

  it("nudges a number from its draft value", async () => {
    const { el } = await mount<Input>(<calcite-input inline-edit type="number" value="0" />);
    const input = page.getBySelector("calcite-input input");
    const nudgeUpButton = page.getByTestId("number-button-up");
    const nudgeDownButton = page.getByTestId("number-button-down");

    await userEvent.click(input);
    await userEvent.click(nudgeUpButton);
    await userEvent.click(nudgeUpButton);

    await expect.element(input).toHaveValue("2");
    await expect.element(el).toHaveProperty("value", "0");

    await userEvent.click(nudgeDownButton);
    await userEvent.click(nudgeDownButton);
    await userEvent.click(nudgeDownButton);
    await userEvent.click(nudgeDownButton);

    await expect.element(input).toHaveValue("-2");
    await expect.element(el).toHaveProperty("value", "0");
  });

  it("commits a number inline edit on Enter when controls are present", async () => {
    const changeSpy = vi.fn();
    const confirmSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input
        inline-edit
        oncalciteInputChange={changeSpy}
        oncalciteInputInlineEditingConfirm={confirmSpy}
        type="number"
        value="0"
      />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard("1");
    await userEvent.keyboard("{Enter}");

    await expect.element(el).toHaveProperty("value", "1");
    await expect.poll(() => changeSpy).toHaveBeenCalledTimes(1);
    await expect.poll(() => confirmSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect.element(input).not.toHaveFocus();
    await expect
      .element(page.getBySelector(`calcite-input .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("emits enable editing change when built-in inline edit is activated", async () => {
    const enableEditingSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input
        inline-edit
        oncalciteInputInlineEditingChange={enableEditingSpy}
        value="John Doe"
      />,
    );

    const input = page.getBySelector("calcite-input input");
    await userEvent.click(input);

    expect(enableEditingSpy).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", true);
  });

  it("emits confirm when save is clicked without inlineEditingBeforeConfirm", async () => {
    const changeSpy = vi.fn();
    const confirmSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input
        inline-edit
        oncalciteInputInlineEditingChange={changeSpy}
        oncalciteInputInlineEditingConfirm={confirmSpy}
        value="John Doe"
      />,
    );

    const input = page.getBySelector("calcite-input input");
    await userEvent.click(input);
    await userEvent.keyboard("X");
    await expect.element(el).toHaveProperty("value", "John Doe");
    await userEvent.click(
      page.getBySelector(`calcite-input .${InlineEditControlsCSS.confirmChanges}`),
    );

    expect(confirmSpy).toHaveBeenCalledTimes(1);
    expect(changeSpy).toHaveBeenCalledTimes(2);
    await expect.element(el).toHaveProperty("value", "John DoeX");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect
      .element(page.getBySelector(`calcite-input .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("focuses enable editing action after cancel is clicked", async () => {
    const { el } = await mount<Input>(<calcite-input inline-edit value="John Doe" />);
    const input = page.getBySelector("calcite-input input");
    const cancelButton = page.getBySelector(
      `calcite-input .${InlineEditControlsCSS.cancelEditing}`,
    );

    await userEvent.click(input);
    await userEvent.keyboard("X");
    await userEvent.click(cancelButton);

    await expect.element(el).toHaveProperty("value", "John Doe");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    await expect
      .element(page.getBySelector(`calcite-input .${InlineEditControlsCSS.enableEditing}`))
      .toHaveFocus();
  });

  it("disables editing when inlineEditingBeforeConfirm resolves successfully", async () => {
    const { el } = await mount<Input>(<calcite-input inline-edit value="John Doe" />);
    el.inlineEditingBeforeConfirm = vi.fn().mockResolvedValue(undefined);

    const input = page.getBySelector("calcite-input input");
    await userEvent.click(input);
    await userEvent.click(
      page.getBySelector(`calcite-input .${InlineEditControlsCSS.confirmChanges}`),
    );

    expect(el.inlineEditingBeforeConfirm).toHaveBeenCalledTimes(1);
    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("disables inline editing controls while inlineEditingBeforeConfirm is pending", async () => {
    const { el } = await mount<Input>(<calcite-input inline-edit value="John Doe" />);
    const controlledPromise = createControlledPromise<void>();
    el.inlineEditingBeforeConfirm = () => controlledPromise.promise;
    const input = page.getBySelector("calcite-input input");
    const confirmButton = page.getBySelector(
      `calcite-input .${InlineEditControlsCSS.confirmChanges}`,
    );
    const cancelButton = page.getBySelector(
      `calcite-input .${InlineEditControlsCSS.cancelEditing}`,
    );

    await userEvent.click(input);
    await userEvent.click(confirmButton);

    await expect.element(confirmButton).toHaveProperty("disabled", true);
    await expect.element(cancelButton).toHaveProperty("disabled", true);

    controlledPromise.resolve();

    await expect.element(el).toHaveProperty("inlineEditing", false);
  });

  it("saves changes on blur and disables editing when inline edit controls are off", async () => {
    const changeSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input
        inline-edit="controls-disabled"
        oncalciteInputInlineEditingChange={changeSpy}
        value="John Doe"
      />,
    );

    const input = page.getBySelector("calcite-input input");
    await userEvent.click(input);

    await expect.element(page.getBySelector("calcite-input")).toHaveAttribute("inline-editing");

    await userEvent.keyboard("X");
    await userEvent.tab();

    await expect.element(el).toHaveProperty("value", "John DoeX");
    await expect.element(el).toHaveProperty("inlineEditing", false);
    expect(changeSpy).toHaveBeenCalledTimes(2);
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-input"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-input"));
});

describe("is form-associated", () => {
  const supportedSubmissionTypes = [
    {
      type: "color",
      value: "#abcdef",
    },
    {
      type: "date",
      value: "2018-07-22",
    },
    {
      type: "datetime-local",
      value: "2018-06-12T19:30",
    },
    {
      type: "email",
      value: "test@test.com",
    },
    {
      type: "month",
      value: "2018-05",
    },
    {
      type: "number",
      value: "1337",
    },
    {
      type: "tel",
      value: "1234567890",
    },
    {
      type: "text",
      value: "test",
    },
    {
      type: "password",
      value: "password",
    },
    {
      type: "time",
      value: "01:00",
    },
    {
      type: "url",
      value: "http://www.esri.com",
    },
    {
      type: "week",
      value: "2018-W26",
    },
  ] as const;

  for (const { type, value } of supportedSubmissionTypes) {
    formAssociated(() => mount(<calcite-input type={type} />), {
      testValue: value,
      submitsOnEnter: true,
      inputType: type,
      validation: true,
    });
  }
});

it("updates files when a file is uploaded", async () => {
  const { el } = await mount<Input>(<calcite-input type="file" />);
  const input = page.getBySelector("calcite-input input");
  const file = new File(["file contents"], "test-file.txt", { type: "text/plain" });

  await userEvent.upload(input, file);

  await expect.element(el).toHaveProperty("files.length", 1);
  expect(el.files![0]).toMatchObject({
    name: file.name,
    type: file.type,
  });
});

describe("clearable", () => {
  it("renders clear button", async () => {
    await mount<Input>(<calcite-input clearable value="John Doe" />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toHaveAttribute("title", "Clear value");
  });

  it("does not render clear button when clearable is not requested", async () => {
    await mount<Input>(<calcite-input />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);
    await expect.element(clearButton).not.toBeInTheDocument();
  });

  it("does not render clear button when clearable is requested and value is not populated", async () => {
    await mount<Input>(<calcite-input clearable value="" />);

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);
    await expect.element(clearButton).not.toBeInTheDocument();
  });

  it("clears value on clear button click", async () => {
    const { el } = await mount<Input>(<calcite-input clearable value="John Doe" />);
    const input = page.getBySelector("calcite-input input");
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(input);
    await userEvent.click(clearButton);

    await expect.element(el).toHaveProperty("value", "");
  });

  it("clears value on escape key press", async () => {
    const { el } = await mount<Input>(<calcite-input clearable value="John Doe" />);
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);
    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "");
  });

  it("receives event when clear button is clicked", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input clearable oncalciteInputInput={inputEventHandler} value="John Doe" />,
    );

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await userEvent.click(clearButton);

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("receives event when input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input clearable oncalciteInputInput={inputEventHandler} value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("receives event when type is search and clear button is clicked", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="search" value="John Doe" />,
    );

    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.click(clearButton);

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("receives event when type is search and input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="search" value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);
  });

  it("does not receive event when clearable is not requested and input is cleared via escape key", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} value="John Doe" />,
    );
    const input = page.getBySelector("calcite-input input");

    await userEvent.click(input);

    expect(inputEventHandler).toHaveBeenCalledTimes(0);

    await userEvent.keyboard("{Escape}");

    await expect.element(el).toHaveProperty("value", "John Doe");
    expect(inputEventHandler).toHaveBeenCalledTimes(0);
  });

  it("disables clear button when input is disabled", async () => {
    await mount<Input>(<calcite-input clearable disabled value="John Doe" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toBeDisabled();
  });

  it("disables clear button when input is readOnly", async () => {
    await mount<Input>(<calcite-input clearable readOnly value="John Doe" />);
    const clearButton = page.getBySelector(`.${ClearButtonCSS.container} calcite-action`);

    await expect.element(clearButton).toBeInTheDocument();
    await expect.element(clearButton).toBeDisabled();
  });
});

describe("nudging", () => {
  it("stops nudging if readOnly is modified", async () => {
    const inputSpy = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputSpy} type="number" />,
    );

    function nudgeReadOnlyToggle(): Promise<void> {
      const { promise, resolve } = createControlledPromise<void>();
      inputSpy.mockImplementationOnce(() => {
        el.readOnly = true;
        window.setTimeout(() => {
          el.readOnly = false;
          resolve();
        }, NUDGE_DELAY_IN_MS * 2);
      });
      return promise;
    }

    const nudgeUpReadOnlyToggle = nudgeReadOnlyToggle();
    const nudgeUpButton = page.getByTestId("number-button-up");
    await userEvent.click(nudgeUpButton);
    await nudgeUpReadOnlyToggle;

    await expect.element(el).toHaveProperty("value", "1");

    const nudgeDownReadOnlyToggle = nudgeReadOnlyToggle();

    const nudgeDownButton = page.getByTestId("number-button-down");
    await userEvent.click(nudgeDownButton);
    await nudgeDownReadOnlyToggle;

    await expect.element(el).toHaveProperty("value", "0");
  });
});

it("renders an icon when explicit Calcite UI is requested, and is a type without a default icon", async () => {
  await mount<Input>(<calcite-input icon="key" type="number" />);
  const icon = page.getBySelector(`calcite-input .${CSS.inputIcon}`);

  await expect.element(icon).toBeVisible();
});

it("renders an icon when explicit Calcite UI is requested, and is a type with a default icon", async () => {
  await mount<Input>(<calcite-input icon="key" type="date" />);

  const icon = page.getBySelector(`calcite-input .${CSS.inputIcon}`);
  await expect.element(icon).toBeVisible();
});

it("renders an icon when requested without an explicit Calcite UI, and is a type with a default icon", async () => {
  await mount<Input>(<calcite-input icon type="date" />);
  const icon = page.getBySelector(`calcite-input .${CSS.inputIcon}`);

  await expect.element(icon).toBeVisible();
});

it("does not render an icon when requested without an explicit Calcite UI, and is a type without a default icon", async () => {
  await mount<Input>(<calcite-input icon type="number" />);
  const icon = page.getBySelector(`calcite-input .${CSS.inputIcon}`);

  await expect.element(icon).not.toBeInTheDocument();
});

it("renders number buttons in default vertical alignment when type=number", async () => {
  await mount<Input>(<calcite-input type="number" />);
  const numberVerticalWrapper = page.getBySelector(`calcite-input .${CSS.numberButtonWrapper}`);
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input .${CSS.buttonItemHorizontal}[data-adjustment='up']`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input .${CSS.buttonItemHorizontal}[data-adjustment='down']`,
  );

  await expect.element(numberVerticalWrapper).toBeVisible();
  await expect.element(numberHorizontalItemDown).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).not.toBeInTheDocument();
});

it("renders number buttons in horizontal vertical alignment when type=number and number button type is horizontal", async () => {
  await mount<Input>(<calcite-input numberButtonType={"horizontal"} type="number" />);
  const numberVerticalWrapper = page.getBySelector(`calcite-input .${CSS.numberButtonWrapper}`);
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input .${CSS.buttonItemHorizontal}[data-adjustment='up']`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input .${CSS.buttonItemHorizontal}[data-adjustment='down']`,
  );

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemDown).toBeVisible();
  await expect.element(numberHorizontalItemUp).toBeVisible();
});

it("does not render number buttons in default vertical alignment when type=number and read-only", async () => {
  await mount<Input>(<calcite-input readOnly={true} type="number" />);
  const numberVerticalWrapper = page.getBySelector(`calcite-input .${CSS.numberButtonWrapper}`);

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
});

it("does not render number buttons in horizontal alignment when type=number, number button type is horizontal, and read-only", async () => {
  await mount<Input>(
    <calcite-input numberButtonType={"horizontal"} readOnly={true} type="number" />,
  );
  const numberVerticalWrapper = page.getBySelector(`calcite-input .${CSS.numberButtonWrapper}`);
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
  );

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemDown).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).not.toBeInTheDocument();
});

it("renders no buttons in type=number and number button type is none", async () => {
  await mount<Input>(<calcite-input numberButtonType={"none"} type="number" />);
  const numberVerticalWrapper = page.getBySelector(`calcite-input .${CSS.numberButtonWrapper}`);
  const numberHorizontalItemUp = page.getBySelector(
    `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
  );
  const numberHorizontalItemDown = page.getBySelector(
    `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
  );

  await expect.element(numberVerticalWrapper).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemDown).not.toBeInTheDocument();
  await expect.element(numberHorizontalItemUp).not.toBeInTheDocument();
});

describe("input type number increment/decrement functionality", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("correctly increments/decrements numbers greater than MAX_SAFE_INTEGER", async () => {
    const { el } = await mount<Input>(
      <calcite-input
        step={10}
        type="number"
        value="100000000000000000000000000000000000000000000000000."
      />,
    );

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemUp);

    await expect
      .element(el)
      .toHaveProperty("value", "100000000000000000000000000000000000000000000000010");

    el.step = 0.1;

    await userEvent.click(numberHorizontalItemDown, { clickCount: 10 });

    await expect
      .element(el)
      .toHaveProperty("value", "100000000000000000000000000000000000000000000000009");
  });

  it("correctly increments/decrements exponential notation numbers without losing precision", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" value="1.23e-60" />);

    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );
    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );

    await userEvent.click(numberHorizontalItemUp);

    await expect
      .element(el)
      .toHaveProperty("value", "1.00000000000000000000000000000000000000000000000000000000000123");

    el.step = 0.1;

    await userEvent.click(numberHorizontalItemDown, { clickCount: 5 });

    await expect
      .element(el)
      .toHaveProperty("value", "0.50000000000000000000000000000000000000000000000000000000000123");
  });

  it("correctly increments and decrements decimal value when number buttons are clicked and the step precision matches the precision of the initial value", async () => {
    const { el } = await mount<Input>(<calcite-input step={0.001} type="number" value="3.123" />);

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "3.122");

    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "3.123");

    await userEvent.click(numberHorizontalItemUp);
    await expect.element(el).toHaveProperty("value", "3.124");

    await userEvent.click(numberHorizontalItemUp, { clickCount: 10 });

    await expect.element(el).toHaveProperty("value", "3.134");
  });

  it("correctly increments and decrements initial decimal value by 1 when number buttons are clicked and step is set to default of 1.", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" value="3.123" />);

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "2.123");

    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "3.123");

    await userEvent.click(numberHorizontalItemUp);
    await expect.element(el).toHaveProperty("value", "4.123");

    await userEvent.click(numberHorizontalItemUp, { clickCount: 10 });

    await expect.element(el).toHaveProperty("value", "14.123");
  });

  it("correctly increments and decrements value when number buttons are clicked and step is set to an integer", async () => {
    const { el } = await mount<Input>(<calcite-input step={10} type="number" value="15" />);

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "5");

    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "15");

    await userEvent.click(numberHorizontalItemUp);
    await expect.element(el).toHaveProperty("value", "25");

    await userEvent.click(numberHorizontalItemDown);
    await expect.element(el).toHaveProperty("value", "15");
  });

  it("correctly increments and decrements on long hold on mousedown and step is set to a decimal", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} step={0.01} type="number" value="0" />,
    );

    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );
    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );

    await userEvent.hover(numberHorizontalItemUp);
    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs);
    await commands.mouseUp();

    const totalNudgesUp = inputEventHandler.mock.calls.length;
    await expect.element(el).toHaveProperty("value", `0.0${totalNudgesUp}`);

    await userEvent.hover(numberHorizontalItemDown);
    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs);
    await commands.mouseUp();

    const totalNudgesDown = inputEventHandler.mock.calls.length - totalNudgesUp;
    const finalNudgedValue = totalNudgesUp - totalNudgesDown;
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue * 0.01}`);
  });

  it("correctly increments and decrements value by one when any is set for step", async () => {
    const { el } = await mount<Input>(<calcite-input step="any" type="number" value="5.5" />);

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "4.5");

    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "5.5");

    await userEvent.click(numberHorizontalItemUp);
    await expect.element(el).toHaveProperty("value", "6.5");

    await userEvent.click(numberHorizontalItemDown);
    await expect.element(el).toHaveProperty("value", "5.5");
  });

  it("correctly increments and decrements value by one when step is undefined", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" value="5" />);

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "4");

    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "5");

    await userEvent.click(numberHorizontalItemUp);
    await expect.element(el).toHaveProperty("value", "6");

    await userEvent.click(numberHorizontalItemDown);
    await expect.element(el).toHaveProperty("value", "5");
  });

  it("decrements to max when value is higher", async () => {
    const { el } = await mount<Input>(<calcite-input max={10} type="number" value="20" />);

    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );
    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "10");

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "9");
  });

  it("increments to min when value is lower", async () => {
    const { el } = await mount<Input>(<calcite-input min={20} type="number" value="11" />);

    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );
    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "20");

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "20");
  });

  it("correctly stops decrementing value when min is set", async () => {
    const { el } = await mount<Input>(<calcite-input min={10} type="number" value="11" />);

    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );
    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "10");

    await userEvent.click(numberHorizontalItemDown);

    await expect.element(el).toHaveProperty("value", "10");
  });

  it("correctly stops incrementing value when max is set", async () => {
    const { el } = await mount<Input>(<calcite-input max={10} type="number" value="9" />);

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "10");

    await userEvent.click(numberHorizontalItemUp);

    await expect.element(el).toHaveProperty("value", "10");
  });

  it("should emit event when up or down clicked on input", async () => {
    const inputEventHandler = vi.fn();
    await mount<Input>(
      <calcite-input max={0} oncalciteInputInput={inputEventHandler} type="number" value="-2" />,
    );

    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );
    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );

    await userEvent.click(numberHorizontalItemUp);
    expect(inputEventHandler).toHaveBeenCalledTimes(1);

    await userEvent.click(numberHorizontalItemUp);
    expect(inputEventHandler).toHaveBeenCalledTimes(2);

    await userEvent.click(numberHorizontalItemDown);
    expect(inputEventHandler).toHaveBeenCalledTimes(3);

    await userEvent.click(numberHorizontalItemDown);
    expect(inputEventHandler).toHaveBeenCalledTimes(4);
  });

  it("on input type number, should emit an event on an interval when ArrowUp/ArrowDown keys are down and stop on key up", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="number" value="0" />,
    );

    await el.setFocus();
    await userEvent.keyboard("{ArrowUp>10/}");
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await userEvent.keyboard("{/ArrowUp}");

    const totalNudgesUp = inputEventHandler.mock.calls.length;
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);

    await userEvent.keyboard("{ArrowDown>}");
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await userEvent.keyboard("{/ArrowDown}");

    const totalNudgesDown = inputEventHandler.mock.calls.length - totalNudgesUp;
    const finalNudgedValue = totalNudgesUp - totalNudgesDown;
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue}`);
  });

  it("should emit an event on an interval when up/down buttons are down and stop on mouseup/mouseleave", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="number" value="0" />,
    );

    const numberHorizontalItemDown = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='down']`,
    );
    const numberHorizontalItemUp = page.getBySelector(
      `calcite-input .${CSS.numberButtonItem}[data-adjustment='up']`,
    );

    const buttonDownLocation = numberHorizontalItemDown.element().getBoundingClientRect();
    const buttonUpLocation = numberHorizontalItemUp.element().getBoundingClientRect();

    await userEvent.hover(numberHorizontalItemUp);
    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await commands.mouseUp();

    let totalNudgesUp = inputEventHandler.mock.calls.length;
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);

    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await commands.mouseMove(buttonUpLocation.x - 1, buttonUpLocation.y - 1);

    totalNudgesUp = inputEventHandler.mock.calls.length;
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);

    // assert changes no longer emitted after moving away from stepper
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);
    await commands.mouseUp(); // mouseleave assertion done, we release

    await commands.mouseMove(buttonDownLocation.x, buttonDownLocation.y);
    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await commands.mouseUp();

    let totalNudgesDown = inputEventHandler.mock.calls.length - totalNudgesUp;
    let finalNudgedValue = totalNudgesUp - totalNudgesDown;
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue}`);

    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await commands.mouseMove(buttonDownLocation.x - 1, buttonDownLocation.y - 1);

    totalNudgesDown = inputEventHandler.mock.calls.length - totalNudgesUp;
    finalNudgedValue = totalNudgesUp - totalNudgesDown;
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue}`);

    // assert changes no longer emitted after moving away from stepper
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await expect.element(el).toHaveProperty("value", `${finalNudgedValue}`);
  });

  it("on input type number, when both 'ArrowUp' and 'ArrowDown' are pressed at the same time most recently pressed key takes over", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" value="0" />);

    await el.setFocus();
    await userEvent.keyboard("{ArrowUp}{ArrowDown}");
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);

    await expect.element(el).toHaveProperty("value", "0");
  });

  it("on input type number, should emit event only twice when toggled fast between up/down arrows", async () => {
    const inputEventHandler = vi.fn();
    await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="number" value="0" />,
    );

    const input = page.getBySelector("calcite-input input").element();

    // dispatching synthetic events best emulates the original use case from https://github.com/Esri/calcite-design-system/pull/3908
    // otherwise, `userEvent.keyboard` emits 2 additional events due to async nature
    function dispatchKeyboardEvent(type: "keydown" | "keyup", key: "ArrowUp" | "ArrowDown"): void {
      input.dispatchEvent(
        new KeyboardEvent(type, { key, bubbles: true, cancelable: true, composed: true }),
      );
    }

    await userEvent.keyboard("{Tab}");
    dispatchKeyboardEvent("keydown", "ArrowUp");
    dispatchKeyboardEvent("keydown", "ArrowDown");
    dispatchKeyboardEvent("keyup", "ArrowUp");
    dispatchKeyboardEvent("keyup", "ArrowDown");
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);

    expect(inputEventHandler).toHaveBeenCalledTimes(2);
  });

  it("up/down arrow keys increments and decrements correctly when the step is a decimal", async () => {
    const { el } = await mount<Input>(<calcite-input step={0.1} type="number" />);

    await el.setFocus();
    await userEvent.keyboard("{ArrowUp}");

    await expect.element(el).toHaveProperty("value", "0.1");

    await userEvent.keyboard("{ArrowUp}");

    await expect.element(el).toHaveProperty("value", "0.2");

    await userEvent.keyboard("{ArrowDown}");

    await expect.element(el).toHaveProperty("value", "0.1");

    await userEvent.keyboard("{ArrowDown}");

    await expect.element(el).toHaveProperty("value", "0");
  });

  it("up/down arrow keys increments and decrements correctly when the step is an integer and the value is a decimal", async () => {
    const { el } = await mount<Input>(<calcite-input step={5} type="number" value="1.008" />);

    await el.setFocus();
    await userEvent.keyboard("{ArrowUp}");

    await expect.element(el).toHaveProperty("value", "6.008");

    await userEvent.keyboard("{ArrowUp}");

    await expect.element(el).toHaveProperty("value", "11.008");

    await userEvent.keyboard("{ArrowDown}");

    await expect.element(el).toHaveProperty("value", "6.008");

    await userEvent.keyboard("{ArrowDown}");

    await expect.element(el).toHaveProperty("value", "1.008");
  });

  it("should stop increasing the value when pointer is moved away from the increment button", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);
    const incrementButton = page.getByTestId("number-button-up");
    const incrementButtonRect = await incrementButton.element().getBoundingClientRect();

    await userEvent.hover(incrementButton);
    await commands.mouseDown();
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);

    await expect.element(el).not.toHaveProperty("value", "");

    const { value } = el;
    await commands.mouseMove(incrementButtonRect.x - 1, incrementButtonRect.y);

    await expect.element(el).toHaveProperty("value", value);

    await commands.mouseUp();

    await expect.element(el).toHaveProperty("value", value);
  });

  it("should not change the value when user Tab out of the input with ArrowUp/ArrowDown keys are down", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="number" />,
    );

    await userEvent.keyboard("{Tab}{ArrowUp>}");
    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await userEvent.keyboard("{Tab}");

    const totalNudgesUp = inputEventHandler.mock.calls.length;
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);

    vi.advanceTimersByTime(delayFor2UpdatesInMs + 1);
    await expect.element(el).toHaveProperty("value", `${totalNudgesUp}`);
    await userEvent.keyboard("{/ArrowUp}");
  });
});

describe("direct changes to the value", () => {
  it("incrementing correctly updates the value after focus and blur events", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" value="1" />);
    const input = page.getBySelector(`calcite-input input`);

    await userEvent.click(el);
    el.blur();
    el.value = "2";

    await expect.element(el).toHaveProperty("value", "2");
    expect(input).toHaveDisplayValue("2");
  });

  it("does not fire any input or change events when a focused input is blurred after its value is set directly", async () => {
    const changeEventHandler = vi.fn();
    const inputEventHandler = vi.fn();
    const { el, component } = await mount<Input>(
      <calcite-input
        oncalciteInputChange={changeEventHandler}
        oncalciteInputInput={inputEventHandler}
      />,
    );

    expect(inputEventHandler).not.toHaveBeenCalled();
    expect(changeEventHandler).not.toHaveBeenCalled();

    await el.setFocus();
    el.value = "not a random value";
    await userEvent.keyboard("{Tab}");
    await component.updateComplete;

    expect(inputEventHandler).not.toHaveBeenCalled();
    expect(changeEventHandler).not.toHaveBeenCalled();
  });

  it("Setting the value to Infinity prevents typing additional numbers and clears the value on Backspace or Delete", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    el.value = "Infinity";

    await expect.element(el).toHaveProperty("value", "Infinity");

    await userEvent.keyboard("123");

    await expect.element(el).toHaveProperty("value", "Infinity");

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveProperty("value", "");
  });
});

it("number input value stays in sync when value property is controlled with javascript", async () => {
  const { el } = await mount<Input>(
    <calcite-input
      oncalciteInputInput={() => {
        el.value = "5";
      }}
      type="number"
      value="1"
    />,
  );
  const input = page.getBySelector(`calcite-input input`);

  await userEvent.click(el);
  await userEvent.keyboard("1");

  await expect.element(el).toHaveProperty("value", "5");
  await expect.element(input).toHaveDisplayValue("5");

  await userEvent.keyboard("2");

  await expect.element(el).toHaveProperty("value", "5");
  await expect.element(input).toHaveDisplayValue("5");
});

describe("number type", () => {
  it("doesn't round numbers larger than double-precision floating-point", async () => {
    const preciseNumber = "4.9999999999999999";
    const { el } = await mount<Input>(<calcite-input type="number" value={preciseNumber} />);

    await expect.element(el).toHaveProperty("value", preciseNumber);
  });

  it("allows typing negative decimal values", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    await userEvent.keyboard("-");

    await expect.element(el).toHaveProperty("value", "");

    await userEvent.keyboard("0.001");

    await expect.element(el).toHaveProperty("value", "-0.001");
  });

  it("allows exponential number format", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    await userEvent.keyboard("1.2e5");

    await expect.element(el).toHaveProperty("value", "1.2e5");

    await userEvent.keyboard("{ArrowLeft}-");

    await expect.element(el).toHaveProperty("value", "1.2e-5");
  });

  it("sanitizes numbers when using exponential format", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    await userEvent.keyboard("-000005eeee00005");

    await expect.element(el).toHaveProperty("value", "-5e5");
  });

  it("increments correctly with exponential numbers", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    await userEvent.keyboard("2e-2");

    await expect.element(el).toHaveProperty("value", "2e-2");

    await userEvent.keyboard("{ArrowUp}");

    await expect.element(el).toHaveProperty("value", "1.02");
  });

  it("decrements correctly with exponential numbers", async () => {
    const { el } = await mount<Input>(<calcite-input step={5} type="number" />);

    await el.setFocus();
    await userEvent.keyboard("2e2");

    await expect.element(el).toHaveProperty("value", "2e2");

    await userEvent.keyboard("{ArrowDown}");

    await expect.element(el).toHaveProperty("value", "195");
  });

  it("allows deleting exponential number from decimal and adding trailing zeros", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    await userEvent.keyboard("2.100e10");

    await expect.element(el).toHaveProperty("value", "2.1e10");
    expect(page.getBySelector("calcite-input input")).toHaveDisplayValue("2.1e10");

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveProperty("value", "2.1e1");
    expect(page.getBySelector("calcite-input input")).toHaveDisplayValue("2.1e1");

    await userEvent.keyboard("{Backspace}");

    await expect.element(el).toHaveProperty("value", "");
    await expect.element(page.getBySelector("calcite-input input")).toHaveDisplayValue("2.1e");

    await userEvent.keyboard("{Backspace}");
    await userEvent.keyboard("000");

    await expect.element(el).toHaveProperty("value", "2.1000");
    expect(page.getBySelector("calcite-input input")).toHaveDisplayValue("2.1000");
  });

  it("disallows typing any non-numeric characters with shift modifier key down", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);
    const nonELetterKeys = letterKeys.filter((key) => key !== "e");

    await el.setFocus();

    for (let i = 0; i < nonELetterKeys.length; i++) {
      await userEvent.keyboard(`{Shift>}${nonELetterKeys[i]}{/Shift}`);

      await expect.element(el).toHaveProperty("value", "");
      expect(page.getBySelector("calcite-input input")).toHaveDisplayValue("");
    }
  });

  it("allows typing numeric characters with shift modifier key down (#6854)", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);
    const numberKeysExcludingZero = numberKeys.slice(1);

    await el.setFocus();

    let result = "";
    for (let i = 0; i < numberKeysExcludingZero.length; i++) {
      await userEvent.keyboard(`{Shift>}${numberKeysExcludingZero[i]}{/Shift}`);
      result += numberKeysExcludingZero[i];

      await expect.element(el).toHaveProperty("value", result);
      expect(page.getBySelector("calcite-input input")).toHaveDisplayValue(result);
    }
  });

  it("allows shift tabbing", async () => {
    await mount<Input>(
      <div>
        <calcite-input id="1" type="number" />
        <calcite-input id="2" type="number" />
      </div>,
    );

    const inputs = page.getBySelector("calcite-input");

    await userEvent.keyboard("{Tab}{Tab}");

    await expect.element(inputs.last()).toHaveFocus();

    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");

    await expect.element(inputs.first()).toHaveFocus();
  });

  it("typing zero and then a non-zero number sets and emits the non-zero number", async () => {
    const inputEventHandler = vi.fn();
    const { el } = await mount<Input>(
      <calcite-input oncalciteInputInput={inputEventHandler} type="number" />,
    );

    await el.setFocus();
    await userEvent.keyboard("0");

    await expect.element(el).toHaveProperty("value", "0");
    expect(inputEventHandler).toHaveBeenCalledTimes(1);

    await userEvent.keyboard("1");

    await expect.element(el).toHaveProperty("value", "1");
    expect(inputEventHandler).toHaveBeenCalledTimes(2);
  });

  it("allows any valid number", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);

    await el.setFocus();
    await userEvent.keyboard("1.005");

    await expect.element(el).toHaveProperty("value", "1.005");
  });

  it("allows negative numbers after clearing value with an empty string", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" value="1" />);

    el.value = "";

    await expect.element(el).toHaveProperty("value", "");

    await el.setFocus();
    await userEvent.keyboard("-123");

    await expect.element(el).toHaveProperty("value", "-123");
  });

  it("don't restrict where minus signs can be typed, but cap them at 2 in the input", async () => {
    const { el } = await mount(<calcite-input type="number" />);
    const input = await page.getByRole("textbox");

    await userEvent.keyboard("{Tab}1--2---3");

    await expect.element(el).toHaveProperty("value", "");
    await expect.element(input).toHaveDisplayValue("1--23");

    await userEvent.keyboard("{Home}");
    await userEvent.keyboard("----");

    await expect.element(el).toHaveProperty("value", "");
    await expect.element(input).toHaveDisplayValue("1--23");
  });

  it("releases numeric errors when switching to a textual type", async () => {
    const { el } = await mount<Input>(<calcite-input type="number" />);
    const input = page.getByRole("textbox");

    await userEvent.keyboard("{Tab}1e");
    await expect.element(el).toHaveValidity(badInputOptionalValidity);

    el.type = "text";
    await expect.element(el).toHaveValidity(validValidity);
    await input.fill("not a number");
    await expect.element(el).toHaveProperty("value", "not a number");
    await expect.element(el).toHaveValidity(validValidity);
  });

  it("clears numeric errors when built-in inline editing is cancelled", async () => {
    const { el } = await mount(<calcite-input inline-edit type="number" value="4" />);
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
    const { component, el } = await mount<Input>(<calcite-input min={5} type="number" />);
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
      const el = target as Input["el"];
      return {
        value: el.value,
        valid: el.validity.valid,
        valueMissing: el.validity.valueMissing,
        customError: el.validity.customError,
        badInput: el.validity.badInput,
      };
    });
    const { el } = await mount(
      <calcite-input oncalciteInputInput={inputSpy} required type="number" />,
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
      const el = target as Input["el"];
      return {
        value: el.value,
        valid: el.validity.valid,
        valueMissing: el.validity.valueMissing,
        customError: el.validity.customError,
        badInput: el.validity.badInput,
      };
    });
    const { el } = await mount(
      <calcite-input oncalciteInputChange={changeSpy} required type="number" />,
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

  it.each(["", "4"])("clears invalid text on form reset to %j", async (defaultValue) => {
    await mount(
      <form>
        <calcite-input type="number" value={defaultValue} />
        <button type="reset">Reset</button>
      </form>,
    );
    const el = page.getBySelector("calcite-input");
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
    const { el } = await mount(<calcite-input type="number" />);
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

  it("typed expressions with trailing e triggers valid:false", async () => {
    await mount(<calcite-input required type="number" />);
    const el = page.getBySelector("calcite-input");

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

  it("user-entered invalid minus sign expressions trigger valid:false", async () => {
    await mount(
      <form>
        <calcite-input required type="number" />
        <button type="submit">Submit</button>
      </form>,
    );
    const el = page.getBySelector("calcite-input");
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

  it("doesn't restrict where minus signs can be typed, but caps them at 2 in the input", async () => {
    const { el } = await mount(<calcite-input type="number" />);
    const input = await page.getByRole("textbox");

    await userEvent.keyboard("{Tab}1--2---3");

    await expect.element(el).toHaveProperty("value", "");
    await expect.element(input).toHaveDisplayValue("1--23");

    await userEvent.keyboard("{Home}");
    await userEvent.keyboard("----");

    await expect.element(el).toHaveProperty("value", "");
    await expect.element(input).toHaveDisplayValue("1--23");
  });

  it.each(["-", ".", ",", "+", "e", "1.", "1.3e", "2-"])(
    "resets validity for invalid value %s when default input event is prevented and input is optional",
    async (value) => {
      const inputSpy = vi.fn((event: Event) => {
        event.preventDefault();
      });
      const { el } = await mount<Input>(
        <calcite-input oncalciteInputInput={inputSpy} type="number" />,
      );

      await expect.element(el).toHaveProperty("value", "");
      await expect.element(el).toHaveValidity(validValidity);

      await userEvent.keyboard(`{Tab}${value}`);

      await expect.element(el).toHaveProperty("value", "");
      await expect.element(el).toHaveValidity(validValidity);
    },
  );
});

it("input event fires when number ends with a decimal", async () => {
  const inputEventHandler = vi.fn();
  const { el } = await mount<Input>(
    <calcite-input oncalciteInputInput={inputEventHandler} type="number" value="1.2" />,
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
      const { el } = await mount(
        <calcite-input lang={locale} type="number" value={expectedValue} />,
      );
      const input = page.getBySelector("calcite-input input");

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
      const { el } = await mount<Input>(
        <calcite-input group-separator lang={locale} type="number" value={expectedValue} />,
      );
      const input = page.getBySelector("calcite-input input");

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
      const { el } = await mount(<calcite-input lang={locale} type="number" />);
      const input = page.getBySelector("calcite-input input");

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
      const { el } = await mount(<calcite-input lang={locale} type="number" />);
      const input = page.getBySelector("calcite-input input");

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
      const { el } = await mount<Input>(
        <div>
          <calcite-input lang={locale} type="number" />
          <input id="external" onInput={handleExternalInput} />
        </div>,
      );

      const external = page.getBySelector("#external");

      const internalInput = page.getBySelector("calcite-input input");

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
      const { el } = await mount<Input>(<calcite-input lang={locale} type="number" />);

      const input = page.getBySelector("calcite-input input");
      await el.setFocus();

      await userEvent.keyboard(`0${decimalSeparator}0000`);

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
      const { el } = await mount<Input>(<calcite-input lang={locale} type="number" />);
      const input = page.getBySelector("calcite-input input");
      await el.setFocus();

      await userEvent.keyboard(`0${decimalSeparator}01`);

      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}01`);

      await userEvent.keyboard("{Backspace}");

      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}0`);

      await userEvent.keyboard("{Backspace}");

      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}`);

      await userEvent.keyboard("01");

      await expect.element(input).toHaveProperty("value", `0${decimalSeparator}01`);
    });

    it(`should sanitize leading decimal zeros on initial render ${locale} locale`, async () => {
      await mount(<calcite-input lang={locale} type="number" value="0.0000" />);
      const input = page.getBySelector("calcite-input input");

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
          const { el } = await mount<Input>(
            <calcite-input
              groupSeparator={useGrouping}
              lang={locale}
              type="number"
              value={value}
            />,
          );
          const input = page.getByRole("textbox");

          await expect.element(el).toHaveProperty("value", value);
          await expect.element(input).toHaveValue(localizedValue);

          await el.selectText();
          await userEvent.keyboard(decimalSeparator);

          await expect.element(el).toHaveProperty("value", "");
          await expect.element(input).toHaveDisplayValue(decimalSeparator);

          await userEvent.keyboard("5");

          await expect.element(el).toHaveProperty("value", "0.5");
          await expect.element(input).toHaveDisplayValue(`0${decimalSeparator}5`);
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
          <calcite-input
            groupSeparator={useGrouping}
            lang={locale}
            type="number"
            value={integerValue}
          />,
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

        const { el } = await mount<Input>(
          <calcite-input
            groupSeparator={useGrouping}
            lang={locale}
            type="number"
            value="12345.67"
          />,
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

        const { el } = await mount<Input>(
          <calcite-input
            groupSeparator={useGrouping}
            lang={locale}
            type="number"
            value="-12345.67"
          />,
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

        const { el } = await mount<Input>(
          <calcite-input groupSeparator={useGrouping} lang={locale} type="number" value={value} />,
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
  });

  it(`allows negative, decimal numbers for ar locale`, async () => {
    const value = "-0001.0001";
    const { el } = await mount<Input>(<calcite-input lang="ar" type="number" />);

    await userEvent.keyboard(`{Tab}${value}{Tab}`);

    await expect.element(el).toHaveProperty("value", "-1.0001");
  });
});

describe("prefix and suffix", () => {
  it("does not apply an inline affix width when used standalone", async () => {
    const { el } = await mount<Input>(<calcite-input prefix-text="prefix" suffix-text="suffix" />);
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
    themed(() => mount("calcite-input"), {
      "--calcite-input-background-color": {
        shadowSelector: `input`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-border-color": {
        shadowSelector: `input`,
        targetProp: "borderColor",
      },
      "--calcite-input-shadow": {
        shadowSelector: `.${CSS.inputWrapper}`,
        targetProp: "boxShadow",
      },
    });
  });

  describe("with prefix and suffix", () => {
    themed(() => mount(<calcite-input prefix-text="prefix" suffix-text="suffix" />), {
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

  describe("with placeholder", () => {
    themed(() => mount(<calcite-input placeholder="placeholder" />), {
      "--calcite-input-placeholder-text-color": {
        shadowSelector: `input::placeholder`,
        targetProp: "color",
      },
    });
  });

  describe("with icon and value", () => {
    themed(() => mount(<calcite-input icon="layer" value="Forty two" />), {
      "--calcite-input-corner-radius": {
        shadowSelector: `.${CSS.wrapper}`,
        targetProp: "borderRadius",
      },
      "--calcite-input-icon-color": {
        shadowSelector: `.${CSS.inputIcon}`,
        targetProp: "color",
      },
      "--calcite-input-text-color": {
        shadowSelector: `input`,
        targetProp: "color",
      },
    });
  });

  describe("with icon, value and clearable", () => {
    themed(() => mount(<calcite-input clearable icon="layer" value="Forty two" />), {
      "--calcite-input-actions-background-color": {
        shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-actions-background-color-hover": {
        shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
        state: "hover",
      },
      "--calcite-input-actions-background-color-press": {
        shadowSelector: `.${CSS.clearButton} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
        state: { press: `calcite-input >>> .${CSS.clearButton} >>> .${ActionCSS.button}` },
      },
      "--calcite-input-actions-icon-color": {
        shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
        targetProp: "color",
      },
      "--calcite-input-actions-icon-color-hover": {
        shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
        targetProp: "color",
        state: "hover",
      },
      "--calcite-input-actions-icon-color-press": {
        shadowSelector: `.${CSS.clearButton} >>> calcite-icon`,
        targetProp: "color",
        state: { press: `calcite-input >>> .${CSS.clearButton} >>> calcite-icon` },
      },
    });
  });

  describe("with icon value and number type", () => {
    themed(() => mount(<calcite-input icon="layer" type="number" value="42" />), {
      "--calcite-input-actions-background-color": {
        shadowSelector: `.${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
      },
      "--calcite-input-actions-background-color-hover": {
        shadowSelector: `.${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
        state: "hover",
      },
      "--calcite-input-actions-background-color-press": {
        shadowSelector: `.${CSS.numberButtonItem} >>> .${ActionCSS.button}`,
        targetProp: "backgroundColor",
        state: { press: `calcite-input >>> .${CSS.numberButtonItem} >>> .${ActionCSS.button}` },
      },
      "--calcite-input-actions-icon-color": {
        shadowSelector: `.${CSS.numberButtonItem} >>> calcite-icon`,
        targetProp: "color",
      },
      "--calcite-input-actions-icon-color-hover": {
        shadowSelector: `.${CSS.numberButtonItem} >>> calcite-icon`,
        targetProp: "color",
        state: "hover",
      },
      "--calcite-input-actions-icon-color-press": {
        shadowSelector: `.${CSS.numberButtonItem} >>> calcite-icon`,
        targetProp: "color",
        state: { press: `calcite-input >>> .${CSS.numberButtonItem} >>> calcite-icon` },
      },
    });
  });

  describe("inline edit", () => {
    describe("without controls", () => {
      themed(() => mount(<calcite-input inline-edit="controls-disabled" value="Forty two" />), {
        "--calcite-input-inline-edit-background-color-hover": {
          shadowSelector: `.${CSS.inlineEdit}`,
          targetProp: "backgroundColor",
          state: "hover",
        },
      });
    });

    describe("with controls", () => {
      themed(
        async () => {
          const component = await mount(<calcite-input inline-edit value="Forty two" />);

          const input = page.getBySelector("calcite-input input");
          await userEvent.click(input);

          return component;
        },
        {
          "--calcite-input-inline-edit-control-background-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color",
          },
          "--calcite-input-inline-edit-control-background-color-hover": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color-hover",
            state: "hover",
          },
          "--calcite-input-inline-edit-control-background-color-press": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-background-color-press",
            state: { press: `calcite-input >>> .${InlineEditControlsCSS.confirmChanges}` },
          },
          "--calcite-input-inline-edit-control-corner-radius": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-corner-radius",
          },
          "--calcite-input-inline-edit-control-loader-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-loader-color",
          },
          "--calcite-input-inline-edit-control-text-color": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-text-color",
          },
          "--calcite-input-inline-edit-control-text-color-press": {
            shadowSelector: `.${InlineEditControlsCSS.confirmChanges}`,
            targetProp: "--calcite-action-text-color-press",
            state: { press: `calcite-input >>> .${InlineEditControlsCSS.confirmChanges}` },
          },
        },
      );
    });
  });
});
