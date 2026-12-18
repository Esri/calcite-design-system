import { readFile, readdir, writeFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { globby } from "globby";

type MessageBundle = Record<string, unknown>;

const packageRoot = resolve(import.meta.dirname, "..");
const componentsRoot = resolve(packageRoot, "src/components");

async function addMissingKeys(): Promise<void> {
  const messageBundles = (await globby("*/assets/t9n/messages.json", { cwd: componentsRoot })).sort();
  const bundlesByComponent = new Map(
    messageBundles.map((path) => [basename(dirname(dirname(dirname(resolve(componentsRoot, path))))), path]),
  );
  const requestedComponents = process.argv.slice(2);
  const unknownComponents = requestedComponents.filter((name) => !bundlesByComponent.has(name));

  if (unknownComponents.length > 0) {
    throw new Error(
      `Unknown component(s): ${unknownComponents.join(", ")}. Available components: ${[...bundlesByComponent.keys()].join(", ")}`,
    );
  }

  const selectedComponents = requestedComponents.length > 0 ? new Set(requestedComponents) : undefined;
  const updatedBundles: string[] = [];

  for (const [componentName, bundlePath] of bundlesByComponent) {
    if (selectedComponents && !selectedComponents.has(componentName)) {
      continue;
    }

    const sourcePath = resolve(componentsRoot, bundlePath);
    const localeDirectory = dirname(sourcePath);
    const source = JSON.parse(await readFile(sourcePath, "utf8")) as MessageBundle;
    const localeFiles = (await readdir(localeDirectory, { withFileTypes: true }))
      .filter((entry) => entry.isFile() && /^messages\..+\.json$/.test(entry.name))
      .map((entry) => entry.name)
      .sort();

    for (const localeFile of localeFiles) {
      const localePath = resolve(localeDirectory, localeFile);
      const localized = JSON.parse(await readFile(localePath, "utf8")) as MessageBundle;
      const missingKeys = Object.keys(source).filter((key) => !Object.hasOwn(localized, key));

      if (missingKeys.length === 0) {
        continue;
      }

      for (const key of missingKeys) {
        localized[key] = source[key];
      }

      await writeFile(localePath, `${JSON.stringify(localized, null, 2)}\n`);
      updatedBundles.push(`${componentName}/${localeFile} (+${missingKeys.length})`);
    }
  }

  // eslint-disable-next-line no-console -- script output
  console.log(
    updatedBundles.length > 0
      ? `Added missing t9n keys to:\n${updatedBundles.map((bundle) => `- ${bundle}`).join("\n")}`
      : "No missing t9n keys found.",
  );
}

addMissingKeys().catch((error: unknown) => {
  // eslint-disable-next-line no-console -- script errors
  console.error(error);
  process.exitCode = 1;
});
