import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { IconSize } from "../../types.js";

const iconsDir = fileURLToPath(new URL("../../icons/", import.meta.url));
const sizes = [16, 24, 32] as const;
const defaultSizes: IconSize[] = [16];
type IconStyle = "outline" | "fill";

interface ConfigIcon {
  name: string;
  sizes?: IconSize[];
  style?: IconStyle;
}

export interface Config {
  input?: ConfigIcon[];
  output?: string;
}

interface IconRequest {
  name: string;
  size: IconSize;
  style: IconStyle;
  fileName: string;
}

type IconsBySize = Record<IconSize, IconRequest[]>;

function getRequestedIcons(input: ConfigIcon[]): IconsBySize {
  const requested: IconsBySize = { 16: [], 24: [], 32: [] };
  for (const { name, sizes: iconSizes = defaultSizes, style = "outline" } of input) {
    for (const size of iconSizes.filter((size) => sizes.includes(size))) {
      const fileName = `${name}-${size}${style === "fill" ? "-f" : ""}.svg`;
      requested[size].push({ name, size, style, fileName });
    }
  }
  return requested;
}

async function getAvailableIcons(requested: IconsBySize): Promise<IconsBySize> {
  const files = await readdir(iconsDir);
  const available: IconsBySize = { 16: [], 24: [], 32: [] };
  if (sizes.some((size) => requested[size].length > 0)) {
    for (const size of sizes) {
      available[size] = requested[size].filter(({ fileName }) => files.includes(fileName));
    }
    return available;
  }

  for (const fileName of files) {
    const match = /(.+)-(16|24|32)(-f)?\.svg$/.exec(fileName);
    if (match) {
      const [, name, sizeText, filled] = match;
      const size = Number(sizeText) as IconSize;
      available[size].push({ name, size, style: filled ? "fill" : "outline", fileName });
    }
  }
  return available;
}

async function svgToSymbol({ fileName, name, size }: IconRequest): Promise<string> {
  const svg = await readFile(join(iconsDir, fileName), "utf8");
  const match = /^\s*<svg[^>]*>(.+)<\/svg>\s*$/.exec(svg);
  if (!match) {
    throw new Error(`Invalid SVG: ${fileName}`);
  }
  return `<symbol id="${name}-${size}" viewbox="0 0 ${size} ${size}">${match[1]}</symbol>`;
}

export default async function spriter({ input = [], output = "./output" }: Config) {
  const startTime = process.hrtime();
  await mkdir(output, { recursive: true });
  const available = await getAvailableIcons(getRequestedIcons(input));
  const spritesheets = await Promise.all(
    sizes.map(async (size) => {
      const icons = available[size];
      const file = `${output}/generated-${size}.svg`;
      if (icons.length) {
        const symbols = await Promise.all(icons.map(svgToSymbol));
        await writeFile(file, `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>`);
      }
      return { output: file, icons };
    }),
  );
  const [, nanoseconds] = process.hrtime(startTime);
  return { ellapsed: nanoseconds / 1_000_000, spritesheets };
}
