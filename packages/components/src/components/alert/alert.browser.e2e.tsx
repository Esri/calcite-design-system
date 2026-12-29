import { Fragment, h, type JsxNode } from "@arcgis/lumina";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";

import {
  accessible,
  defaults,
  hidden,
  openClose,
  reflects,
  renders,
  t9n,
  themed,
  topLayer,
} from "../../tests/common";
import { CSS, DURATIONS } from "./resources";
import { alertQueueTimeoutMs } from "./AlertManager";
import type { Alert } from "./alert";
import { waitForEvent } from "../../tests/common/utils";
import type { Action } from "../action/action";

function renderAlertContent(): JsxNode {
  return (
    <>
      <div slot="title">Title Text</div>
      <div slot="message">Message Text</div>
      <a href="" slot="link">
        Action
      </a>
    </>
  );
}

describe("accessible", () => {
  describe("open", () => {
    accessible(async () => {
      const openEvent = waitForEvent(document, "calciteAlertOpen");
      const renderResult = await mount(
        <calcite-alert label="test" open>
          {renderAlertContent()}
        </calcite-alert>,
      );
      await openEvent;
      return renderResult;
    });
  });

  describe("accessible with auto-close", () => {
    accessible(async () => {
      const openEvent = waitForEvent(document, "calciteAlertOpen");
      const renderResult = await mount(
        <calcite-alert autoClose={true} autoCloseDuration="slow" label="test" open>
          {renderAlertContent()}
        </calcite-alert>,
      );
      await openEvent;
      return renderResult;
    });
  });
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-alert"),
    [
      {
        propertyName: "autoCloseDuration",
        defaultValue: "medium",
      },
      {
        propertyName: "embedded",
        defaultValue: false,
      },
      {
        propertyName: "queue",
        defaultValue: "last",
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount(<calcite-alert open />));
});

describe("openClose", () => {
  openClose((mountOptions) => mount("calcite-alert", mountOptions));
});

describe("host inertness", () => {
  it("updates when opened and closed", async () => {
    const { el } = await mount<Alert>(<calcite-alert />);

    await expect.element(el).toHaveProperty("inert", true);

    el.open = true;
    await expect.element(el).toHaveProperty("inert", false);

    el.open = false;
    await expect.element(el).toHaveProperty("inert", true);
  });
});

describe("renders", () => {
  renders(() => mount("calcite-alert"), { visible: false, display: "block" });
});

describe("top layer placement", () => {
  topLayer(() => mount("calcite-alert"));
});

describe("translation support", () => {
  t9n(() => mount("calcite-alert"));
});

afterEach(() => {
  vi.useRealTimers();
});

it("retains close button during auto-close delay and closes when clicked", async () => {
  vi.useFakeTimers();

  await mount(
    <calcite-alert
      auto-close
      auto-close-duration="medium"
      icon
      id="alert"
      kind="success"
      label="this is a success"
    />,
  );

  const alert = page.getBySelector("#alert").element() as Alert["el"];
  alert.open = true;

  vi.advanceTimersByTime(alertQueueTimeoutMs);

  await expect.element(alert).toHaveProperty("open", true);

  let closeButton = page.getBySelector(`#alert .${CSS.close}`);
  await expect.element(closeButton).toBeVisible();

  vi.advanceTimersByTime(DURATIONS.medium / 2);

  closeButton = page.getBySelector(`#alert .${CSS.close}`);
  await expect.element(closeButton).toBeVisible();

  vi.advanceTimersByTime(DURATIONS.medium / 2 - 1);

  closeButton = page.getBySelector(`#alert .${CSS.close}`);
  await expect.element(closeButton).toBeVisible();
  await userEvent.click(closeButton);

  await expect.element(alert).toHaveProperty("open", false);
});

it("renders default and requested properties", async () => {
  await mount(
    <>
      <calcite-alert id="default">{renderAlertContent()}</calcite-alert>
      <calcite-alert autoClose autoCloseDuration="fast" id="requested" kind="warning">
        {renderAlertContent()}
      </calcite-alert>
    </>,
  );

  const defaultAlert = page.getBySelector("#default").element() as Alert["el"];
  const requestedAlert = page.getBySelector("#requested").element() as Alert["el"];
  const defaultClose = page.getBySelector(`#default .${CSS.close}`);
  const defaultIcon = page.getBySelector(`#default .${CSS.icon}`);
  const requestedIcon = page.getBySelector(`#requested .${CSS.icon}`);

  await expect.element(defaultAlert).toHaveProperty("kind", "brand");
  await expect.element(defaultClose).toBeInTheDocument();
  await expect.element(defaultIcon).not.toBeInTheDocument();
  await expect.element(requestedAlert).toHaveProperty("kind", "warning");
  await expect.element(requestedAlert).toHaveProperty("autoCloseDuration", "fast");
  await expect.element(requestedIcon).not.toBeInTheDocument();
});

it("renders requested icons, including filled status icons", async () => {
  await mount(
    <>
      <calcite-alert icon id="icon">
        {renderAlertContent()}
      </calcite-alert>
      <calcite-alert icon id="status-icon" kind="danger">
        {renderAlertContent()}
      </calcite-alert>
    </>,
  );

  const statusGlyph = page.getBySelector(`#status-icon .${CSS.icon} calcite-icon`);

  await expect.element(page.getBySelector(`#icon .${CSS.close}`)).toBeInTheDocument();
  await expect.element(page.getBySelector(`#icon .${CSS.icon}`)).toBeInTheDocument();
  await expect.element(statusGlyph).toHaveAttribute("icon", "exclamation-mark-triangle-f");
});

it("opens and closes after the configured auto-close duration", async () => {
  vi.useFakeTimers();
  const { el, reRender } = await mount<Alert>(
    <calcite-alert autoClose autoCloseDuration="fast" icon kind="success">
      {renderAlertContent()}
    </calcite-alert>,
  );

  el.open = true;
  await reRender();
  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await expect.element(el).toHaveProperty("open", true);
  await expect.element(page.getByText("Title Text")).toBeVisible();

  vi.advanceTimersByTime(DURATIONS.fast - 1);
  await expect.element(el).toHaveProperty("open", true);
  await expect.element(page.getByText("Title Text")).toBeVisible();

  vi.advanceTimersByTime(1);
  await expect.element(el).toHaveProperty("open", false);
  await expect.element(page.getByText("Title Text")).not.toBeVisible();
});

it("displays alerts according to their queue priority", async () => {
  vi.useFakeTimers();
  await mount(
    <>
      <calcite-alert id="alert-1">{renderAlertContent()}</calcite-alert>
      <calcite-alert id="alert-2">{renderAlertContent()}</calcite-alert>
      <calcite-alert id="alert-3">{renderAlertContent()}</calcite-alert>
    </>,
  );

  const [alert1, alert2, alert3] = page.getBySelector("calcite-alert").elements() as Alert["el"][];

  alert1.open = true;
  alert2.open = true;
  alert3.queue = "immediate";
  alert3.open = true;
  await Promise.all([
    alert1.manager.component.updateComplete,
    alert2.manager.component.updateComplete,
    alert3.manager.component.updateComplete,
  ]);
  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await expect.element(alert1).toHaveProperty("active", false);
  await expect.element(alert2).toHaveProperty("active", false);
  await expect.element(alert3).toHaveProperty("active", true);

  alert2.queue = "immediate";
  await alert2.manager.component.updateComplete;
  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await expect.element(alert1).toHaveProperty("active", false);
  await expect.element(alert2).toHaveProperty("active", true);
  await expect.element(alert3).toHaveProperty("active", false);

  alert1.queue = "next";
  await alert1.manager.component.updateComplete;
  alert2.open = false;
  await alert2.manager.component.updateComplete;
  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await expect.element(alert1).toHaveProperty("active", true);
  await expect.element(alert2).toHaveProperty("active", false);
  await expect.element(alert3).toHaveProperty("active", false);

  alert2.queue = "next";
  alert2.open = true;
  await alert2.manager.component.updateComplete;
  await expect.element(alert1).toHaveProperty("active", true);
  await expect.element(alert2).toHaveProperty("active", false);

  alert1.open = false;
  await alert1.manager.component.updateComplete;
  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await expect.element(alert1).toHaveProperty("active", false);
  await expect.element(alert2).toHaveProperty("active", true);
  await expect.element(alert3).toHaveProperty("active", false);
});

it("preserves the activation delay when an already-closed alert is assigned false", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const { el: closedAlert, reRender: reRenderClosedAlert } = await mount<Alert>(<calcite-alert />);
  const { el: queuedAlert, reRender: reRenderQueuedAlert } = await mount<Alert>(<calcite-alert />);
  const queuedAlertOpen = waitForEvent(queuedAlert, "calciteAlertOpen");

  queuedAlert.open = true;
  await reRenderQueuedAlert();
  vi.advanceTimersByTime(alertQueueTimeoutMs - 1);

  closedAlert.open = false;
  await reRenderClosedAlert();
  vi.advanceTimersByTime(1);

  // Do not retry past the original activation deadline.
  await expect.element(queuedAlert, { timeout: 0 }).toHaveProperty("active", true);
  await queuedAlertOpen;
});

