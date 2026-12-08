import { expect, it } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import type { LitElement } from "@arcgis/lumina";
import { defaultConverter } from "lit";
import { isEqual } from "es-toolkit";
import { validValidity } from "../utils/validity";

type DefaultProps<E extends HTMLElement> = Array<{
  propertyName: Extract<keyof E, string>;
  defaultValue: E[Extract<keyof E, string>] | undefined;
}>;

type ShorthandDefaultProps<E extends HTMLElement> = {
  [K in Extract<keyof E, string>]?: E[K];
};

/**
 * Helper for asserting default values and applicable `useDefault` attribute behavior.
 *
 * Set up the component without supplying the properties being tested. Finalized
 * declarations select the attribute checks; expected values remain caller-provided.
 * Attribute-enabled `useDefault` properties must initially omit their attributes.
 * Defaults that can be set through a present attribute are checked on removal.
 * If conversion cannot preserve the default, only the initial checks apply.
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
    const { attribute, converter, type, useDefault } = Component.getPropertyOptions(propertyName);

    if (!useDefault || attribute === false) {
      return;
    }

    const attributeName = typeof attribute === "string" ? attribute : propertyName.toLowerCase();

    await expect.element(el).not.toHaveAttribute(attributeName);

    const attributeValue =
      typeof converter === "object" && converter.toAttribute
        ? converter.toAttribute(defaultValue, type)
        : defaultConverter.toAttribute!(defaultValue, type);

    if (attributeValue === null || attributeValue === undefined) {
      return;
    }

    const serializedValue = String(attributeValue);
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

export const defaultValidity = validValidity;
