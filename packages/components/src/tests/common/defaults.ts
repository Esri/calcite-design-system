import { expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import type { LitElement } from "@arcgis/lumina";
import type { LuminaPropertyDeclaration } from "@arcgis/lumina/controllers";
import { defaultConverter } from "lit";
import { isEqual } from "es-toolkit";
import { validValidity } from "../utils/validity";
import { afterNextFrame } from "../utils/timing";

type DefaultProps<E extends HTMLElement> = Array<{
  propertyName: Extract<keyof E, string>;
  defaultValue: E[Extract<keyof E, string>] | undefined;
}>;

type ShorthandDefaultProps<E extends HTMLElement> = {
  [K in Extract<keyof E, string>]?: E[K];
};

/**
 * Helper for asserting default values and applicable `useDefault` behavior.
 *
 * Set up the component without supplying the properties being tested. Finalized
 * declarations select applicable checks; expected values remain caller-provided.
 * Attribute-enabled `useDefault` properties must initially omit their attributes.
 * Reassigning writable, reflected false and string defaults with absent attributes
 * must preserve their values without emitting public events, even when reflection
 * requests another update.
 * Defaults that can be set through a present attribute are checked on removal.
 * Attribute-removal checks are skipped when conversion cannot preserve the default.
 *
 * Note that this helper should be used within a describe block.
 *
 * @example
 * describe("defaults", () => {
 *   defaults(() => mount("calcite-action"), [
 *     {
 *       propertyName: "active",
 *       defaultValue: false
 *     },
 *     {
 *       propertyName: "appearance",
 *       defaultValue: "solid"
 *     }
 *   ]);
 * });
 *
 * @example <caption>using shorthand</caption>
 * describe("defaults", () => {
 *   defaults(() => mount("calcite-action"), {
 *     active: false,
 *     appearance: "solid"
 *   });
 * });
 */
export function defaults<
  RenderResult extends ReturnType<typeof mount>,
  ElementProps extends Awaited<RenderResult>["el"],
>(setUp: () => RenderResult, propsToTest: DefaultProps<ElementProps> | ShorthandDefaultProps<ElementProps>): void {
  const propValuePairs: DefaultProps<ElementProps> = Array.isArray(propsToTest)
    ? propsToTest
    : (Object.keys(propsToTest) as Extract<keyof ElementProps, string>[]).map((propertyName) => ({
        propertyName,
        defaultValue: propsToTest[propertyName],
      }));

  const cases = propValuePairs.map(({ propertyName, defaultValue }) => [propertyName, defaultValue] as const);

  it.each(cases.filter(([propertyName]) => propertyName === "validity"))("%s", async (propertyName, defaultValue) => {
    const { el: setupEl } = await setUp();
    const el = setupEl as ElementProps;
    expect(el[propertyName]).toEqualValidity(defaultValue as ValidityState);
  });

  it.each(cases.filter(([propertyName]) => propertyName !== "validity"))("%s", async (propertyName, defaultValue) => {
    const { el: setupEl, component } = await setUp();
    const el = setupEl as ElementProps;
    const defaultValueAssertions = {
      // Some uninitialized declarations are not exposed on the DOM proxy.
      undefined: () => expect.poll(() => el[propertyName]).toBeUndefined(),
      defined: () => expect.element(el).toHaveProperty(propertyName, defaultValue),
    };
    await defaultValueAssertions[defaultValue === undefined ? "undefined" : "defined"]();

    const Component = component.constructor as typeof LitElement;
    const options: LuminaPropertyDeclaration = Component.getPropertyOptions(propertyName);
    const { attribute, converter, readOnly, reflect, type, useDefault } = options;

    if (!useDefault || attribute === false) {
      return;
    }

    const attributeName = typeof attribute === "string" ? attribute : propertyName.toLowerCase();

    await expect.element(el).not.toHaveAttribute(attributeName);

    const attributeValue =
      typeof converter === "object" && converter.toAttribute
        ? converter.toAttribute(defaultValue, type)
        : defaultConverter.toAttribute!(defaultValue, type);

    const serializedValue = attributeValue === null || attributeValue === undefined ? null : String(attributeValue);

    if (reflect && !readOnly && ((type === Boolean && defaultValue === false) || typeof defaultValue === "string")) {
      await assertUnchangedDefault(el, component, propertyName, defaultValue, attributeName, serializedValue);
    }

    if (serializedValue === null) {
      return;
    }

    const convertedValue =
      typeof converter === "function"
        ? converter(serializedValue, type)
        : typeof converter === "object" && converter.fromAttribute
          ? converter.fromAttribute(serializedValue, type)
          : defaultConverter.fromAttribute!(serializedValue, type);

    if (!isEqual(convertedValue, defaultValue)) {
      return;
    }

    // Use the known default rather than inventing alternate enum values or activating Boolean states.
    el.setAttribute(attributeName, serializedValue);
    await component.updateComplete;

    el.removeAttribute(attributeName);
    // Attribute callbacks restore the value before asynchronous lifecycle recalculation.
    expect(el[propertyName]).toEqual(defaultValue);
    await component.updateComplete;
  });
}

async function assertUnchangedDefault(
  el: HTMLElement,
  component: LitElement,
  propertyName: string,
  defaultValue: unknown,
  attributeName: string,
  attributeValue: string | null,
): Promise<void> {
  using dispatchEventSpy = vi.spyOn(el, "dispatchEvent");

  for (let assignment = 0; assignment < 2; assignment++) {
    if (assignment > 0 && attributeValue !== null) {
      // Recreate the absent-attribute state that can request a same-default update.
      el.removeAttribute(attributeName);
      await component.updateComplete;
      await afterNextFrame();
      await expect.element(el).not.toHaveAttribute(attributeName);
      await expect.element(el).toHaveProperty(propertyName, defaultValue);
    }

    Object.assign(el, { [propertyName]: defaultValue });
    await component.updateComplete;
    // Open/close event handling can continue on the next animation frame.
    await afterNextFrame();

    await expect.element(el).toHaveProperty(propertyName, defaultValue);
    await (attributeValue === null
      ? expect.element(el).not.toHaveAttribute(attributeName)
      : expect.element(el).toHaveAttribute(attributeName, attributeValue));

    const publicEvents = dispatchEventSpy.mock.calls
      .map(([event]) => event.type)
      .filter((name) => name.startsWith("calcite") && !name.startsWith("calciteInternal"));
    expect(publicEvents).toEqual([]);
  }
}

export const defaultValidity = validValidity;
