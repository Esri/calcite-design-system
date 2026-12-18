import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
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

const keywordsFile = "docs/keywords.json";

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

async function getUpdates(root: string, fix: boolean): Promise<Map<string, string>> {
  const config = readOptionalFile(join(root, fontConfig));
  const keywords = readKeywords(readOptionalFile(join(root, keywordsFile)));
  const icons = getFontIcons(root, 16);
  let codepoints = parseCodepoints(config);
  const updates = new Map<string, string>();
  if (!codepoints || !matchesFontIcons(codepoints, icons)) {
    if (!fix) {
      throw new Error(
        "The font codepoint map is missing, invalid, or out of date. Run pnpm util:fix-keywords to refresh it.",
      );
    }
    codepoints = await refreshCodepoints(icons, codepoints);
    updates.set(fontConfig, formatCodepoints(codepoints));
  }

  const issues = validateKeywords(codepoints, keywords);
  const criticalIssues = issues.filter(({ type }) => type === "malformed" || (!fix && type === "mismatched-codepoint"));

  if (criticalIssues.length > 0) {
    throw new Error([`Keyword validation failed:`, ...criticalIssues.map(({ message }) => `- ${message}`)].join("\n"));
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
      console.warn(issues.map(({ message }) => message).join("\n"));
    }
    console.log(`Checked ${Object.keys(keywords).length} keyword entries.`);
  }

  return updates;
}

async function fixStagedKeywords(): Promise<void> {
  const repo = join(packageRoot, "../..");
  const prefix = "packages/ui-icons/";
  const temp = mkdtempSync(join(tmpdir(), "calcite-staged-icons-"));
  try {
    const staged = execFileSync(
      "git",
      [
        "ls-files",
        "-z",
        "--",
        `${prefix}icons/*-16.svg`,
        `${prefix}icons/*-16-f.svg`,
        prefix + fontConfig,
        prefix + keywordsFile,
      ],
      { cwd: repo },
    );
    execFileSync("git", ["checkout-index", "-z", "--stdin", `--prefix=${temp}/`], { cwd: repo, input: staged });

    const root = join(temp, prefix);
    const updates = await getUpdates(root, true);
    // Inspect both destinations before writing either one. A file already matching the fix only needs to be staged.
    for (const [file, contents] of updates) {
      const current = readOptionalFile(join(packageRoot, file));
      if (current !== contents && current !== readOptionalFile(join(root, file))) {
        throw new Error(
          `${file} has unstaged edits. Stage those edits in GitHub Desktop to include them, then retry the commit.`,
        );
      }
    }

    if (updates.size > 0) {
      for (const [file, contents] of updates) {
        const path = join(packageRoot, file);
        if (readOptionalFile(path) !== contents) {
          writeFileSync(path, contents);
        }
      }
      execFileSync("git", ["add", "--", ...[...updates.keys()].map((file) => prefix + file)], { cwd: repo });
      console.log("Updated and staged UI icon codepoints.");
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

if (process.argv.includes("--staged")) {
  await fixStagedKeywords();
} else {
  for (const [file, contents] of await getUpdates(packageRoot, process.argv.includes("--fix"))) {
    writeFileSync(join(packageRoot, file), contents);
    console.log(`Updated ${file}.`);
  }
}
