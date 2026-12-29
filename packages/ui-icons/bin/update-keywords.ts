import { writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  type Codepoints,
  fontConfig,
  formatCodepoints,
  getFontIcons,
  matchesFontIcons,
  packageRoot,
  parseCodepoints,
  readOptionalFile,
  refreshCodepoints,
} from "./build-fonts.ts";

type Codepoint = number | null;

interface KeywordEntry {
  [key: string]: unknown;
  codepoint?: Codepoint;
}

type Keywords = Record<string, KeywordEntry>;

type KeywordIssue = {
  message: string;
  type: "malformed" | "missing-codepoint" | "mismatched-codepoint";
};

export const keywordsFile = "docs/keywords.json";

function readKeywords(contents: string | undefined): Keywords {
  try {
    if (contents === undefined) {
      throw new Error("file is missing");
    }
    const keywords: unknown = JSON.parse(contents);
    if (!keywords || typeof keywords !== "object" || Array.isArray(keywords)) {
      throw new Error("expected an object");
    }
    return keywords as Keywords;
  } catch (error) {
    throw new Error(`Failed to read ${keywordsFile}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function validateKeywords(codepoints: Codepoints, keywords: Keywords): KeywordIssue[] {
  const issues: KeywordIssue[] = [];

  for (const [iconName, entry] of Object.entries(keywords)) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      issues.push({ message: `${iconName}: keyword entry must be an object`, type: "malformed" });
      continue;
    }

    const expectedCodepoint = codepoints[iconName] ?? null;
    if (!Object.hasOwn(entry, "codepoint")) {
      issues.push({
        message: `${iconName}: missing codepoint (expected ${expectedCodepoint})`,
        type: "missing-codepoint",
      });
    } else if (entry.codepoint !== expectedCodepoint) {
      issues.push({
        message: `${iconName}: codepoint ${String(entry.codepoint)} does not match expected ${expectedCodepoint}`,
        type: "mismatched-codepoint",
      });
    }
  }

  return issues;
}

export async function getKeywordUpdates(root: string, fix: boolean): Promise<Map<string, string>> {
  const config = readOptionalFile(join(root, fontConfig));
  const keywords = readKeywords(readOptionalFile(join(root, keywordsFile)));
  let codepoints = parseCodepoints(config);
  if (!fix && !codepoints) {
    throw new Error(`${fontConfig} is ${config === undefined ? "missing" : "invalid"}.`);
  }

  const icons = getFontIcons(root, 16);
  const updates = new Map<string, string>();
  if (!codepoints || !matchesFontIcons(codepoints, icons)) {
    if (!fix) {
      throw new Error(`${fontConfig} is out of date.`);
    }
    codepoints = await refreshCodepoints(icons, codepoints);
    updates.set(fontConfig, formatCodepoints(codepoints));
  }

  const issues = validateKeywords(codepoints, keywords);
  const criticalIssues = issues.filter(({ type }) => type === "malformed" || (!fix && type === "mismatched-codepoint"));

  if (criticalIssues.length > 0) {
    throw new Error([`${keywordsFile}:`, ...criticalIssues.map(({ message }) => `- ${message}`)].join("\n"));
  }

  if (fix) {
    if (issues.length > 0) {
      for (const [iconName, entry] of Object.entries(keywords)) {
        entry.codepoint = codepoints[iconName] ?? null;
      }
      updates.set(keywordsFile, `${JSON.stringify(keywords, null, 2)}\n`);
    }
  } else {
    if (issues.length > 0) {
      console.warn([`${keywordsFile}:`, ...issues.map(({ message }) => `- ${message}`)].join("\n"));
    }
    console.log(`Checked ${Object.keys(keywords).length} keyword entries.`);
  }

  return updates;
}

if (import.meta.main) {
  try {
    for (const [file, contents] of await getKeywordUpdates(packageRoot, process.argv.includes("--fix"))) {
      writeFileSync(join(packageRoot, file), contents);
      console.log(`Updated ${file}.`);
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