it("preserves the active alert and queue order when reassigning the default priority", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const { el: firstAlert, reRender } = await mount<Alert>(<calcite-alert open />);
  const { el: secondAlert } = await mount<Alert>(<calcite-alert open />);
  const firstAlertOpen = waitForEvent(firstAlert, "calciteAlertOpen");

  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await firstAlertOpen;
  await expect.element(firstAlert).toHaveProperty("active", true);
  await expect.element(firstAlert).not.toHaveAttribute("queue");

  firstAlert.queue = "last";
  await reRender();
  vi.advanceTimersByTime(alertQueueTimeoutMs);

  await expect.element(firstAlert).toHaveAttribute("queue", "last");
  await expect.element(firstAlert).toHaveProperty("active", true);
  await expect.element(secondAlert).toHaveProperty("active", false);

  const secondAlertOpen = waitForEvent(secondAlert, "calciteAlertOpen");
  firstAlert.open = false;
  await reRender();
  vi.advanceTimersByTime(alertQueueTimeoutMs);

  await expect.element(secondAlert).toHaveProperty("active", true);
  await secondAlertOpen;
});

it("assigns placement classes", async () => {
  await mount(
    <>
      <calcite-alert id="default-placement" />
      <calcite-alert id="requested-placement" placement="top-end" />
    </>,
  );
  const defaultContainer = page.getBySelector(`#default-placement .${CSS.container}`);
  const requestedContainer = page.getBySelector(`#requested-placement .${CSS.container}`);

  await expect.element(defaultContainer).toHaveClass(CSS.containerBottom);
  await expect.element(requestedContainer).not.toHaveClass(CSS.containerBottom);
  await expect.element(requestedContainer).toHaveClass(CSS.containerTopEnd);
});

