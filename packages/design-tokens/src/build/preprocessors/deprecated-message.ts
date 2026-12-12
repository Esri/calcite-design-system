import StyleDictionary from "style-dictionary";
import type { PreprocessedTokens } from "style-dictionary/types";

function appendDeprecatedMessages(dictionary: PreprocessedTokens): PreprocessedTokens {
  for (const [key, token] of Object.entries(dictionary)) {
    if (key.startsWith("$") || !token || typeof token !== "object") {
      continue;
    }

    if ("$value" in token) {
      const deprecated: unknown = token.$deprecated;

      if (
        deprecated !== null &&
        typeof deprecated === "object" &&
        "message" in deprecated &&
        typeof deprecated.message === "string" &&
        deprecated.message
      ) {
        token.$description = [token.$description, deprecated.message].filter(Boolean).join(" ");
      }
    } else {
      appendDeprecatedMessages(token);
    }
  }

  return dictionary;
}

export function registerPreprocessorDeprecatedMessage(): void {
  StyleDictionary.registerPreprocessor({
    name: PreprocessorDeprecatedMessage,
    preprocessor: appendDeprecatedMessages,
  });
}

export const PreprocessorDeprecatedMessage = "calcite/preprocessor/deprecated-message";
