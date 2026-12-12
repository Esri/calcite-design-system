import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import StyleDictionary from "style-dictionary";
import {
  PreprocessorDeprecatedMessage,
  registerPreprocessorDeprecatedMessage,
} from "../../src/build/preprocessors/deprecated-message.ts";
import type { Platform } from "../../src/types";

const platforms: {
  name: Platform;
  files: string[];
  internal?: boolean;
}[] = [
  {
    name: "css",
    files: ["breakpoints", "classes", "core", "dark", "index", "light", "light-dark", "semantic"],
  },
  {
    name: "scss",
    files: ["breakpoints", "core", "dark", "index", "light", "light-dark", "mixins", "semantic"],
  },
  { name: "es6", files: ["breakpoints", "core", "semantic"] },
  { name: "docs", files: ["core", "semantic"], internal: true },
];

platforms.forEach(({ name, files, internal }) => generateTests(name, files, internal));

describe("Token metadata comments", () => {
  registerPreprocessorDeprecatedMessage();

  it.each([
    { description: undefined, deprecated: undefined, comment: undefined },
    { description: "A surface color.", deprecated: undefined, comment: "A surface color." },
    {
      description: undefined,
      deprecated: { message: "Use the replacement token." },
      comment: "Use the replacement token.",
    },
    {
      description: "A surface color.",
      deprecated: { message: "Use the replacement token." },
      comment: "A surface color. Use the replacement token.",
    },
    { description: "A surface color.", deprecated: { message: "" }, comment: "A surface color." },
    { description: "A surface color.", deprecated: true, comment: "A surface color." },
  ])("formats description $description with deprecation $deprecated", async ({ description, deprecated, comment }) => {
    const sd = new StyleDictionary({
      usesDtcg: true,
      tokens: {
        color: {
          surface: {
            $type: "color",
            $value: "#ffffff",
            $description: description,
            $deprecated: deprecated,
            $extensions: {
              "com.figma.codeSyntax": { Web: "--color-surface" },
              "com.figma.hiddenFromPublishing": true,
            },
          },
        },
      },
      preprocessors: [PreprocessorDeprecatedMessage],
      platforms: {
        css: {
          transformGroup: "css",
          files: [{ destination: "tokens.css", format: "css/variables" }],
          options: { showFileHeader: false },
        },
        scss: {
          transformGroup: "scss",
          files: [{ destination: "tokens.scss", format: "scss/variables" }],
          options: { showFileHeader: false },
        },
        es6: {
          transformGroup: "js",
          files: [
            { destination: "tokens.js", format: "javascript/es6" },
            { destination: "tokens.d.ts", format: "typescript/es6-declarations" },
          ],
          options: { showFileHeader: false },
        },
      },
    });

    const [[css], [scss], [js, types]] = await Promise.all([
      sd.formatPlatform("css"),
      sd.formatPlatform("scss"),
      sd.formatPlatform("es6"),
    ]);
    expect(css.output).toBe(`:root {\n  --color-surface: #ffffff;${comment ? ` /** ${comment} */` : ""}\n}\n`);
    expect(scss.output).toBe(`$color-surface: #ffffff;${comment ? ` // ${comment}` : ""}\n`);
    expect(js.output).toBe(`export const ColorSurface = "#ffffff";${comment ? ` // ${comment}` : ""}\n`);
    expect(types.output).toBe(`${comment ? `/** ${comment} */\n` : ""}export const ColorSurface: string;\n`);
  });
});

/**
 * Generate test cases for a given platform and files
 *
 * @param platform - The platform name (e.g., "css", "scss", "es6")
 * @param files - The list of files to test
 * @param internal - Whether the test is for internal files
 */
function generateTests(platform: Platform, files: string[], internal = false) {
  const internalTestAnnotation = internal ? " (internal)" : "";
  describe(`${platform.toUpperCase()}${internalTestAnnotation}`, () => {
    files.forEach((file) => {
      const extension = platform === "docs" ? "json" : platform === "es6" ? "js" : platform;

      it(`${file} should match`, () => assertOutput(`${platform}/${file}.${extension}`));

      if (platform === "es6") {
        it(`${file} types should match`, () => assertOutput(`${platform}/${file}.d.ts`));
      }
    });
  });
}

/**
 * Assert that the output file contents matches the snapshot
 *
 * @param outputFilePath - The path to the output file to test, relative to the dist directory
 */
function assertOutput(outputFilePath: string) {
  const filePath = resolve(import.meta.dirname, "..", "..", "dist", outputFilePath);
  const content = preprocessContent(readFileSync(filePath, "utf-8"), outputFilePath.split(".").pop());
  expect(content).toMatchSnapshot();
}

/**
 * Preprocess the output file before snapshot comparison
 *
 * @param content
 * @param extension
 */
function preprocessContent(content: string, extension: string): string {
  if (extension === "json") {
    content = content.replace(/"timestamp": \d+,\n/, '"timestamp": "TEST_TIMESTAMP",\n');
  }

  return content;
}
