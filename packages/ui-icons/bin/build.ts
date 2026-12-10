import optimize from "./optimize.ts";
import generatePathFile from "./path-data.ts";

export default (function () {
  return optimize("*.svg")
    .then(() => optimize("icons/*.svg"))
    .catch((error) => {
      console.error("🚨  Error while optimizing icons");
      throw error;
    })
    .then(() => {
      console.log("✨ icons optimized successfully");
      return generatePathFile();
    })
    .catch((error) => {
      console.error("🚨  Error while generating icons.json");
      console.error(error);
      throw error;
    })
    .then((files) => {
      console.log("✨ path file generated at ./docs/icons.json");
      return files;
    });
});
