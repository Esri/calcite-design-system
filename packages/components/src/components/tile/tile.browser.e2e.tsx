import { h } from "@arcgis/lumina";
import { describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";

import {
  defaults,
  disabled,
  focusable,
  hidden,
  reflects,
  renders,
  slots,
  accessible,
  themed,
} from "../../tests/common";
import { CSS, SLOTS } from "./resources";

describe("accessible", () => {
  describe("default", () => {
    accessible(() => mount("calcite-tile"));
  });

  describe("with label only", () => {
    accessible(() => mount(<calcite-tile label="my-tile" />));
  });

  describe("in single selection-mode", () => {
    accessible(() => mount(<calcite-tile label="my-tile" selection-mode="single" />));
  });

  describe("in single-persist selection-mode", () => {
    accessible(() => mount(<calcite-tile label="my-tile" selection-mode="single-persist" />));
  });

  describe("in multiple selection-mode", () => {
    accessible(() => mount(<calcite-tile label="my-tile" selection-mode="multiple" />));
  });

  describe("as link", () => {
    describe("with heading", () => {
      accessible(() => mount(<calcite-tile heading="My link" href="#" />));
    });

    describe("with description", () => {
      accessible(() => mount(<calcite-tile description="My link" href="#" />));
    });

    describe("with heading and label", () => {
      accessible(() => mount(<calcite-tile heading="My link" href="#" label="my-tile" />));
    });

    describe("with description and label", () => {
      accessible(() => mount(<calcite-tile description="My link" href="#" label="my-tile" />));
    });
  });
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-tile"),
    [
      { propertyName: "alignment", defaultValue: "start" },
      { propertyName: "disabled", defaultValue: false },
      { propertyName: "hidden", defaultValue: false },
      { propertyName: "iconFlipRtl", defaultValue: false },
      { propertyName: "interactive", defaultValue: false },
      { propertyName: "layout", defaultValue: "vertical" },
      { propertyName: "scale", defaultValue: "m" },
      { propertyName: "selected", defaultValue: false },
      { propertyName: "selectionAppearance", defaultValue: "icon" },
      { propertyName: "selectionMode", defaultValue: "none" },
      { propertyName: "headingLevel", defaultValue: undefined },
    ],
  );
});

describe("disabled", () => {
  disabled(() => mount(<calcite-tile interactive />));
});

describe("hidden", () => {
  hidden(() => mount("calcite-tile"));
});

