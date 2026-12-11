import { h, type JsxNode, LitElement, property } from "@arcgis/lumina";
import { beforeEach, afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { html, type PropertyValues } from "lit";
import * as focusTrap from "focus-trap";
import { type Locator, page, userEvent } from "vitest/browser";
import { createRef } from "lit/directives/ref.js";
import { type GlobalTestProps } from "../tests/utils/types";
import { type CalciteConfig, clearConfig } from "../utils/config";
import { type FocusTrap, useFocusTrap, type UseFocusTrapOptions } from "./useFocusTrap";
import { afterFocusShiftDelay } from "../tests/utils/focus-trap";
import { logger } from "../utils/logger";

vi.mock("focus-trap", { spy: true });

type TestGlobal = GlobalTestProps<{ calciteConfig?: Pick<CalciteConfig, "focusTrapStack"> }>;

class Test extends LitElement {
  static tagName = "focus-trap";

  @property() open? = false;

  focusTrap = useFocusTrap<this>({
    triggerProp: "open",
  })(this);

  private onClick() {
    this.open = false;
  }

  override updated(changes: PropertyValues<this>): void {
    if (changes.has("open")) {
      if (this.open) {
        this.focusTrap.activate();
      } else {
        this.focusTrap.deactivate();
      }
    }
  }

  override render(): JsxNode {
    return (
      <div>
        {this.open ? (
          <button onClick={this.onClick} type="button">
            close me!
          </button>
        ) : null}
      </div>
    );
  }
}

it("focusTrapComponent lifecycle", async () => {
  const { el, component } = await mount(Test);

  expect(component.focusTrap._instance).toBeUndefined();
  expect(component.focusTrap.active).toBe(false);
  expect(component.focusTrap.paused).toBe(false);

  el.open = true;
  await component.updateComplete;
  const activateSpy = vi.spyOn(component.focusTrap._instance!, "activate");
  const deactivateSpy = vi.spyOn(component.focusTrap._instance!, "deactivate");
  const updateContainerElsSpy = vi.spyOn(component.focusTrap._instance!, "updateContainerElements");

  component.focusTrap.activate();
  expect(activateSpy).toHaveBeenCalledTimes(1);

  component.focusTrap.updateContainerElements();
  expect(updateContainerElsSpy).toHaveBeenCalledTimes(1);

  component.focusTrap.deactivate();
  expect(deactivateSpy).toHaveBeenCalledTimes(1);
});

describe("activation readiness", () => {
  const target = () => page.getByRole("button", { name: "inside trap" });
  const outside = () => page.getByRole("button", { name: "outside trap" });

  class ReadinessTest extends LitElement {
    static tagName = "focus-trap-readiness";

    @property({ type: Boolean }) open = false;

    @property() focusTrapDisabled = false;

    focusTrapOptions?: UseFocusTrapOptions["focusTrapOptions"];

    focusTrap = useFocusTrap({
      focusTrapOptions: { delayInitialFocus: false },
    })(this);

    override connectedCallback(): void {
      if (this.open) {
        this.focusTrap.activate();
      }
    }

    override render(): JsxNode {
      return this.open ? <button type="button">inside trap</button> : null;
    }
  }

  it("focuses the target when activated before the first render", async () => {
    await mount(html`<focus-trap-readiness open></focus-trap-readiness>`, {
      dynamicComponents: [ReadinessTest],
    });

    await expect.element(target()).toHaveFocus();
  });

  it("focuses the target after a pending update", async () => {
    const { el, component } = await mount(ReadinessTest);

    el.open = true;
    component.focusTrap.activate();

    await expect.element(target()).toHaveFocus();
  });

  it("focuses the target immediately when the host is already rendered", async () => {
    const { el, component } = await mount(ReadinessTest);

    el.open = true;
    await component.updateComplete;
    component.focusTrap.activate();

    expect(target()).toHaveFocus();
  });

  it("keeps the later trap on top when an earlier trap is activated again while waiting for a render", async () => {
    const first = await mount(ReadinessTest);
    const second = await mount(ReadinessTest);
    const secondTarget = page
      .elementLocator(second.el)
      .getByRole("button", { name: "inside trap" });

    second.el.open = true;
    await second.component.updateComplete;

    first.el.open = true;
    first.component.focusTrap.activate();
    second.component.focusTrap.activate();
    first.component.focusTrap.activate();
    await first.component.updateComplete;

    await expect.element(secondTarget).toHaveFocus();
    await userEvent.keyboard("{Tab}");
    await expect.element(secondTarget).toHaveFocus();

    second.component.focusTrap.deactivate();
    await expect
      .element(page.elementLocator(first.el).getByRole("button", { name: "inside trap" }))
      .toHaveFocus();
  });

  it("reports a failed queued activation and continues to the next trap", async ({
    onTestFinished,
  }) => {
    const error = new Error("failed to select initial focus");
    const log = vi.spyOn(logger, "error").mockImplementation(() => {});
    onTestFinished(() => log.mockRestore());
    const first = await mount(ReadinessTest);
    const failing = await mount(ReadinessTest);
    const last = await mount(ReadinessTest);
    failing.component.focusTrapOptions = {
      initialFocus: () => {
        throw error;
      },
    };
    first.el.open = true;
    failing.el.open = true;
    last.el.open = true;

    first.component.focusTrap.activate();
    failing.component.focusTrap.activate();
    last.component.focusTrap.activate();
    await first.component.updateComplete;

    await vi.waitFor(() =>
      expect(log).toHaveBeenCalledWith(
        `[${failing.el.localName}] Focus trap activation failed.`,
        error,
      ),
    );
    await expect
      .element(page.elementLocator(last.el).getByRole("button", { name: "inside trap" }))
      .toHaveFocus();

    last.component.focusTrap.deactivate();
    await expect
      .element(page.elementLocator(first.el).getByRole("button", { name: "inside trap" }))
      .toHaveFocus();
  });

  it("releases a later trap when an earlier request is canceled before rendering", async () => {
    const first = await mount(ReadinessTest);
    const second = await mount(ReadinessTest);
    second.el.open = true;
    await second.component.updateComplete;

    first.el.open = true;
    first.component.focusTrap.activate();
    second.component.focusTrap.activate();
    first.component.focusTrap.deactivate();
    await first.component.updateComplete;

    await expect
      .element(page.elementLocator(second.el).getByRole("button", { name: "inside trap" }))
      .toHaveFocus();
  });

  async function mountWithOutsideButtons(options?: UseFocusTrapOptions["focusTrapOptions"]) {
    const mounted = await mount(
      html`
        <button type="button">outside trap</button>
        <button type="button">next outside button</button>
        <focus-trap-readiness></focus-trap-readiness>
      `,
      { dynamicComponents: [ReadinessTest] },
    );
    mounted.component.focusTrapOptions = options;
    await userEvent.keyboard("{Tab}");
    await expect.element(outside()).toHaveFocus();
    return mounted;
  }

  it.for(["default", "custom callback"] as const)(
    "returns focus to the opener when focus changes during a pending render (%s)",
    async (mode) => {
      const setReturnFocus = vi.fn((opener: HTMLElement | SVGElement) => opener);
      const { el, component } = await mountWithOutsideButtons({
        setReturnFocus: mode === "custom callback" ? setReturnFocus : undefined,
      });

      el.open = true;
      component.focusTrap.activate();
      page.getByRole("button", { name: "next outside button" }).element().focus();

      await expect.element(target()).toHaveFocus();
      component.focusTrap.deactivate();
      await expect.element(outside()).toHaveFocus();

      expect(setReturnFocus.mock.calls).toEqual(
        mode === "custom callback" ? [[outside().element()]] : [],
      );
    },
  );

  it("runs the custom check after rendering and waits for it before trapping focus", async () => {
    const ready = Promise.withResolvers<void>();
    const checkCanFocusTrap = vi.fn(() => {
      expect(target()).toBeInTheDocument();
      return ready.promise;
    });
    const { el, component } = await mountWithOutsideButtons({ checkCanFocusTrap });
    const extraContainer = page.getByRole("button", { name: "next outside button" }).element();
    component.focusTrap.setExtraContainers([extraContainer]);

    el.open = true;
    component.focusTrap.activate();

    await vi.waitFor(() =>
      expect(checkCanFocusTrap).toHaveBeenCalledExactlyOnceWith([el, extraContainer]),
    );
    expect(outside()).toHaveFocus();
    ready.resolve();
    await expect.element(target()).toHaveFocus();
  });

  it.for(["deactivate", "deactivateTrap", "disable", "disconnect"] as const)(
    "does not trap focus when asked to %s during a pending render",
    async (action) => {
      const { el, component } = await mountWithOutsideButtons();

      el.open = true;
      component.focusTrap.activate();
      if (action === "deactivate" || action === "deactivateTrap") {
        component.focusTrap[action]();
      } else if (action === "disable") {
        el.focusTrapDisabled = true;
      } else {
        el.remove();
      }

      await component.updateComplete;
      await userEvent.keyboard("{Tab}");
      await expect.element(page.getByRole("button", { name: "next outside button" })).toHaveFocus();
    },
  );

  it("does not let an old custom check finish a newer activation", async () => {
    const first = Promise.withResolvers<void>();
    const second = Promise.withResolvers<void>();
    const checkCanFocusTrap = vi.fn(() => second.promise).mockReturnValueOnce(first.promise);
    const { el, component } = await mountWithOutsideButtons({ checkCanFocusTrap });

    el.open = true;
    await component.updateComplete;
    component.focusTrap.activate();
    component.focusTrap.deactivate();
    component.focusTrap.activate();

    first.resolve();
    await first.promise;
    expect(outside()).toHaveFocus();

    second.resolve();
    await expect.element(target()).toHaveFocus();
  });

  it("reports a failed render and does not trap focus", async ({ onTestFinished }) => {
    const error = new Error("render failed");
    const log = vi.spyOn(logger, "error").mockImplementation(() => {});
    const { el, component } = await mountWithOutsideButtons();
    const render = vi
      .spyOn(component, "updateComplete", "get")
      .mockImplementationOnce(() => Promise.reject(error));
    onTestFinished(() => {
      log.mockRestore();
      render.mockRestore();
    });

    el.open = true;
    component.focusTrap.activate();

    await vi.waitFor(() => expect(log).toHaveBeenCalledWith(expect.any(String), error));
    expect(outside()).toHaveFocus();
  });
});

it("reports active and paused state across trap lifecycle and reconnection", async () => {
  const { el: firstEl, component: first } = await mount(Test);
  const { el: secondEl, component: second } = await mount(Test);
  const parent = firstEl.parentNode;
  if (!parent) {
    throw new Error("Mounted focus trap must have a parent");
  }

  firstEl.open = true;
  await first.updateComplete;
  expect(first.focusTrap.active).toBe(true);
  expect(first.focusTrap.paused).toBe(false);

  secondEl.open = true;
  await second.updateComplete;
  expect(first.focusTrap.active).toBe(true);
  expect(first.focusTrap.paused).toBe(true);
  expect(second.focusTrap.active).toBe(true);
  expect(second.focusTrap.paused).toBe(false);

  secondEl.open = false;
  await second.updateComplete;
  expect(first.focusTrap.active).toBe(true);
  expect(first.focusTrap.paused).toBe(false);
  expect(second.focusTrap.active).toBe(false);
  expect(second.focusTrap.paused).toBe(false);

  firstEl.remove();
  expect(first.focusTrap.active).toBe(false);
  expect(first.focusTrap.paused).toBe(false);

  parent.appendChild(firstEl);
  expect(first.focusTrap.active).toBe(true);
  expect(first.focusTrap.paused).toBe(false);

  firstEl.open = false;
  await first.updateComplete;
  expect(first.focusTrap.active).toBe(false);
});

describe("configuration", () => {
  beforeEach(() => {
    clearConfig();
    vi.clearAllMocks();
  });

  afterAll(() => {
    clearConfig();
    delete (globalThis as TestGlobal).calciteConfig;
  });

  it("supports custom global trap stack", async () => {
    const createFocusTrapSpy = vi.mocked(focusTrap.createFocusTrap);
    const customFocusTrapStack: FocusTrap[] = [];

    (globalThis as TestGlobal).calciteConfig = {
      focusTrapStack: customFocusTrapStack,
    };

    const { el, component } = await mount(Test);

    expect(createFocusTrapSpy).not.toHaveBeenCalled();
    expect(customFocusTrapStack).toHaveLength(0);

    el.open = true;
    await component.updateComplete;

    expect(createFocusTrapSpy).toHaveBeenLastCalledWith(
      expect.anything(),
      expect.objectContaining({
        trapStack: customFocusTrapStack,
      }),
    );
    expect(customFocusTrapStack).toHaveLength(1);

    el.open = false;
    await component.updateComplete;
    expect(customFocusTrapStack).toHaveLength(0);

    el.open = true;
    await component.updateComplete;
    expect(customFocusTrapStack).toHaveLength(1);
  });
});

describe("focusTrapDisabledOverride", () => {
  let override = false;

  class FocusTrapDisabledOverride extends LitElement {
    static tagName = "focus-trap-disabled-override";

    @property() open? = false;

    focusTrap = useFocusTrap<this>({
      triggerProp: "open",
    })(this);

    focusTrapDisabled = false;

    focusTrapDisabledOverride(): boolean {
      return override;
    }

    private onClick() {
      this.open = false;
    }

    override updated(changes: PropertyValues<this>): void {
      if (changes.has("open")) {
        if (this.open) {
          this.focusTrap.activate();
        } else {
          this.focusTrap.deactivate();
        }
      }
    }

    override render(): JsxNode {
      return (
        <div>
          {this.open ? (
            <button onClick={this.onClick} type="button">
              close me!
            </button>
          ) : null}
        </div>
      );
    }
  }

  it("should activate focus trap when focusTrapDisabledOverride returns false", async () => {
    const { el, component } = await mount(FocusTrapDisabledOverride);
    el.open = true;
    await component.updateComplete;
    const activateSpy = vi.spyOn(component.focusTrap._instance!, "activate");
    override = false;

    component.focusTrap.activate();

    expect(activateSpy).toHaveBeenCalledTimes(1);
  });

  it("should not activate focus trap when focusTrapDisabledOverride returns true", async () => {
    const { el, component } = await mount(FocusTrapDisabledOverride);
    el.open = true;
    await component.updateComplete;
    const activateSpy = vi.spyOn(component.focusTrap._instance!, "activate");
    override = true;

    component.focusTrap.activate();

    expect(activateSpy).toHaveBeenCalledTimes(0);
  });

  it("does not activate when focusTrapDisabled becomes false and triggerProp is false", async () => {
    class FocusTrapDisabledTriggerGuard extends LitElement {
      @property() open = false;

      @property() focusTrapDisabled = false;

      focusTrap = useFocusTrap<this>({
        triggerProp: "open",
      })(this);

      override updated(changes: PropertyValues<this>): void {
        if (changes.has("open")) {
          if (this.open) {
            this.focusTrap.activate();
          } else {
            this.focusTrap.deactivate();
          }
        }
      }

      override render(): JsxNode {
        return <button type="button">trap target</button>;
      }
    }

    const { el, component } = await mount(FocusTrapDisabledTriggerGuard);

    expect(component.focusTrap._instance).toBeUndefined();

    el.focusTrapDisabled = true;
    await component.updateComplete;

    el.focusTrapDisabled = false;
    await component.updateComplete;

    expect(component.focusTrap._instance).toBeUndefined();
  });

  it("activates when focusTrapDisabled becomes false and triggerProp is true", async () => {
    class FocusTrapDisabledTriggerEnabled extends LitElement {
      @property() open = false;

      @property() focusTrapDisabled = false;

      focusTrap = useFocusTrap<this>({
        triggerProp: "open",
      })(this);

      override updated(changes: PropertyValues<this>): void {
        if (changes.has("open")) {
          if (this.open) {
            this.focusTrap.activate();
          } else {
            this.focusTrap.deactivate();
          }
        }
      }

      override render(): JsxNode {
        return <button type="button">trap target</button>;
      }
    }

    const { el, component } = await mount(FocusTrapDisabledTriggerEnabled);

    el.open = true;
    await component.updateComplete;

    el.focusTrapDisabled = true;
    await component.updateComplete;

    const activateSpy = vi.spyOn(component.focusTrap._instance!, "activate");

    el.focusTrapDisabled = false;

    await vi.waitFor(() => expect(activateSpy).toHaveBeenCalledTimes(1));
  });

  describe("method-only mode (no triggerProp)", () => {
    it("activates when focusTrapDisabled becomes false and triggerProp is omitted", async () => {
      class FocusTrapDisabledNoTrigger extends LitElement {
        @property() focusTrapDisabled = false;

        constructor() {
          super();
          this.focusTrapDisabled = true;
        }

        focusTrap = useFocusTrap<this>()(this);

        override render(): JsxNode {
          return <button type="button">trap target</button>;
        }
      }

      const { el, component } = await mount(FocusTrapDisabledNoTrigger);

      component.focusTrap.activate();

      el.focusTrapDisabled = false;

      await expect.element(page.getByRole("button", { name: "trap target" })).toHaveFocus();
    });

    it("deactivates without clearing a requested activation", async () => {
      class FocusTrapDisabledNoTrigger extends LitElement {
        @property() focusTrapDisabled = false;

        focusTrap = useFocusTrap<this>()(this);

        override render(): JsxNode {
          return <button type="button">trap target</button>;
        }
      }

      const { el, component } = await mount(FocusTrapDisabledNoTrigger);

      component.focusTrap.activate();
      expect(component.focusTrap.active).toBe(true);

      component.focusTrap.deactivateTrap({ returnFocus: false });
      expect(component.focusTrap.active).toBe(false);

      el.focusTrapDisabled = true;
      await component.updateComplete;
      el.focusTrapDisabled = false;

      await expect.element(page.getByRole("button", { name: "trap target" })).toHaveFocus();
    });

    it("does not activate when focusTrapDisabled becomes false and triggerProp is omitted without prior activation", async () => {
      class FocusTrapDisabledNoTrigger extends LitElement {
        @property() focusTrapDisabled = false;

        constructor() {
          super();
          this.focusTrapDisabled = true;
        }

        focusTrap = useFocusTrap<this>()(this);

        override render(): JsxNode {
          return <button type="button">trap target</button>;
        }
      }

      const { el, component } = await mount(FocusTrapDisabledNoTrigger);

      expect(component.focusTrap._instance).toBeUndefined();

      el.focusTrapDisabled = false;
      await component.updateComplete;

      expect(component.focusTrap._instance).toBeUndefined();
    });

    it("does not activate when focusTrapDisabled becomes false after explicit deactivate in method-only mode", async () => {
      class FocusTrapDisabledNoTrigger extends LitElement {
        @property() focusTrapDisabled = false;

        constructor() {
          super();
          this.focusTrapDisabled = true;
        }

        focusTrap = useFocusTrap<this>()(this);

        override render(): JsxNode {
          return <button type="button">trap target</button>;
        }
      }

      const { el, component } = await mount(FocusTrapDisabledNoTrigger);

      component.focusTrap.activate();

      expect(component.focusTrap._instance).toBeDefined();
      const activateSpy = vi.spyOn(component.focusTrap._instance!, "activate");

      component.focusTrap.deactivate();

      el.focusTrapDisabled = false;
      await component.updateComplete;

      expect(activateSpy).toHaveBeenCalledTimes(0);
    });

    it("deactivates when focusTrapDisabled becomes true and triggerProp is omitted", async () => {
      class FocusTrapDisabledNoTrigger extends LitElement {
        @property() focusTrapDisabled = false;

        focusTrap = useFocusTrap<this>()(this);

        override render(): JsxNode {
          return <button type="button">trap target</button>;
        }
      }

      const { el, component } = await mount(FocusTrapDisabledNoTrigger);

      component.focusTrap.activate();

      expect(component.focusTrap._instance).toBeDefined();
      const deactivateSpy = vi.spyOn(component.focusTrap._instance!, "deactivate");

      el.focusTrapDisabled = true;
      await component.updateComplete;

      expect(deactivateSpy).toHaveBeenCalledTimes(1);
    });
  });
});

describe("focusTrapOptions", () => {
  let insideButtonLocator: Locator;
  let previousFocusedLocator: Locator;
  let nextFocusedLocator: Locator;

  function createFocusTrapOptionsTestComponent(options: Omit<UseFocusTrapOptions, "triggerProp">) {
    return class Test extends LitElement {
      open? = false;

      focusTrap = useFocusTrap<this>({
        triggerProp: "open",
        ...options,
      })(this);

      // open handling intentionally ignored to simplify test

      override render(): JsxNode {
        return (
          <button data-testid="inside-button" type="button">
            close me!
          </button>
        );
      }
    };
  }

  describe("setReturnFocus option", () => {
    let previousFocusedEl: HTMLInputElement;
    let nextFocusedEl: HTMLInputElement;

    beforeEach(async () => {
      previousFocusedEl = document.createElement("input");
      nextFocusedEl = document.createElement("input");
      document.body.append(nextFocusedEl, previousFocusedEl);

      previousFocusedLocator = page.elementLocator(previousFocusedEl);
      nextFocusedLocator = page.elementLocator(nextFocusedEl);

      insideButtonLocator = page.getByTestId("inside-button");

      await previousFocusedLocator.click();
    });

    afterEach(() => {
      previousFocusedEl.remove();
      nextFocusedEl.remove();
    });

    it("should use custom setReturnFocus function if provided", async () => {
      const { component } = await mount(
        createFocusTrapOptionsTestComponent({
          focusTrapOptions: {
            setReturnFocus: () => nextFocusedLocator.element() as HTMLInputElement,
          },
        }),
      );

      component.focusTrap.activate();
      await afterFocusShiftDelay();

      await expect.element(insideButtonLocator).toHaveFocus();

      component.focusTrap.deactivate();
      await afterFocusShiftDelay();

      await expect.element(nextFocusedLocator).toHaveFocus();
    });

    it("allows disabling return focus behavior", async () => {
      const { component } = await mount(
        createFocusTrapOptionsTestComponent({
          focusTrapOptions: {
            setReturnFocus: false,
          },
        }),
      );

      component.focusTrap.activate();
      await afterFocusShiftDelay();

      await expect.element(insideButtonLocator).toHaveFocus();

      component.focusTrap.deactivate();
      await afterFocusShiftDelay();

      await expect.element(insideButtonLocator).toHaveFocus();
    });

    it("should use default setReturnFocus if custom function is not provided", async () => {
      const { component } = await mount(
        createFocusTrapOptionsTestComponent({
          focusTrapOptions: {
            setReturnFocus: undefined,
          },
        }),
      );

      component.focusTrap.activate();
      await afterFocusShiftDelay();

      await expect.element(insideButtonLocator).toHaveFocus();

      component.focusTrap.deactivate();
      await afterFocusShiftDelay();

      await expect.element(previousFocusedLocator).toHaveFocus();
    });
  });

  describe("escapeDeactivates", () => {
    it("handles Escape in a hierarchy of focus-trapping and non-focus-trapping components", async () => {
      class FocusTrapComponent extends LitElement {
        static tagName = "focus-trapping-child";

        @property({ type: Boolean }) open = false;

        focusTrap = useFocusTrap<this>({
          triggerProp: "open",
          focusTrapOptions: {
            escapeDeactivates: (event) => {
              if (!event.defaultPrevented) {
                this.open = false;
                event.preventDefault();
              }
              return true;
            },
          },
        })(this);

        override updated(changes: PropertyValues<this>): void {
          if (changes.has("open")) {
            if (this.open) {
              this.focusTrap.activate();
            } else {
              this.focusTrap.deactivate();
            }
          }
        }

        override render(): JsxNode {
          return this.open ? <input /> : null;
        }
      }

      class NonFocusTrapComponent extends LitElement {
        static tagName = "non-focus-trapping-parent";

        @property({ type: Boolean }) open = false;

        #buttonRef = createRef<HTMLButtonElement>();

        constructor() {
          super();
          this.listen("keydown", (event) => {
            if (event.key === "Escape" && !event.defaultPrevented) {
              this.open = false;
              event.preventDefault();
            }
          });
        }

        override updated(changes: PropertyValues<this>): void {
          if (changes.has("open")) {
            if (this.open) {
              this.#buttonRef.value?.focus();
            }
          }
        }

        override render(): JsxNode {
          return this.open ? (
            <div>
              <slot />
              <button ref={this.#buttonRef} type="button">
                close
              </button>
            </div>
          ) : null;
        }
      }

      await mount(
        html`
          <non-focus-trapping-parent open data-testid="non-focus-trapping">
            <focus-trapping-child open data-testid="focus-trapping"></focus-trapping-child>
          </non-focus-trapping-parent>
        `,
        { dynamicComponents: [NonFocusTrapComponent, FocusTrapComponent] },
      );
      const nonTrap = page.getByTestId("non-focus-trapping");
      const trap = nonTrap.getByTestId("focus-trapping");

      await expect.element(trap).toHaveFocus();

      await userEvent.keyboard("{Escape}");

      await expect.element(nonTrap).toHaveFocus();
      await expect.element(trap).toHaveProperty("open", false);
      await expect.element(nonTrap).toHaveProperty("open", true);
    });

    it("deactivates trap in host handler before event reaches document", async () => {
      class FocusTrapDeactivationLevel extends LitElement {
        @property() open = false;

        trapActiveAtDocument?: boolean;

        focusTrap = useFocusTrap<this>({
          focusTrapOptions: {
            escapeDeactivates: (event) => {
              if (!event.defaultPrevented) {
                this.open = false;
                event.preventDefault();
              }
              return true;
            },
          },
          triggerProp: "open",
        })(this);

        constructor() {
          super();
          this.listenOn(document, "keydown", (event) => {
            if (event.key === "Escape") {
              this.trapActiveAtDocument = this.focusTrap._instance!.active;
            }
          });
        }

        override updated(changes: PropertyValues<this>): void {
          if (changes.has("open")) {
            if (this.open) {
              this.focusTrap.activate();
            } else {
              this.focusTrap.deactivate();
            }
          }
        }

        override render(): JsxNode {
          return this.open ? <button type="button">close me!</button> : null;
        }
      }

      const { el, component } = await mount(FocusTrapDeactivationLevel);
      el.open = true;
      await component.updateComplete;

      await userEvent.keyboard("{Escape}");

      expect(component.trapActiveAtDocument!).toBe(false);
    });
  });
});

it("does not try to restore focus to the document when there was no previously focused element", async () => {
  const { el, component } = await mount(
    html`
      <input value="should not focus here" />
      <focus-trap></focus-trap>
    `,
    { dynamicComponents: [Test] },
  );

  el.open = true;
  await component.updateComplete;
  await afterFocusShiftDelay();

  await expect.element(el).toHaveFocus();

  el.open = false;
  await component.updateComplete;
  await afterFocusShiftDelay();

  await expect.element(document.body).toHaveFocus();
});
