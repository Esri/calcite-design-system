/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { b as _, m as B } from "./utils2.js";
import { h as e } from "./formatting.js";
import { d as o } from "./useFloatingUi.js";
import { A as G } from "./resources34.js";
import { a as I } from "./modes.js";
import "./button.js";
import "./dropdown.js";
import "./dropdown-group.js";
import "./dropdown-item.js";
var A = Object.freeze, V = Object.defineProperty, W = (t, E) => A(V(t, "raw", { value: A(t.slice()) })), L;
const {
  clickType: $,
  menuPlacement: C,
  overlayPositioning: P,
  scale: l,
  selectionMode: R
} = G, K = {
  title: "Components/Buttons/Dropdown",
  args: {
    placement: C.defaultValue,
    open: !0,
    overlayPositioning: P.defaultValue,
    scale: l.defaultValue,
    width: l.defaultValue,
    type: $.defaultValue,
    closeOnSelectDisabled: !1,
    disabled: !1,
    selectionMode: R.values[0]
  },
  argTypes: {
    placement: {
      options: C.values,
      control: {
        type: "select"
      }
    },
    scale: {
      options: l.values,
      control: {
        type: "select"
      }
    },
    width: {
      options: l.values,
      control: {
        type: "select"
      }
    },
    overlayPositioning: {
      options: P.values,
      control: {
        type: "select"
      }
    },
    type: {
      options: $.values,
      control: {
        type: "select"
      }
    },
    selectionMode: {
      options: R.values.filter((t) => t !== "children" && t !== "single-persist" && t !== "multichildren" && t !== "ancestors"),
      control: {
        type: "select"
      }
    }
  },
  parameters: {
    chromatic: {
      delay: 500
    }
  }
}, a = (t) => e`
  <calcite-dropdown
    ${_("open", t.open)}
    overlay-positioning="${t.overlayPositioning}"
    placement="${t.placement}"
    scale="${t.scale}"
    width="${t.width}"
    type="${t.type}"
    ${_("close-on-select-disabled", t.closeOnSelectDisabled)}
    ${_("disabled", t.disabled)}
  >
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="${t.selectionMode}" group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, c = () => e`
  <calcite-dropdown open>
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`;
c.parameters = {
  chromatic: {
    modes: {
      small: I.widthSmall
    }
  }
};
const p = () => e`
  <calcite-dropdown open placement="${o}" scale="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, w = () => e`
  <div style="width: 500px;">
    <calcite-dropdown style="width:100%" open placement="${o}" scale="m" width="m" type="click">
      <calcite-button width="full" slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group selection-mode="single" group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
`, m = () => e`
  <calcite-dropdown open placement="${o}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Icon Start">
      <calcite-dropdown-item icon-start="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="table">Table</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group selection-mode="single" group-title="Icon End">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group selection-mode="single" group-title="Icon Both">
      <calcite-dropdown-item icon-start="list" icon-end="data-check">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" icon-end="data-check" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="table" icon-end="data-check">Table</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, s = () => e`
  <calcite-dropdown open placement="${o}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="Select one">
      <calcite-dropdown-item>Apple</calcite-dropdown-item>
      <calcite-dropdown-item selected>Orange</calcite-dropdown-item>
      <calcite-dropdown-item>Grape</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select multi" selection-mode="multiple">
      <calcite-dropdown-item>Asparagus</calcite-dropdown-item>
      <calcite-dropdown-item selected>Potato</calcite-dropdown-item>
      <calcite-dropdown-item selected>Yam</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select none (useful for actions)" selection-mode="none">
      <calcite-dropdown-item>Plant beans</calcite-dropdown-item>
      <calcite-dropdown-item>Add peas</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, u = () => e`
  <calcite-dropdown open placement="${o}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="none" group-title="Select one">
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Throw Apples</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Visit Oranges</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Eat Grapes</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-start="camera-flash-on"
        >Plant beans</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-end="camera-flash-on"
        >Add peas</calcite-dropdown-item
      >
    </calcite-dropdown-group>
  </calcite-dropdown>
`, i = () => e`
  <calcite-dropdown
    dir="rtl"
    open
    class="calcite-mode-dark"
    placement="${o}"
    scale="m"
    width="m"
    type="click"
  >
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="Select one">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >A link</calcite-dropdown-item
      >
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select multi" selection-mode="multiple">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >A link</calcite-dropdown-item
      >
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select none (useful for actions)" selection-mode="none">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >A link</calcite-dropdown-item
      >
    </calcite-dropdown-group>
  </calcite-dropdown>
`;
i.parameters = {
  themes: B
};
const d = () => e`
  <calcite-dropdown open class="calcite-mode-dark" placement="${o}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="none" group-title="Select one">
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Throw Apples</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Visit Oranges</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Eat Grapes</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-start="camera-flash-on"
        >Plant beans</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-end="camera-flash-on"
        >Add peas</calcite-dropdown-item
      >
    </calcite-dropdown-group>
  </calcite-dropdown>
`;
d.parameters = {
  themes: B
};
const n = () => e`
  <!-- we use large scale to test max viewport height-->
  <calcite-dropdown open placement="${o}" max-items="7" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item>2</calcite-dropdown-item>
      <calcite-dropdown-item>3</calcite-dropdown-item>
      <calcite-dropdown-item>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Third group">
      <calcite-dropdown-item>11</calcite-dropdown-item>
      <calcite-dropdown-item>12</calcite-dropdown-item>
      <calcite-dropdown-item>13</calcite-dropdown-item>
      <calcite-dropdown-item>14</calcite-dropdown-item>
      <calcite-dropdown-item>15</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`;
