import spriter from "./index.js";
import type { Config } from "./index.js";
import { readFileSync } from "node:fs";
const args = process.argv.slice(2); // skip runtime & script args
function hasArg(name: string, shorthand: string): boolean {
  return getArgIndex(name, shorthand) > -1;
}
function getArgIndex(name: string, shorthand: string): number {
  return args.findIndex((arg) => arg === `--${name}` || arg === `-${shorthand}`);
}
function getArg(name: string, shorthand: string): string | undefined {
  const index = getArgIndex(name, shorthand);
  return index === -1 ? undefined : args[index + 1];
}
if (hasArg("help", "h")) {
  process.stdout.write(`
    --input, -i       path to configuration file
    --output, -o      output location for generated SVG sprite
    --help, -h        display this help message
  `);
  process.exit(0);
}
function getConfig(): Config {
  const configPath = getArg("input", "i");
  let input: Config["input"];
  if (configPath) {
    try {
      const configFileContents = readFileSync(configPath, "utf8");
      const config: Config = JSON.parse(configFileContents);
      input = config.input;
    } catch (error) {
      process.stderr.write(`config - could not read input: ${error}`);
      process.exit(1);
    }
  }
  const output = getArg("output", "o");
  return { input, output };
}
spriter(getConfig())
  .then((summary) => {
    const { ellapsed, spritesheets } = summary;
    process.stdout.write(`Success!

Generated ${spritesheets.length} spritesheets in ${ellapsed} ms:

${spritesheets.map((spritesheet) => `* ${spritesheet.output} (${spritesheet.icons.length} icons)`).join("\n")}

`);
    process.exit(0);
  })
  .catch((err) => {
    process.stderr.write(`Fail! ${err}`);
    process.exit(1);
  });
