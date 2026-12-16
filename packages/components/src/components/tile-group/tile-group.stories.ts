import { boolean } from "../../../.storybook/utils";
import { placeholderImage } from "../../../.storybook/placeholder-image";
import { html } from "../../../support/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { allModes } from "../../../.storybook/modes";
import type { Tile } from "../tile/tile";
import type { TileGroup } from "./tile-group";
import "../tile/tile"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./tile-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { alignment, dir, layout, scale, tileSelectionAppearance, tileSelectionMode } = ATTRIBUTES;

interface TileGroupStoryArgs extends Pick<
  TileGroup,
  "alignment" | "disabled" | "layout" | "scale" | "selectionAppearance" | "selectionMode"
> {
  dir: string;
  tileLayout: Tile["layout"];
}

export default {
  title: "Components/Tiles/Tile Group",
  args: {
    dir: dir.defaultValue,
    alignment: alignment.defaultValue,
    disabled: false,
    layout: layout.defaultValue,
    tileLayout: "vertical",
    scale: scale.defaultValue,
    selectionAppearance: "icon",
    selectionMode: "none",
  },
  argTypes: {
    dir: {
      options: dir.values,
      control: { type: "select" },
    },
    layout: {
      options: layout.values.filter(
        (option) =>
          option !== "grid" &&
          option !== "inline" &&
          option !== "center" &&
          option !== "auto" &&
          option !== "fixed" &&
          option !== "none" &&
          option !== "horizontal-single",
      ),
      control: { type: "select" },
    },
    tileLayout: {
      name: "tile layout",
      options: ["vertical", "horizontal"],
      control: { type: "select" },
    },
    alignment: {
      options: alignment.values.filter((option) => option !== "center"),
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
    selectionMode: {
      options: tileSelectionMode.values,
      control: { type: "select" },
    },
    selectionAppearance: {
      options: tileSelectionAppearance.values,
      control: { type: "select" },
    },
  },
  parameters: {
    chromatic: { delay: 10000, modes: { wide: allModes.widthLarge } },
  },
};

interface TileHtmlOptions {
  contentBottom: boolean;
  contentTop: boolean;
  description: boolean;
  heading: boolean;
  icon: boolean;
  layout: Tile["layout"];
  link: boolean;
  selected: boolean;
}

function getTileGroupHtml(
  options: Partial<TileHtmlOptions> = {},
  layout: TileGroup["layout"],
  selectionMode: TileGroup["selectionMode"] = "none",
  scale: TileGroup["scale"],
  selectionAppearance?: TileGroup["selectionAppearance"],
): string {
  return html`
    <calcite-tile-group
      layout="${layout}"
      selection-mode="${selectionMode}"
      scale="${scale}"
      ${selectionAppearance ? `selection-appearance="${selectionAppearance}"` : ""}
    >
      ${Array(4)
        .fill(null)
        .map((_value, index) => {
          let selected = false;

          if (selectionMode === "single") {
            selected = index === (scale === "s" ? 0 : scale === "m" ? 1 : 2);
          } else if (selectionMode === "multiple") {
            selected =
              scale === "s"
                ? // select even tiles
                  index % 2 === 0
                : // select odd tiles
                  scale === "m"
                  ? index % 2 !== 0
                  : // select all except for the 3rd tile
                    index !== 2;
          }

          return getTileHtml({ ...options, selected });
        })
        .join("\n")}
    </calcite-tile-group>
  `;
}

function getTileHtml(options: Partial<TileHtmlOptions> = {}): string {
  const {
    contentBottom = false,
    contentTop = false,
    description = false,
    heading = false,
    icon = false,
    layout,
    link = false,
    selected = false,
  } = options;

  const imageWidth = 275;
  const imageHeight = 100;
  const content = [
    contentTop
      ? html`<img src="${placeholderImage({ width: imageWidth, height: imageHeight })}" slot="content-top" />`
      : "",
    contentBottom
      ? html`<img src="${placeholderImage({ width: imageWidth, height: imageHeight })}" slot="content-bottom" />`
      : "",
  ];

  return html`
    <calcite-tile
      ${heading ? 'heading="Tile heading"' : ""}
      ${description ? 'description="This is sort of a medium length description."' : ""}
      ${link ? 'href="/"' : ""}
      ${icon ? 'icon="layers"' : ""}
      ${layout ? `layout="${layout}"` : ""}
      ${selected ? "selected" : ""}
    >
      ${content.length > 0 ? content.join("\n") : ""}
    </calcite-tile>
  `;
}

export const simple = (args: TileGroupStoryArgs): string => html`
  <calcite-tile-group
    alignment="${args.alignment}"
    dir="${args.dir}"
    ${boolean("disabled", args.disabled)}
    layout="${args.layout}"
    scale="${args.scale}"
    selection-mode="${args.selectionMode}"
    selection-appearance="${args.selectionAppearance}"
  >
    ${getTileHtml({ heading: true, description: true, icon: true, layout: args.tileLayout })}
    ${getTileHtml({ heading: true, description: true, icon: true, layout: args.tileLayout })}
    ${getTileHtml({ heading: true, description: true, icon: true, layout: args.tileLayout })}
    ${getTileHtml({ heading: true, description: true, icon: true, layout: args.tileLayout })}
  </calcite-tile-group>
`;

function createVariantsHtmlStory(
  layout: TileGroup["layout"],
  tileLayout?: Tile["layout"],
  columnWidth?: string,
): () => string {
  return () => html`
    <style>
      .parent {
        display: flex;
        color: var(--calcite-color-text-3);
        font-family: var(--calcite-sans-family);
        font-size: var(--calcite-font-size-relative-md);
        font-weight: var(--calcite-font-weight-medium);
      }

      .child {
        display: inline-flex;
        flex-direction: column;
        flex: 0 1 50%;
        padding: 15px;
      }

      .right-aligned-text {
        text-align: right;
        flex: 0 0 21%;
      }

      .screenshot-test {
        gap: 1em;
        padding: 0 1em;
      }

      .spaced-column {
        display: flex;
        flex-direction: column;
        gap: 1em;
      }

      hr {
        margin: 25px 0;
        border-top: 1px solid var(--calcite-color-border-2);
      }
    </style>

    ${columnWidth
      ? html`<style>
          .child:not(.right-aligned-text) {
            box-sizing: border-box;
            flex: 0 0 ${columnWidth};
          }
        </style>`
      : ""}

    <div class="parent">
      <div class="child right-aligned-text"><h2>${layout}</h2></div>
    </div>

    <div class="parent">
      <div class="child"></div>
      <div class="child">small</div>
      <div class="child">medium</div>
      <div class="child">large</div>
    </div>

    <!-- single -->
    <div class="parent">
      <div class="child right-aligned-text">single</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single",
          "l",
        )}
      </div>
    </div>

    <!-- single selection-appearance="highlight" -->
    <div class="parent">
      <div class="child right-aligned-text">single selection-appearance="highlight"</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single",
          "s",
          "highlight",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single",
          "m",
          "highlight",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single",
          "l",
          "highlight",
        )}
      </div>
    </div>

    <!-- multiple -->
    <div class="parent">
      <div class="child right-aligned-text">multiple</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "l",
        )}
      </div>
    </div>

    <!-- multiple selection-appearance="highlight" -->
    <div class="parent">
      <div class="child right-aligned-text">multiple selection-appearance="highlight"</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "s",
          "highlight",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "m",
          "highlight",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "l",
          "highlight",
        )}
      </div>
    </div>

    <!-- single-persist -->
    <div class="parent">
      <div class="child right-aligned-text">single-persist</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single-persist",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single-persist",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "single-persist",
          "l",
        )}
      </div>
    </div>

    <!-- none -->
    <div class="parent">
      <div class="child right-aligned-text">none</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- links -->
    <div class="parent">
      <div class="child right-aligned-text">links</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- disabled -->
    <div class="parent">
      <div class="child right-aligned-text">disabled</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- heading -->
    <div class="parent">
      <div class="child right-aligned-text">heading</div>
      <div class="child">${getTileGroupHtml({ heading: true, layout: tileLayout }, layout, "none", "s")}</div>
      <div class="child">${getTileGroupHtml({ heading: true, layout: tileLayout }, layout, "none", "m")}</div>
      <div class="child">${getTileGroupHtml({ heading: true, layout: tileLayout }, layout, "none", "l")}</div>
    </div>

    <!-- heading links -->
    <div class="parent">
      <div class="child right-aligned-text">heading links</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- description -->
    <div class="parent">
      <div class="child right-aligned-text">description</div>
      <div class="child">${getTileGroupHtml({ description: true, layout: tileLayout }, layout, "none", "s")}</div>
      <div class="child">${getTileGroupHtml({ description: true, layout: tileLayout }, layout, "none", "m")}</div>
      <div class="child">${getTileGroupHtml({ description: true, layout: tileLayout }, layout, "none", "l")}</div>
    </div>

    <!-- description links -->
    <div class="parent">
      <div class="child right-aligned-text">description links</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            description: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            description: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            description: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- heading and description -->
    <div class="parent">
      <div class="child right-aligned-text">heading and description</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- heading and description links -->
    <div class="parent">
      <div class="child right-aligned-text">heading and description links</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            description: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <div class="parent">
      <div class="child right-aligned-text">icon and heading + none selection mode</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <div class="parent">
      <div class="child right-aligned-text">icon and heading + multiple selection mode</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            layout: tileLayout,
          },
          layout,
          "multiple",
          "l",
        )}
      </div>
    </div>

    <!-- icon and heading links -->
    <div class="parent">
      <div class="child right-aligned-text">icon and heading links</div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "s",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "m",
        )}
      </div>
      <div class="child">
        ${getTileGroupHtml(
          {
            heading: true,
            icon: true,
            link: true,
            layout: tileLayout,
          },
          layout,
          "none",
          "l",
        )}
      </div>
    </div>

    <!-- content-top slotted images -->
    <div class="parent">
      <div class="child right-aligned-text">content-top slotted images</div>
      <div class="child">${getTileGroupHtml({ contentTop: true, layout: tileLayout }, layout, "none", "s")}</div>
      <div class="child">${getTileGroupHtml({ contentTop: true, layout: tileLayout }, layout, "none", "m")}</div>
      <div class="child">${getTileGroupHtml({ contentTop: true, layout: tileLayout }, layout, "none", "l")}</div>
    </div>

    <!-- content-bottom slotted images -->
    <div class="parent">
      <div class="child right-aligned-text">content-bottom slotted images</div>
      <div class="child">${getTileGroupHtml({ contentBottom: true, layout: tileLayout }, layout, "none", "s")}</div>
      <div class="child">${getTileGroupHtml({ contentBottom: true, layout: tileLayout }, layout, "none", "m")}</div>
      <div class="child">${getTileGroupHtml({ contentBottom: true, layout: tileLayout }, layout, "none", "l")}</div>
    </div>

    <!-- slotted images in both slots -->
    <div class="parent">
      <div class="child right-aligned-text">slotted images in both slots</div>
      <div class="child">
        ${getTileGroupHtml({ contentBottom: true, contentTop: true, layout: tileLayout }, layout, "none", "s")}
      </div>
      <div class="child">
        ${getTileGroupHtml({ contentBottom: true, contentTop: true, layout: tileLayout }, layout, "none", "m")}
      </div>
      <div class="child">
        ${getTileGroupHtml({ contentBottom: true, contentTop: true, layout: tileLayout }, layout, "none", "l")}
      </div>
    </div>
  `;
}

export const allVariantsHorizontal = createVariantsHtmlStory("horizontal");
export const allVariantsHorizontalTileHorizontal = createVariantsHtmlStory("horizontal", "horizontal", "800px");
export const allVariantsVertical = createVariantsHtmlStory("vertical");
export const allVariantsVerticalTileHorizontal = createVariantsHtmlStory("vertical", "horizontal");