n.parameters = {
  chromatic: {
    delay: 1500
  }
};
const g = () => e`
  <!-- we use large scale to test max viewport height-->
  <calcite-dropdown open>
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item>2</calcite-dropdown-item>
      <calcite-dropdown-item>3</calcite-dropdown-item>
      <calcite-dropdown-item>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Third group">
      <calcite-dropdown-item>11</calcite-dropdown-item>
      <calcite-dropdown-item>12</calcite-dropdown-item>
      <calcite-dropdown-item>13</calcite-dropdown-item>
      <calcite-dropdown-item>14</calcite-dropdown-item>
      <calcite-dropdown-item>15</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, b = () => e` <calcite-dropdown max-items="3" open>
    <calcite-button slot="trigger">Activate Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Selection Mode: Single">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>`, h = () => e`
  <calcite-dropdown disabled>
    <calcite-button slot="trigger">Disabled dropdown</calcite-button>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item>2</calcite-dropdown-item>
      <calcite-dropdown-item>3</calcite-dropdown-item>
      <calcite-dropdown-item>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>

  <calcite-dropdown open>
    <calcite-button slot="trigger">Disabled dropdown items</calcite-button>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item disabled>2</calcite-dropdown-item>
      <calcite-dropdown-item disabled>3</calcite-dropdown-item>
      <calcite-dropdown-item disabled>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, r = () => e`
  <div style="margin:10px;">
    <calcite-dropdown width="m" placement="top" open>
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group>
        <calcite-dropdown-item>1</calcite-dropdown-item>
        <calcite-dropdown-item>2</calcite-dropdown-item>
        <calcite-dropdown-item>3</calcite-dropdown-item>
        <calcite-dropdown-item>4</calcite-dropdown-item>
        <calcite-dropdown-item>5</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
`;
r.parameters = {
  layout: "fullscreen"
};
const f = () => e`
  <div style="text-align:center">
    <calcite-dropdown open placement="${o}" scale="m" width="m" type="click">
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group selection-mode="single" group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
`, y = () => e`
  <div dir="rtl" style="text-align:center">
    <calcite-dropdown open placement="${o}" scale="m" width="m" type="click">
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group selection-mode="single" group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
`, v = () => e(L || (L = W([`
  <style>
    .my-dropdown {
      margin-top: 50px;
    }
  </style>
  <style>
    .my-dropdown {
      margin-top: 50px;
    }
  </style>
  <div style="height: 100px; overflow:scroll;">
    <calcite-dropdown class="my-dropdown" open>
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
      <calcite-dropdown-group group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
  <script>
    document.querySelector(".my-dropdown").flipPlacements = ["right"];
  <\/script>
`]))), S = () => e`
  <calcite-dropdown scale="l" width="m" open>
    <calcite-dropdown-group group-title="View">
      <calcite-dropdown-item scale="l">Table</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" scale="l">Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" icon-end="grid" scale="l">Grid</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, k = () => e`<div style="width:300px;">
