import type { T9nMeta } from "@arcgis/lumina/controllers";
import type { GenericT9nStrings } from "@arcgis/toolkit/intl";
import CommonT9nStrings from "../../../assets/common/t9n/messages.json";
import { vi } from "vitest";
import { getAssetPath } from "../../runtime";

/** Waits for the component's translation bundle to load and returns its current messages. */
export async function getMessages<Component extends { messages: Pick<T9nMeta<GenericT9nStrings>, "_loading"> }>(
  component: Component,
): Promise<Component["messages"]> {
  await vi.waitUntil(() => !component.messages._loading);
  return component.messages;
}

export async function getCommonT9nMessages(): Promise<typeof CommonT9nStrings> {
  const commonMessagesUrl = getAssetPath("./assets/common/t9n/messages.json");
  const commonMessages: typeof CommonT9nStrings = await fetch(commonMessagesUrl).then((res) => res.json());
  return commonMessages;
}
