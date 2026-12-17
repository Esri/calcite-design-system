import { iconNames } from "../../../.storybook/helpers";
import { boolean, createBreakpointStories, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../../support/formatting";
import { placeholderImage } from "../../../.storybook/placeholder-image";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { Tile } from "./tile";
import "../chip/chip"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../icon/icon"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./tile"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../tile-group/tile-group"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { alignment, layout, scale } = ATTRIBUTES;

interface TileStoryArgs extends Pick<
  Tile,
  "alignment" | "description" | "disabled" | "heading" | "href" | "icon" | "layout" | "scale" | "selected"
> {
  hidden: boolean;
}

export default {
  title: "Components/Tiles/Tile",
  args: {
    alignment: alignment.defaultValue,
    description:
      "Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall.",
    disabled: false,
    heading: "Tile heading lorem ipsum",
    hidden: false,
    href: "#",
    icon: "layer",
    layout: "vertical",
    scale: scale.defaultValue,
    selected: false,
  },
  argTypes: {
    alignment: {
      options: alignment.values.filter((option) => option !== "end"),
      control: { type: "select" },
    },
    icon: {
      options: iconNames,
      control: { type: "select" },
    },
    layout: {
      options: layout.values.filter((option) => option === "horizontal" || option === "vertical"),
      control: { type: "radio" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
};

export const simple = (args: TileStoryArgs): string => html`
  <calcite-tile
    alignment="${args.alignment}"
    description="${args.description}"
    ${boolean("disabled", args.disabled)}
    heading="${args.heading}"
    ${boolean("hidden", args.hidden)}
    href="${args.href}"
    ${optionalAttribute("icon", args.icon)}
    layout="${args.layout}"
    scale="${args.scale}"
    ${boolean("selected", args.selected)}
  >
  </calcite-tile>
`;

export const headingLevelAllScales = (): string => html`
  <style>
    .container {
      display: flex;
      gap: 25px;
    }

    .scale-container {
      display: flex;
      flex-direction: column;
    }
  </style>
  <div class="container">
    <div class="scale-container">
      <h2>Small</h2>
      <calcite-tile-group scale="s" layout="vertical">
        <calcite-tile heading="No Heading Level" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 1" heading-level="1" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 2" heading-level="2" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 3" heading-level="3" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 4" heading-level="4" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 5" heading-level="5" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 6" heading-level="6" description="Description for item"></calcite-tile>
      </calcite-tile-group>
    </div>

    <div class="scale-container">
      <h2>Medium</h2>
      <calcite-tile-group scale="m" layout="vertical">
        <calcite-tile heading="No Heading Level" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 1" heading-level="1" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 2" heading-level="2" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 3" heading-level="3" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 4" heading-level="4" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 5" heading-level="5" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 6" heading-level="6" description="Description for item"></calcite-tile>
      </calcite-tile-group>
    </div>

    <div class="scale-container">
      <h2>Large</h2>
      <calcite-tile-group scale="l" layout="vertical">
        <calcite-tile heading="No Heading Level" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 1" heading-level="1" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 2" heading-level="2" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 3" heading-level="3" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 4" heading-level="4" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 5" heading-level="5" description="Description for item"></calcite-tile>
        <calcite-tile heading="Heading Level = 6" heading-level="6" description="Description for item"></calcite-tile>
      </calcite-tile-group>
    </div>
  </div>
`;

export const allVariants = (): string => html`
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

    hr {
      margin: 25px 0;
      border-top: 1px solid var(--calcite-color-border-2);
    }
    calcite-chip.new {
      --calcite-chip-background-color: #d8efda;
      --calcite-chip-text-color: #13631f;
    }
  </style>
  <div class="parent">
    <div class="child right-aligned-text">scale</div>
    <div class="child">small</div>
    <div class="child">medium</div>
    <div class="child">large</div>
  </div>

  <!-- heading only -->
  <div class="parent">
    <div class="child right-aligned-text">heading only</div>

    <div class="child">
      <calcite-tile heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- heading only with link -->
  <div class="parent">
    <div class="child right-aligned-text">heading only with link</div>

    <div class="child">
      <calcite-tile href="/" heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile href="/" heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile href="/" heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- basic -->
  <div class="parent">
    <div class="child right-aligned-text">basic</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
      </calcite-tile>
    </div>
  </div>

  <!-- basic layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">basic layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
      </calcite-tile>
    </div>
  </div>

  <!-- link -->
  <div class="parent">
    <div class="child right-aligned-text">link</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="s"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="m"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="l"
      >
      </calcite-tile>
    </div>
  </div>

  <!-- link layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">link layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
      </calcite-tile>
    </div>
  </div>

  <!-- icon and heading -->
  <div class="parent">
    <div class="child right-aligned-text">icon and heading</div>

    <div class="child">
      <calcite-tile icon="layers" heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile icon="layers" heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile icon="layers" heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- icon and heading layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">icon and heading layout horizontal</div>

    <div class="child">
      <calcite-tile icon="layers" layout="horizontal" heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile icon="layers" layout="horizontal" heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile icon="layers" layout="horizontal" heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- icon and heading with link -->
  <div class="parent">
    <div class="child right-aligned-text">icon and heading with link</div>

    <div class="child">
      <calcite-tile href="/" icon="layers" heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile href="/" icon="layers" heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile href="/" icon="layers" heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- icon and heading with link layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">icon and heading with link layout horizontal</div>

    <div class="child">
      <calcite-tile
        href="/"
        icon="layers"
        layout="horizontal"
        heading="Tile title lorem ipsum"
        scale="s"
      ></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        href="/"
        icon="layers"
        layout="horizontal"
        heading="Tile title lorem ipsum"
        scale="m"
      ></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        href="/"
        icon="layers"
        layout="horizontal"
        heading="Tile title lorem ipsum"
        scale="l"
      ></calcite-tile>
    </div>
  </div>

  <!-- content-top slot -->
  <div class="parent">
    <div class="child right-aligned-text">content-top slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-top">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-start slot -->
  <div class="parent">
    <div class="child right-aligned-text">content-start slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-start">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-start slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">content-start slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-start">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-bottom slot -->
  <div class="parent">
    <div class="child right-aligned-text">content-bottom slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-bottom slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">content-bottom slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-end slot -->
  <div class="parent">
    <div class="child right-aligned-text">content-end slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-end">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-end slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">content-end slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-end">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-top slot -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-top slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-top">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-top slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-top slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-top">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-start slot -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-start slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-start">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-start slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-start slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-start">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-start" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-bottom slot -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-bottom slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-bottom slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-bottom slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-end slot -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-end slot</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-end">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link with content-end slot layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">link with content-end slot layout horizontal</div>

    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-end">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        layout="horizontal"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-end" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- only content-top slot -->
  <div class="parent">
    <div class="child right-aligned-text">only content-top slot</div>

    <div class="child">
      <calcite-tile scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-start slot -->
  <div class="parent">
    <div class="child right-aligned-text">only content-start slot</div>

    <div class="child">
      <calcite-tile scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-bottom slot -->
  <div class="parent">
    <div class="child right-aligned-text">only content-bottom slot</div>

    <div class="child">
      <calcite-tile scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-end slot -->
  <div class="parent">
    <div class="child right-aligned-text">only content-end slot</div>

    <div class="child">
      <calcite-tile scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-top and content-bottom slots -->
  <div class="parent">
    <div class="child right-aligned-text">only content-top and content-bottom slots</div>

    <div class="child">
      <calcite-tile scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-top and content-bottom slots layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">only content-top and content-bottom slots layout horizontal</div>

    <div class="child">
      <calcite-tile layout="horizontal" scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile layout="horizontal" scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile layout="horizontal" scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-top" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-bottom" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-start and content-end slots -->
  <div class="parent">
    <div class="child right-aligned-text">only content-start and content-end slots</div>

    <div class="child">
      <calcite-tile scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
  </div>

  <!-- only content-start and content-end slots layout horizontal -->
  <div class="parent">
    <div class="child right-aligned-text">only content-start and content-end slots layout horizontal</div>

    <div class="child">
      <calcite-tile layout="horizontal" scale="s">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile layout="horizontal" scale="m">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile layout="horizontal" scale="l">
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-start" />
        <img src="${placeholderImage({ width: 500, height: 500 })}" slot="content-end" />
      </calcite-tile>
    </div>
  </div>

  <hr />

  <!-- heading only centered -->
  <div class="parent">
    <div class="child right-aligned-text">heading only centered</div>

    <div class="child">
      <calcite-tile alignment="center" heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile alignment="center" heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile alignment="center" heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- heading only with link centered -->
  <div class="parent">
    <div class="child right-aligned-text">heading only with link centered</div>

    <div class="child">
      <calcite-tile alignment="center" href="/" heading="Tile title lorem ipsum" scale="s"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile alignment="center" href="/" heading="Tile title lorem ipsum" scale="m"></calcite-tile>
    </div>
    <div class="child">
      <calcite-tile alignment="center" href="/" heading="Tile title lorem ipsum" scale="l"></calcite-tile>
    </div>
  </div>

  <!-- basic centered -->
  <div class="parent">
    <div class="child right-aligned-text">basic centered</div>

    <div class="child">
      <calcite-tile
        alignment="center"
        mode="dark"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
      </calcite-tile>
    </div>
  </div>

  <!-- content-top slot centered -->
  <div class="parent">
    <div class="child right-aligned-text">content-top slot centered</div>

    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-top">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-top" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- content-bottom slot centered-->
  <div class="parent">
    <div class="child right-aligned-text">content-bottom slot centered</div>

    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="s"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="s">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="m"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom">New</calcite-chip>
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="l"
      >
        <calcite-chip class="new" kind="brand" slot="content-bottom" scale="l">New</calcite-chip>
      </calcite-tile>
    </div>
  </div>

  <!-- link centered -->
  <div class="parent">
    <div class="child right-aligned-text">link centered</div>

    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="s"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="m"
      >
      </calcite-tile>
    </div>
    <div class="child">
      <calcite-tile
        alignment="center"
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        href="/"
        icon="layers"
        scale="l"
      >
      </calcite-tile>
    </div>
  </div>
`;

export const darkModeRTL = (): string => html`
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <calcite-tile
      description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
      heading="Tile heading lorem ipsum"
      href="#"
      icon="layer"
      class="calcite-mode-dark"
      dir="rtl"
    >
    </calcite-tile>
    <calcite-tile
      description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
      heading="Tile heading lorem ipsum"
      href="#"
      icon="layer"
      class="calcite-mode-dark"
      layout="horizontal"
      dir="rtl"
    >
    </calcite-tile>
  </div>
`;
darkModeRTL.parameters = { themes: modesDarkDefault };

export const contentTopHref = (): string => html`
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <calcite-tile
      description="polygon layer"
      heading="Percent of population that carpool to work"
      icon="layers"
      href="#"
    >
      <calcite-icon slot="content-top" icon="polygon"></calcite-icon>
      <calcite-icon slot="content-bottom" icon="launch"></calcite-icon>
    </calcite-tile>
    <calcite-tile
      description="polygon layer"
      heading="Percent of population that carpool to work"
      icon="layers"
      layout="horizontal"
      href="#"
    >
      <calcite-icon slot="content-top" icon="polygon"></calcite-icon>
      <calcite-icon slot="content-bottom" icon="launch"></calcite-icon>
    </calcite-tile>
  </div>
`;

export const contentTopFullWidth = (): string => html`
  <style>
    .slotted {
      display: inline-flex;
      justify-content: space-between;
    }
    .full-width {
      inline-size: 100%;
    }
  </style>
  <calcite-tile
    icon="rangefinder"
    heading="Field operator"
    description="This role allows users in the field to create new Reports, and view and edit existing Reports and Attachments"
  >
    <div slot="content-top" class="slotted full-width">
      <div>left side</div>
      <div>right side</div>
    </div>
    <div slot="content-bottom" class="slotted">
      <div>left side</div>
      <div>right side</div>
    </div>
  </calcite-tile>
`;

export const contentBottomFullWidth = (): string => html`
  <style>
    .slotted {
      display: inline-flex;
      justify-content: space-between;
    }
    .full-width {
      inline-size: 100%;
    }
  </style>
  <calcite-tile
    icon="rangefinder"
    heading="Field operator"
    description="This role allows users in the field to create new Reports, and view and edit existing Reports and Attachments"
  >
    <div slot="content-top" class="slotted">
      <div>left side</div>
      <div>right side</div>
    </div>
    <div slot="content-bottom" class="slotted full-width">
      <div>left side</div>
      <div>right side</div>
    </div>
  </calcite-tile>
`;

export const contentStartFullHeight = (): string => html`
  <style>
    .slotted {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      word-break: normal;
    }
    .full-height {
      align-self: stretch;
    }
  </style>
  <calcite-tile
    icon="rangefinder"
    heading="Field operator"
    description="This role allows users in the field to create new Reports, and view and edit existing Reports and Attachments, as well as other things to make sure this Tile's text breaks to multiple lines."
    layout="horizontal"
  >
    <div slot="content-start" class="slotted full-height">
      <div>start</div>
      <div>end</div>
    </div>
    <div slot="content-end" class="slotted">
      <div>start</div>
      <div>end</div>
    </div>
  </calcite-tile>
`;

export const contentEndFullHeight = (): string => html`
  <style>
    .slotted {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      word-break: normal;
    }
    .full-height {
      align-self: stretch;
    }
  </style>
  <calcite-tile
    icon="rangefinder"
    heading="Field operator"
    description="This role allows users in the field to create new Reports, and view and edit existing Reports and Attachments, as well as other things to make sure this Tile's text breaks to multiple lines."
    layout="horizontal"
  >
    <div slot="content-start" class="slotted">
      <div>start</div>
      <div>end</div>
    </div>
    <div slot="content-end" class="slotted full-height">
      <div>start</div>
      <div>end</div>
    </div>
  </calcite-tile>
`;

export const contentTopBottomRTL = (): string => html`
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <calcite-tile description="polygon layer" heading="Percent of population that carpool to work" dir="rtl">
      <calcite-icon scale="s" slot="content-top" icon="polygon"></calcite-icon>
      <calcite-icon scale="s" slot="content-bottom" icon="launch"></calcite-icon>
    </calcite-tile>
    <calcite-tile
      description="polygon layer"
      heading="Percent of population that carpool to work"
      layout="horizontal"
      dir="rtl"
    >
      <calcite-icon scale="s" slot="content-top" icon="polygon"></calcite-icon>
      <calcite-icon scale="s" slot="content-bottom" icon="launch"></calcite-icon>
    </calcite-tile>
  </div>
`;

export const contentStartEndRTL = (): string => html`
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <calcite-tile description="polygon layer" heading="Percent of population that carpool to work" dir="rtl">
      <calcite-icon scale="s" slot="content-start" icon="polygon"></calcite-icon>
      <calcite-icon scale="s" slot="content-end" icon="launch"></calcite-icon>
    </calcite-tile>
    <calcite-tile
      description="polygon layer"
      heading="Percent of population that carpool to work"
      layout="horizontal"
      dir="rtl"
    >
      <calcite-icon scale="s" slot="content-start" icon="polygon"></calcite-icon>
      <calcite-icon scale="s" slot="content-end" icon="launch"></calcite-icon>
    </calcite-tile>
  </div>
`;

export const overflowingContent = (): string => html`
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <calcite-tile
      icon="2d-explore"
      heading="Example long tile heading........................................................................................................................"
      description="Example tile description content........................................................................................................................................"
      style="width:200px"
    ></calcite-tile>
    <calcite-tile
      icon="2d-explore"
      heading="Example long tile heading........................................................................................................................"
      description="Example tile description content........................................................................................................................................"
      layout="horizontal"
      style="width:200px"
    ></calcite-tile>
  </div>
`;

export const disabled = (): string => html`
  <div style="display: flex; flex-direction: column; gap: 1rem;">
    <calcite-tile
      description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
      disabled
      heading="Tile heading lorem ipsum"
      icon="layer"
    >
    </calcite-tile>
    <calcite-tile
      description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
      disabled
      heading="Tile heading lorem ipsum"
      icon="layer"
      layout="horizontal"
    >
    </calcite-tile>
  </div>
`;

export const widthSetToBreakpoints = (): string => html`
  <div style="display: flex; flex-direction: column;">
    <h1 style="margin: 0;">Vertical</h1>
    ${createBreakpointStories(
      html`<calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        scale="{scale}"
      ></calcite-tile>`,
    )}
    <h1 style="margin: 20px 0 0;">Horizontal</h1>
    ${createBreakpointStories(
      html`<calcite-tile
        description="Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking to further the overall."
        heading="Tile title lorem ipsum"
        icon="layers"
        layout="horizontal"
        scale="{scale}"
      ></calcite-tile>`,
    )}
  </div>
`;