<calcite-dropdown scale="m">
  <calcite-button slot="trigger" alignment="icon-end-space-between" appearance="transparent" icon-end="chevronDown"
    scale="m" type="button" width="full">BirdObservationCommentBirdObservationComment</calcite-button>
  <calcite-dropdown-group role="group" selection-mode="single">
    <calcite-dropdown-item>BirdObservationComment</calcite-dropdown-item>
    <calcite-dropdown-item>BirdObservationComment-BirdObservationComment</calcite-dropdown-item>
    <calcite-dropdown-item>BirdObservationCommentBirdObservationComment</calcite-dropdown-item>
  </calcite-dropdown-group>
  <calcite-dropdown-item>BirdObservationComment BirdObservationComment</calcite-dropdown-item>
  <calcite-dropdown-item>Bird_Observation_Comment_Bird_Observation_Comment</calcite-dropdown-item>
  </calcite-dropdown-group>
</calcite-dropdown>
</div>`, T = () => e`<div style="width: 300px; border: solid">
    <calcite-dropdown style="width: 100%;">
      <calcite-button width="full" slot="trigger"
        >This is some really long text that will eventually overrun the container</calcite-button
      >
      <calcite-dropdown-group group-title="Natural places">
        <calcite-dropdown-item>Mountain</calcite-dropdown-item>
        <calcite-dropdown-item>River</calcite-dropdown-item>
        <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
        <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
        <calcite-dropdown-item>Tundra</calcite-dropdown-item>
        <calcite-dropdown-item>Desert</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>`, x = () => e`
  <style>
    .container {
      display: inline-flex;
      flex-direction: column;
      width: 10rem;
      padding: 25px;
      flex-basis: 200px;
    }
  </style>
  <div class="container">
    <calcite-dropdown scale="s" width="s" open>
      <calcite-button icon-end="hamburger" appearance="outline" slot="trigger">Scale S</calcite-button>
      <calcite-dropdown-group group-title="View">
        <calcite-dropdown-item icon-end="list-bullet" selected>List</calcite-dropdown-item>
        <calcite-dropdown-item icon-end="grid">Grid</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>

  <div class="container">
    <calcite-dropdown scale="m" width="s" open>
      <calcite-button icon-end="hamburger" appearance="outline" slot="trigger">Scale M</calcite-button>
      <calcite-dropdown-group group-title="View">
        <calcite-dropdown-item icon-end="list-bullet" selected>List</calcite-dropdown-item>
        <calcite-dropdown-item icon-end="grid">Grid</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>

  <div class="container">
    <calcite-dropdown scale="l" width="s" open>
      <calcite-button icon-end="hamburger" appearance="outline" slot="trigger">Scale L</calcite-button>
      <calcite-dropdown-group group-title="View">
        <calcite-dropdown-item icon-end="list-bullet" selected>List</calcite-dropdown-item>
        <calcite-dropdown-item icon-end="grid">Grid</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
