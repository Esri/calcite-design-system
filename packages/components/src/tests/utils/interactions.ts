import { commands } from "./commands";
import { afterNextFrame } from "./timing";

type DestinationPosition = "bottom" | "center" | "left" | "right" | "top";

export interface DragAndDropOptions {
  afterFirstMove?: () => void | Promise<void>;
  moveSteps?: number;
  skipPointerUp?: boolean;
}

export async function dragAndDrop(
  handle: Element,
  destination: Element,
  position: DestinationPosition = "center",
  options: DragAndDropOptions = {},
): Promise<void> {
  const handleRect = handle.getBoundingClientRect();
  const destinationRect = destination.getBoundingClientRect();
  const start = {
    clientX: handleRect.left + handleRect.width / 2,
    clientY: handleRect.top + handleRect.height / 2,
  };
  const end = {
    clientX:
      position === "left"
        ? destinationRect.left + 1
        : position === "right"
          ? destinationRect.right - 1
          : destinationRect.left + destinationRect.width / 2,
    clientY:
      position === "top"
        ? destinationRect.top + 1
        : position === "bottom"
          ? destinationRect.bottom - 1
          : destinationRect.top + destinationRect.height / 2,
  };
  await afterNextFrame();
  await commands.mouseMove(start.clientX, start.clientY);
  await commands.mouseDown();

  const moveSteps = options.moveSteps ?? 5;

  for (let step = 1; step <= moveSteps; step++) {
    const progress = step / moveSteps;
    await commands.mouseMove(
      start.clientX + (end.clientX - start.clientX) * progress,
      start.clientY + (end.clientY - start.clientY) * progress,
    );
    await afterNextFrame();

    if (step === 1) {
      await options.afterFirstMove?.();
    }
  }

  if (!options.skipPointerUp) {
    await commands.mouseUp();
  }

  await afterNextFrame();
}
