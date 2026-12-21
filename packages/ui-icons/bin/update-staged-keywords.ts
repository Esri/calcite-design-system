import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fontConfig, packageRoot, readOptionalFile } from "./build-fonts.ts";
import { getKeywordUpdates, keywordsFile } from "./update-keywords.ts";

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
  const updates = await getKeywordUpdates(root, true);
  // Inspect both destinations before writing either one. A file already matching the fix only needs to be staged.
  for (const [file, contents] of updates) {
    const current = readOptionalFile(join(packageRoot, file));
    if (current !== contents && current !== readOptionalFile(join(root, file))) {
      throw new Error(`Cannot stage ${prefix}${file}: it has unstaged edits.`);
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
} catch (error) {
  console.error("Could not update UI icon codepoints:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  rmSync(temp, { recursive: true, force: true });
}