`, D = () => e`
  <calcite-dropdown offset-skidding="10" offset-distance="10" open placement="leading">
    <calcite-button icon-start="rectangle-plus" slot="trigger"></calcite-button>
    <calcite-dropdown-group group-title="Add to new...">
      <calcite-dropdown-item icon-start="nodes-link" selected>Link Chart</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="map">Map</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Add to existing...">
      <calcite-dropdown-item icon-start="nodes-link" selected>My Link Chart 1</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="nodes-link" selected>My Link Chart 2</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="map">My Map 1</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="map">My Map 2</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, O = () => e`
  <calcite-button id="my-dropdown">My Dropdown</calcite-button>
  <calcite-dropdown reference-element="my-dropdown" open>
    <calcite-dropdown-group group-title="Natural places">
      <calcite-dropdown-item>Mountain</calcite-dropdown-item>
      <calcite-dropdown-item>River</calcite-dropdown-item>
      <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
      <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
      <calcite-dropdown-item>Tundra</calcite-dropdown-item>
      <calcite-dropdown-item>Desert</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`, M = () => e`
  <calcite-dropdown open width="m">
    <calcite-button slot="trigger">Slotted Text</calcite-button>
    <calcite-dropdown-group group-title="Links">
      <calcite-dropdown-item href="#placeholder">
        <calcite-text>Long hyper link text that will wrap onto multiple lines if needed</calcite-text>
      </calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Options">
      <calcite-dropdown-item>
        <calcite-text>Option 1 with a very long text that will wrap onto multiple lines if needed</calcite-text>
      </calcite-dropdown-item>
      <calcite-dropdown-item>
        <calcite-text truncate-position="end">Option 2 with a very long text that might need truncation</calcite-text>
      </calcite-dropdown-item>
      <calcite-dropdown-item>
        <calcite-text truncate-position="middle"
          >Option 3 with a very long text that might need truncation in the middle</calcite-text
        >
      </calcite-dropdown-item>
      <calcite-dropdown-item>
        <calcite-text max-lines="2"
          >Option 4 with a very long text that might need truncation at the end of the second line</calcite-text
        >
      </calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
`;
a.parameters = {
  ...a.parameters,
  docs: {
    ...a.parameters?.docs,
    source: {
      originalSource: `(args: DropdownStoryArgs): string => html\`
  <calcite-dropdown
    \${boolean("open", args.open)}
    overlay-positioning="\${args.overlayPositioning}"
    placement="\${args.placement}"
    scale="\${args.scale}"
    width="\${args.width}"
    type="\${args.type}"
    \${boolean("close-on-select-disabled", args.closeOnSelectDisabled)}
    \${boolean("disabled", args.disabled)}
  >
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="\${args.selectionMode}" group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...a.parameters?.docs?.source
    }
  }
};
c.parameters = {
  ...c.parameters,
  docs: {
    ...c.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open>
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...c.parameters?.docs?.source
    }
  }
};
p.parameters = {
  ...p.parameters,
  docs: {
    ...p.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open placement="\${defaultMenuPlacement}" scale="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...p.parameters?.docs?.source
    }
  }
};
w.parameters = {
  ...w.parameters,
  docs: {
    ...w.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div style="width: 500px;">
    <calcite-dropdown style="width:100%" open placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
      <calcite-button width="full" slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group selection-mode="single" group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
\``,
      ...w.parameters?.docs?.source
    }
  }
};
m.parameters = {
  ...m.parameters,
  docs: {
    ...m.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Icon Start">
      <calcite-dropdown-item icon-start="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="table">Table</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group selection-mode="single" group-title="Icon End">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group selection-mode="single" group-title="Icon Both">
      <calcite-dropdown-item icon-start="list" icon-end="data-check">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" icon-end="data-check" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="table" icon-end="data-check">Table</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...m.parameters?.docs?.source
    }
  }
};
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="Select one">
      <calcite-dropdown-item>Apple</calcite-dropdown-item>
      <calcite-dropdown-item selected>Orange</calcite-dropdown-item>
      <calcite-dropdown-item>Grape</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select multi" selection-mode="multiple">
      <calcite-dropdown-item>Asparagus</calcite-dropdown-item>
      <calcite-dropdown-item selected>Potato</calcite-dropdown-item>
      <calcite-dropdown-item selected>Yam</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select none (useful for actions)" selection-mode="none">
      <calcite-dropdown-item>Plant beans</calcite-dropdown-item>
      <calcite-dropdown-item>Add peas</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...s.parameters?.docs?.source
    }
  }
};
u.parameters = {
  ...u.parameters,
  docs: {
    ...u.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="none" group-title="Select one">
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Throw Apples</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Visit Oranges</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Eat Grapes</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-start="camera-flash-on"
        >Plant beans</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-end="camera-flash-on"
        >Add peas</calcite-dropdown-item
      >
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...u.parameters?.docs?.source
    }
  }
};
i.parameters = {
  ...i.parameters,
  docs: {
    ...i.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown
    dir="rtl"
    open
    class="calcite-mode-dark"
    placement="\${defaultMenuPlacement}"
    scale="m"
    width="m"
    type="click"
  >
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="Select one">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >A link</calcite-dropdown-item
      >
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select multi" selection-mode="multiple">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >A link</calcite-dropdown-item
      >
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Select none (useful for actions)" selection-mode="none">
      <calcite-dropdown-item icon-end="list">List</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="grid" selected>Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-end="table">Table</calcite-dropdown-item>
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >A link</calcite-dropdown-item
      >
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...i.parameters?.docs?.source
    }
  }
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open class="calcite-mode-dark" placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="none" group-title="Select one">
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Throw Apples</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Visit Oranges</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title"
        >Eat Grapes</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-start="camera-flash-on"
        >Plant beans</calcite-dropdown-item
      >
      <calcite-dropdown-item href="http://www.esri.com" target="_blank" title="Test title" icon-end="camera-flash-on"
        >Add peas</calcite-dropdown-item
      >
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...d.parameters?.docs?.source
    }
  }
};
n.parameters = {
  ...n.parameters,
  docs: {
    ...n.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <!-- we use large scale to test max viewport height-->
  <calcite-dropdown open placement="\${defaultMenuPlacement}" max-items="7" width="m" type="click">
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item>2</calcite-dropdown-item>
      <calcite-dropdown-item>3</calcite-dropdown-item>
      <calcite-dropdown-item>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Third group">
      <calcite-dropdown-item>11</calcite-dropdown-item>
      <calcite-dropdown-item>12</calcite-dropdown-item>
      <calcite-dropdown-item>13</calcite-dropdown-item>
      <calcite-dropdown-item>14</calcite-dropdown-item>
      <calcite-dropdown-item>15</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...n.parameters?.docs?.source
    }
  }
};
g.parameters = {
  ...g.parameters,
  docs: {
    ...g.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <!-- we use large scale to test max viewport height-->
  <calcite-dropdown open>
    <calcite-button slot="trigger">Open Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Sort by">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item>2</calcite-dropdown-item>
      <calcite-dropdown-item>3</calcite-dropdown-item>
      <calcite-dropdown-item>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Third group">
      <calcite-dropdown-item>11</calcite-dropdown-item>
      <calcite-dropdown-item>12</calcite-dropdown-item>
      <calcite-dropdown-item>13</calcite-dropdown-item>
      <calcite-dropdown-item>14</calcite-dropdown-item>
      <calcite-dropdown-item>15</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...g.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <calcite-dropdown max-items="3" open>
    <calcite-button slot="trigger">Activate Dropdown</calcite-button>
    <calcite-dropdown-group selection-mode="single" group-title="Selection Mode: Single">
      <calcite-dropdown-item>Relevance</calcite-dropdown-item>
      <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
      <calcite-dropdown-item>Title</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>\``,
      ...b.parameters?.docs?.source
    }
  }
};
h.parameters = {
  ...h.parameters,
  docs: {
    ...h.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown disabled>
    <calcite-button slot="trigger">Disabled dropdown</calcite-button>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item>2</calcite-dropdown-item>
      <calcite-dropdown-item>3</calcite-dropdown-item>
      <calcite-dropdown-item>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>

  <calcite-dropdown open>
    <calcite-button slot="trigger">Disabled dropdown items</calcite-button>
    <calcite-dropdown-group group-title="First group">
      <calcite-dropdown-item>1</calcite-dropdown-item>
      <calcite-dropdown-item disabled>2</calcite-dropdown-item>
      <calcite-dropdown-item disabled>3</calcite-dropdown-item>
      <calcite-dropdown-item disabled>4</calcite-dropdown-item>
      <calcite-dropdown-item>5</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Second group">
      <calcite-dropdown-item>6</calcite-dropdown-item>
      <calcite-dropdown-item>7</calcite-dropdown-item>
      <calcite-dropdown-item>8</calcite-dropdown-item>
      <calcite-dropdown-item>9</calcite-dropdown-item>
      <calcite-dropdown-item>10</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...h.parameters?.docs?.source
    }
  }
};
r.parameters = {
  ...r.parameters,
  docs: {
    ...r.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div style="margin:10px;">
    <calcite-dropdown width="m" placement="top" open>
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group>
        <calcite-dropdown-item>1</calcite-dropdown-item>
        <calcite-dropdown-item>2</calcite-dropdown-item>
        <calcite-dropdown-item>3</calcite-dropdown-item>
        <calcite-dropdown-item>4</calcite-dropdown-item>
        <calcite-dropdown-item>5</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
\``,
      ...r.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div style="text-align:center">
    <calcite-dropdown open placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group selection-mode="single" group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
\``,
      ...f.parameters?.docs?.source
    }
  }
};
y.parameters = {
  ...y.parameters,
  docs: {
    ...y.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div dir="rtl" style="text-align:center">
    <calcite-dropdown open placement="\${defaultMenuPlacement}" scale="m" width="m" type="click">
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group selection-mode="single" group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
\``,
      ...y.parameters?.docs?.source
    }
  }
};
v.parameters = {
  ...v.parameters,
  docs: {
    ...v.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .my-dropdown {
      margin-top: 50px;
    }
  </style>
  <style>
    .my-dropdown {
      margin-top: 50px;
    }
  </style>
  <div style="height: 100px; overflow:scroll;">
    <calcite-dropdown class="my-dropdown" open>
      <calcite-button slot="trigger">Open Dropdown</calcite-button>
      <calcite-dropdown-group group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
      <calcite-dropdown-group group-title="Sort by">
        <calcite-dropdown-item>Relevance</calcite-dropdown-item>
        <calcite-dropdown-item selected>Date modified</calcite-dropdown-item>
        <calcite-dropdown-item>Title</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
  <script>
    document.querySelector(".my-dropdown").flipPlacements = ["right"];
  <\/script>
\``,
      ...v.parameters?.docs?.source
    }
  }
};
S.parameters = {
  ...S.parameters,
  docs: {
    ...S.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown scale="l" width="m" open>
    <calcite-dropdown-group group-title="View">
      <calcite-dropdown-item scale="l">Table</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" scale="l">Grid</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="grid" icon-end="grid" scale="l">Grid</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...S.parameters?.docs?.source
    }
  }
};
k.parameters = {
  ...k.parameters,
  docs: {
    ...k.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<div style="width:300px;">
<calcite-dropdown scale="m">
  <calcite-button slot="trigger" alignment="icon-end-space-between" appearance="transparent" icon-end="chevronDown"
    scale="m" type="button" width="full">BirdObservationCommentBirdObservationComment</calcite-button>
  <calcite-dropdown-group role="group" selection-mode="single">
    <calcite-dropdown-item>BirdObservationComment</calcite-dropdown-item>
    <calcite-dropdown-item>BirdObservationComment-BirdObservationComment</calcite-dropdown-item>
    <calcite-dropdown-item>BirdObservationCommentBirdObservationComment</calcite-dropdown-item>
  </calcite-dropdown-group>
  <calcite-dropdown-item>BirdObservationComment BirdObservationComment</calcite-dropdown-item>
  <calcite-dropdown-item>Bird_Observation_Comment_Bird_Observation_Comment</calcite-dropdown-item>
  </calcite-dropdown-group>
</calcite-dropdown>
</div>\``,
      ...k.parameters?.docs?.source
    }
  }
};
T.parameters = {
  ...T.parameters,
  docs: {
    ...T.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<div style="width: 300px; border: solid">
    <calcite-dropdown style="width: 100%;">
      <calcite-button width="full" slot="trigger"
        >This is some really long text that will eventually overrun the container</calcite-button
      >
      <calcite-dropdown-group group-title="Natural places">
        <calcite-dropdown-item>Mountain</calcite-dropdown-item>
        <calcite-dropdown-item>River</calcite-dropdown-item>
        <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
        <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
        <calcite-dropdown-item>Tundra</calcite-dropdown-item>
        <calcite-dropdown-item>Desert</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>\``,
      ...T.parameters?.docs?.source
    }
  }
};
x.parameters = {
  ...x.parameters,
  docs: {
    ...x.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .container {
      display: inline-flex;
      flex-direction: column;
      width: 10rem;
      padding: 25px;
      flex-basis: 200px;
    }
  </style>
  <div class="container">
    <calcite-dropdown scale="s" width="s" open>
      <calcite-button icon-end="hamburger" appearance="outline" slot="trigger">Scale S</calcite-button>
      <calcite-dropdown-group group-title="View">
        <calcite-dropdown-item icon-end="list-bullet" selected>List</calcite-dropdown-item>
        <calcite-dropdown-item icon-end="grid">Grid</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>

  <div class="container">
    <calcite-dropdown scale="m" width="s" open>
      <calcite-button icon-end="hamburger" appearance="outline" slot="trigger">Scale M</calcite-button>
      <calcite-dropdown-group group-title="View">
        <calcite-dropdown-item icon-end="list-bullet" selected>List</calcite-dropdown-item>
        <calcite-dropdown-item icon-end="grid">Grid</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>

  <div class="container">
    <calcite-dropdown scale="l" width="s" open>
      <calcite-button icon-end="hamburger" appearance="outline" slot="trigger">Scale L</calcite-button>
      <calcite-dropdown-group group-title="View">
        <calcite-dropdown-item icon-end="list-bullet" selected>List</calcite-dropdown-item>
        <calcite-dropdown-item icon-end="grid">Grid</calcite-dropdown-item>
      </calcite-dropdown-group>
    </calcite-dropdown>
  </div>
\``,
      ...x.parameters?.docs?.source
    }
  }
};
D.parameters = {
  ...D.parameters,
  docs: {
    ...D.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown offset-skidding="10" offset-distance="10" open placement="leading">
    <calcite-button icon-start="rectangle-plus" slot="trigger"></calcite-button>
    <calcite-dropdown-group group-title="Add to new...">
      <calcite-dropdown-item icon-start="nodes-link" selected>Link Chart</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="map">Map</calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Add to existing...">
      <calcite-dropdown-item icon-start="nodes-link" selected>My Link Chart 1</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="nodes-link" selected>My Link Chart 2</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="map">My Map 1</calcite-dropdown-item>
      <calcite-dropdown-item icon-start="map">My Map 2</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...D.parameters?.docs?.source
    }
  }
};
O.parameters = {
  ...O.parameters,
  docs: {
    ...O.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-button id="my-dropdown">My Dropdown</calcite-button>
  <calcite-dropdown reference-element="my-dropdown" open>
    <calcite-dropdown-group group-title="Natural places">
      <calcite-dropdown-item>Mountain</calcite-dropdown-item>
      <calcite-dropdown-item>River</calcite-dropdown-item>
      <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
      <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
      <calcite-dropdown-item>Tundra</calcite-dropdown-item>
      <calcite-dropdown-item>Desert</calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...O.parameters?.docs?.source
    }
  }
};
M.parameters = {
  ...M.parameters,
  docs: {
    ...M.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-dropdown open width="m">
    <calcite-button slot="trigger">Slotted Text</calcite-button>
    <calcite-dropdown-group group-title="Links">
      <calcite-dropdown-item href="#placeholder">
        <calcite-text>Long hyper link text that will wrap onto multiple lines if needed</calcite-text>
      </calcite-dropdown-item>
    </calcite-dropdown-group>
    <calcite-dropdown-group group-title="Options">
      <calcite-dropdown-item>
        <calcite-text>Option 1 with a very long text that will wrap onto multiple lines if needed</calcite-text>
      </calcite-dropdown-item>
      <calcite-dropdown-item>
        <calcite-text truncate-position="end">Option 2 with a very long text that might need truncation</calcite-text>
      </calcite-dropdown-item>
      <calcite-dropdown-item>
        <calcite-text truncate-position="middle"
          >Option 3 with a very long text that might need truncation in the middle</calcite-text
        >
      </calcite-dropdown-item>
      <calcite-dropdown-item>
        <calcite-text max-lines="2"
          >Option 4 with a very long text that might need truncation at the end of the second line</calcite-text
        >
      </calcite-dropdown-item>
    </calcite-dropdown-group>
  </calcite-dropdown>
\``,
      ...M.parameters?.docs?.source
    }
  }
};
const Q = ["simple", "smallViewport", "simpleAutoWidth", "simpleFullWidth", "withIcons", "groupsAndSelectionModes", "itemsAsLinks", "darkModeRTL", "itemsAsLinksDarkMode", "scrollingAfterCertainItems", "scrollingWithoutMaxItems", "noScrollingWhenMaxItemsEqualsItems", "disabled", "flipPositioning", "alignedCenter", "alignedCenterRTL", "flipPlacements", "mediumIconForLargeDropdownItem", "triggerWordBreak", "settingFullWidthEnablesTriggerTruncation", "openInAllScales", "offsetPlacement", "referenceElement", "slottedText"];
export {
  Q as __namedExportsOrder,
  f as alignedCenter,
  y as alignedCenterRTL,
  i as darkModeRTL,
  K as default,
  h as disabled,
  v as flipPlacements,
  r as flipPositioning,
  s as groupsAndSelectionModes,
  u as itemsAsLinks,
  d as itemsAsLinksDarkMode,
  S as mediumIconForLargeDropdownItem,
  b as noScrollingWhenMaxItemsEqualsItems,
  D as offsetPlacement,
  x as openInAllScales,
  O as referenceElement,
  n as scrollingAfterCertainItems,
  g as scrollingWithoutMaxItems,
  T as settingFullWidthEnablesTriggerTruncation,
  a as simple,
  p as simpleAutoWidth,
  w as simpleFullWidth,
  M as slottedText,
  c as smallViewport,
  k as triggerWordBreak,
  m as withIcons
};
