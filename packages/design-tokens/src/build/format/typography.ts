import { format as prettierFormat } from "prettier";
import type { Dictionary, FormatFn, FormatFnArguments, TransformedToken } from "style-dictionary/types";
import { fileHeader, getReferences } from "style-dictionary/utils";
import { kebabCase } from "change-case";
import { get } from "es-toolkit/compat";
import StyleDictionary from "style-dictionary";
import type { RegisterFn, Stylesheet } from "../../types.ts";
import { state } from "../shared/state.ts";
import type { FlattenedTransformedToken } from "../../types.ts";
import { getTokenComment } from "./token-comment.ts";

function getValue(property: string, value: string, dictionary: Dictionary): string {
  if (!dictionary.unfilteredTokens) {
    throw new Error(`Unfiltered tokens are required`);
  }

  // heuristic: typography tokens only have a single reference
  const [mappedToken] = getReferences(value, dictionary.unfilteredTokens);
  const isCoreToken = mappedToken.path[0] === "core";
  if (!isCoreToken) {
    return `var(--${mappedToken.name});`;
  }

  const mappedValue = mappedToken.$value;
  return property === "lineHeight" && typeof mappedValue === "string" && mappedValue.endsWith("%")
    ? `${Number.parseFloat(mappedValue) / 100}`
    : mappedValue;
}

function outputComment(comment: string | undefined, format: Stylesheet): string {
  if (!comment) {
    return "";
  }

  return format === "scss" ? `// ${comment}` : `/* ${comment} */`;
}

/** Resolves inherited values recursively, with each token's own properties overriding its ancestors. */
function getInheritedValues(
  token: FlattenedTransformedToken,
  dictionary: Dictionary,
  extendedTokenReferences: Map<string, TransformedToken>,
  selfReferencingTokens: Map<string, TransformedToken>,
): Record<string, string> {
  const inheritedToken = selfReferencingTokens.get(token.key) || extendedTokenReferences.get(token.key);
  const inheritedValues = inheritedToken
    ? getInheritedValues(
        inheritedToken as FlattenedTransformedToken,
        dictionary,
        extendedTokenReferences,
        selfReferencingTokens,
      )
    : {};
  const originalValue = token.original.$value;

  if (typeof originalValue === "object") {
    return { ...inheritedValues, ...originalValue } as Record<string, string>;
  }

  if (inheritedToken) {
    return inheritedValues;
  }

  const [referencedToken] = getReferences(originalValue, dictionary.tokens);
  return {
    ...inheritedValues,
    ...(referencedToken.original.$value as Record<string, string>),
  };
}

function getContent(args: FormatFnArguments, format: Stylesheet): string {
  const { dictionary } = args;

  // we do this to have output match the current test snapshot
  // we can remove this afterward for consistency and to simplify
  const extendedTokenReferences = new Map<string, TransformedToken>();
  dictionary.allTokens.forEach((token: FlattenedTransformedToken) => {
    const hasExtensions = !!token.extensions;
    if (hasExtensions) {
      const extensionTokenKey = token.original.extensions["calcite.extends"];
      const extensionToken = dictionary.tokenMap.get(extensionTokenKey);

      if (!extensionToken) {
        throw new Error(`Extension token ${extensionTokenKey} not found`);
      }

      extendedTokenReferences.set(token.key, extensionToken);
    }
  });

  const selfReferencingTokens = new Map<string, TransformedToken>();
  dictionary.allTokens.forEach((token: FlattenedTransformedToken) => {
    const preprocessedToken = get(state.postMergeDictionary, token.path.join("."));

    if (typeof preprocessedToken.$value === "string" && preprocessedToken.$value.startsWith("{typography")) {
      const referencedExtensionToken = dictionary.tokenMap.get(preprocessedToken.$value);
      if (referencedExtensionToken) {
        selfReferencingTokens.set(token.key, referencedExtensionToken);
      }
    }
  });

  const groupToDeclarations = new Map<string, string[]>();

  dictionary.allTokens.forEach((token: FlattenedTransformedToken) => {
    const originalValue = token.original.$value;
    const extendedToken = selfReferencingTokens.get(token.key) || extendedTokenReferences.get(token.key);
    const include = format === "scss" && extendedToken ? `@include ${extendedToken.name}` : "";
    const classGroupStrategy = format === "scss" ? "@mixin " : ".";
    const typographyValues =
      format === "css" && !token.path.includes("hierarchy")
        ? getInheritedValues(token, dictionary, extendedTokenReferences, selfReferencingTokens)
        : typeof originalValue === "object"
          ? originalValue
          : // Use the original token to preserve unresolved references.
            (getReferences(originalValue, dictionary.tokens)[0].original.$value as Record<string, string>);

    const declarations = Object.entries(typographyValues).map(([key, value]) => {
      return `${kebabCase(key)}: ${getValue(key, value, dictionary)}`;
    });

    const comment = outputComment(getTokenComment(token), format);
    groupToDeclarations.set(`${comment ? `${comment}\n` : ""}${classGroupStrategy}${token.name}`, [
      include,
      ...declarations,
    ]);
  });

  return Array.from(groupToDeclarations)
    .map(
      ([key, value]) => `${key} {
      ${value.join(";")}
    }`,
    )
    .join("\n");
}

export const formatTypography: FormatFn = async (args) => {
  const { file, options } = args;
  const { formatting, fileExtension } = options;

  if (fileExtension !== ".scss" && fileExtension !== ".css") {
    throw new Error(`Only .scss and .css file extensions are supported`);
  }

  const format = fileExtension.replace(".", "") as Stylesheet;
  const header = await fileHeader({ file, formatting, options });
  return prettierFormat(`${header}${getContent(args, format)}`, {
    parser: format,
  });
};

export const registerFormatTypography: RegisterFn = () => {
  StyleDictionary.registerFormat({
    name: FormatTypography,
    format: formatTypography,
  });
};

export const FormatTypography = "calcite/format/typography";
