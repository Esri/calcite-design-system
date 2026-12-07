import { execSync } from "child_process";
import autoprefixer from "autoprefixer";
import stylelint from "stylelint";
// TODO: [MIGRATION] evaluate the usages of the key={} props - most of the time key is not necessary in Lit. See https://webgis.esri.com/arcgis-components/?path=/docs/lumina-jsx--docs#key-prop
import { defineConfig, type UserConfig } from "vite";
import { useLumina } from "@arcgis/lumina-compiler";
import { defaultExclude } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import { playwrightCommands as customBrowserModeCommandsPlugin } from "vitest-browser-commands";
import tsconfig from "@esri/calcite-typescript-config/tsconfig.base.json" with { type: "json" };
import customElementDependenciesPlugin from "./build/plugins/custom-element-dependencies.ts";
import removeTestDataAttr from "./build/transforms/remove-test-data-attributes.ts";
import packageJson from "./package.json" with { type: "json" };
import { timeZoneBrowserTestMatch } from "./src/tests/time-zone.ts";

const nonEsmDependencies = ["interactjs"];
const runBrowserTests = process.env.BROWSER_TESTS === "true";

const allDirsAndFiles = "**/*";
const specAndE2EFileExtensions = `{e2e,spec}.?(c|m)[jt]s?(x)`;
const browserTestMatch = `${allDirsAndFiles}.browser.${specAndE2EFileExtensions}`;
const allSpecAndE2ETestMatch = `${allDirsAndFiles}.${specAndE2EFileExtensions}`;

type ComponentsViteConfigOptions = {
  puppeteerTestingEnabled?: boolean;
  test?: UserConfig["test"];
};

export function createConfig({
  puppeteerTestingEnabled = !runBrowserTests,
  test,
}: ComponentsViteConfigOptions = {}): UserConfig {
  const lumina = useLumina({
    build: {
      // Lumina currently resolves ES2025 to the unsupported LatestStandard enum alias.
      cdn: {
        esbuildOptions: {
          target: tsconfig.compilerOptions.target,
        },
      },
      dependencies: {
        // Workaround for https://github.com/Esri/calcite-design-system/issues/10761
        bundleIn: nonEsmDependencies,
      },
    },
    css: {
      globalStylesPath: "src/styles/global/index.scss",
      hydratedAttribute: "calcite-hydrated",
    },
    puppeteerTesting: {
      enabled: puppeteerTestingEnabled,
      launchOptions: {
        devtools: process.env.DEVTOOLS === "true",
        headless: process.env.HEADLESS === "false" ? false : undefined,
      },
    },
    types: {
      sourceFileTransformers: [removeTestDataAttr()],
    },
  });

  return {
    build: { minify: false, cssMinify: "esbuild", target: tsconfig.compilerOptions.target },
    cacheDir: runBrowserTests ? undefined : "node_modules/.pnpm/.vite/puppeteer",

    ssr: {
      noExternal: nonEsmDependencies,
    },

    plugins: [lumina, customBrowserModeCommandsPlugin(), customElementDependenciesPlugin(lumina)],

    css: {
      postcss: {
        plugins: [
          autoprefixer(),
          stylelint({
            configFile: ".stylelintrc-postcss.json",
            fix: true,
            quiet: true,
          }),
        ],
      },
    },

    define: {
      __CALCITE_BUILD_DATE__: JSON.stringify(new Date().toISOString().split("T")[0]),
      __CALCITE_REVISION__: JSON.stringify(execSync("git rev-parse --short HEAD", { encoding: "utf-8" }).trim()),
      __CALCITE_VERSION__: JSON.stringify(packageJson.version),
    },

    test: test ?? {
      browser: {
        enabled: runBrowserTests,
        provider: playwright(),
        screenshotFailures: false,
        headless: process.env.HEADLESS !== "false",
        ui: false,
      },
      include: runBrowserTests ? [browserTestMatch] : [allSpecAndE2ETestMatch],
      exclude: runBrowserTests ? [...defaultExclude, timeZoneBrowserTestMatch] : [...defaultExclude, browserTestMatch],
      passWithNoTests: true,
      setupFiles: runBrowserTests ? "./src/tests/setup.ts" : undefined,
    },

    logLevel: "info",

    /*
     * While useLumina() pre-configures everything for you, you can still
     * provide any Vite, Vitest, ESBuild or Rollup configuration option.
     * See https://vite.dev/config/
     * See https://vitest.dev/config/
     */
  };
}

export default defineConfig(() => createConfig());
