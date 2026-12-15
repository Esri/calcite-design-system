import { registerFormatDocs } from "./docs.ts";
import { registerFormatIndex } from "./index-file.ts";
import { registerFormatJs } from "./javascript.ts";
import { registerFormatLightDark } from "./light-dark.ts";
import { registerFormatJavaScriptOutputs } from "./javascript-variables.ts";
import { registerFormatTypography } from "./typography.ts";
import { registerFormatVariableOutputs } from "./variables.ts";

export function registerFormats(): void {
  registerFormatDocs();
  registerFormatJs();
  registerFormatTypography();
  registerFormatIndex();
  registerFormatLightDark();
  registerFormatVariableOutputs();
  registerFormatJavaScriptOutputs();
}

export { FormatCalciteJs } from "./javascript.ts";
export { FormatCalciteDocs } from "./docs.ts";
export { FormatTypography } from "./typography.ts";
export { FormatIndex } from "./index-file.ts";
export { FormatLightDark } from "./light-dark.ts";
export { FormatCalciteCssVariables, FormatCalciteScssVariables } from "./variables.ts";
export { FormatCalciteJavaScriptEs6, FormatCalciteTypeScriptEs6Declarations } from "./javascript-variables.ts";
