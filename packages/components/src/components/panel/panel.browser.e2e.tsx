import { h, Fragment, JsxNode } from "@arcgis/lumina";
import { describe, expect, it, vi } from "vitest";
import { mount } from "@arcgis/lumina-compiler/testing";
import { page, userEvent } from "vitest/browser";
import {
  defaults,
  reflects,
  hidden,
  renders,
  slots,
  handlesActionMenuPlacements,
  delegatesToFloatingUiOwningComponent,
  focusable,
  t9n,
  disabled,
  accessible,
  scalePropagates,
  topLayer,
  themed,
} from "../../tests/common";
import { defaultEndMenuPlacement } from "../../controllers/useFloatingUi";
import { mockConsole } from "../../tests/utils/logging";
import { scrolling } from "../../tests/utils/content";
import type { Panel } from "./panel";
import { CSS, IDS, SLOTS } from "./resources";

export const scrollingHeightStyle = "height: 200px;";

export function renderScrollingContent(): JsxNode {
  return (
    <>
      <p>
        Ipsum nostra tempus etiam augue ullamcorper scelerisque sapien potenti erat nisi gravida.
        Vehicula sem tristique sed. Nullam, sociis imperdiet ullamcorper? Dapibus fames primis
        ridiculus vulputate, habitant inceptos! Nunc torquent lorem urna vehicula volutpat donec
        nec. Orci massa eu nec donec enim fames, faucibus quam aenean. Laoreet tellus tempor quisque
        ornare lobortis praesent erat senectus natoque consectetur donec imperdiet. Quis sem cum
        gravida dictumst a pretium purus aptent amet id. Orci habitasse, praesent facilisis
        condimentum. Nec elit turpis leo.
      </p>
      <p>
        Tempus per volutpat diam tempor mauris parturient vulputate leo id libero quisque. Mattis
        aliquam dictum venenatis fringilla. Taciti venenatis, ultrices sollicitudin consequat.
        Sapien fusce est iaculis potenti ut auctor potenti. Nisi malesuada feugiat vulputate vitae
        porttitor. Nullam nullam nullam accumsan quis magna in. Elementum, nascetur gravida cras
        scelerisque inceptos aenean inceptos potenti. Lobortis condimentum accumsan posuere
        curabitur fermentum diam, natoque quisque. Eget placerat sed aptent orci urna fusce magnis.
        Vel lacus magnis nunc.
      </p>
      <p>
        Enim nascetur erat faucibus ornare varius arcu fames bibendum habitant felis elit ante. Nibh
        morbi massa curae; leo semper diam aenean congue taciti eu porta. Varius faucibus ridiculus
        donec. Montes sit ligula purus porta ante lacus habitasse libero cubilia purus! In quis
        congue arcu maecenas felis cursus pellentesque nascetur porta donec non. Quisque, rutrum
        ligula pharetra justo habitasse facilisis rutrum neque. Magnis nostra nec nulla dictumst
        taciti consectetur. Non porttitor tempor orci dictumst magna porta vitae.
      </p>
      <p>
        Ipsum nostra tempus etiam augue ullamcorper scelerisque sapien potenti erat nisi gravida.
        Vehicula sem tristique sed. Nullam, sociis imperdiet ullamcorper? Dapibus fames primis
        ridiculus vulputate, habitant inceptos! Nunc torquent lorem urna vehicula volutpat donec
        nec. Orci massa eu nec donec enim fames, faucibus quam aenean. Laoreet tellus tempor quisque
        ornare lobortis praesent erat senectus natoque consectetur donec imperdiet. Quis sem cum
        gravida dictumst a pretium purus aptent amet id. Orci habitasse, praesent facilisis
        condimentum. Nec elit turpis leo.
      </p>
      <p>
        Tempus per volutpat diam tempor mauris parturient vulputate leo id libero quisque. Mattis
        aliquam dictum venenatis fringilla. Taciti venenatis, ultrices sollicitudin consequat.
        Sapien fusce est iaculis potenti ut auctor potenti. Nisi malesuada feugiat vulputate vitae
        porttitor. Nullam nullam nullam accumsan quis magna in. Elementum, nascetur gravida cras
        scelerisque inceptos aenean inceptos potenti. Lobortis condimentum accumsan posuere
        curabitur fermentum diam, natoque quisque. Eget placerat sed aptent orci urna fusce magnis.
        Vel lacus magnis nunc.
      </p>
    </>
  );
}

mockConsole();

