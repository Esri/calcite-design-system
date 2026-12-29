import { describe, expect, it } from "vitest";
import { breakpoints } from "./responsive";

describe("breakpoints", () => {
  it("provides a breakpoints lookup object", async () => {
    expect(breakpoints).toMatchObject({
      width: {
        large: expect.toBeInteger(),
        medium: expect.toBeInteger(),
        small: expect.toBeInteger(),
        xsmall: expect.toBeInteger(),
        xxsmall: expect.toBeInteger(),
      },
    });
  });
});
