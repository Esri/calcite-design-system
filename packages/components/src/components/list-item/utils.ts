import { isServer } from "lit";
import type { List } from "../list/list";
import { isList } from "../list/resources";
import { isListItemGroup } from "../list-item-group/resources";
import type { ListItem } from "./list-item";
import { isListItem } from "./resources";

export const listSelector = "calcite-list";
export const listItemGroupSelector = "calcite-list-item-group";
export const listItemSelector = "calcite-list-item";

export function expandedAncestors(el: ListItem["el"]): void {
  const ancestor = el.parentElement?.closest(listItemSelector);

  if (!ancestor) {
    return;
  }

  ancestor.expanded = true;
  expandedAncestors(ancestor);
}

export function getListItemChildren(slotEl: HTMLSlotElement): {
  lists: List["el"][];
  items: ListItem["el"][];
} {
  const assignedElements = slotEl.assignedElements({ flatten: true });

  const groupChildren = assignedElements
    .filter(isListItemGroup)
    .map((group) => Array.from(group.querySelectorAll<ListItem["el"]>(listItemSelector)))
    .flat();

  const listItemChildren = assignedElements.filter(isListItem);

  const listChildren = assignedElements.filter(isList);

  return {
    lists: listChildren,
    items: groupChildren.concat(listItemChildren),
  };
}

export function updateListItemChildren(slotEl: HTMLSlotElement): void {
  updateListItemSetInfo(slotEl.assignedElements({ flatten: true }).filter(isListItem));
}

/**
 * Sets `setPosition` and `setSize` on sibling list items, skipping the ones hidden by filtering.
 *
 * @param listItemChildren - the list items of a single list
 */
export function updateListItemSetInfo(listItemChildren: ListItem["el"][]): void {
  const filteredListItemChildren = listItemChildren.filter((listItem) => !listItem.filterHidden);

  listItemChildren.forEach((listItem) => {
    const index = filteredListItemChildren.indexOf(listItem);
    listItem.setPosition = index === -1 ? undefined : index + 1;
    listItem.setSize = index === -1 ? undefined : filteredListItemChildren.length;
  });
}

export function getDepth(element: HTMLElement, includeGroup = false): number {
  if (isServer) {
    return 0;
  }

  const expression = includeGroup
    ? "ancestor::calcite-list-item | ancestor::calcite-list-item-group"
    : "ancestor::calcite-list-item";

  const result = document.evaluate(expression, element, null, XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE, null);

  return result.snapshotLength;
}
