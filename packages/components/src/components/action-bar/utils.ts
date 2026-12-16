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
  authoredMenuActions: Action["el"][];
}): void => {
  [...actionGroups].reverse().forEach((group) => {
    let slottedWithinGroupCount = 0;

    const assignedActions = new Set(group.actions);
    const directGroupActions = filterDirectChildren<Action["el"]>(group, "calcite-action")
      .filter((action) => assignedActions.has(action) && !authoredMenuActions.includes(action))
      .reverse();
    const hasAuthoredMenuActions = authoredMenuActions.some((action) => action.parentElement === group);

    directGroupActions.forEach((groupAction) => {
      if (groupAction.slot === ACTION_GROUP_SLOTS.menuActions) {
        groupAction.removeAttribute("slot");
        groupAction.textEnabled = expanded;
      }
    });

    if (overflowSize > 0 && !group.overflowActionsDisabled) {
      let unslottedActionCount = directGroupActions.filter((action) => !action.slot).length;

      directGroupActions.some((groupAction) => {
        if (
          unslottedActionCount > 1 &&
          directGroupActions.length > (hasAuthoredMenuActions ? 1 : 2) &&
          !groupAction.closest("calcite-action-menu") &&
          !groupAction.overflowDisabled
        ) {
          groupAction.textEnabled = true;
          if (!groupAction.slot) {
            unslottedActionCount--;
          }
          groupAction.setAttribute("slot", ACTION_GROUP_SLOTS.menuActions);
          const actionSize = actionSizes.get(groupAction)!;
          // A new trigger replaces the first action; otherwise each slotted action also removes a gap.
          const spaceSaved =
            slottedWithinGroupCount === 0 && !hasAuthoredMenuActions
              ? actionSize - menuSizes.get(group)!
              : actionSize + actionGroupGaps.get(group)!;
          overflowSize -= spaceSaved;
          slottedWithinGroupCount++;
        }

        return overflowSize <= 0;
      });
    }

    group.manager.component.requestUpdate();
  });
};
