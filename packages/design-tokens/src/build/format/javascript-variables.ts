import { format as prettierFormat } from "prettier";
import type { FormatFn } from "style-dictionary/types";
import { fileHeader, getTypeScriptType } from "style-dictionary/utils";
import StyleDictionary from "style-dictionary";
import { getTokenComment } from "./token-comment.ts";
import { getHeaderFormatting } from "./utils/index.ts";
import type { RegisterFn } from "../../types.ts";

function shortComment(comment: string): string {
  const lines = comment.split("\n");
  return lines.length === 1 ? ` // ${comment}` : `${lines.map((line) => `// ${line}`).join("\n")}\n`;
}

function longComment(comment: string): string {
  const lines = comment.split("\n");
  if (lines.length === 1) {
    return `/** ${comment} */\n`;
  }

  return `/**\n${lines.map((line) => ` * ${line}\n`).join("")} */\n`;
}

const formatJavaScriptEs6: FormatFn = async ({ dictionary, file, options }) => {
  const { formatting } = options;
  const header = await fileHeader({
    file,
    formatting: getHeaderFormatting(formatting),
    options,
  });
  const declarations = dictionary.allTokens.map((token) => {
    const value = JSON.stringify(options.usesDtcg ? token.$value : token.value);
    const declaration = `export const ${token.name} = ${value};`;
    const comment = getTokenComment(token);

    return comment
      ? comment.includes("\n")
        ? `${shortComment(comment)}${declaration}`
        : `${declaration}${shortComment(comment)}`
      : declaration;
  });

  return prettierFormat([header, ...declarations].join("\n"), { parser: "babel" });
};

const formatTypeScriptEs6Declarations: FormatFn = async ({ dictionary, file, options }) => {
  const { formatting } = options;
  const header = await fileHeader({
    file,
    formatting: getHeaderFormatting(formatting),
    options,
  });
  const declarations = dictionary.allTokens.map((token) => {
    const value = options.usesDtcg ? token.$value : token.value;
    const type = getTypeScriptType(value, options);
    const declaration = `export const ${token.name} : ${type};`;
    const comment = getTokenComment(token);

    return comment ? `${longComment(comment)}${declaration}` : declaration;
  });

  return prettierFormat([header, ...declarations].join("\n"), { parser: "typescript" });
};

export const registerFormatJavaScriptOutputs: RegisterFn = () => {
  StyleDictionary.registerFormat({
    name: FormatCalciteJavaScriptEs6,
    format: formatJavaScriptEs6,
  });
  StyleDictionary.registerFormat({
    name: FormatCalciteTypeScriptEs6Declarations,
    format: formatTypeScriptEs6Declarations,
  });
};

export const FormatCalciteJavaScriptEs6 = "calcite/format/javascript-es6";
export const FormatCalciteTypeScriptEs6Declarations = "calcite/format/typescript-es6-declarations";
