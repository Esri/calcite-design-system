import type { T9nMeta } from "@arcgis/lumina/controllers";
import type { GenericT9nStrings } from "@arcgis/toolkit/intl";
import { vi } from "vitest";

/** Waits for the component's translation bundle to load and returns its current messages. */
export async function waitForMessages<Component extends { messages: Pick<T9nMeta<GenericT9nStrings>, "_loading"> }>(
  component: Component,
): Promise<Component["messages"]> {
  await vi.waitUntil(() => !component.messages._loading);
  return component.messages;
}
