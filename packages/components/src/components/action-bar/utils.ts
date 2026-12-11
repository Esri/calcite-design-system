import { SLOTS as ACTION_GROUP_SLOTS, isActionGroup } from "../action-group/resources";
import { SLOTS as ACTION_MENU_SLOTS, isActionMenu } from "../action-menu/resources";
import type { ActionMenu } from "../action-menu/action-menu";
import type { ActionGroup } from "../action-group/action-group";
import type { Action } from "../action/action";
import { getActionSlottedElement } from "../../controllers/useActionRegistration";

export type ActionBarItem = Action["el"] | ActionGroup["el"] | ActionMenu["el"];

/**
 * Pairs each action with the direct child whose slot can change: the action itself or its wrapper.
 * Only single-action children can be moved into a group's overflow menu.
 */
export function getActionGroupOverflowItems(
  group: ActionGroup["el"],
): { action: Action["el"]; element: HTMLElement }[] {
  const actionsByElement = new Map<HTMLElement, Action["el"][]>();
  for (const action of group.actions) {
    const element = getActionSlottedElement(action, group);
    if (!element) {
      continue;
    }
    const actions = actionsByElement.get(element) ?? [];
    actions.push(action);
    actionsByElement.set(element, actions);
  }
  return [...actionsByElement].flatMap(([element, actions]) =>
    actions.length === 1 ? [{ action: actions[0], element }] : [],
  );
}

export const queryActions = (items: ActionBarItem[]): Action["el"][] =>
  items
    .flatMap((item) => {
      if (isActionGroup(item)) {
        return item.actions;
      }

      if (isActionMenu(item)) {
        return item.actions.filter((action) => action.slot === ACTION_MENU_SLOTS.trigger);
      }

      return item;
    })
    .filter((action): action is Action["el"] => !!action);

/**
 * Returns an item's cross-axis offset (px) relative to the container, accounting for layout
 * orientation and text direction.
 */
export const getWrapItemCrossOffset = ({
  item,
  containerRect,
  horizontal,
  rtl,
}: {
  item: HTMLElement;
  containerRect: DOMRect;
  horizontal: boolean;
  rtl: boolean;
}): number => {
  const rect = item.getBoundingClientRect();

  if (horizontal) {
    return rect.top - containerRect.top;
  }

  return rtl ? containerRect.right - rect.right : rect.left - containerRect.left;
};

/**
 * Manages action overflow by slotting actions into action menus as needed.
 * Slots direct actions or their single-action wrappers, never the actions inside a wrapper.
 */
export const overflowActions = ({
  actionGroups,
  expanded,
  overflowCount,
}: {
  actionGroups: ActionGroup["el"][];
  expanded: boolean;
  overflowCount: number;
}): void => {
  let needToSlotCount = overflowCount;
  [...actionGroups].reverse().forEach((group) => {
    let slottedWithinGroupCount = 0;

    const items = getActionGroupOverflowItems(group).reverse();

    items.forEach(({ action, element }) => {
      if (element.slot === ACTION_GROUP_SLOTS.menuActions) {
        element.removeAttribute("slot");
        action.textEnabled = expanded;
      }
    });

    if (needToSlotCount > 0 && !group.overflowActionsDisabled) {
      items.some(({ action, element }) => {
        const unslottedItems = items.filter(({ element }) => !element.slot);

        if (
          unslottedItems.length > 1 &&
          items.length > 2 &&
          !action.closest("calcite-action-menu") &&
          !action.overflowDisabled
        ) {
          action.textEnabled = true;
          element.setAttribute("slot", ACTION_GROUP_SLOTS.menuActions);
          slottedWithinGroupCount++;

          if (slottedWithinGroupCount > 1) {
            needToSlotCount--;
          }
        }

        return needToSlotCount < 1;
      });
    }

    group.manager.component.requestUpdate();
  });
};
