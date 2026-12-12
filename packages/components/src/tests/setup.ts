import { beforeAll, beforeEach, afterEach, expect, vi } from "vitest";
import type { E2EElement } from "@arcgis/lumina-compiler/puppeteerTesting";
import { css } from "./utils/formatting";
import { type Locator, locators } from "vitest/browser";
import { toEqualValidity, toHaveFocus, toHaveValidity, toBeInteger, toBeNumber } from "./utils/matchers";

expect.extend({
  toEqualValidity,
  toHaveValidity,
  toBeInteger,
  toBeNumber,

  // built-in overrides
  toHaveFocus,
});

locators.extend({
  getBySelector(selector: string): string {
    return selector;
  },
});

declare module "vitest" {
  interface Assertion<R, T> {
    // Keep Lumina's Puppeteer matcher from hiding browser attribute-value assertions.
    toHaveAttribute: T extends E2EElement ? Matchers<R, T>["toHaveAttribute"] : (name: string, value?: unknown) => R;
  }
}

declare module "vitest/browser" {
  interface LocatorSelectors {
    /**
     * Selects an element using a standard CSS selector.
     *
     * Note: prefer using more specific locators when possible for better test reliability.
     */
    getBySelector: (selector: string) => Locator;
  }
}

beforeAll(() => {
  const style = document.createElement("style");
  style.innerHTML = css`
    :root {
      --calcite-duration-factor: 0;
    }
  `;
  document.head.append(style);
});

beforeEach(() => {
  // patching Intl to work around bug where `en-US@posix` is set as the locale in the CI environment
  // this might be resolved by https://github.com/Esri/calcite-design-system/issues/12739
  const originalDateTimeFormat = Intl.DateTimeFormat;
  const originalNumberFormat = Intl.NumberFormat;

  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(function (locale, options?) {
    if (locale === "en-US@posix") {
      locale = "en-US";
    }

    return originalDateTimeFormat(locale, options);
  });

  vi.spyOn(Intl, "NumberFormat").mockImplementation(function (locale, options) {
    if (locale === "en-US@posix") {
      locale = "en-US";
    }

    return originalNumberFormat(locale, options);
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});
