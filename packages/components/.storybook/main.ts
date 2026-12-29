import { StorybookConfig } from "@storybook/web-components-vite";
import { UserConfig } from "vite";
import { html } from "../src/tests/utils/formatting.ts";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const config: StorybookConfig = {
  addons: [
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-themes"),
    getAbsolutePath("@whitespace/storybook-addon-html"),
    getAbsolutePath("storybook-addon-rtl"),
  ],
  core: {
    builder: getAbsolutePath("@storybook/builder-vite"),
  },
  framework: {
    name: getAbsolutePath("@storybook/web-components-vite"),
    options: {},
  },
  async viteFinal(config: UserConfig, { configType }) {
    const { mergeConfig, normalizePath } = await import("vite");

    return mergeConfig(config, {
      assetsInclude: ["**/*.md"],
      build: { cssMinify: "esbuild" },
      define: {
        "process.env": {},
        // Lumina uses library mode, which preserves NODE_ENV unless explicitly defined.
        "process.env.NODE_ENV": JSON.stringify(configType === "DEVELOPMENT" ? "development" : "production"),
      },
      plugins: [
        {
          name: "ignore-storybook-internal-cycles",
          onLog: {
            // Storybook's published bundles contain cycles; intercept them before the Lumina preset makes them fatal.
            order: "pre",
            handler(_level, log) {
              if (
                log.code === "CIRCULAR_DEPENDENCY" &&
                log.ids?.length &&
                log.ids.every((id) => normalizePath(id).includes("/node_modules/storybook/dist/"))
              ) {
                return false;
              }

              return null;
            },
          },
        },
      ],
    } satisfies UserConfig);
  },
  stories: ["../src/**/*.mdx", "../src/**/*.stories.ts"],
  staticDirs: ["./static"],
  previewHead: (head) => `
    ${head}
    ${
      process.env.STORYBOOK_SCREENSHOT_TEST_BUILD
        ? html`<style>
            :root {
              --calcite-duration-factor: 0;
            }
          </style>`
        : ""
    }
    ${
      !process.env.STORYBOOK_SCREENSHOT_TEST_BUILD && !process.env.STORYBOOK_SCREENSHOT_LOCAL_BUILD
        ? html`
            <template id="internalStorybookNotice">
              <calcite-notice
                open
                icon="exclamation-mark-triangle"
                closable
                kind="warning"
                scale="l"
                style="font-family: var(--calcite-font-family); position: fixed; top: 0; width: 100%;"
              >
                <div slot="title">
                  This storybook is on the current @next version and is meant for internal, testing purposes only.
                </div>
                <div slot="link">
                  Please refer to the&#32;<calcite-link
                    title="my action"
                    href="https://developers.arcgis.com/calcite-design-system/components/"
                  >
                    Calcite Components documentation site </calcite-link
                  >&#32;to browse and interact with components.
                </div>
              </calcite-notice>
            </template>

            <script>
              window.addEventListener(
                "load",
                () => document.body.append(document.getElementById("internalStorybookNotice").content.cloneNode(true)),
                { once: true },
              );
            </script>
          `
        : ""
    }
  `,
  storySorts: [{ order: ["Overview", "Components", "App Components"] }],
};

export default config;

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
