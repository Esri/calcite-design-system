import { isTag } from "../resources";
import { IconName } from "../icon/types";

export const CSS = {
  container: "container",
  contentContainer: "content-container",
  contentContainerHasContent: "content-container--has-content",
  contentContainerHasOnlyContentStartAndEnd: "content-container--has-only-content-start-and-end",
  textContentContainer: "text-content-container",
  description: "description",
  heading: "heading",
  icon: "icon",
  interactive: "interactive",
  row: "row",
  selected: "selected",
  selectionIcon: "selection-icon",
  textContent: "text-content",
};

export const ICONS: Record<string, IconName> = {
  selectedMultiple: "check-square-f",
  selectedSingle: "circle-f",
  unselectedMultiple: "square",
  unselectedSingle: "circle",
};

export const SLOTS = {
  contentBottom: "content-bottom",
  contentEnd: "content-end",
  contentStart: "content-start",
  contentTop: "content-top",
};

/**
 * Use this type guard to narrow an element or event target to this component's element type.
 */
export const isTile = isTag("calcite-tile");
