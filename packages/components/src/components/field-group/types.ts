import type { LitElement } from "@arcgis/lumina";
import type { UseAffixWidth } from "../../controllers/useAffixWidth";

/** @public */
export type Layout = "columns" | "horizontal" | "vertical";

/** @public */
export type Columns = 1 | 2 | 3 | 4 | 5 | 6;

export type AffixInput = LitElement & { affixWidth?: UseAffixWidth };
