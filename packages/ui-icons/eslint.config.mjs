// @ts-check
import tseslint from "typescript-eslint";
import eslint from "@eslint/js";

export default tseslint.config(
  { ignores: ["dist/**", "js/**", "fonts/**", "lib/spriter/**", "index.js", "index.d.ts", "docs/*.json.d.ts"] },
  {
    files: ["launch"],
    extends: [eslint.configs.recommended],
  },
  {
    files: ["*.config.{mjs,ts}", "bin/**/*.{js,ts}", "src/**/*.ts", "docs/*.ts", "launch.ts", "types.d.ts"],
    extends: [eslint.configs.recommended, tseslint.configs.recommended],
  },
);
