import { execFileSync } from "node:child_process";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(dirname(fileURLToPath(import.meta.url)));

execFileSync("pnpm", ["--dir", "../..", "install"], { stdio: "inherit" });

// Prevent lint-staged errors. Turbo will cache the build, so this shouldn't impact startup times too much.
execFileSync("pnpm", ["exec", "turbo", "run", "build", "--filter", "@esri/eslint-plugin-calcite-components"], {
  stdio: "inherit",
});

execFileSync("pnpm", ["start:gallery"], { stdio: "inherit" });
