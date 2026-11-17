import { isTag } from "../resources";
export const ELLIPSIS_CHAR = "\u2026";

export const CSS = {
  middleTruncatedText: "middle-truncated-text",
  textContainer: "text-container",
};

/**
 * Use this type guard to narrow an element or event target to this component's element type.
 */
export const isText = isTag("calcite-text");
