import {
  type DragDetail,
  type DragStartDetail,
  type MoveDetail,
  type OrderRequestDetail,
} from "../../controllers/useSortable";
import type { ListItem } from "../list-item/list-item";
import type { ListItemGroup } from "../list-item-group/list-item-group";
import type { List } from "./list";

/** @public */
export type ListDisplayMode = "flat" | "nested";

/** @public */
export type ListDragDetail = DragDetail<List["el"], List["el"], ListItem["el"]>;
/** @public */
export type ListOrderRequestDetail = OrderRequestDetail<ListDragDetail>;
/** @public */
export type ListDragStartDetail = DragStartDetail<ListDragDetail>;
export type ListMoveDetail = MoveDetail<List["el"], List["el"], ListItem["el"], ListItem["el"]>;

export type ListElement = ListItem["el"] | ListItemGroup["el"];
