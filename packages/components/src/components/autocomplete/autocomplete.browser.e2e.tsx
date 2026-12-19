import { Fragment, h, JsxNode, LitElement, LuminaJsx } from "@arcgis/lumina";
import { describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { mount } from "@arcgis/lumina-compiler/testing";
import { createRef } from "lit/directives/ref.js";
import {
  focusable,
  defaults,
  reflects,
  hidden,
  internalLabel,
  labelable,
  renders,
  slots,
  floatingUIOwner,
  t9n,
  disabled,
  formAssociated,
  globalProps,
  openClose,
  topLayer,
  accessible,
  scalePropagates,
  themed,
} from "../../tests/common";
import { defaultMenuPlacement } from "../../controllers/useFloatingUi";
import { mockConsole } from "../../tests/utils/logging";
import { defaultValidity } from "../../tests/common/defaults";
import { CSS as InputCSS } from "../input/resources";
import type { Autocomplete } from "./autocomplete";
import { CSS, SLOTS } from "./resources";

mockConsole();

describe("global props", () => {
  globalProps(
    () => mount<Autocomplete>(<calcite-autocomplete label="Items" />),
    () => page.getBySelector("calcite-input"),
    {
      autofocus: true,
      enterKeyHint: "search",
      inputMode: "search",
    },
  );
});

describe("labelable", () => {
  labelable((mountOptions) => mount("calcite-autocomplete", mountOptions));
});

describe("accessible", () => {
  describe("default", () => {
    accessible(() =>
      mount(
        <calcite-autocomplete id="myAutocomplete" label="Item list">
          <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
          <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
          <calcite-autocomplete-item heading="Item three" label="Item three" value="three" />
          <calcite-autocomplete-item heading="Item four" label="Item four" value="four" />
          <calcite-autocomplete-item disabled heading="Item five" label="Item five" value="five" />
        </calcite-autocomplete>,
      ),
    );
  });

  describe("grouped items", () => {
    accessible(() =>
      mount(
        <calcite-autocomplete label="Pets">
          <calcite-autocomplete-item-group heading="Dogs">
            <calcite-autocomplete-item heading="Rover" label="Rover" value="rover" />
            <calcite-autocomplete-item heading="Fido" label="Fido" value="one" />
          </calcite-autocomplete-item-group>
          <calcite-autocomplete-item-group heading="Cats">
            <calcite-autocomplete-item heading="Felix" label="Felix" value="felix" />
            <calcite-autocomplete-item heading="Garfield" label="Garfield" value="garfield" />
          </calcite-autocomplete-item-group>
        </calcite-autocomplete>,
      ),
    );
  });
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-autocomplete"),
    [
      {
        propertyName: "alignment",
        defaultValue: "start",
      },
      {
        propertyName: "autocomplete",
        defaultValue: undefined,
      },
      {
        propertyName: "disabled",
        defaultValue: false,
      },
      {
        propertyName: "flipPlacements",
        defaultValue: undefined,
      },
      {
        propertyName: "form",
        defaultValue: undefined,
      },
      {
        propertyName: "icon",
        defaultValue: undefined,
      },
      {
        propertyName: "iconFlipRtl",
        defaultValue: false,
      },
      {
        propertyName: "inputValue",
        defaultValue: undefined,
      },
      {
        propertyName: "label",
        defaultValue: undefined,
      },
      {
        propertyName: "loading",
        defaultValue: false,
      },
      {
        propertyName: "maxLength",
        defaultValue: undefined,
      },
      {
        propertyName: "minLength",
        defaultValue: undefined,
      },
      {
        propertyName: "name",
        defaultValue: undefined,
      },
      {
        propertyName: "open",
        defaultValue: false,
      },
      {
        propertyName: "overlayPositioning",
        defaultValue: "absolute",
      },
      {
        propertyName: "pattern",
        defaultValue: undefined,
      },
      {
        propertyName: "placeholder",
        defaultValue: undefined,
      },
      {
        propertyName: "placement",
        defaultValue: defaultMenuPlacement,
      },
      {
        propertyName: "prefixText",
        defaultValue: undefined,
      },
      {
        propertyName: "readOnly",
        defaultValue: false,
      },
      {
        propertyName: "required",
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
        propertyName: "suffixText",
        defaultValue: undefined,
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
        propertyName: "value",
        defaultValue: "",
      },
    ],
  );
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-autocomplete"),
    [
      {
        propertyName: "alignment",
        value: "start",
      },
      {
        propertyName: "disabled",
        value: true,
      },
      {
        propertyName: "form",
        value: "test-form",
      },
      {
        propertyName: "icon",
        value: "banana",
      },
      {
        propertyName: "iconFlipRtl",
        value: true,
      },
      {
        propertyName: "loading",
        value: true,
      },
      {
        propertyName: "maxLength",
        value: 2,
      },
      {
        propertyName: "minLength",
        value: 2,
      },
      {
        propertyName: "name",
        value: "test-name",
      },
      {
        propertyName: "open",
        value: true,
      },

      {
        propertyName: "overlayPositioning",
        value: "absolute",
      },
      {
        propertyName: "placement",
        value: "bottom",
      },
      {
        propertyName: "readOnly",
        value: true,
      },
      {
        propertyName: "required",
        value: true,
      },
      {
        propertyName: "scale",
        value: "m",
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
  hidden(() => mount("calcite-autocomplete"));
});

describe("internal label", () => {
  internalLabel(() => mount(`calcite-autocomplete`));
});

describe("renders", () => {
  renders(() => mount("calcite-autocomplete"), { display: "block" });
});

describe("propagates", () => {
  scalePropagates(
    (mountOptions) =>
      mount(
        <calcite-autocomplete>
          <calcite-autocomplete-item-group>
            <calcite-autocomplete-item value="item" />
          </calcite-autocomplete-item-group>
        </calcite-autocomplete>,
        mountOptions,
      ),
    { targetSelector: "calcite-autocomplete-item, calcite-autocomplete-item-group" },
  );
});

describe("slots", () => {
  slots(() => mount("calcite-autocomplete"), SLOTS);
});

describe("is focusable", () => {
  focusable(() => mount("calcite-autocomplete"));
});

function renderAutocomplete(
  props: Pick<LuminaJsx.IntrinsicElements["calcite-autocomplete"], "oncalciteAutocompleteChange"> &
    Pick<
      LuminaJsx.IntrinsicElements["calcite-autocomplete-item"],
      "oncalciteAutocompleteItemSelect"
    > = {},
): JsxNode {
  return (
    <calcite-autocomplete
      id="myAutocomplete"
      label="Item list"
      oncalciteAutocompleteChange={props.oncalciteAutocompleteChange}
    >
      <calcite-autocomplete-item
        heading="Item one"
        label="Item one"
        oncalciteAutocompleteItemSelect={props.oncalciteAutocompleteItemSelect}
        value="one"
      />
      <calcite-autocomplete-item
        heading="Item two"
        label="Item two"
        oncalciteAutocompleteItemSelect={props.oncalciteAutocompleteItemSelect}
        value="two"
      />
      <calcite-autocomplete-item
        heading="Item three"
        label="Item three"
        oncalciteAutocompleteItemSelect={props.oncalciteAutocompleteItemSelect}
        value="three"
      />
      <calcite-autocomplete-item
        heading="Item four"
        label="Item four"
        oncalciteAutocompleteItemSelect={props.oncalciteAutocompleteItemSelect}
        value="four"
      />
      <calcite-autocomplete-item
        disabled
        heading="Item five"
        label="Item five"
        oncalciteAutocompleteItemSelect={props.oncalciteAutocompleteItemSelect}
        value="five"
      />
    </calcite-autocomplete>
  );
}

describe("floating-ui", () => {
  describe("owns a floating-ui", () => {
    floatingUIOwner(() => mount<Autocomplete>(renderAutocomplete), "open", {
      shadowSelector: `.${CSS.floatingUIContainer}`,
    });
  });
});

describe("is form-associated", () => {
  formAssociated(() => mount(renderAutocomplete), {
    testValue: "two",
    submitsOnEnter: true,
  });
});

describe("openClose", () => {
  openClose((mountOptions) =>
    mount(
      <calcite-autocomplete id="myAutocomplete" label="Item list">
        <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
        <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
        <calcite-autocomplete-item heading="Item three" label="Item three" value="three" />
        <calcite-autocomplete-item heading="Item four" label="Item four" value="four" />
        <calcite-autocomplete-item disabled heading="Item five" label="Item five" value="five" />
      </calcite-autocomplete>,
      mountOptions,
    ),
  );
});

describe("outside click", () => {
  async function mountWithOutsideButton(): Promise<Autocomplete["el"]> {
    await mount(
      <>
        <button type="button">Outside</button>
        <calcite-autocomplete label="Item list">
          <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
          <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
        </calcite-autocomplete>
      </>,
    );

    return document.querySelector("calcite-autocomplete")!;
  }

  it("closes when clicking outside", async () => {
    const el = await mountWithOutsideButton();
    const outsideButton = page.getByRole("button", { name: "Outside" });
    const floatingUI = page.getBySelector(`calcite-autocomplete .${CSS.floatingUIContainer}`);

    el.open = true;
    await expect.element(floatingUI).toBeVisible();

    await userEvent.click(outsideButton);

    await expect.element(floatingUI).not.toBeVisible();
    expect(el).toHaveProperty("open", false);
  });

  it("does not close when the outside click is prevented", async () => {
    const el = await mountWithOutsideButton();
    const outsideButton = page.getByRole("button", { name: "Outside" });
    const floatingUI = page.getBySelector(`calcite-autocomplete .${CSS.floatingUIContainer}`);

    outsideButton.element().addEventListener("click", (event) => {
      event.preventDefault();
      el.open = true;
    });

    await userEvent.click(outsideButton);

    await expect.element(floatingUI).toBeVisible();
    expect(el).toHaveProperty("open", true);
  });
});

describe("opening and closing", () => {
  it("closes the previous autocomplete when another is cleared", async () => {
    await mount(
      <div style="display: grid; gap: 100px">
        <calcite-autocomplete id="start" inputValue="Start" label="Start">
          <div slot="content-top">Start suggestions</div>
        </calcite-autocomplete>
        <calcite-autocomplete id="end" inputValue="End" label="End">
          <div slot="content-top">End suggestions</div>
        </calcite-autocomplete>
        <button type="button">Outside</button>
      </div>,
    );

    const start = page.getBySelector("#start");
    const end = page.getBySelector("#end");
    const startInput = start.getByRole("combobox");
    const endInput = end.getByRole("combobox");

    await userEvent.click(start.getByRole("button", { name: "Clear value" }));

    await expect.element(startInput).toHaveValue("");
    await expect.element(start).toHaveFocus();
    await expect.element(startInput).toHaveAttribute("aria-expanded", "true");
    await expect.element(start.getByText("Start suggestions")).toBeVisible();

    await userEvent.click(end.getByRole("button", { name: "Clear value" }));

    await expect.element(startInput).toHaveAttribute("aria-expanded", "false");
    await expect.element(endInput).toHaveValue("");
    await expect.element(end).toHaveFocus();
    await expect.element(endInput).toHaveAttribute("aria-expanded", "true");
    await expect.element(end.getByText("End suggestions")).toBeVisible();

    await userEvent.click(page.getByRole("button", { name: "Outside" }));

    await expect.element(endInput).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when focus leaves without another target", async () => {
    await mount(
      <calcite-autocomplete label="Start">
        <div slot="content-top">Start suggestions</div>
      </calcite-autocomplete>,
    );

    const input = page.getByRole("combobox", { name: "Start" });
    await userEvent.click(input);
    await expect.element(input).toHaveAttribute("aria-expanded", "true");

    input.element().blur();

    await expect.element(input).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the autocomplete open when its focused input is cleared", async () => {
    await mount(
      <calcite-autocomplete inputValue="Start" label="Start">
        <div slot="content-top">Start suggestions</div>
      </calcite-autocomplete>,
    );

    const input = page.getByRole("combobox", { name: "Start" });
    await userEvent.click(input);
    await expect.element(input).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(page.getByRole("button", { name: "Clear value" }));

    await expect.element(input).toHaveValue("");
    await expect.element(page.getBySelector("calcite-autocomplete")).toHaveFocus();
    await expect.element(input).toHaveAttribute("aria-expanded", "true");
    await expect.element(page.getByText("Start suggestions")).toBeVisible();

    input.element().blur();

    await expect.element(input).toHaveAttribute("aria-expanded", "false");
  });

  it("opens after clearing text typed since the last change", async () => {
    await mount(
      <calcite-autocomplete label="Start">
        <div slot="content-top">Start suggestions</div>
      </calcite-autocomplete>,
    );

    const input = page.getByRole("combobox", { name: "Start" });
    await userEvent.click(input);
    await userEvent.keyboard("a");
    await userEvent.click(page.getByRole("button", { name: "Clear value" }));

    await expect.element(input).toHaveValue("");
    await expect.element(input).toHaveAttribute("aria-expanded", "true");
  });

  it.each([
    ["deleting text and pressing Enter", "{End}{Backspace}{Enter}", ""],
    ["pressing Escape", "{Escape}", "a"],
  ])("stays closed after %s", async (_interaction, keys, value) => {
    await mount(
      <calcite-autocomplete inputValue="a" label="Start">
        <div slot="content-top">Start suggestions</div>
      </calcite-autocomplete>,
    );

    const input = page.getByRole("combobox", { name: "Start" });
    await userEvent.click(input);
    await userEvent.keyboard(keys);

    await expect.element(input).toHaveValue(value);
    await expect.element(input).toHaveAttribute("aria-expanded", "false");
  });

  it.each([SLOTS.contentTop, SLOTS.contentBottom])(
    "keeps input focus when clicking non-focusable content in %s",
    async (slot) => {
      await mount(
        <calcite-autocomplete label="Start">
          <div slot={slot}>
            <span>Start suggestions</span>
          </div>
        </calcite-autocomplete>,
      );

      const input = page.getByRole("combobox", { name: "Start" });
      const content = page.getByText("Start suggestions");
      await userEvent.click(input);
      await userEvent.click(content);

      await expect.element(page.getBySelector("calcite-autocomplete")).toHaveFocus();
      await expect.element(input).toHaveAttribute("aria-expanded", "true");
      await expect.element(content).toBeVisible();

      await userEvent.keyboard("a");

      await expect.element(input).toHaveValue("a");
    },
  );

  it.each([SLOTS.contentTop, SLOTS.contentBottom])(
    "allows focusing interactive content in %s",
    async (slot) => {
      const clickSpy = vi.fn();
      await mount(
        <div>
          <calcite-autocomplete label="Start">
            <button onClick={clickSpy} slot={slot} type="button">
              <span>Use current location</span>
            </button>
          </calcite-autocomplete>
          <button type="button">Outside</button>
        </div>,
      );

      const input = page.getByRole("combobox", { name: "Start" });
      await userEvent.click(input);
      await userEvent.click(page.getByText("Use current location"));

      expect(clickSpy).toHaveBeenCalledOnce();
      await expect
        .element(page.getByRole("button", { name: "Use current location" }))
        .toHaveFocus();
      await expect.element(input).toHaveAttribute("aria-expanded", "true");

      await userEvent.keyboard("{Tab}");

      await expect.element(page.getByRole("button", { name: "Outside" })).toHaveFocus();
      await expect.element(input).toHaveAttribute("aria-expanded", "false");
    },
  );

  it.each(["ungrouped", "grouped"])(
    "selects a %s suggestion after focusing the input",
    async (kind) => {
      const changeSpy = vi.fn();
      const mouseDownSpy = vi.fn();
      const openDuringSelection = vi.fn(() => el.open);
      const suggestion = (
        <calcite-autocomplete-item
          heading="First suggestion"
          label="First suggestion"
          oncalciteAutocompleteItemSelect={openDuringSelection}
          onMouseDown={mouseDownSpy}
          value="first"
        />
      );
      const { el } = await mount<Autocomplete>(
        <calcite-autocomplete label="Start" oncalciteAutocompleteChange={changeSpy}>
          {kind === "grouped" ? (
            <calcite-autocomplete-item-group heading="Suggestions">
              {suggestion}
            </calcite-autocomplete-item-group>
          ) : (
            suggestion
          )}
        </calcite-autocomplete>,
      );

      const input = page.getByRole("combobox", { name: "Start" });
      const item = page.getBySelector("calcite-autocomplete-item");

      await userEvent.click(input);
      await userEvent.click(item);

      expect(mouseDownSpy).toHaveBeenCalledOnce();
      expect(openDuringSelection).toHaveReturnedWith(true);
      await expect.element(el).toHaveProperty("value", "first");
      expect(changeSpy).toHaveBeenCalledOnce();
      await expect.element(input).toHaveAttribute("aria-expanded", "false");
    },
  );
});

describe("top layer placement", () => {
  topLayer(() => mount("calcite-autocomplete"));
});

describe("translation support", () => {
  t9n(() => mount("calcite-autocomplete"));
});

describe("disabled", () => {
  disabled(() => mount("calcite-autocomplete"));
});

describe("keyboard selection", () => {
  class AutocompleteTestWrapper extends LitElement {
    static tagName = "autocomplete-test-wrapper";

    autocompleteRef = createRef<Autocomplete["el"]>();

    get autocompleteEl(): Autocomplete["el"] | undefined {
      return this.autocompleteRef.value;
    }

    override render(): JsxNode {
      return (
        <calcite-autocomplete label="Item list" open ref={this.autocompleteRef}>
          <slot />
        </calcite-autocomplete>
      );
    }
  }

  it("selects active item on Enter and emits calciteAutocompleteItemSelect", async () => {
    const itemSelectSpy = vi.fn();
    const { el, reRender } = await mount<Autocomplete>(() =>
      renderAutocomplete({ oncalciteAutocompleteItemSelect: itemSelectSpy }),
    );
    const firstItem = page.getBySelector("calcite-autocomplete-item").first().element();

    await expect.element(firstItem).toHaveProperty("selected", false);

    await el.setFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await reRender();

    await expect.element(firstItem).toHaveProperty("selected", true);
    expect(itemSelectSpy).toHaveBeenCalledTimes(1);

    await el.setFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await reRender();

    await expect.element(firstItem).toHaveProperty("selected", true);
    expect(itemSelectSpy).toHaveBeenCalledTimes(2);
  });

  it("updates item selection when value changes", async () => {
    const { component } = await mount<Autocomplete>(renderAutocomplete);
    const firstItem = component.items[0];
    const secondItem = component.items[1];

    component.value = secondItem.value;

    await expect.element(secondItem).toHaveProperty("selected", true);
    await expect.element(firstItem).toHaveProperty("selected", false);
  });

  it("updates item selection before emitting change", async () => {
    let selectedItemsAtChange: boolean[] | undefined;
    const { component, reRender } = await mount<Autocomplete>(() =>
      renderAutocomplete({
        oncalciteAutocompleteChange: () => {
          selectedItemsAtChange = component.items.map((item) => item.selected);
        },
      }),
    );

    await component.setFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await reRender();

    expect(selectedItemsAtChange).toEqual([true, false, false, false, false]);
  });

  it("applies initial value to item selection", async () => {
    const { component } = await mount<Autocomplete>(
      <calcite-autocomplete label="Item list" open value="two">
        <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
        <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
      </calcite-autocomplete>,
    );

    await expect.element(component.items[0]).toHaveProperty("selected", false);
    await expect.element(component.items[1]).toHaveProperty("selected", true);
    await expect
      .element(page.getByRole("listbox").getByRole("option").nth(1))
      .toHaveAttribute("aria-selected", "true");
  });

  it("preserves declarative selection without an initial value", async () => {
    const { component } = await mount<Autocomplete>(
      <calcite-autocomplete label="Item list" open>
        <calcite-autocomplete-item heading="Item one" label="Item one" selected value="one" />
        <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
      </calcite-autocomplete>,
    );

    await expect.element(component.items[0]).toHaveProperty("selected", true);
    await expect
      .element(page.getByRole("listbox").getByRole("option").nth(0))
      .toHaveAttribute("aria-selected", "true");
  });

  it("clears selection when a controlled value is reset", async () => {
    const { component } = await mount<Autocomplete>(
      <calcite-autocomplete label="Item list" open value="one">
        <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
        <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
      </calcite-autocomplete>,
    );

    component.value = "";

    await expect.element(component.items[0]).toHaveProperty("selected", false);
    await expect
      .element(page.getByRole("listbox").getByRole("option").nth(0))
      .toHaveAttribute("aria-selected", "false");
  });

  it("applies value to items added after initialization", async () => {
    const { el } = await mount<Autocomplete>(
      <calcite-autocomplete label="Item list" value="two">
        <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
      </calcite-autocomplete>,
    );

    const item = document.createElement("calcite-autocomplete-item");
    item.heading = "Item two";
    item.label = "Item two";
    item.value = "two";
    el.append(item);

    await expect
      .element(page.getBySelector("calcite-autocomplete-item").nth(1))
      .toHaveProperty("selected", true);
  });

  it("updates selection when an item value changes", async () => {
    const { component } = await mount<Autocomplete>(
      <calcite-autocomplete label="Item list" value="two">
        <calcite-autocomplete-item heading="Item one" label="Item one" value="one" />
        <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
      </calcite-autocomplete>,
    );

    const selectedItem = component.items[1];
    selectedItem.value = "three";

    await expect.element(selectedItem).toHaveProperty("selected", false);
  });

  it("updates listbox option aria-selected from programmatic item selection without emitting change", async () => {
    const changeSpy = vi.fn();
    const { component, reRender } = await mount<Autocomplete>(
      <calcite-autocomplete label="Item list" oncalciteAutocompleteChange={changeSpy} open>
        <calcite-autocomplete-item heading="Item one" label="Item one" selected value="one" />
        <calcite-autocomplete-item heading="Item two" label="Item two" value="two" />
      </calcite-autocomplete>,
    );

    const secondOption = page.getByRole("listbox").getByRole("option").nth(1);

    await expect.element(secondOption).toBeInTheDocument();
    await expect.element(secondOption).toHaveAttribute("aria-selected", "false");

    const secondItem = component.items.find((item) => item.value === "two")!;
    secondItem.selected = true;
    await reRender();

    await expect.element(secondOption).toHaveAttribute("aria-selected", "true");
    expect(changeSpy).toHaveBeenCalledTimes(0);
  });

  it("updates listbox option aria metadata and text from programmatic item state changes", async () => {
    const { component, reRender } = await mount<Autocomplete>(renderAutocomplete);
    component.open = true;
    await reRender();

    const secondOption = page.getByRole("listbox").getByRole("option").nth(1);

    await expect.element(secondOption).toBeInTheDocument();
    await expect.element(secondOption).toHaveAttribute("aria-disabled", "false");
    await expect.element(secondOption).toHaveAttribute("aria-label", "Item two");
    await expect.element(secondOption).toHaveTextContent("Item two");

    const secondItem = component.items.find((item) => item.value === "two")!;
    secondItem.disabled = true;
    secondItem.description = "Updated description";
    secondItem.heading = "Updated heading";
    secondItem.label = "Updated label";
    await reRender();

    await expect.element(secondOption).toHaveAttribute("aria-disabled", "true");
    await expect.element(secondOption).toHaveAttribute("aria-label", "Updated label");
    await expect.element(secondOption).toHaveTextContent("Updated heading");
    await expect.element(secondOption).toHaveTextContent("Updated description");
  });

  it("supports keyboard navigation for shadow-projected items", async () => {
    const { component, el, reRender } = await mount(AutocompleteTestWrapper);

    el.innerHTML = `
      <calcite-autocomplete-item heading="Item one" label="Item one" value="one"></calcite-autocomplete-item>
      <calcite-autocomplete-item heading="Item two" label="Item two" value="two"></calcite-autocomplete-item>
      <calcite-autocomplete-item heading="Item three" label="Item three" value="three"></calcite-autocomplete-item>
    `;

    await reRender();

    const autocomplete = component.autocompleteEl!;
    const listbox = page.elementLocator(autocomplete).getByRole("listbox");
    const options = listbox.getByRole("option");

    await expect.element(options.first()).toBeInTheDocument();
    await expect.element(options.nth(1)).toBeInTheDocument();
    await expect.element(options.nth(2)).toBeInTheDocument();

    const firstOption = options.first().element() as HTMLElement;

    await autocomplete.setFocus();
    await userEvent.keyboard("{ArrowDown}");

    const input = page.elementLocator(autocomplete).getByRole("combobox");
    await expect.element(input).toHaveProperty("ariaActiveDescendantElement", firstOption);
  });

  it("exposes the active listbox option to assistive technology", async () => {
    const { el } = await mount<Autocomplete>(renderAutocomplete);
    const listbox = page.getByRole("listbox");
    const firstOption = listbox.getByRole("option").first();
    const input = page.getByRole("combobox");

    await el.setFocus();
    await userEvent.keyboard("{ArrowDown}");

    await expect.element(listbox).toBeInTheDocument();
    await expect.element(firstOption).toHaveAttribute("role", "option");
    await expect
      .element(input)
      .toHaveProperty("ariaActiveDescendantElement", firstOption.element());
  });

  it("updates the active descendant when results are replaced", async () => {
    const { component, el, reRender } = await mount<Autocomplete>(renderAutocomplete);
    const input = page.getByRole("combobox");

    await el.setFocus();
    await userEvent.keyboard("{ArrowDown}");

    const replacementItem = document.createElement("calcite-autocomplete-item");
    replacementItem.heading = "Replacement item";
    replacementItem.label = "Replacement item";
    replacementItem.value = "replacement";
    el.replaceChildren(replacementItem);
    await reRender();

    const replacementOption = page.getByRole("listbox").getByRole("option").first();

    await expect.element(replacementOption).toHaveTextContent("Replacement item");
    await expect
      .element(input)
      .toHaveProperty("ariaActiveDescendantElement", replacementOption.element());
    await expect.element(component.items[0]).toHaveProperty("active", true);
  });

  it("updates the active descendant when the active item's text is cleared and restored", async () => {
    const { component, el, reRender } = await mount<Autocomplete>(renderAutocomplete);
    const input = page.getByRole("combobox");

    await el.setFocus();
    await userEvent.keyboard("{ArrowDown}");

    const activeItem = component.items[0];
    activeItem.heading = "";
    activeItem.label = "";
    await reRender();

    await expect.element(input).toHaveProperty("ariaActiveDescendantElement", null);

    activeItem.heading = "Restored item";
    await reRender();

    const restoredOption = page.getByRole("listbox").getByRole("option").first();

    await expect.element(restoredOption).toHaveTextContent("Restored item");
    await expect
      .element(input)
      .toHaveProperty("ariaActiveDescendantElement", restoredOption.element());
  });
});

describe("theme", () => {
  themed(() => mount(<calcite-autocomplete open />), {
    "--calcite-autocomplete-background-color": {
      shadowSelector: `.${CSS.contentAnimation}`,
      targetProp: "backgroundColor",
    },
    "--calcite-autocomplete-corner-radius": {
      shadowSelector: `.${CSS.contentAnimation}`,
      targetProp: "borderRadius",
    },
    "--calcite-autocomplete-text-color": {
      shadowSelector: `.${CSS.contentAnimation}`,
      targetProp: "color",
    },
    "--calcite-autocomplete-menu-max-size-y": {
      shadowSelector: `.${CSS.contentAnimation}`,
      targetProp: "maxBlockSize",
    },
    "--calcite-autocomplete-input-background-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-background-color",
    },
    "--calcite-autocomplete-input-border-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-border-color",
    },
    "--calcite-autocomplete-input-corner-radius": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-corner-radius",
    },
    "--calcite-autocomplete-input-shadow": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-shadow",
    },
    "--calcite-autocomplete-input-icon-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-icon-color",
    },
    "--calcite-autocomplete-input-text-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-text-color",
    },
    "--calcite-autocomplete-input-placeholder-text-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-placeholder-text-color",
    },
    "--calcite-autocomplete-input-actions-background-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-actions-background-color",
    },
    "--calcite-autocomplete-input-actions-background-color-hover": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-actions-background-color-hover",
    },
    "--calcite-autocomplete-input-actions-background-color-press": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-actions-background-color-press",
    },
    "--calcite-autocomplete-input-actions-icon-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-actions-icon-color",
    },
    "--calcite-autocomplete-input-actions-icon-color-hover": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-actions-icon-color-hover",
    },
    "--calcite-autocomplete-input-actions-icon-color-press": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-actions-icon-color-press",
    },
    "--calcite-autocomplete-input-loading-background-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-loading-background-color",
    },
    "--calcite-autocomplete-input-loading-fill-color": {
      shadowSelector: `.${CSS.input}`,
      targetProp: "--calcite-input-loading-fill-color",
    },
  });

  describe("with prefix and suffix", () => {
    themed(() => mount(<calcite-autocomplete prefix-text="prefix" suffix-text="suffix" />), {
      "--calcite-autocomplete-input-prefix-size": [
        {
          shadowSelector: `.${CSS.input}`,
          targetProp: "--calcite-input-prefix-size",
        },
        {
          shadowSelector: `.${CSS.input} >>> .${InputCSS.prefix}`,
          targetProp: "inlineSize",
        },
      ],
      "--calcite-autocomplete-input-suffix-size": [
        {
          shadowSelector: `.${CSS.input}`,
          targetProp: "--calcite-input-suffix-size",
        },
        {
          shadowSelector: `.${CSS.input} >>> .${InputCSS.suffix}`,
          targetProp: "inlineSize",
        },
      ],
      "--calcite-autocomplete-input-prefix-text-color": {
        shadowSelector: `.${CSS.input}`,
        targetProp: "--calcite-input-prefix-text-color",
      },
      "--calcite-autocomplete-input-suffix-text-color": {
        shadowSelector: `.${CSS.input}`,
        targetProp: "--calcite-input-suffix-text-color",
      },
    });
  });
});
