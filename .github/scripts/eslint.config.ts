import globals from "globals";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import cspellPlugin from "@cspell/eslint-plugin";

export default tseslint.config(
  {
    files: ["**/*.{ts,cjs,mjs,js}"],
    extends: [eslint.configs.recommended, tseslint.configs.recommended],
    plugins: { "@cspell": cspellPlugin },

    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },

    rules: {
      "comma-dangle": "off",
      "@cspell/spellchecker": ["warn", {}],
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  {
    files: ["**/*.{c,m,}js"],
    languageOptions: {
      sourceType: "commonjs",
    },
  },
);
