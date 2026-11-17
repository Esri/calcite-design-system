import { execFileSync, spawnSync } from "node:child_process";
import {
  closeSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import ts from "typescript";

type Sources = Map<string, string>;
type Edit = { start: number; end: number; text: string };
type Options = { packageRoot?: string; check?: boolean; staged?: boolean };

const sourceDirectory = "src/components";
const excludedComponent = "focus-trap";

function parse(path: string, text: string): ts.SourceFile {
  return ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

function applyEdits(text: string, edits: Edit[]): string {
  return edits
    .sort((a, b) => b.start - a.start)
    .reduce((text, edit) => text.slice(0, edit.start) + edit.text + text.slice(edit.end), text);
}

function predicateFor(path: string, text: string): { name: string; tag: string } {
  const registrations: { name: string; tag: string }[] = [];
  function visit(node: ts.Node): void {
    if (ts.isInterfaceDeclaration(node) && node.name.text === "DeclareElements") {
      for (const member of node.members) {
        if (
          !ts.isPropertySignature(member) ||
          !ts.isStringLiteral(member.name) ||
          !member.type ||
          !ts.isTypeReferenceNode(member.type) ||
          !ts.isIdentifier(member.type.typeName)
        ) {
          throw new Error(`${path}: unsupported component registration`);
        }
        registrations.push({ name: `is${member.type.typeName.text}`, tag: member.name.text });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(parse(path, text));
  if (registrations.length !== 1) {
    throw new Error(`${path}: expected one DeclareElements registration`);
  }
  return registrations[0];
}

function syncResource(path: string, text: string, predicate?: { name: string; tag: string }): string {
  const source = parse(path, text);
  const edits: Edit[] = [];
  const factoryImports = source.statements
    .filter(ts.isImportDeclaration)
    .filter((node) => ts.isStringLiteral(node.moduleSpecifier) && node.moduleSpecifier.text === "../resources");
  const factoryImport = factoryImports[0];
  const bindings = factoryImport?.importClause?.namedBindings;
  const factory =
    bindings && ts.isNamedImports(bindings)
      ? bindings.elements.find(
          (node) =>
            (node.propertyName ?? node.name).text === "isTag" &&
            !node.isTypeOnly &&
            !factoryImport.importClause!.isTypeOnly,
        )
      : undefined;
  const factoryName = factory?.name.text ?? "isTag";
  const candidates = source.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) =>
      statement.declarationList.declarations
        .filter(
          (node) =>
            node.initializer &&
            ts.isCallExpression(node.initializer) &&
            ts.isIdentifier(node.initializer.expression) &&
            factory &&
            node.initializer.expression.text === factoryName,
        )
        .map((declaration) => ({ statement, declaration })),
    );
  if (candidates.length > 1 || factoryImports.length > 1) {
    throw new Error(`${path}: conflicting predicate declarations or factory imports`);
  }
  const candidate = candidates[0];
  if (!predicate) {
    if (candidate) {
      if (candidate.statement.declarationList.declarations.length !== 1) {
        throw new Error(`${path}: cannot remove a predicate sharing a declaration`);
      }
      edits.push({ start: candidate.statement.getFullStart(), end: candidate.statement.end, text: "" });
    }
    return applyEdits(text, edits);
  }
  if (candidate) {
    const { declaration, statement } = candidate;
    const conflictingExport = source.statements.some(
      (node) =>
        node !== statement &&
        ts.isVariableStatement(node) &&
        node.declarationList.declarations.some(
          (declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === predicate.name,
        ),
    );
    if (conflictingExport) {
      throw new Error(`${path}: conflicting ${predicate.name} declaration`);
    }
    if (!ts.isIdentifier(declaration.name) || declaration.type || statement.declarationList.declarations.length !== 1) {
      throw new Error(`${path}: unsupported predicate declaration`);
    }
    const initializer = declaration.initializer as ts.CallExpression;
    if (initializer.arguments.length !== 1 || !ts.isStringLiteral(initializer.arguments[0])) {
      throw new Error(`${path}: expected a literal predicate tag`);
    }
    if (declaration.name.text !== predicate.name) {
      edits.push({ start: declaration.name.getStart(source), end: declaration.name.end, text: predicate.name });
    }
    if (initializer.arguments[0].text !== predicate.tag) {
      edits.push({
        start: initializer.arguments[0].getStart(source),
        end: initializer.arguments[0].end,
        text: JSON.stringify(predicate.tag),
      });
    }
    if (!statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) {
      edits.push({ start: statement.getStart(source), end: statement.getStart(source), text: "export " });
    }
    return applyEdits(text, edits);
  }
  const hasConflictingName = (node: ts.Node): boolean =>
    (ts.isIdentifier(node) && (node.text === predicate.name || (!factory && node.text === "isTag"))) ||
    ts.forEachChild(node, hasConflictingName) === true;
  if (hasConflictingName(source)) {
    throw new Error(`${path}: conflicting ${predicate.name} or isTag binding`);
  }
  if (!factory) {
    if (bindings && ts.isNamedImports(bindings) && !factoryImport.importClause.isTypeOnly) {
      edits.push({ start: bindings.getStart(source) + 1, end: bindings.getStart(source) + 1, text: " isTag," });
    } else {
      edits.push({ start: 0, end: 0, text: 'import { isTag } from "../resources";\n' });
    }
  }
  const updated = applyEdits(text, edits);
  return `${updated.trimEnd()}\n\n/**\n * Use this type guard to narrow an element or event target to this component's element type.\n */\nexport const ${predicate.name} = ${factoryName}(${JSON.stringify(predicate.tag)});\n`;
}

export function getPredicateUpdates(sources: Sources): Sources {
  const updates: Sources = new Map();
  const components = new Set([...sources.keys()].map((path) => path.split("/")[2]));
  for (const component of [...components].sort()) {
    if (component === excludedComponent) {
      continue;
    }
    const implementation = `${sourceDirectory}/${component}/${component}.tsx`;
    const resources = `${sourceDirectory}/${component}/resources.ts`;
    const implementationText = sources.get(implementation);
    const original = sources.get(resources) ?? "";
    const updated = syncResource(
      resources,
      original,
      implementationText === undefined ? undefined : predicateFor(implementation, implementationText),
    );
    if (updated !== original) {
      updates.set(resources, updated);
    }
  }
  return updates;
}

function workingSources(packageRoot: string): Sources {
  const sources: Sources = new Map();
  for (const entry of readdirSync(resolve(packageRoot, sourceDirectory), { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "functional" || entry.name === excludedComponent) {
      continue;
    }
    for (const file of [`${entry.name}.tsx`, "resources.ts"]) {
      const path = `${sourceDirectory}/${entry.name}/${file}`;
      const text = readWorkingFile(resolve(packageRoot, path));
      if (text !== undefined) {
        sources.set(path, text);
      }
    }
  }
  return sources;
}

function git(cwd: string, args: string[], input?: string): string {
  return execFileSync("git", args, { cwd, input, encoding: "utf8" }).trimEnd();
}

function readWorkingFile(path: string): string | undefined {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) {
    return undefined;
  }
  if (!stat.isFile()) {
    throw new Error(`${path}: expected a regular resource file`);
  }
  return readFileSync(path, "utf8");
}

function syncStaged(packageRoot: string, check: boolean): string[] {
  const root = git(packageRoot, ["rev-parse", "--show-toplevel"]);
  const prefix = git(packageRoot, ["rev-parse", "--show-prefix"]);
  const index = resolve(root, git(root, ["rev-parse", "--git-path", "index"]));
  const originalIndex = readFileSync(index);
  const entries = git(root, ["ls-files", "--stage", "-z", "--", `${prefix}${sourceDirectory}`])
    .split("\0")
    .filter(Boolean);
  const sources: Sources = new Map();
  const modes = new Map<string, string>();
  for (const entry of entries) {
    const [metadata, path] = entry.split("\t");
    const [mode, hash, stage] = metadata.split(" ");
    const localPath = path.slice(prefix.length);
    const parts = localPath.split("/");
    if (
      parts.length !== 4 ||
      (parts[3] !== `${parts[2]}.tsx` && parts[3] !== "resources.ts") ||
      parts[2] === "functional" ||
      parts[2] === excludedComponent
    ) {
      continue;
    }
    if (stage !== "0" || (mode !== "100644" && mode !== "100755")) {
      throw new Error(`${path}: resolve index conflicts or non-regular files before synchronizing predicates`);
    }
    sources.set(localPath, execFileSync("git", ["cat-file", "blob", hash], { cwd: root, encoding: "utf8" }));
    modes.set(localPath, mode);
  }
  const updates = getPredicateUpdates(sources);
  if (!updates.size || check) {
    return [...updates.keys()];
  }
  const temporary = mkdtempSync(resolve(tmpdir(), "calcite-predicates-"));
  const originals = new Map<string, string | undefined>();
  const merged: Sources = new Map();
  let lock: number | undefined;
  let writing = false;
  let indexReplaced = false;
  try {
    for (const [path, updated] of updates) {
      const absolute = resolve(packageRoot, path);
      const working = readWorkingFile(absolute);
      const original = sources.get(path) ?? "";
      originals.set(path, working);
      writeFileSync(resolve(temporary, "working"), working ?? "");
      writeFileSync(resolve(temporary, "base"), original);
      writeFileSync(resolve(temporary, "updated"), updated);
      const result = spawnSync(
        "git",
        ["merge-file", "-p", resolve(temporary, "working"), resolve(temporary, "base"), resolve(temporary, "updated")],
        { encoding: "utf8" },
      );
      if (working === undefined && sources.has(path)) {
        throw new Error(`${path}: generated predicate overlaps unstaged changes; no files were staged`);
      }
      if (working?.startsWith(updated)) {
        merged.set(path, working);
      } else if (result.status === 1 && working !== undefined && working.startsWith(original)) {
        const implementation = `${dirname(path)}/${path.split("/")[2]}.tsx`;
        const implementationText = sources.get(implementation);
        merged.set(
          path,
          syncResource(
            path,
            working,
            implementationText === undefined ? undefined : predicateFor(implementation, implementationText),
          ),
        );
      } else if (result.status === 0) {
        merged.set(path, result.stdout);
      } else {
        throw new Error(`${path}: generated predicate overlaps unstaged changes; no files were staged`);
      }
    }
    const temporaryIndex = resolve(temporary, "index");
    writeFileSync(temporaryIndex, originalIndex);
    const env = { ...process.env, GIT_INDEX_FILE: temporaryIndex };
    const indexEntries = [...updates]
      .map(([path, updated]) => {
        const hash = git(root, ["hash-object", "-w", "--stdin"], updated);
        return `${modes.get(path) ?? "100644"} ${hash}\t${prefix}${path}\0`;
      })
      .join("");
    execFileSync("git", ["update-index", "-z", "--index-info"], { cwd: root, env, input: indexEntries });
    lock = openSync(`${index}.lock`, "wx");
    if (!readFileSync(index).equals(originalIndex)) {
      throw new Error("The Git index changed during predicate synchronization; retry the commit");
    }
    for (const [path, original] of originals) {
      const absolute = resolve(packageRoot, path);
      const current = readWorkingFile(absolute);
      if (current !== original) {
        throw new Error(`${path}: working file changed during predicate synchronization; retry the commit`);
      }
    }
    writeFileSync(`${index}.lock`, readFileSync(temporaryIndex));
    writing = true;
    for (const [path, text] of merged) {
      mkdirSync(dirname(resolve(packageRoot, path)), { recursive: true });
      writeFileSync(resolve(packageRoot, path), text);
    }
    renameSync(`${index}.lock`, index);
    indexReplaced = true;
    writing = false;
  } finally {
    if (writing) {
      for (const [path, text] of originals) {
        if (text === undefined) {
          rmSync(resolve(packageRoot, path), { force: true });
        } else {
          writeFileSync(resolve(packageRoot, path), text);
        }
      }
    }
    if (lock !== undefined) {
      closeSync(lock);
      if (!indexReplaced) {
        rmSync(`${index}.lock`, { force: true });
      }
    }
    rmSync(temporary, { recursive: true, force: true });
  }
  return [...updates.keys()];
}

export function syncComponentPredicates({
  packageRoot = resolve(import.meta.dirname, ".."),
  check = false,
  staged = false,
}: Options = {}): string[] {
  if (staged) {
    return syncStaged(packageRoot, check);
  }
  const updates = getPredicateUpdates(workingSources(packageRoot));
  if (!check) {
    for (const [path, text] of updates) {
      mkdirSync(dirname(resolve(packageRoot, path)), { recursive: true });
      writeFileSync(resolve(packageRoot, path), text);
    }
  }
  return [...updates.keys()];
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  if (
    args.some((arg) => !["--fix", "--check", "--staged"].includes(arg)) ||
    args.includes("--fix") === args.includes("--check")
  ) {
    throw new Error("Usage: node support/sync-component-predicates.ts (--fix | --check) [--staged]");
  }
  const updated =
    process.env.CALCITE_PREDICATES_PREPARED === "true" && args.includes("--fix") && !args.includes("--staged")
      ? []
      : syncComponentPredicates({ check: args.includes("--check"), staged: args.includes("--staged") });
  if (args.includes("--check") && updated.length) {
    throw new Error(`Component predicates need synchronization:\n${updated.join("\n")}`);
  }
}