describe("link interactivity", () => {
  it("navigates when activated with Enter", async () => {
    const targetPage = "#test";
    const navigateHandler = vi.fn().mockImplementation((event) => {
      event.preventDefault();
    });
    window.navigation.addEventListener("navigate", navigateHandler);

    try {
      await mount(<calcite-tile href={`/${targetPage}`} />);

      await userEvent.keyboard("{Tab}{Enter}");

      expect(navigateHandler).toHaveBeenCalledTimes(1);
      expect(navigateHandler.mock.lastCall![0].destination.url).toBe(
        `${window.location.origin}/${targetPage}`,
      );
    } finally {
      window.navigation.removeEventListener("navigate", navigateHandler);
    }
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-tile"),
    [
      { propertyName: "alignment", value: "center" },
      { propertyName: "description", value: "My test description" },
      { propertyName: "disabled", value: true },
      { propertyName: "heading", value: "My test heading" },
      { propertyName: "href", value: "http://www.esri.com" },
      { propertyName: "icon", value: "layers" },
      { propertyName: "iconFlipRtl", value: true },
      { propertyName: "layout", value: "horizontal" },
      { propertyName: "scale", value: "s" },
      { propertyName: "selected", value: true },
      { propertyName: "selectionAppearance", value: "highlight" },
      { propertyName: "selectionMode", value: "single-persist" },
      { propertyName: "headingLevel", value: 2 },
    ],
  );
});

describe("renders", () => {
  renders(() => mount("calcite-tile"), { display: "inline-block" });

  it("renders without a link by default", async () => {
    await mount("calcite-tile");

    const link = page.getBySelector("calcite-tile calcite-link");

    await expect.element(link).not.toBeInTheDocument();
  });

  it("renders a link when href attribute is supplied", async () => {
    await mount(<calcite-tile href="http://www.esri.com" />);

    const link = page.getBySelector("calcite-tile calcite-link");
    const anchor = page.getBySelector("calcite-tile calcite-link a");

    await expect.element(link).toHaveAttribute("href", "http://www.esri.com");
    await expect.element(anchor).toHaveAttribute("href", "http://www.esri.com");
  });

  it("renders heading only when supplied", async () => {
    await mount(<calcite-tile heading="My Calcite Tile" />);

    const icon = page.getBySelector(`calcite-tile .${CSS.icon}`);
    const heading = page.getBySelector(`calcite-tile .${CSS.heading}`);
    const description = page.getBySelector(`calcite-tile .${CSS.description}`);

    await expect.element(icon).not.toBeInTheDocument();
    await expect.element(heading).toHaveTextContent("My Calcite Tile");
    await expect.element(description).not.toBeInTheDocument();
  });

  it("renders icon only when supplied", async () => {
    await mount(<calcite-tile icon="layers" />);

    const icon = page.getBySelector(`calcite-tile .${CSS.icon}`);
    const heading = page.getBySelector(`calcite-tile .${CSS.heading}`);
    const description = page.getBySelector(`calcite-tile .${CSS.description}`);

    await expect.element(icon).toBeInTheDocument();
    await expect.element(heading).not.toBeInTheDocument();
    await expect.element(description).not.toBeInTheDocument();
  });

  it("renders description only when supplied", async () => {
    await mount(<calcite-tile description="My Calcite Tile Description." />);

    const icon = page.getBySelector(`calcite-tile .${CSS.icon}`);
    const heading = page.getBySelector(`calcite-tile .${CSS.heading}`);
    const description = page.getBySelector(`calcite-tile .${CSS.description}`);

    await expect.element(icon).not.toBeInTheDocument();
    await expect.element(heading).not.toBeInTheDocument();
    await expect.element(description).toHaveTextContent("My Calcite Tile Description.");
  });
});

describe("slots", () => {
  slots(() => mount("calcite-tile"), SLOTS);

  it.for([
    { startSlot: SLOTS.contentStart, endSlot: SLOTS.contentEnd },
    { startSlot: SLOTS.contentTop, endSlot: SLOTS.contentBottom },
  ])(
    "places $startSlot content before $endSlot content with spacing when they are the only content",
    async ({ startSlot, endSlot }) => {
      await mount(
        <calcite-tile>
          <div slot={startSlot} style="block-size: 20px;">
            Start
          </div>
          <div slot={endSlot} style="block-size: 20px;">
            End
          </div>
        </calcite-tile>,
      );
      const start = page.getByText("Start").element();
      const end = page.getByText("End").element();

      await expect.poll(() => getComputedStyle(start).marginBlockEnd).not.toBe("0px");
      expect(start.getBoundingClientRect().bottom).toBeLessThan(end.getBoundingClientRect().top);
    },
  );

  it.for([
    { startSlot: SLOTS.contentStart, endSlot: SLOTS.contentEnd },
    { startSlot: SLOTS.contentTop, endSlot: SLOTS.contentBottom },
  ])(
    "adds inline spacing instead of block spacing to $startSlot content in horizontal layout",
    async ({ startSlot, endSlot }) => {
      await mount(
        <calcite-tile layout="horizontal">
          <div slot={startSlot}>Start</div>
          <div slot={endSlot}>End</div>
        </calcite-tile>,
      );
      const start = page.getByText("Start").element();

      await expect.poll(() => getComputedStyle(start).marginInlineEnd).not.toBe("0px");
      expect(getComputedStyle(start).marginBlockEnd).toBe("0px");
    },
  );

  it.for([
    { startSlot: SLOTS.contentStart, endSlot: SLOTS.contentEnd },
    { startSlot: SLOTS.contentTop, endSlot: SLOTS.contentBottom },
  ])(
    "shrinks $startSlot and $endSlot content to fit side by side in horizontal layout",
    async ({ startSlot, endSlot }) => {
      const image =
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='175' height='175'></svg>";
      const { el } = await mount(
        <calcite-tile layout="horizontal" style="inline-size: 200px;">
          <img alt="" slot={startSlot} src={image} />
          <img alt="" slot={endSlot} src={image} />
        </calcite-tile>,
      );
      const start = el.querySelector<HTMLImageElement>(`[slot="${startSlot}"]`)!;
      const end = el.querySelector<HTMLImageElement>(`[slot="${endSlot}"]`)!;
      await Promise.all([start.decode(), end.decode()]);

      const tileRect = el.getBoundingClientRect();
      const startRect = start.getBoundingClientRect();
      const endRect = end.getBoundingClientRect();

      expect(startRect.width).toBeLessThan(start.naturalWidth);
      expect(endRect.width).toBeLessThan(end.naturalWidth);
      expect(startRect.right).toBeLessThanOrEqual(endRect.left);
      expect(startRect.left).toBeGreaterThanOrEqual(tileRect.left);
      expect(endRect.right).toBeLessThanOrEqual(tileRect.right);
    },
  );
});

describe("focusable", () => {
  focusable(() => mount(<calcite-tile interactive />));
});

describe("theme", () => {
  describe("default", () => {
    themed(
      () =>
        mount(
          <calcite-tile
            description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
            heading="Tile heading lorem ipsum"
            icon="layers"
            interactive
          />,
        ),
      {
        "--calcite-tile-background-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "backgroundColor",
        },
        "--calcite-tile-border-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "outlineColor",
        },
        "--calcite-tile-corner-radius": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "borderRadius",
        },
        "--calcite-tile-text-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "color",
        },
        "--calcite-tile-heading-text-color": {
          shadowSelector: `.${CSS.heading}`,
          targetProp: "color",
        },
        "--calcite-tile-shadow": {
          selector: `calcite-tile`,
          targetProp: "boxShadow",
        },
      },
    );
  });
  describe("default changing text colors on hover", () => {
    themed(
      () =>
        mount(
          <calcite-tile
            description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
            heading="Tile heading lorem ipsum"
            icon="layers"
            interactive
          />,
        ),
      {
        "--calcite-tile-text-color": {
          shadowSelector: `.${CSS.container}`,
          targetProp: "color",
          state: "hover",
        },
        "--calcite-tile-heading-text-color": {
          shadowSelector: `.${CSS.heading}`,
          targetProp: "color",
          state: "hover",
        },
      },
    );
  });
  describe("--calcite-tile-text-color", () => {
    describe("applies to the selection icon", () => {
      themed(
        () =>
          mount(
            <calcite-tile
              description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
              heading="Tile heading lorem ipsum"
              icon="layers"
              interactive
              selection-mode="single"
            />,
          ),
        {
          "--calcite-tile-text-color": {
            shadowSelector: `.${CSS.selectionIcon}`,
            targetProp: "color",
          },
        },
      );
    });
    describe("applies to the icon", () => {
      themed(
        () =>
          mount(
            <calcite-tile
              description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
              heading="Tile heading lorem ipsum"
              icon="layers"
              interactive
            />,
          ),
        {
          "--calcite-tile-text-color": {
            shadowSelector: `.${CSS.icon}`,
            targetProp: "color",
          },
        },
      );
    });
  });
  describe("--calcite-tile-accent-color-press", () => {
    describe("applies to border on hover", () => {
      themed(
        () =>
          mount(
            <calcite-tile
              description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
              heading="Tile heading lorem ipsum"
              icon="layers"
              interactive
              selection-mode="single"
            />,
          ),
        {
          "--calcite-tile-accent-color-press": {
            shadowSelector: `.${CSS.container}`,
            targetProp: "outlineColor",
            state: "hover",
          },
        },
      );
    });
    describe("applies to selection icon on hover", () => {
      themed(
        () =>
          mount(
            <calcite-tile
              description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
              heading="Tile heading lorem ipsum"
              icon="layers"
              interactive
              selection-mode="single"
            />,
          ),
        {
          "--calcite-tile-accent-color-press": {
            shadowSelector: `.${CSS.selectionIcon}`,
            targetProp: "outlineColor",
            state: "hover",
          },
        },
      );
    });
    describe("applies to selected item's border", () => {
      themed(
        () =>
          mount(
            <calcite-tile
              description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
              heading="Tile heading lorem ipsum"
              icon="layers"
              interactive
              selected
              selection-mode="single"
            />,
          ),
        {
          "--calcite-tile-accent-color-press": {
            shadowSelector: `.${CSS.container}`,
            targetProp: "outlineColor",
          },
        },
      );
    });
    describe("applies to selected item's selection icon", () => {
      themed(
        () =>
          mount(
            <calcite-tile
              description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
              heading="Tile heading lorem ipsum"
              icon="layers"
              interactive
              selected
              selection-mode="single"
            />,
          ),
        {
          "--calcite-tile-accent-color-press": {
            shadowSelector: `.${CSS.selectionIcon}`,
            targetProp: "color",
          },
        },
      );
    });
    describe(`applies to selected item's outline using selection-appearance="highlight"`, () => {
      themed(
        () =>
          mount(
            <calcite-tile
              heading="Tile heading lorem ipsum"
              interactive
              selected
              selection-appearance="highlight"
              selection-mode="single"
            />,
          ),
        {
          "--calcite-color-surface-highlight": {
            shadowSelector: `.${CSS.container}`,
            targetProp: "backgroundColor",
          },
          "--calcite-tile-accent-color-press": {
            shadowSelector: `.${CSS.container}`,
            targetProp: "outline",
          },
        },
      );
    });
    describe(`selection-mode="none"`, () => {
      describe("applies --calcite-tile-border-color when idle and selected attribute is present", () => {
        themed(
          () =>
            mount(
              <calcite-tile
                description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
                heading="Tile heading lorem ipsum"
                icon="layers"
                interactive
                selected
                selection-mode="none"
              />,
            ),
          {
            "--calcite-tile-border-color": {
              shadowSelector: `.${CSS.container}`,
              targetProp: "outlineColor",
            },
          },
        );
      });
      describe("applies --calcite-tile-border-color when hovered", () => {
        themed(
          () =>
            mount(
              <calcite-tile
                description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
                heading="Tile heading lorem ipsum"
                icon="layers"
                interactive
                selection-mode="none"
              />,
            ),
          {
            "--calcite-tile-border-color": {
              shadowSelector: `.${CSS.container}`,
              targetProp: "outlineColor",
              state: "hover",
            },
          },
        );
      });
    });
  });

  describe("link (hovered)", () => {
    themed(
      () =>
        mount(
          <calcite-tile
            description="Leverage agile frameworks to provide a robust synopsis for high level overviews."
            heading="Tile heading lorem ipsum"
            href="#"
            icon="layers"
          />,
        ),
      {
        "--calcite-tile-link-color": [
          {
            shadowSelector: `.${CSS.heading}`,
            targetProp: "color",
            state: "hover",
          },
          {
            shadowSelector: `.${CSS.icon}`,
            targetProp: "color",
            state: "hover",
          },
          {
            shadowSelector: `.${CSS.container}`,
            targetProp: "outlineColor",
            state: "hover",
          },
        ],
      },
    );
  });
});