describe("dismiss progress color", () => {
  async function getProgressColor(
    colorScheme: "light" | "dark" = "light",
    override?: string,
  ): Promise<string> {
    vi.useFakeTimers();
    const { el: alert } = await mount<Alert>(
      <div style={`color-scheme: ${colorScheme};`}>
        {override ? (
          <style>{`:root { --calcite-color-transparent-tint: ${override}; }`}</style>
        ) : null}
        <calcite-alert autoClose autoCloseDuration="slow" icon="2d-explore" kind="danger" open>
          <div slot="message">Successfully duplicated a layer</div>
        </calcite-alert>
      </div>,
    );
    vi.advanceTimersByTime(alertQueueTimeoutMs);
    await alert.manager.component.updateComplete;
    const progress = page
      .elementLocator(alert)
      .getBySelector(`.${CSS.dismissProgress}`)
      .element() as HTMLElement;
    return getComputedStyle(progress, "::after").backgroundColor;
  }

  it("uses the light mode color by default", async () => {
    expect(await getProgressColor()).toBe("rgba(255, 255, 255, 0.8)");
  });

  it("uses the dark mode color", async () => {
    expect(await getProgressColor("dark")).toBe("rgba(43, 43, 43, 0.8)");
  });

  it("supports overriding the color", async () => {
    expect(await getProgressColor(undefined, "rgba(255, 0, 0, 0.5)")).toBe("rgba(255, 0, 0, 0.5)");
  });
});

it("updates the queued alert count when alerts are removed", async () => {
  vi.useFakeTimers();
  await mount(
    <>
      <calcite-alert id="first" open />
      <calcite-alert id="second" open />
      <calcite-alert id="third" open />
    </>,
  );
  const first = page.getBySelector("#first").element() as Alert["el"];
  const second = page.getBySelector("#second").element() as Alert["el"];
  const third = page.getBySelector("#third").element() as Alert["el"];
  await Promise.all([
    first.manager.component.updateComplete,
    second.manager.component.updateComplete,
    third.manager.component.updateComplete,
  ]);

  const chip = page.getBySelector("#first calcite-chip");
  await expect.element(chip).toHaveProperty("value", "+2");
  await expect.element(chip).toHaveTextContent("+2");

  third.remove();
  await first.manager.component.updateComplete;
  await expect.element(chip).toHaveProperty("value", "+1");
  await expect.element(chip).toHaveTextContent("+1");

  second.remove();
  await first.manager.component.updateComplete;
  await expect.element(chip).not.toBeInTheDocument();
});

