/** Creates a complete validity expectation, applying overrides without inferring other flags. */
export function createValidity(overrides: Partial<ValidityState> = {}): ValidityState {
  return { ...validValidity, ...overrides };
}

export const validValidity: ValidityState = {
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valid: true,
  valueMissing: false,
};

export const valueMissingValidity: ValidityState = createValidity({
  valid: false,
  valueMissing: true,
});

export const badInputRequiredValidity: ValidityState = createValidity({
  badInput: true,
  valid: false,
  valueMissing: true,
});

export const badInputOptionalValidity: ValidityState = createValidity({
  badInput: true,
  valid: false,
});
