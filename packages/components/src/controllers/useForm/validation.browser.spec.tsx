import { describe, expect, it } from "vitest";
import { getValidityFlags } from "./validation";

describe(getValidityFlags, () => {
  it("returns only the true validity flags", () => {
    const validity: ValidityStateFlags = {
      badInput: true,
      customError: false,
      patternMismatch: true,
      rangeOverflow: false,
      rangeUnderflow: true,
      stepMismatch: false,
      tooLong: false,
      tooShort: true,
      typeMismatch: false,
      valueMissing: true,
    };

    expect(getValidityFlags(validity)).toEqual({
      badInput: true,
      patternMismatch: true,
      rangeUnderflow: true,
      tooShort: true,
      valueMissing: true,
    });
  });

  it("returns an empty object for a valid native state", () => {
    const input = document.createElement("input");

    expect(input.validity.valid).toBe(true);
    expect(getValidityFlags(input.validity)).toEqual({});
  });

  it("extracts flags from a native validity state", () => {
    const input = document.createElement("input");
    input.required = true;

    expect(input.validity.valueMissing).toBe(true);
    expect(getValidityFlags(input.validity)).toEqual({ valueMissing: true });
  });
});
