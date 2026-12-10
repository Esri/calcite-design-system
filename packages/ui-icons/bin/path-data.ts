import { camelCase } from "es-toolkit";
import dedent from "dedent";
import { globby } from "globby";
import { parse } from "svgson";
import type { INode } from "svgson";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import packageJson from "../package.json" with { type: "json" };
import type { IconCatalog, IconKeywords, IconMetadata, IconSize, MultiPathEntry } from "../types.js";

function formatSVG(svg: { file: string; contents: INode }) {
  const file = path.basename(svg.file);
  const filled = file.indexOf("-f.svg") > -1;
  return {
    file,
    filled,
    paths: getPaths(svg.contents),
    size: getSize(file),
    variant: getVariant(file, filled),
  };
}
function getPaths(svg: INode): MultiPathEntry[] {
  const topLeftClockwiseBoundingBoxPaths = ["M0 0h16v16H0z", "M0 0h24v24H0z", "M0 0h32v32H0z"];
  const bottomRightCounterClockwiseBoundingBoxPaths = ["M16 16H0V0h16z", "M24 24H0V0h24z", "M32 32H0V0h32z"];
  const boundingBoxPaths = [...topLeftClockwiseBoundingBoxPaths, ...bottomRightCounterClockwiseBoundingBoxPaths];

  return svg.children
    .filter((child) => child.name === "path" && !boundingBoxPaths.includes(child.attributes.d)) // filter out bounding box paths
    .map((child) => ({
      opacity: child.attributes.opacity,
      d: child.attributes.d,
    }));
}
function getVariant(name: string, filled: boolean): string {
  const noF = name.replace("-f.svg", ".svg");
  return noF.substring(0, noF.length - 7) + (filled ? "-f" : "");
}
function getSize(name: string): IconSize {
  const noF = name.replace("-f.svg", ".svg");
  const size = parseInt(noF.substring(noF.length - 4, noF.length - 6), 10);
  if (size !== 16 && size !== 24 && size !== 32) {
    throw new Error(`Invalid icon size in ${name}`);
  }
  return size;
}

async function readSVG(file: string) {
  return { file, contents: await parse(await readFile(file, "utf8")) };
}

export default async function generatePathFile(): Promise<void> {
  const banner = "// File generated automatically by path-data.ts, do not edit directly\n";
  const kebabCaseIconNames = new Set<string>();
  const camelCaseIconNames = new Set<string>();
  let jsFile = `${banner}`;
  let tsFile = dedent`
  ${banner}
  import type { IconPath, MultiPathEntry } from "./types.js";
  export type { IconPath, MultiPathEntry, IconSize, IconKeywords, IconMetadata, IconCatalog } from "./types.js";

  /**
   * @deprecated in v5.2.0, removal target v7.0.0. Use the \`IconPath\` type instead.
   */
  export type CalciteIconPath = IconPath;

  /**
   * @deprecated in v5.2.0, removal target v7.0.0. Use the \`MultiPathEntry\` type instead.
   */
  export type CalciteMultiPathEntry = MultiPathEntry;
  \n
`;
  await mkdir("js", { recursive: true });
  const keywords: Record<string, IconKeywords> = JSON.parse(await readFile("docs/keywords.json", "utf8"));
  const files = await globby("icons/*.svg")
    .then((filePaths) => Promise.all(filePaths.map(readSVG)))
    .then((files) => files.map(formatSVG));
  const icons: Record<string, IconMetadata> = {};
  const promises: Promise<void>[] = [];
  files.forEach((file) => {
    // add to json file
    icons[file.variant] = icons[file.variant] || keywords[file.variant] || { alias: [], category: "", release: "" };
    const icon = icons[file.variant];
    const firstPath = file.paths[0] || { d: "" }; // back up for "blank" icon
    const paths = file.paths.length > 1 ? file.paths : firstPath.d;
    icon[file.size] = paths;
    const base = file.variant.substring(0, file.variant.length - 2);
    // make sure filled variants get the keywords from their standard counterpart
    if (file.filled && !icon.release) {
      const variantKeywords = keywords[base];
      if (variantKeywords) {
        icon.alias = variantKeywords.alias;
        icon.category = variantKeywords.category;
        icon.release = variantKeywords.release;
      }
    }
    // add to ts and js files
    const variant = file.variant.match(/^\d/) ? `i${file.variant}` : file.variant;
    const camelCaseName = camelCase(`${file.filled ? base : variant}-${file.size}${file.filled ? "-f" : ""}`);
    kebabCaseIconNames.add(file.variant);
    camelCaseIconNames.add(camelCase(`${file.filled ? base : variant}${file.filled ? "-f" : ""}`));
    jsFile += `export {${camelCaseName}} from "./js/${camelCaseName}.js";\n`;
    const isMultiPath = typeof paths !== "string";
    if (isMultiPath) {
      icon.multiPath = true;
    }
    const typeImport = isMultiPath ? 'import type { MultiPathEntry } from "../types.js";\n' : "";
    const pathType = isMultiPath ? "MultiPathEntry[]" : "string";
    const data = JSON.stringify(paths);
    const contents = `export const ${camelCaseName} = ${data};\n`;
    const tsContents = `export const ${camelCaseName}: ${pathType};\n`;
    tsFile += tsContents;
    promises.push(writeFile(`js/${camelCaseName}.js`, contents, "utf8"));
    promises.push(writeFile(`js/${camelCaseName}.d.ts`, `${typeImport}${tsContents}`, "utf8"));
    promises.push(writeFile(`js/${camelCaseName}.json`, data, "utf8"));
    promises.push(
      writeFile(
        `js/${camelCaseName}.json.d.ts`,
        `${typeImport}declare const paths: ${pathType};\nexport default paths;\n`,
        "utf8",
      ),
    );
  });

  tsFile += dedent.withOptions({ trimWhitespace: false })`
      export type CamelCaseIcon = "${Array.from(camelCaseIconNames).join('" | "')}";
      export type KebabCaseIcon = "${Array.from(kebabCaseIconNames).join('" | "')}";
      `;

  const catalog: IconCatalog = { version: packageJson.version, icons };
  promises.push(writeFile("docs/icons.json", JSON.stringify(catalog), "utf8"));
  promises.push(
    writeFile(
      "docs/icons.json.d.ts",
      `${banner}
import type { IconCatalog, KebabCaseIcon } from "../index.js";
declare const catalog: IconCatalog<KebabCaseIcon>;
export default catalog;
`,
      "utf8",
    ),
  );
  const keywordNames = Object.keys(keywords)
    .map((name) => JSON.stringify(name))
    .join(" | ");
  promises.push(
    writeFile(
      "docs/keywords.json.d.ts",
      `${banner}
import type { IconKeywords } from "../types.js";
declare const keywords: Record<${keywordNames}, IconKeywords>;
export default keywords;
`,
      "utf8",
    ),
  );
  promises.push(writeFile("index.d.ts", tsFile, "utf8"));
  promises.push(writeFile("index.js", jsFile, "utf8"));
  await Promise.all(promises);
}
