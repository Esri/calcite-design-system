import { type CalciteGlobalThis, getConfig } from "./config";
import { logger } from "./logger";

// the following placeholders are replaced by the build
const version = __CALCITE_VERSION__;
const buildDate = __CALCITE_BUILD_DATE__;
const revision = __CALCITE_REVISION__;

/** Stamp the version onto the global config. */
export function stampVersion(): void {
  const config = getConfig();

  if (config && config.version) {
    return;
  }

  logger.info(`Using Calcite Components ${version} [Date: ${buildDate}, Revision: ${revision}]`);

  Object.defineProperty(config, "version", {
    value: version,
    writable: false,
  });

  (globalThis as CalciteGlobalThis)["calciteConfig"] = config;
}
