import { format as prettierFormat } from "prettier";
import type { FormatFn, TransformedToken } from "style-dictionary/types";
import StyleDictionary from "style-dictionary";
import type { RegisterFn } from "../../types.ts";
import { cleanAttributes } from "./utils/index.ts";
import { isThemeableToken } from "../utils/token-types.ts";
import { getTokenComment } from "./token-comment.ts";

function themeNames(token: TransformedToken): { name: string } | undefined {
  const names = (token.attributes as { names?: { css?: string } } | undefined)?.names;

  if (!names?.css) {
    return undefined;
  }

  return {
    name: names.css.replace(/^var\((.*)\)$/, "$1").replace("--calcite-", "--calcite-theme-"),
  };
}

export const formatDocsPlatform: FormatFn = async ({ dictionary }) => {
  const output = {
    timestamp: Date.now(),
    tokens: dictionary.allTokens.map((token) => {
      const { name, path, ...tokenProperties } = structuredClone(token);
      const comment = getTokenComment(token);
      const docsToken: TransformedToken = {
        ...tokenProperties,
        ...(tokenProperties.$description === undefined && comment ? { $description: comment } : {}),
        name,
        path,
      };
      const theme = isThemeableToken(docsToken) ? themeNames(docsToken) : undefined;

      docsToken.$value = typeof docsToken.$value !== "string" ? JSON.stringify(docsToken.$value) : docsToken.$value;

      delete (docsToken as Partial<Pick<TransformedToken, "original">>).original;
      delete docsToken.$deprecated;
      cleanAttributes(docsToken);

      return { ...docsToken, ...(theme ? { theme } : {}) };
    }),
  };

  return prettierFormat(JSON.stringify(output, null, 2), { parser: "json" });
};

export const registerFormatDocs: RegisterFn = () => {
  StyleDictionary.registerFormat({
    name: FormatCalciteDocs,
    format: formatDocsPlatform,
  });
};

export const FormatCalciteDocs = "calcite/format/docs";
