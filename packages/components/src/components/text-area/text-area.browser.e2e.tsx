import { h } from "@arcgis/lumina";
import { describe, expect, it, onTestFinished } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import {
  accessible,
  defaults,
  disabled,
  focusable,
  globalProps,
  reflects,
  hidden,
  internalLabel,
  labelable,
  renders,
  t9n,
  formAssociated,
  themed,
} from "../../tests/common";
import { defaultValidity } from "../../tests/common/defaults";
import { CSS } from "./resources";
import type { TextArea } from "./text-area";
import { afterNextFrame } from "../../tests/utils/timing";
import { commands } from "../../tests/utils/commands";
import { waitForEvent } from "../../tests/common/utils";
import { mockConsole } from "../../tests/utils/logging";

describe("global props", () => {
  globalProps(
    () => mount<TextArea>(<calcite-text-area />),
    () => page.getBySelector("textarea"),
    {
      autofocus: true,
      spellcheck: false,
    },
  );
});

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-text-area", mountOptions));
});

describe("accessible", () => {
  accessible(() =>
    mount(<calcite-text-area label="test-label" max-length="50" name="something" required />),
  );
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-text-area"),
    [
      {
        propertyName: "limitText",
        defaultValue: false,
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "status",
        defaultValue: "idle",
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
      {
        propertyName: "wrap",
        defaultValue: "soft",
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-text-area"),
    [
      {
        propertyName: "columns",
        value: "10",
      },
      {
        propertyName: "limitText",
        value: true,
      },
      {
        propertyName: "rows",
        value: "50",
      },
      {
        propertyName: "scale",
        value: "s",
      },
      {
        propertyName: "status",
        value: "invalid",
      },
      {
        propertyName: "validationIcon",
        value: true,
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-text-area"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-text-area`));
});

describe("renders", () => {
  renders(() => mount("calcite-text-area"), { display: "inline-block" });
});

describe("is focusable", () => {
  focusable(() => mount("calcite-text-area"));
});

describe("translation support", () => {
  t9n(() => mount("calcite-text-area"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-text-area"));
});

describe("is form associated", () => {
  formAssociated(() => mount("calcite-text-area"), {
    testValue: "zion national park",
    expectedSubmitValue: "zion national park",
    submitsOnEnter: false,
    validation: true,
  });
});

describe("theme", () => {
  describe("default", () => {
    themed(() => mount(<calcite-text-area placeholder="hello" />), {
      "--calcite-text-area-background-color": [
        {
          shadowSelector: `.${CSS.textArea}`,
          targetProp: "backgroundColor",
        },
        {
          shadowSelector: `.${CSS.footer}`,
          targetProp: "backgroundColor",
        },
      ],
      "--calcite-text-area-border-color": {
        shadowSelector: `.${CSS.textArea}`,
        targetProp: "borderColor",
      },
      "--calcite-text-area-font-size": [
        {
          shadowSelector: `.${CSS.textArea}`,
          targetProp: "fontSize",
        },
        {
          shadowSelector: `.${CSS.footer}`,
          targetProp: "fontSize",
        },
      ],
      "--calcite-text-area-max-height": {
        shadowSelector: `.${CSS.textArea}`,
        targetProp: "maxHeight",
      },
      "--calcite-text-area-min-height": {
        shadowSelector: `.${CSS.textArea}`,
        targetProp: "minHeight",
      },
      "--calcite-text-area-text-color": {
        shadowSelector: `.${CSS.textArea}`,
        targetProp: "color",
      },
      "--calcite-text-area-placeholder-text-color": {
        shadowSelector: `.${CSS.textArea}::placeholder`,
        targetProp: "color",
      },
      "--calcite-text-area-corner-radius": {
        shadowSelector: `.${CSS.wrapper}`,
        targetProp: "borderRadius",
      },
      "--calcite-text-area-shadow": {
        shadowSelector: `.${CSS.wrapper}`,
        targetProp: "boxShadow",
      },
      "--calcite-text-area-footer-background-color": {
        shadowSelector: `.${CSS.footer}`,
        targetProp: "backgroundColor",
      },
    });
  });

  describe("max-chars", () => {
    themed(() => mount(<calcite-text-area max-length="10" />), {
      "--calcite-text-area-divider-color": {
        shadowSelector: `.${CSS.textArea}`,
        targetProp: "borderBlockEndColor",
      },
      "--calcite-text-area-footer-border-color": [
        {
          shadowSelector: `.${CSS.footer}`,
          targetProp: "borderBottomColor",
        },
        {
          shadowSelector: `.${CSS.footer}`,
          targetProp: "borderLeftColor",
        },
        {
          shadowSelector: `.${CSS.footer}`,
          targetProp: "borderRightColor",
        },
      ],
    });
  });

  describe("over limit", () => {
    themed(() => mount(<calcite-text-area max-length="4" value="12345" />), {
      "--calcite-text-area-character-limit-text-color": {
        shadowSelector: `.${CSS.characterLimit}`,
        targetProp: "color",
      },
    });
  });
});

it.each(["block", "flex", "grid"])(
  "does not grow on repeated key presses in a %s container",
  async (display) => {
    await mount(
      <div style={`display:${display};flex-direction:column;width:400px`}>
        <div>Before</div>
        <calcite-text-area label-text="Description" limit-text max-length="600" rows={3} />
        <div>After</div>
      </div>,
    );

    const host = page.getBySelector("calcite-text-area");
    const textArea = page.getByRole("textbox");
    await textArea.click();
    const initialHeight = textArea.element().getBoundingClientRect().height;
    const initialHostHeight = host.element().getBoundingClientRect().height;

    await userEvent.keyboard("aaaaaaaaaa");
    await expect.element(host).toHaveProperty("value", "aaaaaaaaaa");
    await afterNextFrame();

    const finalHeight = textArea.element().getBoundingClientRect().height;
    expect(Math.abs(finalHeight - initialHeight)).toBeLessThanOrEqual(1);
    expect(
      Math.abs(host.element().getBoundingClientRect().height - initialHostHeight),
    ).toBeLessThanOrEqual(1);
  },
);

describe("inside a dialog", () => {
  mockConsole();

  it.each(["both", "none"] as const)(
    "keeps its size while typing after opening and reopening with resize %s",
    async (resize) => {
      await page.viewport(1000, 800);
      const { el } = await mount<"calcite-dialog">(
        <calcite-dialog heading="Description" modal>
          <div style="display:flex;flex-direction:column">
            <div>Before</div>
            <calcite-text-area label-text="Description" max-length="600" resize={resize} rows={2} />
            <div>After</div>
          </div>
        </calcite-dialog>,
      );
      const host = page.getBySelector("calcite-text-area");
      const textArea = page.getByRole("textbox");

      for (let opening = 0; opening < 2; opening++) {
        const opened = waitForEvent(el, "calciteDialogOpen");
        el.open = true;
        await opened;
        const initialHeight = textArea.element().getBoundingClientRect().height;
        const initialHostHeight = host.element().getBoundingClientRect().height;

        await textArea.click();
        await userEvent.keyboard("aaaaaaaaaa");
        await expect.element(host).toHaveProperty("value", "aaaaaaaaaa".repeat(opening + 1));
        await afterNextFrame();

        expect(textArea.element().getBoundingClientRect().height).toBe(initialHeight);
        expect(host.element().getBoundingClientRect().height).toBe(initialHostHeight);

        const closed = waitForEvent(el, "calciteDialogClose");
        el.open = false;
        await closed;
      }
    },
  );
});

it.each(["both", "horizontal", "vertical", "none"] as const)(
  "keeps the footer, validation, and following content in flow when resizing %s",
  async (resize) => {
    await page.viewport(1000, 800);
    await mount(
      <div id="resize-fixture" style="width:400px;height:240px">
        <calcite-text-area
          label-text="Description"
          max-length="600"
          resize={resize}
          status="invalid"
          validation-message="This field is required"
        >
          <span slot="footer-start">Hint</span>
        </calcite-text-area>
        <div>After</div>
      </div>,
    );
    const fixture = page.getBySelector("#resize-fixture");
    const host = fixture.getBySelector("calcite-text-area");
    const textArea = host.getByRole("textbox");
    const footer = host.getBySelector("footer");
    const validation = host.getByText("This field is required", { exact: true });
    const after = fixture.getByText("After", { exact: true });

    function expectContainedContent(): void {
      const editorRect = textArea.element().getBoundingClientRect();
      const footerRect = footer.element().getBoundingClientRect();
      const validationRect = validation.element().getBoundingClientRect();
      const hostRect = host.element().getBoundingClientRect();
      expect(editorRect.bottom).toBeLessThanOrEqual(footerRect.top);
      expect(footerRect.bottom).toBeLessThanOrEqual(validationRect.top);
      expect(validationRect.bottom).toBeLessThanOrEqual(hostRect.bottom);
      expect(hostRect.bottom).toBeLessThanOrEqual(after.element().getBoundingClientRect().top);
      expect(footerRect.width).toBe(editorRect.width);
    }

    await expect.element(validation).toBeVisible();
    await expect.element(textArea).toHaveStyle({ resize });
    await afterNextFrame();
    expectContainedContent();
    await userEvent.hover(textArea);

    for (const direction of [1, -1]) {
      const initialRect = textArea.element().getBoundingClientRect();
      // Target the native resize grip just inside the textarea's bottom inline-end corner.
      await commands.mouseMove(initialRect.right - 3, initialRect.bottom - 3);
      await commands.mouseDown();
      await commands.mouseMove(
        initialRect.right - 3 + direction * 40,
        initialRect.bottom - 3 + direction * 60,
        {
          steps: 10,
        },
      );
      await commands.mouseUp();
      await afterNextFrame();

      const widthDirection = resize === "both" || resize === "horizontal" ? direction : 0;
      const heightDirection = resize === "both" || resize === "vertical" ? direction : 0;
      await expect
        .poll(() => Math.sign(textArea.element().getBoundingClientRect().width - initialRect.width))
        .toBe(widthDirection);
      await expect
        .poll(() =>
          Math.sign(textArea.element().getBoundingClientRect().height - initialRect.height),
        )
        .toBe(heightDirection);
      expectContainedContent();
    }
  },
);

it.each([1, 0.5])(
  "keeps the footer aligned when the editor's maximum width changes at scale %s",
  async (scale) => {
    const { el } = await mount<TextArea>(
      <div style={`transform:scale(${scale});transform-origin:top left`}>
        <calcite-text-area
          max-length="600"
          resize="none"
          style="width:400px;--calcite-text-area-max-width:300px"
        />
      </div>,
    );
    const footer = page.getBySelector("footer");
    const textArea = page.getByRole("textbox");

    await expect.element(textArea).toHaveStyle({ width: "300px" });
    await expect.element(footer).toHaveStyle({ width: "300px" });

    el.style.setProperty("--calcite-text-area-max-width", "240px");
    await expect.element(textArea).toHaveStyle({ width: "240px" });
    await expect.element(footer).toHaveStyle({ width: "240px" });

    el.style.removeProperty("--calcite-text-area-max-width");
    await expect.element(textArea).toHaveStyle({ width: "400px" });
    await expect.element(footer).toHaveStyle({ width: "400px" });
  },
);

it.each([
  { display: "flex", scale: 1 },
  { display: "grid", scale: 1 },
  { display: "flex", scale: 0.5 },
  { display: "grid", scale: 0.5 },
])(
  "keeps the host and footer aligned after horizontal shrinking in a stretched $display layout at scale $scale",
  async ({ display, scale }) => {
    await page.viewport(1000, 800);
    await mount(
      <div
        style={`display:${display};flex-direction:column;width:400px;transform:scale(${scale});transform-origin:top left`}
      >
        <calcite-text-area max-length="600" resize="horizontal" />
      </div>,
    );
    const host = page.getBySelector("calcite-text-area");
    const textArea = page.getByRole("textbox");
    const footer = page.getBySelector("footer");
    await expect.element(footer).toHaveStyle({ width: "400px" });
    const initialRect = textArea.element().getBoundingClientRect();

    await commands.mouseMove(initialRect.right - 3 * scale, initialRect.bottom - 3 * scale);
    await commands.mouseDown();
    onTestFinished(() => commands.mouseUp());
    await commands.mouseMove(initialRect.right - 83 * scale, initialRect.bottom - 3 * scale, {
      steps: 10,
    });
    await commands.mouseUp();

    await expect
      .poll(() => textArea.element().getBoundingClientRect().width)
      .toBeLessThan(initialRect.width);
    await expect
      .poll(
        () =>
          host.element().getBoundingClientRect().width -
          textArea.element().getBoundingClientRect().width,
      )
      .toBe(0);
    await expect
      .poll(
        () =>
          footer.element().getBoundingClientRect().width -
          textArea.element().getBoundingClientRect().width,
      )
      .toBe(0);
  },
);

it.each(
  [
    { layout: "column flex", parentStyle: "display:flex;flex-direction:column", height: "100%" },
    { layout: "row flex", parentStyle: "display:flex;align-items:stretch", height: "auto" },
    {
      layout: "grid",
      parentStyle: "display:grid;grid-template-rows:auto minmax(0,1fr) auto",
      height: "100%",
    },
  ].flatMap((layout) => (["vertical", "both"] as const).map((resize) => ({ ...layout, resize }))),
)(
  "follows native resize constraints in $layout when resizing $resize",
  async ({ parentStyle, height, resize }) => {
    await page.viewport(1000, 800);
    const targetStyle = `width:100%;height:${height};flex:1 1 auto;min-height:0;box-sizing:border-box`;
    const layoutStyle = `width:400px;height:300px;${parentStyle}`;
    await mount(
      <div style="display:flex;gap:32px">
        <div id="calcite-resize-layout" style={layoutStyle}>
          {height !== "auto" && <div style="flex:none">Before</div>}
          <calcite-text-area
            label-text="Description"
            max-length="600"
            resize={resize}
            status="invalid"
            style={targetStyle}
            validation-message="This field is required"
          />
          {height !== "auto" && <div style="flex:none">After</div>}
        </div>
        <div id="native-resize-layout" style={layoutStyle}>
          {height !== "auto" && <div style="flex:none">Before</div>}
          <textarea aria-label="Native description" style={`${targetStyle};resize:${resize}`} />
          {height !== "auto" && <div style="flex:none">After</div>}
        </div>
      </div>,
    );
    const host = page.getBySelector("calcite-text-area");
    const textArea = host.getByRole("textbox");
    const nativeTextArea = page.getByRole("textbox", { name: "Native description" });
    const footer = host.getBySelector("footer");
    const validation = host.getByText("This field is required", { exact: true });

    await expect.element(validation).toBeVisible();
    await expect.element(footer).toHaveStyle({ width: "400px" });

    for (const direction of [1, -1]) {
      const initialHostRect = host.element().getBoundingClientRect();
      const changes = [];

      for (const editor of [nativeTextArea, textArea]) {
        const initialRect = editor.element().getBoundingClientRect();
        const initialInlineHeight = editor.element().style.height;
        await commands.mouseMove(initialRect.right - 3, initialRect.bottom - 3);
        await commands.mouseDown();
        onTestFinished(() => commands.mouseUp());
        await commands.mouseMove(
          initialRect.right - 3 + (resize === "both" ? direction * 60 : 0),
          initialRect.bottom - 3 + direction * 60,
          { steps: 10 },
        );
        await commands.mouseUp();
        await expect.poll(() => editor.element().style.height).not.toBe(initialInlineHeight);
        await afterNextFrame();

        const resizedRect = editor.element().getBoundingClientRect();
        changes.push({
          width: resizedRect.width - initialRect.width,
          height: resizedRect.height - initialRect.height,
        });
      }

      const [nativeChange, editorChange] = changes;
      expect(editorChange).toEqual(nativeChange);
      const resizedHostRect = host.element().getBoundingClientRect();
      expect(resizedHostRect.width - initialHostRect.width).toBe(nativeChange.width);
      expect(resizedHostRect.height - initialHostRect.height).toBe(nativeChange.height);

      await expect
        .poll(
          () =>
            footer.element().getBoundingClientRect().width -
            textArea.element().getBoundingClientRect().width,
        )
        .toBe(0);
      const editorRect = textArea.element().getBoundingClientRect();
      const footerRect = footer.element().getBoundingClientRect();
      const validationRect = validation.element().getBoundingClientRect();
      expect(editorRect.width).toBe(resizedHostRect.width);
      expect(editorRect.bottom).toBe(footerRect.top);
      expect(footerRect.bottom).toBeLessThanOrEqual(validationRect.top);
      expect(validationRect.bottom).toBeLessThanOrEqual(resizedHostRect.bottom);
    }
  },
);

it.each(["inline", "stylesheet"])(
  "fills a fixed %s height when value and footer change together with resizing disabled",
  async (source) => {
    const { el } = await mount<TextArea>(
      <div>
        <style>{".text-area-fixed-height { height: 200px; }"}</style>
        <calcite-text-area
          class={source === "stylesheet" ? "text-area-fixed-height" : undefined}
          label-text="Description"
          resize="none"
          style={source === "inline" ? "height:200px" : undefined}
        />
      </div>,
    );
    const textArea = page.getByRole("textbox");
    const initialHeight = textArea.element().getBoundingClientRect().height;

    el.value = "a";
    el.maxLength = 600;
    const footer = page.getBySelector("footer");
    await expect.element(textArea).toHaveProperty("value", "a");
    await expect.element(footer).toBeVisible();
    await afterNextFrame();

    const editorRect = textArea.element().getBoundingClientRect();
    const footerRect = footer.element().getBoundingClientRect();
    expect(el.getBoundingClientRect().height).toBe(200);
    expect(editorRect.height).toBeLessThan(initialHeight);
    expect(editorRect.bottom).toBe(footerRect.top);
    expect(footerRect.bottom).toBe(el.getBoundingClientRect().bottom);
  },
);

it.each(["auto", "0px"])(
  "keeps its height after non-value updates and typing in a flex container with height %s",
  async (height) => {
    const { el } = await mount<TextArea>(
      <div style={`display:flex;width:400px;height:${height}`}>
        <calcite-text-area label-text="Description" max-length="600" resize="none" rows={2} />
      </div>,
    );
    const textArea = page.getByRole("textbox");
    const initialHeight = textArea.element().getBoundingClientRect().height;

    el.loading = true;
    el.placeholder = "Updated description";
    el.status = "valid";
    await expect.element(textArea).toHaveAttribute("placeholder", "Updated description");
    await afterNextFrame();
    expect(textArea.element().getBoundingClientRect().height).toBe(initialHeight);

    await textArea.click();
    await userEvent.keyboard("aaaaaaaaaa");
    await expect.element(el).toHaveProperty("value", "aaaaaaaaaa");
    await afterNextFrame();
    expect(textArea.element().getBoundingClientRect().height).toBe(initialHeight);
  },
);

it("continues following native resizing in RTL after reconnecting", async () => {
  await page.viewport(1000, 800);
  const { el, container } = await mount<TextArea>(
    <calcite-text-area
      dir="rtl"
      id="reconnected-text-area"
      label-text="Description"
      max-length="600"
      style="width:400px;height:240px"
    />,
  );
  el.remove();
  container.append(el);
  await afterNextFrame();

  const host = page.getBySelector("#reconnected-text-area");
  const textArea = host.getByRole("textbox");
  await expect.element(textArea).toHaveStyle({ resize: "both" });
  await userEvent.hover(textArea);
  const initialRect = textArea.element().getBoundingClientRect();
  await commands.mouseMove(initialRect.left + 3, initialRect.bottom - 3);
  await commands.mouseDown();
  await commands.mouseMove(initialRect.left - 37, initialRect.bottom + 57, { steps: 10 });
  await commands.mouseUp();
  await afterNextFrame();

  await expect
    .poll(() => textArea.element().getBoundingClientRect().width)
    .toBe(initialRect.width + 40);
  await expect
    .poll(() => textArea.element().getBoundingClientRect().height)
    .toBeGreaterThan(initialRect.height);
  const resizedRect = textArea.element().getBoundingClientRect();
  expect(el.getBoundingClientRect().width).toBe(resizedRect.width);
  expect(el.getBoundingClientRect().bottom).toBe(
    host.getBySelector("footer").element().getBoundingClientRect().bottom,
  );
});

it("honors updated rows without subtracting footer or validation space from intrinsic height", async () => {
  const { el } = await mount<TextArea>(<calcite-text-area label-text="Description" rows={3} />);
  const textArea = page.getByRole("textbox");
  const initialHeight = textArea.element().getBoundingClientRect().height;

  el.rows = 6;
  await expect.element(textArea).toHaveProperty("rows", 6);
  await afterNextFrame();
  const rowsHeight = textArea.element().getBoundingClientRect().height;
  expect(rowsHeight).toBeGreaterThan(initialHeight);

  el.maxLength = 600;
  await expect.element(page.getBySelector("footer")).toBeVisible();
  await afterNextFrame();
  expect(textArea.element().getBoundingClientRect().height).toBe(rowsHeight);

  el.validationMessage = "This field is required";
  el.status = "invalid";
  await expect.element(page.getByText("This field is required", { exact: true })).toBeVisible();
  await afterNextFrame();
  expect(textArea.element().getBoundingClientRect().height).toBe(rowsHeight);
});

it("continues filling a percentage-sized container when the parent resizes", async () => {
  await mount(
    <div id="sizing-container" style="width:400px;height:240px">
      <calcite-text-area label-text="Description" max-length="600" />
    </div>,
  );
  const host = page.getBySelector("calcite-text-area");
  const textArea = page.getByRole("textbox");
  const initialHeight = textArea.element().getBoundingClientRect().height;

  const parent = page.getBySelector("#sizing-container").element();
  parent.style.width = "480px";
  parent.style.height = "320px";
  await afterNextFrame();

  const hostRect = host.element().getBoundingClientRect();
  expect(hostRect.width).toBe(480);
  expect(hostRect.height).toBe(320);
  expect(textArea.element().getBoundingClientRect().height - initialHeight).toBe(80);
  expect(textArea.element().getBoundingClientRect().width).toBe(480);
});
