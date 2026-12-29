import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    forceRerunTriggers: ["**/dist/**"],
  },
  logLevel: "info",
});
