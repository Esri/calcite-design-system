import type { Linter } from "eslint";

export default [
  {
    ignores: ["**/*"],
  },
] satisfies Linter.Config[];
