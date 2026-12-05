import type { Matcher, MatcherState } from "vitest";
import type { Locator } from "vitest/browser";

declare module "vitest" {
  interface Matchers {
    toBeInteger: () => void;
    toBeNumber: () => void;
    toEqualValidity: (expected: ValidityState) => void;
    toHaveValidity: (expected: ValidityState) => void;
  }
}

/**
 * Matches integer numbers without coercing strings or other values.
 *
 * @example
 * expect(42).toBeInteger();
 * expect({ count: 42 }).toEqual({ count: expect.toBeInteger() });
 */
export const toBeInteger: Matcher<MatcherState, []> = function (actual) {
  return {
    pass: Number.isInteger(actual),
    message: () => `expected ${this.utils.printReceived(actual)}${this.isNot ? " not" : ""} to be an integer`,
  };
};

/**
 * Matches finite numbers and numeric strings using numeric coercion.
 *
 * @example
 * expect(0.5).toBeNumber();
 * expect({ alpha: 0.5 }).toEqual({ alpha: expect.toBeNumber() });
 */
export const toBeNumber: Matcher<MatcherState, []> = function (actual) {
  return {
    pass: !isNaN(parseFloat(actual)) && isFinite(Number(actual)),
    message: () =>
      `expected ${this.utils.printReceived(actual)}${this.isNot ? " not" : ""} to be a finite number or numeric string`,
  };
};

/**
 * Compares an element's validity with a complete validity expectation.
 *
 * Reads inherited flags explicitly so native ValidityState objects produce useful diffs.
 *
 * @example
 * await expect.element(el).toHaveValidity(validValidity);
 */
export const toHaveValidity: Matcher<MatcherState, [expected: ValidityState]> = function (element, expected) {
  return toEqualValidity.call(this, element.validity, expected);
};

/**
 * Compares every native validity flag with a complete validity expectation.
 *
 * Reads inherited flags explicitly so native ValidityState objects produce useful diffs.
 *
 * @example
 * expect(el.validity).toEqualValidity(validValidity);
 */
export const toEqualValidity: Matcher<MatcherState, [expected: ValidityState]> = function (actual, expected) {
  const validityKeys = Object.keys(ValidityState.prototype) as (keyof ValidityState)[];
  const validitySnapshot = Object.fromEntries(validityKeys.map((key) => [key, actual[key]]));

  return {
    pass: this.equals(validitySnapshot, expected, this.customTesters),
    message: () =>
      `expected ${this.utils.printReceived(validitySnapshot)}${this.isNot ? " not" : ""} to equal ${this.utils.printExpected(expected)}`,
    actual: validitySnapshot,
    expected,
  };
};

/**
 * Overrides Vitest's built-in `toHaveFocus` matcher to support elements inside shadow roots.
 *
 * Checks the element's own root for its active element, allowing focus assertions to work
 * across shadow DOM boundaries.
 *
 * Remove this override once [Vitest issue #11311](https://github.com/vitest-dev/vitest/issues/11311)
 * is addressed and the fix is available in the Vitest version used here.
 *
 * @see https://vitest.dev/api/browser/assertions#tohavefocus
 */
export const toHaveFocus: Matcher = function (element: Element | Locator) {
  const target = "getRootNode" in element ? element : element.element();
  const root = target.getRootNode() as Document | ShadowRoot;
  const activeElement = root.activeElement;

  return {
    pass: activeElement === target,
    message: () => `Expected element ${this.isNot ? "not " : ""}to have focus`,
    actual: activeElement,
    expected: target,
  };
};
