import { registerPreprocessorStoreSameValueThemeTokens } from "./store-same-value-theme-tokens.ts";
import { registerPreprocessorStorePostMergeDictionary } from "./store-post-merge-dictionary.ts";
import { registerPreprocessorDeprecatedMessage } from "./deprecated-message.ts";

export function registerPreprocessors(): void {
  registerPreprocessorDeprecatedMessage();
  registerPreprocessorStorePostMergeDictionary();
  registerPreprocessorStoreSameValueThemeTokens();
}

export * from "./store-same-value-theme-tokens.ts";
export * from "./store-post-merge-dictionary.ts";
export * from "./deprecated-message.ts";
