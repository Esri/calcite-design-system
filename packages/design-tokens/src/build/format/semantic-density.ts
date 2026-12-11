import type { FormatFn } from "style-dictionary/types";
import { fileHeader, formattedVariables } from "style-dictionary/utils";
import StyleDictionary from "style-dictionary";
import type { RegisterFn } from "../../types.ts";
import { isSpacing } from "../utils/token-types.ts";
import { densityFactorVar } from "../transforms/value/spacing-density.ts";

const densityPresets = {
  tight: 0.5,
  standard: 1,
  loose: 1.5,
} as const;

export const registerFormatSemanticDensity: RegisterFn = () => {
  StyleDictionary.registerFormat({
    name: FormatSemanticDensity,
    format: formatSemanticDensity,
  });
};

export const formatSemanticDensity: FormatFn = async ({ dictionary, options, file }) => {
  const { outputReferences, outputReferenceFallbacks, usesDtcg, formatting, sort } = options;
  const header = await fileHeader({ file, options });
  const createVariables = (filter: typeof isSpacing) =>
    formattedVariables({
      format: "css",
      dictionary: { ...dictionary, allTokens: dictionary.allTokens.filter(filter) },
      outputReferences,
      outputReferenceFallbacks,
      formatting,
      usesDtcg,
      sort,
    });

  const createPresets = (attribute: string, variable: string, presets: Record<string, string | number>) =>
    Object.entries(presets).map(([preset, factor]) => `[${attribute}="${preset}"] {\n  ${variable}: ${factor};\n}`);

  const blocks = [
    `${header}:root {\n${createVariables((token) => !isSpacing(token))}\n}`,
    // re-declared on each scope so the factor var re-resolves there
    `:root,\n[data-calcite-density] {\n${createVariables(isSpacing)}\n}`,
    `:root {\n  ${densityFactorVar}: 1;\n}`,
    ...createPresets("data-calcite-density", densityFactorVar, densityPresets),
  ];

  return `${blocks.join("\n\n")}\n`;
};

export const FormatSemanticDensity = "calcite/format/semantic-density";
