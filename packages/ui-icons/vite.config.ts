import { execFile } from "node:child_process";
import { normalize, dirname, resolve } from "node:path";
import { promisify } from "node:util";
import { defineConfig } from "vite";
import generatePathFile from "./bin/path-data.ts";
import optimize from "./bin/optimize.ts";

const root = import.meta.dirname;
const iconsDir = resolve(root, "icons");
const keywords = resolve(root, "docs/keywords.json");
const fontConfig = resolve(root, "fantasticonrc.json");
const buildFonts = resolve(root, "bin/build-fonts.ts");
const runFile = promisify(execFile);

export default defineConfig({
  root: resolve(root, "docs"),
  base: "./",
  build: {
    outDir: resolve(root, "dist/gallery"),
    emptyOutDir: true,
  },
  server: {
    port: 8080,
    watch: { ignored: ["**/docs/icons.json", "**/docs/*.json.d.ts"] },
  },
  plugins: [
    {
      name: "calcite-icon-catalog",
      configureServer(server) {
        server.watcher.add([iconsDir, fontConfig]);
        const added = new Set<string>();
        let timer: ReturnType<typeof setTimeout>;
        let generation = Promise.resolve();
        let fontsChanged = false;
        server.watcher.on("all", (event, path) => {
          const file = normalize(path);
          const isIcon = dirname(file) === iconsDir && file.endsWith(".svg");
          if ((!isIcon && file !== keywords && file !== fontConfig) || !["add", "change", "unlink"].includes(event)) {
            return;
          }
          fontsChanged ||= isIcon || file === fontConfig;
          if (isIcon && event === "add") {
            added.add(file);
          }
          if (event === "unlink") {
            added.delete(file);
          }
          clearTimeout(timer);
          timer = setTimeout(() => {
            const newIcons = [...added];
            const refreshFonts = fontsChanged;
            added.clear();
            fontsChanged = false;
            generation = generation
              .then(async () => {
                if (newIcons.length) {
                  await optimize(newIcons);
                }
                if (refreshFonts) {
                  await runFile(process.execPath, [buildFonts, "--local"]);
                }
                await generatePathFile();
                server.ws.send({ type: "full-reload" });
              })
              .catch((error) => {
                const detail =
                  error instanceof Error && "stderr" in error && typeof error.stderr === "string" && error.stderr.trim()
                    ? error.stderr.trim()
                    : error instanceof Error
                      ? error.message
                      : String(error);
                const message = `Could not refresh the icon gallery: ${detail}`;
                server.config.logger.error(message);
                server.ws.send({
                  type: "error",
                  err: { message, stack: "" },
                });
              });
          }, 300);
        });
        server.httpServer?.once("close", () => clearTimeout(timer));
      },
    },
  ],
});