describe("accessible", () => {
  accessible(() =>
    mount(
      <calcite-panel>
        <calcite-action-bar slot={SLOTS.actionBar}>
          <calcite-action-group>
            <calcite-action icon="plus" text="Add" />
            <calcite-action icon="save" text="Save" />
            <calcite-action icon="layers" text="Layers" />
          </calcite-action-group>
        </calcite-action-bar>
        <div slot={SLOTS.headerTop}>test top</div>
        <div slot={SLOTS.headerActionsStart}>test start</div>
        <div slot={SLOTS.headerContent}>test content</div>
        <div slot={SLOTS.headerActionsEnd}>test end</div>
        <p>Content</p>
        <calcite-button slot={SLOTS.footerStart}>test button 1</calcite-button>
        <calcite-button slot={SLOTS.footerEnd}>test button 2</calcite-button>
      </calcite-panel>,
    ),
  );

  it("labels a closable dialog with a slotted heading", async () => {
    await mount(
      <calcite-panel closable>
        <span slot={SLOTS.heading}>Slotted heading</span>
      </calcite-panel>,
    );

    const dialog = page.getByRole("dialog", { name: "Slotted heading" });

    await expect.element(dialog).not.toHaveAttribute("aria-label");
    await expect.element(dialog).toHaveAttribute("aria-labelledby", IDS.heading);
    await expect.element(page.getByRole("dialog", { name: "Slotted heading" })).toBeVisible();
  });
});

describe("defaults", () => {
  defaults(
    () => mount("calcite-panel"),
    [
      {
        propertyName: "beforeClose",
        defaultValue: undefined,
      },
      {
        propertyName: "headingLevel",
        defaultValue: undefined,
      },
      {
        propertyName: "collapsible",
        defaultValue: false,
      },
      {
        propertyName: "collapseDirection",
        defaultValue: "down",
      },
      {
        propertyName: "collapsed",
        defaultValue: false,
      },
      {
        propertyName: "overlayPositioning",
        defaultValue: "absolute",
      },
      {
        propertyName: "scale",
        defaultValue: "m",
      },
      {
        propertyName: "menuPlacement",
        defaultValue: defaultEndMenuPlacement,
      },
      {
        propertyName: "menuFlipPlacements",
        defaultValue: undefined,
      },
      {
        propertyName: "icon",
        defaultValue: undefined,
      },
      {
        propertyName: "iconFlipRtl",
        defaultValue: false,
      },
      {
        propertyName: "focusTrapEnabledByParent",
        defaultValue: false,
      },
    ],
  );
});

describe("is focusable", () => {
  describe("with scrolling content", () => {
    describe("closable", () => {
      focusable(
        () =>
          mount(
            <calcite-panel closable style={scrollingHeightStyle}>
              {renderScrollingContent()}
            </calcite-panel>,
          ),
        {
          shadowFocusTargetSelector: "calcite-action",
        },
      );
    });

    describe("should focus on container", () => {
      focusable(
        () =>
          mount(
            <calcite-panel style={scrollingHeightStyle}>{renderScrollingContent()}</calcite-panel>,
          ),
        {
          shadowFocusTargetSelector: `.${CSS.contentWrapper}`,
        },
      );
    });
  });

  describe("without scrolling content", () => {
    describe("closable", () => {
      focusable(() => mount(<calcite-panel closable>non-scrolling content</calcite-panel>), {
        shadowFocusTargetSelector: "calcite-action",
      });
    });

    describe("should not focus on container", () => {
      focusable(() => mount(<calcite-panel>non-scrolling-content</calcite-panel>), {
        focusTargetSelector: "body",
      });
    });
  });
});

describe("reflects", () => {
  reflects(
    () => mount("calcite-panel"),
    [
      {
        propertyName: "headingLevel",
        value: 2,
      },
      {
        propertyName: "collapsible",
        value: true,
      },
      {
        propertyName: "collapsed",
        value: true,
      },
      {
        propertyName: "overlayPositioning",
        value: "fixed",
      },
      {
        propertyName: "menuPlacement",
        value: "bottom",
      },
      {
        propertyName: "icon",
        value: "x",
      },
      {
        propertyName: "iconFlipRtl",
        value: "true",
      },
    ],
  );
});

describe("honors hidden attribute", () => {
  hidden(() => mount("calcite-panel"));
});

describe("propagates", () => {
  scalePropagates((mountOptions) => mount(<calcite-panel closable />, mountOptions), {
    targetSelector: "calcite-action, calcite-action-menu",
  });
});

describe("renders", () => {
  renders(() => mount(<calcite-panel>content</calcite-panel>), { display: "flex" });
});

