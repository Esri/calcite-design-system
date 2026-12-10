import { normalize, dirname, resolve } from "node:path";
import { defineConfig } from "vite";
import generatePathFile from "./bin/path-data.ts";
import optimize from "./bin/optimize.ts";

const root = import.meta.dirname;
const iconsDir = resolve(root, "icons");
const keywords = resolve(root, "docs/keywords.json");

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
        server.watcher.add(iconsDir);
        const added = new Set<string>();
        let timer: ReturnType<typeof setTimeout>;
        let generation = Promise.resolve();
        server.watcher.on("all", (event, path) => {
          const file = normalize(path);
          const isIcon = dirname(file) === iconsDir && file.endsWith(".svg");
          if ((!isIcon && file !== keywords) || !["add", "change", "unlink"].includes(event)) {
            return;
          }
          if (isIcon && event === "add") {
            added.add(file);
          }
          if (event === "unlink") {
            added.delete(file);
          }
          clearTimeout(timer);
          timer = setTimeout(() => {
            const newIcons = [...added];
            added.clear();
            generation = generation
              .then(async () => {
                if (newIcons.length) {
                  await optimize(newIcons);
                }
                await generatePathFile();
                server.ws.send({ type: "full-reload" });
              })
              .catch((error) => {
                server.config.logger.error(String(error));
              });
          }, 300);
        });
        server.httpServer?.once("close", () => clearTimeout(timer));
      },
    },
  ],
});
