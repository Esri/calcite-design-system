#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import prettier from "@prettier/sync";
import { FontAssetType, generateFonts } from "fantasticon";

export type Codepoints = Record<string, number>;

const sizes = [16, 24, 32] as const;
type Size = (typeof sizes)[number];
type FontIcons = Map<string, string>;

export const packageRoot = join(import.meta.dirname, "..");
export const fontConfig = "fantasticonrc.json";

export function getFontIcons(root: string, size: Size): FontIcons {
  const iconsDir = join(root, "icons");
  const pattern = new RegExp(`^(.+)-${size}(-f)?\\.svg$`);
  const icons: FontIcons = new Map();
  for (const file of readdirSync(iconsDir)) {
    const match = pattern.exec(file);
    if (match) {
      const path = join(iconsDir, file);
      if (!readFileSync(path, "utf8").includes("opacity")) {
        icons.set(`${match[1]}${match[2] ?? ""}`, path);
      }
    }
  }
  return icons;
}

export function parseCodepoints(config: string | undefined): Codepoints | undefined {
  if (config === undefined) {
    return undefined;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(config);
  } catch {
    return undefined;
  }

  if (!parsed || typeof parsed !== "object" || !("codepoints" in parsed)) {
    return undefined;
  }
  const { codepoints } = parsed;
  if (!codepoints || typeof codepoints !== "object" || Array.isArray(codepoints)) {
    return undefined;
  }

  const values = Object.values(codepoints);
  if (
    values.length === 0 ||
    new Set(values).size !== values.length ||
    values.some((value) => !Number.isInteger(value) || value <= 0 || value > 0xffff)
  ) {
    return undefined;
  }
  return codepoints as Codepoints;
}

export function readOptionalFile(path: string): string | undefined {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
    return undefined;
  }
}

function readCodepointSeed(codepoints: Codepoints | undefined): Codepoints {
  if (codepoints) {
    return codepoints;
  }

  // Recover the existing assignments rather than renumbering icons from scratch.
  const committedConfig = execFileSync("git", ["show", `HEAD:./${fontConfig}`], {
    cwd: packageRoot,
    encoding: "utf8",
  });
  const committedCodepoints = parseCodepoints(committedConfig);
  if (!committedCodepoints) {
    throw new Error(`The committed ${fontConfig} is invalid.`);
  }
  return committedCodepoints;
}

export function formatCodepoints(codepoints: Codepoints): string {
  return prettier.format(JSON.stringify({ codepoints }), { parser: "json" });
}

async function buildFont(temp: string, size: Size, icons: FontIcons, seed: Codepoints): Promise<Codepoints> {
  if (icons.size === 0) {
    throw new Error(`No font-eligible ${size}px SVGs found in icons/.`);
  }

  const inputDir = join(temp, String(size));
  mkdirSync(inputDir);
  for (const [name, path] of icons) {
    symlinkSync(path, join(inputDir, `${name}.svg`), "file");
  }

  const name = `calcite-ui-icons-${size}`;
  const { codepoints } = await generateFonts({
    inputDir,
    outputDir: temp,
    name,
    normalize: true,
    fontTypes: [FontAssetType.TTF],
    assetTypes: [],
    codepoints: seed,
  });

  // Fantasticon keeps predefined assignments even for SVGs that are no longer in the font.
  const generated = Object.fromEntries(Object.entries(codepoints).filter(([icon]) => icons.has(icon)));
  writeFileSync(join(temp, `${name}.json`), JSON.stringify(generated, null, 2));
  return generated;
}

export function matchesFontIcons(codepoints: Codepoints, icons: FontIcons): boolean {
  return (
    Object.keys(codepoints).length === icons.size && [...icons.keys()].every((name) => Object.hasOwn(codepoints, name))
  );
}

export async function refreshCodepoints(icons: FontIcons, existing: Codepoints | undefined): Promise<Codepoints> {
  const temp = mkdtempSync(join(tmpdir(), "calcite-codepoints-"));
  try {
    return await buildFont(temp, 16, icons, readCodepointSeed(existing));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

async function buildLocalFonts(updateConfig: boolean): Promise<void> {
  const path = join(packageRoot, fontConfig);
  const config = readOptionalFile(path);
  const seed = readCodepointSeed(parseCodepoints(config));
  const temp = mkdtempSync(join(tmpdir(), "calcite-fonts-"));
  try {
    const codepoints = await buildFont(temp, 16, getFontIcons(packageRoot, 16), seed);
    for (const size of [24, 32] as const) {
      await buildFont(temp, size, getFontIcons(packageRoot, size), { ...seed, ...codepoints });
    }
    const output = join(packageRoot, "fonts");
    mkdirSync(output, { recursive: true });
    for (const size of sizes) {
      for (const extension of ["ttf", "json"]) {
        const name = `calcite-ui-icons-${size}.${extension}`;
        copyFileSync(join(temp, name), join(output, name));
      }
    }
    if (updateConfig) {
      const updated = formatCodepoints(codepoints);
      if (updated !== config) {
        writeFileSync(path, updated);
      }
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

if (import.meta.main) {
  try {
    await buildLocalFonts(!process.argv.includes("--local"));
  } catch (error) {
    console.error("Could not build icon fonts:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