it("auto-closes queued alerts in order after restoring the first alert's default duration", async () => {
  vi.useFakeTimers();
  await mount(
    <>
      <calcite-alert autoClose autoCloseDuration="fast" id="first-auto-close">
        <div slot="title">First alert</div>
      </calcite-alert>
      <calcite-alert autoClose id="second-auto-close" />
    </>,
  );
  const first = page.getBySelector("#first-auto-close").element() as Alert["el"];
  const second = page.getBySelector("#second-auto-close").element() as Alert["el"];
  const firstTitle = page.getByText("First alert");
  await expect.element(first).toHaveAttribute("auto-close-duration", "fast");
  first.removeAttribute("auto-close-duration");
  first.open = true;
  second.open = true;
  await Promise.all([
    first.manager.component.updateComplete,
    second.manager.component.updateComplete,
  ]);
  vi.advanceTimersByTime(alertQueueTimeoutMs);

  await expect
    .element(page.getBySelector("#first-auto-close calcite-chip"))
    .toHaveTextContent("+1");
  await expect.element(firstTitle).toBeVisible();
  await expect.element(first).not.toHaveAttribute("auto-close-duration");
  vi.advanceTimersByTime(DURATIONS.medium - 1);
  await expect.element(first).toHaveProperty("open", true);
  await expect.element(firstTitle).toBeVisible();
  vi.advanceTimersByTime(1);
  await first.manager.component.updateComplete;
  await expect.element(first).toHaveProperty("open", false);
  await expect.element(firstTitle).not.toBeVisible();

  vi.advanceTimersByTime(alertQueueTimeoutMs);
  await second.manager.component.updateComplete;
  await expect.element(second).toHaveProperty("active", true);

  vi.advanceTimersByTime(DURATIONS.medium);
  await second.manager.component.updateComplete;
  await expect.element(second).toHaveProperty("open", false);
});

describe("auto-close pause behavior", () => {
  async function mountAutoCloseAlert(): Promise<{
    el: Alert["el"];
    closeButton: ReturnType<typeof page.getBySelector>;
    outsideButton: ReturnType<typeof page.getBySelector>;
  }> {
    vi.useFakeTimers();
    const { el, reRender } = await mount<Alert>(
      <div>
        <button id="outside">outside</button>
        <calcite-alert autoClose icon kind="success" open>
          {renderAlertContent()}
        </calcite-alert>
      </div>,
    );
    vi.advanceTimersByTime(alertQueueTimeoutMs);
    await reRender();

    return {
      el,
      closeButton: page.getBySelector(`calcite-alert .${CSS.close}`),
      outsideButton: page.getBySelector("#outside"),
    };
  }

  it("pauses while hovered and resumes after pointer leave", async () => {
    const { el } = await mountAutoCloseAlert();
    const container = page.getBySelector(`calcite-alert .${CSS.container}`);

    await userEvent.hover(container);
    vi.advanceTimersByTime(DURATIONS.medium);
    await expect.element(el).toHaveProperty("open", true);

    await userEvent.unhover(container);
    vi.advanceTimersByTime(DURATIONS.medium);
    await el.manager.component.updateComplete;
    await expect.element(el).toHaveProperty("open", false);
  });

  it("pauses while focused and resumes after blur", async () => {
    const { el, closeButton, outsideButton } = await mountAutoCloseAlert();

    await (closeButton.element() as Action["el"]).setFocus();
    vi.advanceTimersByTime(DURATIONS.medium);
    await expect.element(el).toHaveProperty("open", true);

    await userEvent.click(outsideButton);
    vi.advanceTimersByTime(DURATIONS.medium);
    await el.manager.component.updateComplete;
    await expect.element(el).toHaveProperty("open", false);
  });
});

describe("theme", () => {
  themed(() => mount(<calcite-alert label="this is a default alert"> </calcite-alert>), {
    "--calcite-alert-width": {
      selector: `calcite-alert`,
      targetProp: "inlineSize",
    },
    "--calcite-alert-background-color": {
      shadowSelector: `.${CSS.container}`,
      targetProp: "backgroundColor",
    },
    "--calcite-alert-corner-radius": [
      {
        shadowSelector: `.${CSS.container}`,
        targetProp: "borderRadius",
      },
    ],
    "--calcite-alert-shadow": {
      shadowSelector: `.${CSS.container}`,
      targetProp: "boxShadow",
    },
  });
});
