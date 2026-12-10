import type { DesignToken, TransformedToken } from "style-dictionary/types";

export function isBreakpoint(token: TransformedToken): boolean {
  const fullPath = token.path.join(".");
  return fullPath.includes("container-size.width") || fullPath.includes("container-size.height");
}

export function isBreakpointRelated(token: TransformedToken): boolean {
  return token.path.includes("container-size");
}

export function isBreakpointExpand(token: DesignToken): boolean {
  return token.filePath.includes("container-size");
}

function isBreakpointMinMaxToken(token: TransformedToken, boundary: "min" | "max"): boolean {
  return (
    token.path[0] === "container-size" && ["height", "width"].includes(token.path[1]) && token.path.at(-1) === boundary
  );
}

export function isBreakpointMinToken(token: TransformedToken): boolean {
  return isBreakpointMinMaxToken(token, "min");
}

export function isBreakpointMaxToken(token: TransformedToken): boolean {
  return isBreakpointMinMaxToken(token, "max");
}

export function isCornerRadius(token: DesignToken): boolean {
  return token.path.includes("corner-radius");
}

export function isFontRelated(token: TransformedToken): boolean {
  const fullPath = token.path.join(".");

  return (
    fullPath.includes("font.family") ||
    fullPath.includes("font.size") ||
    fullPath.includes("font.style") ||
    fullPath.includes("font.weight") ||
    fullPath.includes("font.letter-spacing") ||
    fullPath.includes("font.paragraph-spacing") ||
    fullPath.includes("font.line-height") ||
    fullPath.includes("font.text-case") ||
    fullPath.includes("font.text-decoration")
  );
}

export function isSize(token: TransformedToken): boolean {
  return token.path[0] === "size";
}

export function isSpacing(token: TransformedToken): boolean {
  return token.path[0] === "spacing" || token.path[0] === "space";
}

// unitless relative line-heights already follow font-size
export function isFontScaled(token: TransformedToken): boolean {
  const [category, group, variant] = token.path;
  return category === "font" && (group === "size" || (group === "line-height" && variant !== "relative"));
}

export function isLetterSpacing(token: TransformedToken): boolean {
  return isDimension(token) && token.path.includes("letter-spacing");
}

export function isDimension(token: TransformedToken): boolean {
  return token.$type === "dimension";
}

export function isTypography(token: TransformedToken): boolean {
  return token.path.includes("typography");
}

interface TokenWithThemeExtension extends TransformedToken {
  $extensions?: Record<string, unknown>;
  extensions?: Record<string, unknown>;
}

export function isThemeableToken(token: TokenWithThemeExtension): boolean {
  const original = token.original;

  return !!(
    token.$extensions?.["calcite.theme"] ||
    token.extensions?.["calcite.theme"] ||
    original?.$extensions?.["calcite.theme"] ||
    original?.extensions?.["calcite.theme"]
  );
}

interface IsThemedOptions {
  theme?: "light" | "dark";
}

export function isThemed(token: DesignToken, options?: IsThemedOptions): boolean {
  const { theme } = options || {};
  const targetProp = token.filePath;

  return (
    token.$type === "color" &&
    (theme ? targetProp.includes(theme) : targetProp.includes("light") || targetProp.includes("dark"))
  );
}
