import type { Configuration } from "lint-staged";
import { resolve } from "node:path";
import baseConfig from "../../lint-staged.config.ts";

export default {
  ...baseConfig,
  "*.{ts,tsx,mts,cts,mjs,cjs}": (absolutePaths) => {
    const files = absolutePaths.join(" ");
    const { dirname } = import.meta;
    return [
      `eslint --flag unstable_native_nodejs_ts_config --fix ${files}`,
      `prettier --ignore-path ${resolve(dirname, "../../.prettierignore")} --write ${files}`,
    ];
  },
} satisfies Configuration;