describe("slots", () => {
  slots(() => mount("calcite-panel"), SLOTS);

  it.each([
    { slot: SLOTS.actionBar, space: 0 },
    { slot: SLOTS.actionBar, space: 12 },
    { slot: SLOTS.contentTop, space: 0 },
    { slot: SLOTS.contentTop, space: 12 },
  ])(
    "renders an interactive horizontal Action Bar in $slot with $space px content-top padding",
    async ({ slot, space }) => {
      const onAction = vi.fn();
      const { el } = await mount(
        <calcite-panel
          heading="Panel"
          style={`inline-size: 320px; --calcite-panel-content-top-space: ${space}px;`}
        >
          <calcite-action-bar
            layout={slot === SLOTS.contentTop ? "horizontal" : undefined}
            slot={slot}
          >
            <calcite-action icon="plus" onClick={onAction} text="Add" />
          </calcite-action-bar>
          <div>Content</div>
        </calcite-panel>,
      );
      const actionBar = page.getBySelector("calcite-action-bar");

      await expect.element(page.getByRole("button", { name: "Add" })).toBeVisible();
      await expect.element(actionBar).toHaveAttribute("layout", "horizontal");
      expect(actionBar.element().getBoundingClientRect().width).toBe(
        el.getBoundingClientRect().width - (slot === SLOTS.contentTop ? space * 2 : 0),
      );
      await page.getByRole("button", { name: "Add" }).click();
      expect(onAction).toHaveBeenCalledOnce();
    },
  );
});

it("updates the nested loader size and visible text while loading", async () => {
  const { el } = await mount("calcite-panel");
  el.style.width = "240px";
  el.style.height = "240px";
  el.loading = true;
  el.loaderText = "Loading layers";

  const loader = page.getBySelector("calcite-panel calcite-loader");
  await expect.element(loader).toHaveProperty("scale", "m");
  const rings = loader.getBySelector(".rings");
  await expect.element(rings).toBeVisible();
  const automaticSize = rings.element().getBoundingClientRect().width;
  el.style.setProperty("--calcite-scrim-loader-size", "52px");
  await expect.element(rings).toHaveStyle({ width: "52px", height: "52px" });
  el.style.setProperty("--calcite-panel-loader-size", "72px");
  await expect.element(rings).toHaveStyle({ width: "72px", height: "72px" });
  await expect.element(loader.getByText("Loading layers")).toBeVisible();

  el.style.setProperty("--calcite-panel-loader-size", "40px");
  el.loaderText = "Loading features";
  await expect.element(rings).toHaveStyle({ width: "40px", height: "40px" });
  await expect.element(loader.getByText("Loading features")).toBeVisible();
  await expect.element(loader.getByText("Loading layers")).not.toBeInTheDocument();

  el.style.removeProperty("--calcite-panel-loader-size");
  el.loaderText = undefined;
  await expect.element(loader).toHaveProperty("scale", "m");
  await expect.element(rings).toHaveStyle({ width: "52px", height: "52px" });
  el.style.removeProperty("--calcite-scrim-loader-size");
  await expect.poll(() => rings.element().getBoundingClientRect().width).toBe(automaticSize);
  await expect.element(loader.getByText("Loading features")).not.toBeInTheDocument();
});

describe("a11y attributes", () => {
  it("should omit aria-busy when not loading and set it when loading", async () => {
    const { reRender, el } = await mount("calcite-panel");
    const container = page.getByRole("article");

    await expect.element(container).not.toHaveAttribute("aria-busy");

    el.loading = true;
    await reRender();

    await expect.element(container).toHaveAttribute("aria-busy", "true");
  });
});

