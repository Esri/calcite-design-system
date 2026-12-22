import { SLOTS as ACTION_GROUP_SLOTS, isActionGroup } from "../action-group/resources";
import { SLOTS as ACTION_MENU_SLOTS, isActionMenu } from "../action-menu/resources";
import type { ActionMenu } from "../action-menu/action-menu";
import type { ActionGroup } from "../action-group/action-group";
import type { Action } from "../action/action";
import { filterDirectChildren } from "../../utils/dom";

export type ActionBarItem = Action["el"] | ActionGroup["el"] | ActionMenu["el"];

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
 * Note: this only handles direct actions and action-groups.
 */
export const overflowActions = ({
  actionGroups,
  expanded,
  overflowSize,
  actionSizes,
  actionGroupGaps,
  menuSizes,
  authoredMenuActions,
}: {
  actionGroups: ActionGroup["el"][];
  expanded: boolean;
  overflowSize: number;
  actionSizes: Map<Action["el"], number>;
  actionGroupGaps: Map<ActionGroup["el"], number>;
  menuSizes: Map<ActionGroup["el"], number>;
  authoredMenuActions: ReadonlySet<Action["el"]>;
}): void => {
  [...actionGroups].reverse().forEach((group) => {
    const assignedActions = new Set(group.actions);
    const directGroupActions = filterDirectChildren<Action["el"]>(group, "calcite-action").filter((action) =>
      assignedActions.has(action),
    );
    const hasAuthoredMenuActions = directGroupActions.some((action) => authoredMenuActions.has(action));
    const candidates = directGroupActions
      .filter(
        (action) =>
          !authoredMenuActions.has(action) && (!action.slot || action.slot === ACTION_GROUP_SLOTS.menuActions),
      )
      .reverse();
    const toOverflow = new Set<Action["el"]>();
    let spaceSaved = 0;

    if (overflowSize > 0 && !group.overflowActionsDisabled && directGroupActions.length > 2) {
      for (const action of candidates) {
        if (candidates.length - toOverflow.size <= 1) {
          break;
        }
        if (action.closest("calcite-action-menu") || action.overflowDisabled) {
          continue;
        }

        const actionSpaceSaved =
          actionSizes.get(action)! +
          (toOverflow.size === 0 && !hasAuthoredMenuActions ? -menuSizes.get(group)! : actionGroupGaps.get(group)!);
        spaceSaved += actionSpaceSaved;
        toOverflow.add(action);
        if (spaceSaved >= overflowSize) {
          break;
        }
      }

      if (spaceSaved > 0) {
        overflowSize -= spaceSaved;
      } else {
        toOverflow.clear();
      }
    }

    candidates.forEach((action) => {
      const shouldOverflow = toOverflow.has(action);
      const isOverflowed = action.slot === ACTION_GROUP_SLOTS.menuActions;

      if (shouldOverflow) {
        if (!isOverflowed) {
          action.setAttribute("slot", ACTION_GROUP_SLOTS.menuActions);
        }
        if (!action.textEnabled) {
          action.textEnabled = true;
        }
      } else if (isOverflowed) {
        action.removeAttribute("slot");
        if (action.textEnabled !== expanded) {
          action.textEnabled = expanded;
        }
      }
    });
  });
};
