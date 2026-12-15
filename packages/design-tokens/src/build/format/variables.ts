import type { FormatFn } from "style-dictionary/types";
import { fileHeader, formattedVariables } from "style-dictionary/utils";
import StyleDictionary from "style-dictionary";
import { addTokenComments } from "./token-comment.ts";
import { getHeaderFormatting } from "./utils/index.ts";

export const formatCssVariables: FormatFn = async ({ dictionary, file, options }) => {
  const selector = Array.isArray(options.selector)
    ? [...options.selector]
    : options.selector
      ? [options.selector]
      : [":root"];
  const { formatting } = options;
  const indentation = formatting?.indentation || "  ";
  const header = await fileHeader({
    file,
    formatting: getHeaderFormatting(formatting),
    options,
  });
  const variables = formattedVariables({
    format: "css",
    dictionary: addTokenComments(dictionary),
    outputReferences: options.outputReferences,
    outputReferenceFallbacks: options.outputReferenceFallbacks,
    formatting: {
      ...formatting,
      indentation: indentation.repeat(selector.length),
    },
    usesDtcg: options.usesDtcg,
    sort: options.sort,
  });
  const content = selector
    .reverse()
    .reduce(
      (innerContent, currentSelector, index) =>
        `${indentation.repeat(selector.length - 1 - index)}${currentSelector} {\n${innerContent}\n${indentation.repeat(selector.length - 1 - index)}}`,
      variables,
    );

  return `${header}${content}\n`;
};

export const formatScssVariables: FormatFn = async ({ dictionary, file, options }) => {
  const { formatting } = options;
  const header = await fileHeader({
    file,
    commentStyle: "short",
    formatting: getHeaderFormatting(formatting),
    options,
  });
  const variables = formattedVariables({
    format: "sass",
    dictionary: addTokenComments(dictionary),
    outputReferences: options.outputReferences,
    outputReferenceFallbacks: options.outputReferenceFallbacks,
    themeable: options.themeable,
    formatting,
    usesDtcg: options.usesDtcg,
    sort: options.sort,
  });

  return `${header}${variables}\n`;
};

export function registerFormatVariableOutputs(): void {
  StyleDictionary.registerFormat({
    name: FormatCalciteCssVariables,
    format: formatCssVariables,
  });
  StyleDictionary.registerFormat({
    name: FormatCalciteScssVariables,
    format: formatScssVariables,
  });
}

export const FormatCalciteCssVariables = "calcite/format/css-variables";
export const FormatCalciteScssVariables = "calcite/format/scss-variables";