describe("header slots", () => {
  it.each([SLOTS.actionBar, SLOTS.contentTop])(
    "omits the leading separator when %s contains an Action Bar without other header content",
    async (slot) => {
      const { el } = await mount(
        <calcite-panel style="--calcite-panel-content-top-space: 0;">
          <calcite-action-bar
            layout={slot === SLOTS.contentTop ? "horizontal" : undefined}
            slot={slot}
          >
            <calcite-action icon="plus" text="Add" />
          </calcite-action-bar>
        </calcite-panel>,
      );
      const actionBar = page.getBySelector("calcite-action-bar");

      await expect.element(page.getByRole("button", { name: "Add" })).toBeVisible();
      expect(actionBar.element().getBoundingClientRect().top).toBe(el.getBoundingClientRect().top);
    },
  );

  it("updates the leading separator when content-top is replaced", async () => {
    const { el } = await mount(
      <calcite-panel style="--calcite-panel-content-top-space: 0;">
        <calcite-action-bar layout="horizontal" slot={SLOTS.contentTop}>
          <calcite-action icon="plus" text="Add" />
        </calcite-action-bar>
      </calcite-panel>,
    );

    await expect.element(page.getByRole("button", { name: "Add" })).toBeVisible();
    const contentTop = el.ownerDocument.createElement("div");
    contentTop.slot = SLOTS.contentTop;
    contentTop.textContent = "Content top";
    page.getBySelector("calcite-action-bar").element().replaceWith(contentTop);

    const contentTopLocator = page.getByText("Content top");
    await expect
      .poll(() => contentTopLocator.element().getBoundingClientRect().top)
      .toBe(el.getBoundingClientRect().top + 1);

    const actionBar = el.ownerDocument.createElement("calcite-action-bar");
    actionBar.layout = "horizontal";
    actionBar.slot = SLOTS.contentTop;
    contentTopLocator.element().replaceWith(actionBar);

    await expect
      .poll(() => page.getBySelector("calcite-action-bar").element().getBoundingClientRect().top)
      .toBe(el.getBoundingClientRect().top);
  });

  it("renders one border when header-top is the only header content", async () => {
    const { component } = await mount(
      <calcite-panel>
        <div slot={SLOTS.headerTop}>Header top</div>
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("0px");
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
  });

  it("renders one border when header-top is combined with action-bar", async () => {
    const { component } = await mount(
      <calcite-panel>
        <div slot={SLOTS.headerTop}>Header top</div>
        <calcite-action-bar slot={SLOTS.actionBar} />
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;
    const headerContainer = component.el.shadowRoot!.querySelector<HTMLElement>(
      `.${CSS.headerContainer}`,
    )!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerContainer).borderBlockEndWidth).toBe("0px");
  });

  it("renders one border when header-top is combined with content-top", async () => {
    const { component } = await mount(
      <calcite-panel>
        <div slot={SLOTS.headerTop}>Header top</div>
        <div slot={SLOTS.contentTop}>Content top</div>
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;
    const contentTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.contentTop}`)!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(contentTop).borderBlockStartWidth).toBe("0px");
  });

  it("preserves independent borders for action-bar and content-top without header-top", async () => {
    const { component } = await mount(
      <calcite-panel>
        <calcite-action-bar slot={SLOTS.actionBar} />
        <div slot={SLOTS.contentTop}>Content top</div>
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerContainer = component.el.shadowRoot!.querySelector<HTMLElement>(
      `.${CSS.headerContainer}`,
    )!;
    const contentTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.contentTop}`)!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerContainer).borderBlockEndWidth).toBe("0px");
    expect(getComputedStyle(contentTop).borderBlockStartWidth).toBe("1px");
  });

  it("keeps separate borders when header-top, action-bar, and content-top are combined", async () => {
    const { component } = await mount(
      <calcite-panel>
        <div slot={SLOTS.headerTop}>Header top</div>
        <calcite-action-bar slot={SLOTS.actionBar} />
        <div slot={SLOTS.contentTop}>Content top</div>
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;
    const contentTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.contentTop}`)!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(contentTop).borderBlockStartWidth).toBe("1px");
  });

  it("keeps the outer border when header-top, header row, and content-top are combined", async () => {
    const { component } = await mount(
      <calcite-panel>
        <div slot={SLOTS.headerTop}>Header top</div>
        <span slot={SLOTS.heading}>Heading</span>
        <div slot={SLOTS.contentTop}>Content top</div>
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;
    const contentTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.contentTop}`)!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(contentTop).borderBlockStartWidth).toBe("1px");
  });

  it("renders the header-row separator before action-bar when header-top is combined with both", async () => {
    const { component } = await mount(
      <calcite-panel>
        <div slot={SLOTS.headerTop}>Header top</div>
        <span slot={SLOTS.heading}>Heading</span>
        <calcite-action-bar slot={SLOTS.actionBar} />
      </calcite-panel>,
    );

    const header = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.header}`)!;
    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;
    const headerContainer = component.el.shadowRoot!.querySelector<HTMLElement>(
      `.${CSS.headerContainer}`,
    )!;

    expect(getComputedStyle(header).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
    expect(getComputedStyle(headerContainer).borderBlockEndWidth).toBe("1px");
  });

  it("renders header-top content above the header actions", async () => {
    const { component } = await mount(
      <calcite-panel closable>
        <div slot={SLOTS.headerTop}>Header top</div>
      </calcite-panel>,
    );

    const headerTop = component.el.shadowRoot!.querySelector<HTMLElement>(`.${CSS.headerTop}`)!;
    const headerContainer = component.el.shadowRoot!.querySelector<HTMLElement>(
      `.${CSS.headerContainer}`,
    )!;

    await expect.element(page.getByText("Header top")).toBeVisible();

    const headerTopRect = headerTop.getBoundingClientRect();
    const headerContainerRect = headerContainer.getBoundingClientRect();
    const panelRect = component.el.getBoundingClientRect();

    expect(headerTopRect.width).toBe(panelRect.width);
    expect(headerTopRect.bottom).toBeLessThanOrEqual(headerContainerRect.top);
    expect(getComputedStyle(headerTop).borderBlockEndWidth).toBe("1px");
  });

  it("uses header-content instead of heading and description properties", async () => {
    const { component } = await mount<Panel>(
      <calcite-panel description="test description" heading="test heading">
        <div slot={SLOTS.headerContent}>custom header content</div>
      </calcite-panel>,
    );
    const panel = page.elementLocator(component.el);

    await expect.element(panel.getByText("custom header content")).toBeVisible();
    await expect.element(panel.getByText("test heading")).not.toBeVisible();
    await expect.element(panel.getByText("test description")).not.toBeVisible();
  });

  it("renders heading and description properties when their slots are unassigned", async () => {
    await mount(<calcite-panel description="test description" heading="test heading" />);

    await expect.element(page.getByText("test heading")).toBeVisible();
    await expect.element(page.getByText("test description")).toBeVisible();
  });

  it.each(["", " \n "])(
    "uses the heading property when the assigned heading contains only %j",
    async (content) => {
      await mount(
        <calcite-panel closable heading="Tools">
          <span slot="heading">{content}</span>
        </calcite-panel>,
      );

      await expect.element(page.getByText("Tools")).toBeVisible();
      await expect.element(page.getByRole("dialog", { name: "Tools" })).toBeVisible();
    },
  );

  it("uses non-text assigned heading content instead of the heading property", async () => {
    await mount(
      <calcite-panel heading="test heading">
        <span slot="heading">
          <img alt="Layer tools" />
        </span>
      </calcite-panel>,
    );

    await expect.element(page.getByText("test heading")).not.toBeInTheDocument();
    await expect.element(page.getByRole("img", { name: "Layer tools" })).toBeVisible();
  });

  it("renders slotted header heading and description in the default header with precedence over properties", async () => {
    await mount(
      <calcite-panel description="Property description" heading="Property heading">
        <span slot="heading">
          <strong>HTML heading</strong>
        </span>
        <span slot="description">
          <em>HTML description</em>
        </span>
      </calcite-panel>,
    );

    const slottedHeading = page.getByText("HTML heading");
    const slottedDescription = page.getByText("HTML description");

    await expect.element(slottedHeading).toBeVisible();
    await expect.element(slottedDescription).toBeVisible();
    await expect.element(page.getByText("Property heading")).not.toBeInTheDocument();
    await expect.element(page.getByText("Property description")).not.toBeInTheDocument();
  });

  it("renders non-empty slotted heading and description content over properties", async () => {
    await mount(
      <calcite-panel description="test description" heading="test heading">
        <span slot="heading">slotted heading</span>
        <span slot="description">slotted description</span>
      </calcite-panel>,
    );

    await expect.element(page.getByText("slotted heading")).toBeVisible();
    await expect.element(page.getByText("slotted description")).toBeVisible();
    await expect.element(page.getByText("test heading")).not.toBeInTheDocument();
    await expect.element(page.getByText("test description")).not.toBeInTheDocument();
  });

  it("conditionally renders heading/description wrappers and updates when slotted content changes", async () => {
    const { component, el } = await mount(<calcite-panel heading="Property heading" />);

    await expect.element(page.getByText("Property heading")).toBeVisible();
    el.innerHTML = "<span slot='description'>Slotted description</span>";

    await component.updateComplete;

    await expect.element(page.getByText("Slotted description")).toBeVisible();
  });
});

describe("floating-ui", () => {
  describe("handles action-menu placement and flipPlacements", () => {
    handlesActionMenuPlacements(() =>
      mount(
        <calcite-panel>
          <calcite-action icon="banana" slot={SLOTS.headerMenuActions} text="test" />
        </calcite-panel>,
      ),
    );
  });

  describe("delegates to floating-ui-owner component", () => {
    delegatesToFloatingUiOwningComponent(
      () =>
        mount(
          <calcite-panel>
            <calcite-action icon="measure" slot="header-menu-actions" text="measure" text-enabled />
          </calcite-panel>,
        ),
      "calcite-action-menu",
    );
  });
});

describe("translation support", () => {
  t9n(() => mount("calcite-panel"));
});

describe("top layer placement", () => {
  topLayer(
    () =>
      mount(
        <calcite-panel>
          <calcite-action icon="plus" slot={SLOTS.headerMenuActions} text="Add" />
        </calcite-panel>,
      ),
    {
      delegatedTopLayer: true,
      openProp: "menuOpen",
      topLayerTarget: page.getBySelector("calcite-panel [popover]"),
    },
  );
});

describe("disabled", () => {
  describe("with scrolling content", () => {
    disabled(
      () => mount(<calcite-panel style={scrolling.style}>{scrolling.render()}</calcite-panel>),
      {
        focusTarget: {
          tab: "calcite-panel",
          click: "calcite-panel",
        },
      },
    );

    describe("closable", () => {
      disabled(
        () =>
          mount(
            <calcite-panel closable style={scrolling.style}>
              {scrolling.render()}
            </calcite-panel>,
          ),
        {
          focusTarget: {
            tab: "calcite-panel",
            click: "body",
          },
        },
      );
    });
  });

  describe("without scrolling content", () => {
    disabled(() => mount(<calcite-panel>non-scrolling content</calcite-panel>), {
      focusTarget: "none",
    });

    describe("closable", () => {
      disabled(() => mount(<calcite-panel closable>non-scrolling content</calcite-panel>), {
        focusTarget: "none",
      });
    });
  });
});

describe("theme", () => {
  themed(
    () =>
      mount(
        <calcite-panel
          closable
          collapsible
          description="Something great about this"
          heading="Terms and conditions"
          icon="banana"
        >
          <calcite-action icon="banana" slot="header-menu-actions" text="banana" text-enabled />
          <calcite-action icon="measure" slot="header-menu-actions" text="measure" text-enabled />
          <calcite-action icon="question" slot="header-actions-end" text="Layers" />
          <div slot="header-top">Header top</div>
          <div slot="content-top">To continue), you must agree to the terms</div>
          <calcite-label
            layout="inline-space-between"
            slot="content-bottom"
            style="--calcite-label-margin-bottom: 0"
          >
            <calcite-checkbox />I agree to the terms
          </calcite-label>
          <p>
            Curabitur mauris quam, tempor sit amet massa sed, mattis blandit diam. Proin dignissim
            leo vitae quam fringilla viverra. Ut eget gravida magna, et tincidunt dui. Nullam a
            finibus ante, eu dignissim eros. Aenean sodales sollicitudin dui in fermentum. Fusce
            egestas erat nec eros sodales ornare. Ut malesuada est tortor, vitae semper turpis
            rutrum at. Donec suscipit, nulla in euismod luctus, nulla sapien interdum tortor, a
            iaculis elit mi sed lectus. Morbi in congue metus, non imperdiet ex. Nunc et neque
            tempor, porttitor est sed, vestibulum risus. Integer non erat libero.
          </p>
          <p>
            Cras sagittis vel neque sed efficitur. Vestibulum mattis diam eget urna condimentum
            tempus. Donec malesuada velit sit amet metus faucibus pharetra. Sed sit amet massa
            facilisis, porttitor nunc vitae, sollicitudin mauris. Nullam nec rhoncus augue. Praesent
            rhoncus varius sapien, sit amet porttitor nisl varius eu. Pellentesque at eros eget
            metus dignissim lacinia. Sed sed justo eget sapien ultrices commodo. Donec eget pretium
            urna. Vestibulum ut tortor ut quam viverra dictum. Morbi ut turpis velit. Phasellus
            maximus lacus nunc, ac consequat est varius in. Nullam facilisis, purus ut aliquet
            condimentum, est tortor accumsan justo, at sagittis urna dolor eget lacus. Interdum et
            malesuada fames ac ante ipsum primis in faucibus.
          </p>
          <p>
            Curabitur mauris quam, tempor sit amet massa sed, mattis blandit diam. Proin dignissim
            leo vitae quam fringilla viverra. Ut eget gravida magna, et tincidunt dui. Nullam a
            finibus ante, eu dignissim eros. Aenean sodales sollicitudin dui in fermentum. Fusce
            egestas erat nec eros sodales ornare. Ut malesuada est tortor, vitae semper turpis
            rutrum at. Donec suscipit, nulla in euismod luctus, nulla sapien interdum tortor, a
            iaculis elit mi sed lectus. Morbi in congue metus, non imperdiet ex. Nunc et neque
            tempor, porttitor est sed, vestibulum risus. Integer non erat libero.
          </p>
          <calcite-button slot="footer-end"> I'm done </calcite-button>
        </calcite-panel>,
      ),
    {
      "--calcite-panel-corner-radius": {
        targetProp: "borderRadius",
      },
      "--calcite-panel-heading-text-color": {
        shadowSelector: `.${CSS.heading}`,
        targetProp: "color",
      },
      "--calcite-panel-description-text-color": {
        shadowSelector: `.${CSS.description}`,
        targetProp: "color",
      },
      "--calcite-panel-icon-color": {
        shadowSelector: `.${CSS.icon}`,
        targetProp: "color",
      },
      "--calcite-panel-background-color": {
        shadowSelector: `.${CSS.contentWrapper}`,
        targetProp: "backgroundColor",
      },
      "--calcite-panel-header-action-background-color": {
        shadowSelector: `.${CSS.menuAction}`,
        targetProp: "--calcite-action-background-color",
      },
      "--calcite-panel-header-action-background-color-hover": {
        shadowSelector: `.${CSS.menuAction}`,
        targetProp: "--calcite-action-background-color-hover",
        state: "hover",
      },
      "--calcite-panel-header-action-background-color-press": {
        shadowSelector: `.${CSS.menuAction}`,
        targetProp: "--calcite-action-background-color-press",
        state: { press: `calcite-panel >>> .${CSS.menuAction}` },
      },
      "--calcite-panel-header-action-text-color": {
        shadowSelector: `.${CSS.menuAction}`,
        targetProp: "--calcite-action-text-color",
      },
      "--calcite-panel-header-action-text-color-press": {
        shadowSelector: `.${CSS.menuAction}`,
        targetProp: "--calcite-action-text-color-press",
        state: { press: `calcite-panel >>> .${CSS.menuAction}` },
      },
      "--calcite-panel-header-background-color": {
        shadowSelector: `.${CSS.header}`,
        targetProp: "backgroundColor",
      },
      "--calcite-panel-footer-background-color": {
        shadowSelector: `.${CSS.footer}`,
        targetProp: "backgroundColor",
      },
      "--calcite-panel-border-color": [
        {
          shadowSelector: `.${CSS.header}`,
          targetProp: "borderBlockEndColor",
        },
        {
          shadowSelector: `.${CSS.contentTop}`,
          targetProp: "borderBlockStartColor",
        },
        {
          shadowSelector: `.${CSS.contentBottom}`,
          targetProp: "borderBlockStartColor",
        },
        {
          shadowSelector: `.${CSS.footer}`,
          targetProp: "borderBlockStartColor",
        },
      ],
      "--calcite-panel-space": {
        shadowSelector: `.${CSS.contentWrapper}`,
        targetProp: "padding",
      },
      "--calcite-panel-footer-space": {
        shadowSelector: `.${CSS.footer}`,
        targetProp: "padding",
      },
      "--calcite-panel-content-top-space": {
        shadowSelector: `.${CSS.contentTop}`,
        targetProp: "padding",
      },
      "--calcite-panel-content-bottom-space": {
        shadowSelector: `.${CSS.contentBottom}`,
        targetProp: "padding",
      },
      "--calcite-panel-header-top-space": {
        shadowSelector: `.${CSS.headerTop}`,
        targetProp: "padding",
      },
    },
  );
  themed(
    () =>
      mount(
        <calcite-panel
          closable
          collapsible
          description="Something great about this"
          heading="Terms and conditions"
        >
          <div slot="header-content">Custom header content</div>
          <p>
            Curabitur mauris quam), tempor sit amet massa sed, mattis blandit diam. Proin dignissim
            leo vitae quam fringilla viverra. Ut eget gravida magna, et tincidunt dui. Nullam a
            finibus ante, eu dignissim eros. Aenean sodales sollicitudin dui in fermentum. Fusce
            egestas erat nec eros sodales ornare. Ut malesuada est tortor, vitae semper turpis
            rutrum at. Donec suscipit, nulla in euismod luctus, nulla sapien interdum tortor, a
            iaculis elit mi sed lectus. Morbi in congue metus, non imperdiet ex. Nunc et neque
            tempor, porttitor est sed, vestibulum risus. Integer non erat libero.
          </p>
          <calcite-button slot="footer-end"> I'm done </calcite-button>
        </calcite-panel>,
      ),
    {
      "--calcite-panel-header-content-space": {
        shadowSelector: `.${CSS.headerSlottedContent}`,
        targetProp: "padding",
      },
    },
  );
});

describe("focus trap", () => {
  it("applies dialog semantics when closable", async () => {
    await mount<Panel>(<calcite-panel closable heading="Panel heading" />);
    await expect.element(page.getByRole("dialog", { name: "Panel heading" })).toBeInTheDocument();
  });

  it("does not apply dialog semantics when not closable", async () => {
    await mount<Panel>(<calcite-panel heading="Panel heading" />);

    await expect
      .element(page.getByRole("dialog", { name: "Panel heading" }))
      .not.toBeInTheDocument();
    await expect.element(page.getByRole("article")).toBeInTheDocument();
  });

  it("does not close or emit close on Escape when not closable", async () => {
    const closeSpy = vi.fn();
    const { component } = await mount<Panel>(
      <calcite-panel heading="Panel heading" oncalcitePanelClose={closeSpy}>
        <button type="button">inside one</button>
      </calcite-panel>,
    );

    await expect(component.el.setFocus()).resolves.toBeUndefined();
    await expect.element(page.getByRole("article")).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");

    await expect.element(component.el).toHaveProperty("closed", false);
    expect(closeSpy).not.toHaveBeenCalled();
  });

  it("deactivates focus trap and dialog semantics when closable is set to false", async () => {
    const { component } = await mount<Panel>(
      <>
        <calcite-panel closable heading="Panel heading">
          <button type="button">inside one</button>
          <button type="button">inside two</button>
        </calcite-panel>
        <button type="button">outside control</button>
      </>,
    );

    const insideTwo = page.getByText("inside two", { exact: true });
    const outsideControl = page.getByText("outside control", { exact: true });

    await expect.element(page.getByRole("dialog", { name: "Panel heading" })).toBeInTheDocument();

    component.el.closable = false;

    await expect
      .element(page.getByRole("dialog", { name: "Panel heading" }))
      .not.toBeInTheDocument();
    await expect.element(page.getByRole("article")).toBeInTheDocument();

    await expect(component.el.setFocus()).resolves.toBeUndefined();

    await userEvent.tab();
    await expect.element(insideTwo).toHaveFocus();

    await userEvent.tab();
    await expect.element(outsideControl).toHaveFocus();
  });

  it("accepts focusTrapOptions.extraContainers when updateFocusTrapElements is called", async () => {
    const { component } = await mount<Panel>(
      <>
        <calcite-panel closable heading="Panel heading">
          <button type="button">inside one</button>
          <button type="button">inside two</button>
        </calcite-panel>
        <button id="panel-outside-control" type="button">
          outside control
        </button>
      </>,
    );

    const outsideControl = page.getByText("outside control", { exact: true });
    const outsideControlEl = component.el.ownerDocument.getElementById(
      "panel-outside-control",
    ) as HTMLButtonElement;

    component.el.focusTrapOptions = { extraContainers: [outsideControlEl] };
    await expect(component.el.updateFocusTrapElements()).resolves.toBeUndefined();
    await expect.element(outsideControl).toBeInTheDocument();
  });
});

it("updates rendering and reflection after an asynchronous close", async () => {
  const { promise, resolve } = Promise.withResolvers<void>();
  const { component } = await mount<Panel>(
    <calcite-panel beforeClose={() => promise} closable heading="Tools">
      <button type="button">Panel content</button>
    </calcite-panel>,
  );
  const content = page.getByRole("button", { name: "Panel content", includeHidden: true });

  await userEvent.click(page.getByRole("button", { name: "Close", exact: true }));

  expect(component.el.closed).toBe(false);
  await expect.element(content).toBeVisible();

  resolve();

  await expect.element(component.el).toHaveAttribute("closed");
  expect(component.el.closed).toBe(true);
  await expect.element(content).not.toBeVisible();

  component.el.closed = false;

  await expect.element(component.el).not.toHaveAttribute("closed");
  await expect.element(content).toBeVisible();
});

it("closes on Escape through keyboard interaction when closable", async () => {
  const closeHandler = vi.fn();
  const { el } = await mount<Panel>(
    <calcite-panel closable heading="Panel heading" oncalcitePanelClose={closeHandler}>
      <button type="button">inside one</button>
    </calcite-panel>,
  );

  await expect(el.setFocus()).resolves.toBeUndefined();

  await userEvent.keyboard("{Escape}");

  await expect.element(el).toHaveProperty("closed", true);
  expect(closeHandler).toHaveBeenCalledTimes(1);
});
