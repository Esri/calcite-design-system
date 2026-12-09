#!/usr/bin/env node
import build from "./build.ts";
console.log("🗜  optimizing icons... \n");
build()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
