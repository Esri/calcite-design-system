import { isTag } from "../resources";
import { IconName } from "../icon/types";

export const CSS = {
  container: "container",
  actionBarContainer: "action-bar-container",
  contentContainer: "content-container",
  content: "content",
  contentActionBarExpanded: "content--action-bar-expanded",
  panel: "panel",
  contentOverlay: "content--overlay",
  floatAll: "float-all",
  floatContent: "float--content",
  resizeHandle: "resize-handle",
  resizeHandleBar: "resize-handle-bar",
  height: "height",
};

export const SLOTS = {
  actionBar: "action-bar",
  actionBarStart: "action-bar-start",
  actionBarEnd: "action-bar-end",
  actionBarTop: "action-bar-top",
  actionBarBottom: "action-bar-bottom",
  alerts: "alerts",
  customContent: "custom-content",
  contentTop: "content-top",
  contentBottom: "content-bottom",
  headerActionsStart: "header-actions-start",
  headerActionsEnd: "header-actions-end",
  headerTop: "header-top",
  description: "description",
  heading: "heading",
  headerMenuActions: "header-menu-actions",
  headerContent: "header-content",
  fab: "fab",
  footer: "footer",
  footerStart: "footer-start",
  footerEnd: "footer-end",
};

export const ICONS: Record<string, IconName> = {
  dragVertical: "drag-resize-vertical",
  dragHorizontal: "drag-resize-horizontal",
};

/**
 * Use this type guard to narrow an element or event target to this component's element type.
 */
export const isShellPanel = isTag("calcite-shell-panel");
