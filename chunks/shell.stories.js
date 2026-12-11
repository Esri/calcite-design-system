/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { s as qe } from "./index3.js";
import { o as i, b as _, m as Fe } from "./utils2.js";
import { h as t } from "./formatting.js";
import { A as Re } from "./resources34.js";
import "./action.js";
import "./action-bar.js";
import "./action-group.js";
import "./alert.js";
import "./block.js";
import "./block-group.js";
import "./block-section.js";
import "./button.js";
import "./chip.js";
import "./chip-group.js";
import "./dialog.js";
import "./dropdown.js";
import "./dropdown-group.js";
import "./dropdown-item.js";
import "./fab.js";
import "./flow.js";
import "./flow-item.js";
import "./icon.js";
import "./list.js";
import "./list-item.js";
import "./notice.js";
import "./panel.js";
import "./popover.js";
import "./sheet.js";
import "./shell.js";
import "./shell-panel.js";
import "./tab.js";
import "./tab-nav.js";
import "./tab-title.js";
import "./tabs.js";
import "./tooltip.js";
var Le = Object.freeze, We = Object.defineProperty, Ie = (e, ge) => Le(We(e, "raw", { value: Le(e.slice()) })), $e;
const { userEvent: Ue } = __STORYBOOK_MODULE_TEST__, {
  dialogPlacement: Ve,
  shellDisplayMode: Te,
  position: S,
  scale: we
} = Re, Me = ["absolute", "not set"], ke = "position: absolute; inset: var(--calcite-space-none); inline-size: 100%; block-size: 100%; overflow: hidden;", a = ({
  position: e
}) => e === "absolute" ? ke : "", Nt = {
  title: "Components/Shell",
  args: {
    centerPanelPosition: S.values[0],
    collapsed: !1,
    displayMode: Te.defaultValue,
    leadingPanelPosition: S.values[0],
    trailingPanelPosition: S.values[1],
    resizable: !0,
    contentBehind: !1,
    position: Me[0],
    detached: !1,
    height: we.values[0]
  },
  argTypes: {
    centerPanelPosition: {
      options: S.values,
      control: {
        type: "select"
      }
    },
    displayMode: {
      options: Te.values,
      control: {
        type: "select"
      }
    },
    leadingPanelPosition: {
      options: S.values,
      control: {
        type: "select"
      }
    },
    trailingPanelPosition: {
      options: S.values,
      control: {
        type: "select"
      }
    },
    height: {
      options: we.values,
      control: {
        type: "select"
      }
    },
    position: {
      options: Me,
      control: {
        type: "radio"
      }
    }
  },
  parameters: {
    chromatic: {
      delay: 1e3
    },
    layout: "fullscreen"
  }
}, Oe = t`
  <calcite-action-group>
    <calcite-action text="Add" label="Add Item" icon="plus"></calcite-action>
    <calcite-action text="Save" label="Save Item" icon="save"></calcite-action>
  </calcite-action-group>
  <calcite-action-group>
    <calcite-action text="Layers" label="View Layers" icon="layers"></calcite-action>
  </calcite-action-group>
`, _e = t`
  <calcite-action-group>
    <calcite-action text="Idea" label="Add Item" icon="lightbulb"></calcite-action>
    <calcite-action text="Information" label="Save Item" icon="information"></calcite-action>
  </calcite-action-group>
  <calcite-action-group>
    <calcite-action text="Question" label="View Layers" icon="question"></calcite-action>
  </calcite-action-group>
`, Se = t`
  <calcite-action-bar class="calcite-mode-dark" slot="action-bar"> ${Oe} </calcite-action-bar>
`, Pe = t`
  <calcite-action-bar slot="action-bar"> ${_e} </calcite-action-bar>
`, s = t`
  ${Se}
  <div>Content</div>
`, ze = t`
  ${Se}
  <div>This Shell has "overflow: hidden" applied to enable rounded corners.</div>
`, c = t`<div>Content</div>`, Ge = t`<div>Content</div> `, je = t`
  <calcite-action-bar slot="action-bar">
    <calcite-action-group>
      <calcite-action text="Save" icon="save" indicator> </calcite-action>
      <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
      <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
    </calcite-action-group>
    <calcite-action-group>
      <calcite-action icon="layers" text="Layers" active> </calcite-action>
      <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
      <calcite-action icon="legend" text="Legend"> </calcite-action>
      <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
    </calcite-action-group>
    <calcite-action-group>
      <calcite-action text="Share" icon="share"></calcite-action>
      <calcite-action text="Print" icon="print"></calcite-action>
    </calcite-action-group>
    <calcite-action-group slot="actions-end">
      <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
      <calcite-action text="What's next" icon="mega-phone"></calcite-action>
    </calcite-action-group>
  </calcite-action-bar>
  Panel
`, o = t`
  ${Pe}
  <div>Content</div>
`, q = t`
  <header slot="header">
    <h2>My Shell Header</h2>
  </header>
`, k = '<footer slot="footer">My Shell Footer</footer>', l = t`
  <div
    style="
    width:100%;
    height:100%;
    background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
    background-size: 20px 20px;
    background-position: 0 0, 0 10px, 10px -10px, -10px 0;
  "
  ></div>
`, Ae = t`
  ${Se}
  <calcite-block expandable expanded heading="Start Content" description="This is the primary.">
    <calcite-block-content>
      <calcite-action text="Play" text-enabled indicator icon="play"></calcite-action>
      <calcite-action text="Extent" text-enabled icon="extent"></calcite-action>
      <calcite-action text="Chart" text-enabled icon="arrow-up-right"></calcite-action>
    </calcite-block-content>
  </calcite-block>
  <calcite-block expandable expanded heading="Another Block" description="This is the primary.">
    <calcite-block-content>
      <div style="height: 300px;">
        <p>Cool thing.</p>
      </div>
    </calcite-block-content>
  </calcite-block>
  <calcite-block expandable expanded heading="Additional Block" description="This is the primary.">
    <calcite-block-content>
      <div style="height: 300px;">
        <p>Cool thing.</p>
      </div>
    </calcite-block-content>
  </calcite-block>
  <calcite-block expandable expanded heading="More Block" description="This is the primary.">
    <calcite-block-content>
      <div style="height: 300px;">
        <p>Cool thing.</p>
        <p>Cool thing.</p>
      </div>
    </calcite-block-content>
  </calcite-block>
`, Ce = t`
  ${Pe}
  <calcite-flow slot="custom-content">
    <calcite-flow-item heading="Layer settings">
      <calcite-action slot="header-menu-actions" text="Cool thing" text-enabled></calcite-action>
      <calcite-action slot="header-menu-actions" text="Cool thing" text-enabled></calcite-action>
      <calcite-action slot="header-menu-actions" text="Cool thing" text-enabled></calcite-action>
      <calcite-block expandable expanded heading="End Content" description="Select goodness">
        <calcite-block-content>
          <img alt="demo" src="${qe({
  width: 640,
  height: 480
})}" width="100%" />
          <calcite-block-section text="Cool things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
          <calcite-block-section text="Neat things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
        </calcite-block-content>
      </calcite-block>
      <calcite-button slot="footer" width="half" appearance="outline">Cancel</calcite-button>
      <calcite-button slot="footer" width="half">Save</calcite-button>
    </calcite-flow-item>
    <calcite-flow-item heading="Deeper flow item">
      <calcite-block expandable expanded heading="End Content" description="Select goodness">
        <calcite-block-content>
          <calcite-block-section text="Cool things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
          <img alt="demo" src="${qe({
  width: 640,
  height: 480
})}" width="100%" />
          <calcite-block-section text="Neat things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
        </calcite-block-content>
      </calcite-block>
      <calcite-block expandable expanded heading="Even more content" description="Select goodness">
        <calcite-block-content>
          <calcite-block-section text="Cool things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
          <img alt="demo" src="${qe({
  width: 640,
  height: 480
})}" width="100%" />
          <calcite-block-section text="Neat things">
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
            <calcite-action text="Cool thing" text-enabled></calcite-action>
          </calcite-block-section>
        </calcite-block-content>
      </calcite-block>
      <calcite-button slot="footer" width="half" appearance="outline">Cancel</calcite-button>
      <calcite-button slot="footer" width="half">Save</calcite-button>
    </calcite-flow-item>
  </calcite-flow>
`, P = (e) => t`
  <calcite-shell
    ${_("content-behind", e.contentBehind)}
    ${i("style", a(e))}
  >
    ${q}
    <calcite-shell-panel
      collapse-disabled
      slot="panel-start"
      ${_("collapsed", e.collapsed)}
      display-mode="${e.displayMode}"
      ${_("resizable", e.resizable)}
      heading="Advanced panel example"
    >
      ${Ae}
    </calcite-shell-panel>
    ${l}
    <calcite-shell-panel
      collapse-disabled
      display-mode="${e.displayMode}"
      height="${e.height}"
      position="${e.centerPanelPosition}"
      slot="panel-bottom"
      heading="Center row content"
    >
      ${c}
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-end"
      ${_("collapsed", e.collapsed)}
      display-mode="${e.displayMode}"
      ${_("resizable", e.resizable)}
    >
      ${Ce}
    </calcite-shell-panel>
    ${k}
  </calcite-shell>
`;
P.args = {
  position: "not set"
};
const G = (e) => P(e);
G.args = {
  position: "absolute"
};
const be = () => t`
  <calcite-shell style="${ke}">
    <calcite-shell-panel collapsed heading="Tools" slot="panel-start"> ${s} </calcite-shell-panel>
    ${l}
  </calcite-shell>
`, ve = () => t`
  <style>
    .shell-panel-header-slots {
      --calcite-shell-panel-text-color: var(--calcite-color-brand);
      --calcite-shell-panel-background-color: var(--calcite-color-foreground-3);
      --calcite-shell-panel-header-background-color: var(--calcite-color-background);
      --calcite-shell-panel-heading-text-color: var(--calcite-color-status-success);
      --calcite-shell-panel-description-text-color: var(--calcite-color-text-1);
      --calcite-shell-panel-icon-color: var(--calcite-color-brand);
      --calcite-shell-panel-header-top-space: var(--calcite-space-lg);
      --calcite-shell-panel-space: var(--calcite-space-md);
      --calcite-shell-panel-footer-background-color: var(--calcite-color-foreground-2);
      --calcite-shell-panel-footer-space: var(--calcite-space-xl);
    }
  </style>
  <calcite-shell style="${ke}">
    <calcite-shell-panel
      class="shell-panel-header-slots"
      heading-level="2"
      icon="layers"
      menu-open
      menu-placement="bottom-start"
      slot="panel-start"
      top-layer-disabled
    >
      <div slot="header-top">Map tools</div>
      <span slot="heading"><strong>Layers</strong></span>
      <span slot="description">Manage the layers in this map.</span>
      <calcite-action icon="gear" slot="header-menu-actions" text="Layer settings"></calcite-action>
      <calcite-action-bar layout="horizontal" slot="content-top">
        <calcite-action icon="plus" text="Add layer"></calcite-action>
      </calcite-action-bar>
      <p>Layer content</p>
      <calcite-panel heading="Nested layer">
        <p>This panel inherits the Shell Panel styles.</p>
        <calcite-button slot="footer">Edit layer</calcite-button>
      </calcite-panel>
      <calcite-button slot="footer">Add layer</calcite-button>
    </calcite-shell-panel>
    <calcite-shell-panel focus-trap-disabled heading="Tools" slot="panel-end">
      <span slot="heading"></span>
      <p>An empty heading slot falls back to the heading property.</p>
    </calcite-shell-panel>
    ${l}
  </calcite-shell>
`, xe = () => t`
  <style>
    .shell-panel-custom-content-full-height {
      position: relative;
      inline-size: 100%;
      block-size: 100vh;
    }

    .shell-panel-custom-content-full-height calcite-panel[slot="custom-content"] {
      --calcite-panel-background-color: var(--calcite-color-foreground-2);
    }
  </style>
  <div class="shell-panel-custom-content-full-height">
    <calcite-shell style="block-size: 100%;">
      <calcite-shell-panel collapse-disabled slot="panel-start" width="s">
        <calcite-panel heading="Full-height custom content" slot="custom-content">
          <p>This custom panel should fill the Shell Panel's full content height.</p>
        </calcite-panel>
      </calcite-shell-panel>
      <calcite-panel heading="Map">Map content</calcite-panel>
    </calcite-shell>
  </div>
`, fe = () => t`
  <calcite-shell style="${ke}">
    <calcite-shell-panel disabled heading="Layers" slot="panel-start">
      <calcite-button>Add layer</calcite-button>
    </calcite-shell-panel>
    ${l}
  </calcite-shell>
`, w = {
  position: "not set",
  height: we.values[0]
}, j = () => t`
  <h1>Full Resize Horizontal</h1>
  ${r(w)}
  <h1>Full Resize Horizontal Float</h1>
  ${p(w)}
  <h1>Full Resize Horizontal Float All</h1>
  ${u(w)}
  <h1>Full Resize Vertical</h1>
  ${d(w)}
  <h1>Full Resize Vertical Float</h1>
  ${m(w)}
  <h1>Full Resize Vertical Float All</h1>
  ${h(w)}
`;
j.parameters = {
  controls: {
    disable: !0
  }
};
const r = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`, p = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`, u = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`, d = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`, m = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`, h = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
`;
r.args = {
  position: "absolute"
};
r.storyName = "Full Resize Horizontal Position Absolute";
p.args = {
  position: "absolute"
};
p.storyName = "Full Resize Horizontal Float Position Absolute";
u.args = {
  position: "absolute"
};
u.storyName = "Full Resize Horizontal Float All Position Absolute";
d.args = {
  position: "absolute"
};
d.storyName = "Full Resize Vertical Position Absolute";
m.args = {
  position: "absolute"
};
m.storyName = "Full Resize Vertical Float Position Absolute";
h.args = {
  position: "absolute"
};
h.storyName = "Full Resize Vertical Float All Position Absolute";
const g = (e) => t`
  <calcite-shell dir="rtl" class="calcite-mode-dark" ${i("style", a(e))}>
    ${q}
    <calcite-shell-panel collapse-disabled slot="panel-start" display-mode="dock" heading="Advanced panel example">
      ${Ae}
    </calcite-shell-panel>
    ${l}
    <calcite-shell-panel collapse-disabled height="s" slot="panel-bottom" heading="Center row content">
      ${c}
    </calcite-shell-panel>
    ${l}
    <calcite-shell-panel slot="panel-end" display-mode="dock"> ${Ce} </calcite-shell-panel>
    ${k}
  </calcite-shell>
`;
g.parameters = {
  themes: Fe
};
g.args = {
  position: "not set"
};
const A = (e) => g(e);
A.args = {
  position: "absolute"
};
A.parameters = {
  themes: Fe
};
const Be = (e) => t`<calcite-shell content-behind ${i("style", a(e))}>
    <calcite-shell-panel slot="panel-start" display-mode="float-content">
      <calcite-action-bar slot="action-bar">
        <calcite-action data-action-id="layers" icon="layers" text="Layers"></calcite-action>
        <calcite-action data-action-id="basemaps" icon="basemap" text="Basemaps"></calcite-action>
        <calcite-action data-action-id="legend" icon="legend" text="Legend"></calcite-action>
        <calcite-action data-action-id="bookmarks" icon="bookmark" text="Bookmarks"></calcite-action>
        <calcite-action data-action-id="print" icon="print" text="Print"></calcite-action>
      </calcite-action-bar>
      <div slot="custom-content">
        <calcite-panel heading="Layers" height-scale="l" data-panel-id="layers" closable closed>
          <div id="layers-container"></div>
        </calcite-panel>
        <calcite-panel heading="Basemaps" height-scale="l" data-panel-id="basemaps" closable closed>
          <div id="basemaps-container"></div>
        </calcite-panel>
        <calcite-panel heading="Legend" height-scale="l" data-panel-id="legend" closable closed>
          <div id="legend-container"></div>
        </calcite-panel>
        <calcite-panel heading="Bookmarks" height-scale="l" data-panel-id="bookmarks" closable closed>
          <div id="bookmarks-container"></div>
        </calcite-panel>
        <calcite-panel heading="Print" height-scale="l" data-panel-id="print" closable closed>
          <div id="print-container"></div>
        </calcite-panel>
      </div>
    </calcite-shell-panel>
  </calcite-shell>`, Z = (e) => Be(e);
Z.args = {
  position: "not set"
};
const Y = (e) => Be(e);
Y.args = {
  position: "absolute"
};
const Ee = (e) => t`<calcite-shell content-behind ${i("style", a(e))}>
    <header slot="header">
      <h2>My Shell Header</h2>
    </header>
    <div
      style="
width:100%;
height:100%;
background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
  linear-gradient(-45deg, #ccc 25%, transparent 25%),
  linear-gradient(45deg, transparent 75%, #ccc 75%),
  linear-gradient(-45deg, transparent 75%, #ccc 75%);
background-size: 20px 20px;
background-position: 0 0, 0 10px, 10px -10px, -10px 0;
"
    ></div>
    <calcite-shell-panel slot="panel-end" display-mode="float-content">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Idea" label="Add Item" icon="lightbulb" appearance="solid" scale="m"></calcite-action>
          <calcite-action
            text="Information"
            label="Save Item"
            icon="information"
            appearance="solid"
            scale="m"
          ></calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action
            text="Question"
            label="View Layers"
            icon="question"
            appearance="solid"
            scale="m"
          ></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Layer settings">
          <calcite-action
            slot="header-menu-actions"
            text="Cool thing"
            text-enabled
            appearance="solid"
            scale="m"
          ></calcite-action>
          <calcite-action
            slot="header-menu-actions"
            text="Cool thing"
            text-enabled
            appearance="solid"
            scale="m"
          ></calcite-action>
          <calcite-action
            slot="header-menu-actions"
            text="Cool thing"
            text-enabled
            appearance="solid"
            scale="m"
          ></calcite-action>
          <calcite-block expandable expanded heading="End Content" description="Select goodness">
            <calcite-block-content>
              <img
                alt="demo"
                src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22480%22%20viewBox%3D%220%200%20640%20480%22%3E%20%3Crect%20fill%3D%22%23ddd%22%20width%3D%22640%22%20height%3D%22480%22%2F%3E%20%3Ctext%20fill%3D%22rgba%280%2C0%2C0%2C0.5%29%22%20font-family%3D%22sans-serif%22%20font-size%3D%2296%22%20dy%3D%2233.599999999999994%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3E640%C3%97480%3C%2Ftext%3E%20%3C%2Fsvg%3E"
                width="100%"
              />
              <calcite-block-section text="Cool things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
              <calcite-block-section text="Neat things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
            </calcite-block-content>
          </calcite-block>
          <calcite-button slot="footer" width="half" appearance="outline" alignment="center" kind="brand" scale="m">
            Cancel
          </calcite-button>
          <calcite-button slot="footer" width="half" alignment="center" appearance="solid" kind="brand" scale="m">
            Save
          </calcite-button>
        </calcite-flow-item>
        <calcite-flow-item heading="Deeper flow item" show-back-button>
          <calcite-block expandable expanded heading="End Content" description="Select goodness">
            <calcite-block-content>
              <calcite-block-section text="Cool things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
              <img
                alt="demo"
                src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22480%22%20viewBox%3D%220%200%20640%20480%22%3E%20%3Crect%20fill%3D%22%23ddd%22%20width%3D%22640%22%20height%3D%22480%22%2F%3E%20%3Ctext%20fill%3D%22rgba%280%2C0%2C0%2C0.5%29%22%20font-family%3D%22sans-serif%22%20font-size%3D%2296%22%20dy%3D%2233.599999999999994%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3E640%C3%97480%3C%2Ftext%3E%20%3C%2Fsvg%3E"
                width="100%"
              />
              <calcite-block-section text="Neat things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
            </calcite-block-content>
          </calcite-block>
          <calcite-block expandable expanded heading="Even more content" description="Select goodness">
            <calcite-block-content>
              <calcite-block-section text="Cool things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
              <img
                alt="demo"
                src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22480%22%20viewBox%3D%220%200%20640%20480%22%3E%20%3Crect%20fill%3D%22%23ddd%22%20width%3D%22640%22%20height%3D%22480%22%2F%3E%20%3Ctext%20fill%3D%22rgba%280%2C0%2C0%2C0.5%29%22%20font-family%3D%22sans-serif%22%20font-size%3D%2296%22%20dy%3D%2233.599999999999994%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3E640%C3%97480%3C%2Ftext%3E%20%3C%2Fsvg%3E"
                width="100%"
              />
              <calcite-block-section text="Neat things" toggle-display="button">
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
                <calcite-action text="Cool thing" text-enabled appearance="solid" scale="m"></calcite-action>
              </calcite-block-section>
            </calcite-block-content>
          </calcite-block>
          <calcite-button slot="footer" width="half" appearance="outline" alignment="center" kind="brand" scale="m">
            Cancel
          </calcite-button>
          <calcite-button slot="footer" width="half" alignment="center" appearance="solid" kind="brand" scale="m">
            Save
          </calcite-button>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <footer slot="footer">My Shell Footer</footer>
  </calcite-shell>`, Q = (e) => Ee(e);
Q.args = {
  position: "not set"
};
const K = (e) => Ee(e);
K.args = {
  position: "absolute"
};
const C = (e) => t`
  <h1>Slotted Dialog And Alert</h1>
  ${Ze(e)}
  <h1>Slotted Sheet Overlay</h1>
  ${Ye(e)}
  <h1>Slotted Sheet Float</h1>
  ${Qe(e)}
  <h1>Slotted Sheet Float Content</h1>
  ${Ke(e)}
  <h1>Slotted Panel Top</h1>
  ${Je(e)}
  <h1>Slotted Panel Bottom</h1>
  ${Xe(e)}
  <h1>Slotted Panel Top And Bottom</h1>
  ${et(e)}
  <h1>Slotted Panel Top And Bottom And Sides</h1>
  ${tt(e)}
`;
C.args = {
  position: "not set"
};
C.parameters = {
  controls: {
    disable: !0
  }
};
const Ze = (e) => t` <main>
    <p class="padded-content">
      <calcite-notice width="full" open><span slot="title">Other page content outside of shell</span></calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
    </p>
    <calcite-shell
      style="${a(e)}
        width:100%;
        height:500px;
        position:relative;
      "
    >
      <div class="global-nav" slot="header">Header Example</div>
      <calcite-dialog open modal slot="dialogs"
        ><span slot="header-content">Dialog slotted in Shell</span></calcite-dialog
      >
      <calcite-alert open slot="alerts" placement="top-end"
        ><span slot="title">Alert slotted in Shell</span>
      </calcite-alert>
      <calcite-shell-panel heading="Panel" collapse-disabled id="primary-panel" slot="panel-start">
        <calcite-action-bar slot="action-bar">
          <calcite-action-group>
            <calcite-action text="Save" icon="save" indicator> </calcite-action>
            <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
            <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
          </calcite-action-group>
          <calcite-action-group>
            <calcite-action icon="layers" text="Layers" active> </calcite-action>
            <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
            <calcite-action icon="legend" text="Legend"> </calcite-action>
            <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
          </calcite-action-group>
        </calcite-action-bar>
        <div class="padded-content">Panel content<br />Padding is fake.</div>
      </calcite-shell-panel>
      <calcite-shell-panel slot="panel-end" heading="Main content">
        <calcite-action-bar slot="action-bar">
          <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
          <calcite-action-group>
            <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
            <calcite-action text="Styles" icon="shapes"> </calcite-action>
            <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
            <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
            <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
            </calcite-action>
            <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
            <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
          </calcite-action-group>
        </calcite-action-bar>
        <calcite-flow slot="custom-content">
          <calcite-flow-item heading="Flow 01">
            <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
          </calcite-flow-item>
          <calcite-flow-item heading="Flow 02">
            <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
          </calcite-flow-item>
        </calcite-flow>
      </calcite-shell-panel>
      <calcite-panel heading="Main content">
        <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
      </calcite-panel>
      <footer slot="footer">Footer Example</footer>
    </calcite-shell>
    <p class="padded-content">
      <calcite-notice width="full" open><span slot="title">Notice outside of shell</span></calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      Excepteur.
    </p>
  </main>`, Ye = (e) => t`
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Other page content outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
    sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum
    dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
  </p>
  <calcite-shell
    style="${a(e)}
    width:100%;
    height:500px;
    position:relative;
    "
  >
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="overlay"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel collapse-disabled id="primary-panel" slot="panel-start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Notice outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur.
  </p>
`, De = (e, ge) => t`
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Other page content outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
    sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum
    dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
  </p>
  <calcite-shell
    style="${a(e)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="${ge}"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel heading="Panel" collapse-disabled id="primary-panel" slot="panel-start">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
  <p class="padded-content">
    <calcite-notice width="full" open><span slot="title">Notice outside of shell</span></calcite-notice>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur.
  </p>
`, Qe = (e) => De(e, "float"), Ke = (e) => De(e, "float-content"), Je = (e) => t`<calcite-shell
    style="${a(e)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel collapse-disabled slot="panel-top" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell> `, Xe = (e) => t`
  <calcite-shell
    style="${a(e)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`, et = (e) => t`
  <calcite-shell
    style="${a(e)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel collapse-disabled slot="panel-top" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`, tt = (e) => t`
  <calcite-shell
    style="${a(e)}
      width:100%;
      height:500px;
      position:relative;
    "
  >
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div class="global-nav" slot="header">Header Example</div>
    <calcite-shell-panel
      collapse-disabled
      slot="panel-start"
      display-mode="dock"
      width="m"
      heading="Advanced panel example"
    >
      ${Ae}
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end" display-mode="dock" width="m">
      ${Ce}
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-top" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`, L = (e) => t`<calcite-shell content-behind ${i("style", a(e))}>
    ${q}
    <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
      >${s}</calcite-shell-panel
    >
    ${l}
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${c}</calcite-shell-panel
    >
    <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
      >${o}</calcite-shell-panel
    >
    ${k}
  </calcite-shell>`;
L.args = {
  position: "not set"
};
const J = (e) => L(e);
J.args = {
  position: "absolute"
};
const at = (e) => t`
  <calcite-shell
    content-behind
    style="${a(e)}
      width:700px;
      height:700px;
      position:relative;
      "
  >
    <div
      style="
        width:100%;
        height:100%;
        background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
        linear-gradient(-45deg, #ccc 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #ccc 75%),
        linear-gradient(-45deg, transparent 75%, #ccc 75%);
        background-size: 20px 20px;
        background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      heading="Panel bottom content"
      collapse-disabled
      slot="panel-bottom"
      display-mode="float-content"
      >${Ge}</calcite-shell-panel
    >
  </calcite-shell>
`, X = (e) => at(e);
X.args = {
  position: "not set"
};
const $ = (e) => t`<calcite-shell content-behind ${i("style", a(e))}>
    ${q}
    <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
      >${s}</calcite-shell-panel
    >
    ${l}
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >${je}</calcite-shell-panel
    >
    <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
      >${o}</calcite-shell-panel
    >
    ${k}
  </calcite-shell>`;
$.args = {
  position: "not set"
};
const ee = (e) => $(e);
ee.args = {
  position: "absolute"
};
const T = (e) => t($e || ($e = Ie([` <calcite-shell
      style="`, `
height:400px;
position:relative;
"
    >
      <calcite-shell-panel slot="panel-start" collapsed>
        <calcite-action-bar slot="action-bar">
          <calcite-tooltip slot="expand-tooltip">Expand</calcite-tooltip>
        </calcite-action-bar>
      </calcite-shell-panel>
      <calcite-shell-panel slot="panel-bottom" collapse-disabled>
        <div style="height: 100%; width: 600px; background-color: black;"></div>
      </calcite-shell-panel>
    </calcite-shell>
    <script>
      document.addEventListener("DOMContentLoaded", () => {
        document.querySelector("calcite-tooltip").open = true;
      });
    <\/script>`])), a(e));
T.parameters = {
  chromatic: {
    delay: 800
  }
};
T.args = {
  position: "not set"
};
const M = (e) => t`<calcite-shell
    style="${a(e)}
width:100%;
height:500px;
max-height:80%;
position:relative;
"
  >
    <calcite-shell-panel collapse-disabled resizable slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Start Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
        >
          <p>End Panel</p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel resizable slot="panel-top" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Top Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-bottom" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Bottom Panel</p>
    </calcite-shell-panel>
  </calcite-shell>`;
M.parameters = {
  chromatic: {
    delay: 500
  }
};
M.args = {
  position: "not set"
};
const z = (e) => t`<calcite-shell
    dir="rtl"
    style="${a(e)}
width:100%;
height:500px;
max-height:80%;
position:relative;
"
  >
    <calcite-shell-panel collapse-disabled resizable slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Start Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
        >
          <p>End Panel</p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel resizable slot="panel-top" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Top Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-bottom" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Bottom Panel</p>
    </calcite-shell-panel>
  </calcite-shell>`;
z.parameters = {
  chromatic: {
    delay: 500
  }
};
z.args = {
  position: "not set"
};
const F = (e) => t`<calcite-shell
    style="${a(e)}
width:800px;
height:600px;
position:relative;
"
  >
    <calcite-shell-panel
      collapse-disabled
      display-mode="overlay"
      resizable
      id="primary-panel"
      slot="panel-start"
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-fab slot="fab" id="layer-fab" text="Add layers"></calcite-fab>
      <calcite-tooltip reference-element="layer-fab">Add layers</calcite-tooltip>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="overlay" resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
          width-scale="m"
        >
          <calcite-action slot="header-actions-end" icon="x" text="Close"> </calcite-action>
          <calcite-block heading="Title" description="County: {NAME}" expandable icon-start="title">
            <div class="combo-control">
              <div class="combo-button">
                <button class="combo-button__main">County: {NAME}</button>
                <calcite-action label="code icon" class="combo-action" scale="s" icon="code"></calcite-action>
              </div>
            </div>
          </calcite-block>
          <calcite-block-group drag-enabled label="Attributes">
            <calcite-block heading="Attributes" description="2/98" expandable icon-start="feature-details">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <calcite-list drag-enabled>
                <calcite-list-item
                  label="2018 Total Households (Esri)"
                  value="Households"
                  description="{TOTHH_CY}"
                ></calcite-list-item>
                <calcite-list-item
                  label="2018 Average Household Size (Esri)"
                  value="Household"
                  description="{AVGHHSZ_CY}"
                ></calcite-list-item>
              </calcite-list>
              <div class="row">
                <calcite-button id="attribute-add" round icon="plus" scale="s" width="full" kind="neutral"
                  >Select attributes</calcite-button
                >
              </div>
            </calcite-block>
            <calcite-block heading="Image" expandable icon-start="image">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <section class="form-section">
                <label>
                  URL
                  <input type="text" value="https://ca-times.brightspotcdn.com/dims4/default/" />
                </label>
              </section>
              <calcite-block-section text="Options">
                <section class="form-section">
                  <label>
                    Title
                    <input type="text" placeholder="My cool title" />
                  </label>
                  <label>
                    Caption
                    <input type="text" placeholder="My cool caption" />
                  </label>
                  <label>
                    State
                    <select placeholder="My cool caption">
                      <option value="Denial">Denial</option>
                      <option value="Grace">Grace</option>
                      <option value="Confusion">Confusion</option>
                    </select>
                  </label>
                </section>
              </calcite-block-section>
              <calcite-block-section text="Advanced options">
                <section class="form-section">
                  <label>
                    Title
                    <input type="text" placeholder="My cool title" />
                  </label>
                  <label>
                    Caption
                    <input type="text" placeholder="My cool caption" />
                  </label>
                  <label>
                    State
                    <select placeholder="My cool caption">
                      <option value="Denial">Denial</option>
                      <option value="Grace">Grace</option>
                      <option value="Confusion">Confusion</option>
                    </select>
                  </label>
                </section>
              </calcite-block-section>
            </calcite-block>
            <calcite-block heading="Text" description="Cool. he {expression/..." expandable icon-start="image">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <button class="multiline-button">Cool. he {expression/expr1} population is {expression/expr2}%...</button>
            </calcite-block>
          </calcite-block-group>
          <calcite-fab slot="fab" id="label-fab" text="Add label class"></calcite-fab>
          <calcite-tooltip reference-element="label-fab"> Add label class </calcite-tooltip>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      collapse-disabled
      collapsed
      display-mode="overlay"
      resizable
      slot="panel-top"
      heading="Example"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      Example
    </calcite-shell-panel>
    <calcite-shell-panel
      collapse-disabled
      collapsed
      display-mode="overlay"
      resizable
      slot="panel-bottom"
      heading="Example"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      Example
    </calcite-shell-panel>
  </calcite-shell>`;
F.parameters = {
  chromatic: {
    delay: 500
  }
};
F.args = {
  position: "not set"
};
const B = (e) => t`<calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel collapse-disabled slot="panel-end" width="l" resizable heading="Map Options">
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Save" icon="save" indicator></calcite-action>
        <calcite-action active icon="map" text="Map"></calcite-action>
        <calcite-action icon="layer" text="Layer"></calcite-action>
      </calcite-action-bar>
      <calcite-button width="half" slot="footer"> Next </calcite-button>
      <calcite-block
        expandable
        heading="Layer effects"
        description="Adjust blur, highlight, and more"
        icon-start="effects"
      >
        <calcite-notice open>
          <div slot="message">Use layer effects sparingly, for emphasis</div>
        </calcite-notice>
      </calcite-block>
      <calcite-block
        expandable
        heading="Symbology"
        description="Select type, color, and transparency"
        icon-start="map-pin"
      >
        <calcite-notice open>
          <div slot="message">The viewers are going to love this</div>
        </calcite-notice>
      </calcite-block>
      <calcite-fab slot="fab"></calcite-fab>
    </calcite-shell-panel>
  </calcite-shell>`;
B.args = {
  position: "not set"
};
const te = (e) => B(e);
te.args = {
  position: "absolute"
};
const E = (e) => t`<calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel slot="panel-top" display-mode="float-all" width="m" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled layout="horizontal" overlay-positioning="absolute">
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Save" icon="save" indicator appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="map" text="New" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="collection" text="Open" appearance="solid" scale="m"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action icon="layers" text="Layers" active appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="legend" text="Legend" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks" appearance="solid" scale="m"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Share" icon="share" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="Print" icon="print" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end" layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Feedback" icon="speech-bubble-plus" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">
        <calcite-block expanded heading="Preview display-mode" overlay-positioning="absolute">
          <calcite-chip-group id="chip-group-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="dock" appearance="solid" kind="neutral" scale="m">dock</calcite-chip>
            <calcite-chip value="float-content" appearance="solid" kind="neutral" scale="m">float content</calcite-chip>
            <calcite-chip value="overlay" appearance="solid" kind="neutral" scale="m">overlay</calcite-chip>
            <calcite-chip value="float-all" appearance="solid" kind="neutral" scale="m" selected
              >float all</calcite-chip
            >
          </calcite-chip-group>
          <calcite-chip-group id="chip-layout-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="vertical" appearance="solid" kind="neutral" scale="m">Vertical</calcite-chip>
            <calcite-chip selected value="horizontal" appearance="solid" kind="neutral" scale="m"
              >Horizontal</calcite-chip
            >
          </calcite-chip-group>
          <div class="tall-content-example" style="display: none"></div>
        </calcite-block>
      </div>
    </calcite-shell-panel>
  </calcite-shell>`;
E.args = {
  position: "not set"
};
const ae = (e) => E(e);
ae.args = {
  position: "absolute"
};
const D = (e) => t`<calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel slot="panel-top" display-mode="float-all" width="m" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled layout="vertical" overlay-positioning="absolute">
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Save" icon="save" indicator appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="map" text="New" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action icon="collection" text="Open" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action icon="layers" text="Layers" active appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action icon="legend" text="Legend" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action
            icon="bookmark"
            text="Bookmarks"
            appearance="solid"
            scale="m"
            text-enabled
            slot="menu-actions"
          >
          </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Share" icon="share" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="Print" icon="print" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end" layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Feedback" icon="speech-bubble-plus" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">
        <calcite-block expanded heading="Preview display-mode" overlay-positioning="absolute">
          <calcite-chip-group id="chip-group-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="dock" appearance="solid" kind="neutral" scale="m">dock</calcite-chip>
            <calcite-chip value="float-content" appearance="solid" kind="neutral" scale="m">float content</calcite-chip>
            <calcite-chip value="overlay" appearance="solid" kind="neutral" scale="m">overlay</calcite-chip>
            <calcite-chip value="float-all" appearance="solid" kind="neutral" scale="m" selected
              >float all</calcite-chip
            >
          </calcite-chip-group>
          <calcite-chip-group id="chip-layout-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="vertical" appearance="solid" kind="neutral" scale="m" selected>Vertical</calcite-chip>
            <calcite-chip value="horizontal" appearance="solid" kind="neutral" scale="m">Horizontal</calcite-chip>
          </calcite-chip-group>
          <div class="tall-content-example" style="display: none"></div>
        </calcite-block>
      </div>
    </calcite-shell-panel>
  </calcite-shell>`;
D.args = {
  position: "not set"
};
const ie = (e) => D(e);
ie.args = {
  position: "absolute"
};
const H = (e) => t` <calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel collapse-disabled id="panel-start" slot="panel-start" resizable heading="Panel 1">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator></calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Main content"></calcite-panel>
    <calcite-shell-panel collapse-disabled id="panel-end" slot="panel-end" resizable heading="Panel 1">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator></calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>
  </calcite-shell>`;
H.args = {
  position: "not set"
};
const ce = (e) => H(e);
ce.args = {
  position: "absolute"
};
const N = (e) => t`<calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel slot="panel-start" id="shell-panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
          <calcite-action active text="Layers" indicator icon="layers"></calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Undo" icon="undo"></calcite-action>
          <calcite-action text="Redo" indicator icon="redo"></calcite-action>
          <calcite-action text="Save" disabled icon="save"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" icon="question"></calcite-action>
          <calcite-action text="Settings" indicator icon="gear"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block
        expandable
        heading="Symbology"
        description="Select type, color, and transparency"
        icon-start="map-pin"
      >
        <calcite-notice open>
          <div slot="message">The viewers are going to love this</div>
        </calcite-notice>
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Content">
      <calcite-tabs>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title selected> Watercraft </calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab selected>
          <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
      </calcite-tabs>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-end" heading="Content">
      <calcite-tabs>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title selected> Watercraft </calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab selected>
          <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
      </calcite-tabs>
    </calcite-shell-panel>
  </calcite-shell>`;
N.args = {
  position: "not set"
};
const le = (e) => N(e);
le.args = {
  position: "absolute"
};
const R = (e) => t` <style>
      #viewDiv {
        padding: 0;
        margin: 0;
        height: 100%;
        width: 100%;
        background-color: gray;
      }
    </style>
    <calcite-shell content-behind ${i("style", a(e))}>
      <div id="viewDiv"></div>
      <calcite-shell-panel slot="panel-start" collapse-disabled></calcite-shell-panel>
      <calcite-shell-panel slot="panel-end">
        <calcite-flow slot="custom-content">
          <calcite-flow-item heading="panel header">
            <calcite-button id="button" style="margin-top:20px">open popover</calcite-button>
          </calcite-flow-item>
        </calcite-flow>
      </calcite-shell-panel> </calcite-shell
    ><calcite-popover open reference-element="button" offset-distance="-50" offset-skidding="15" style="z-index: 100">
      <calcite-panel height-scale="m" heading="popover panel header" style="height: 400px;"> </calcite-panel
    ></calcite-popover>`;
R.args = {
  position: "not set"
};
const ne = (e) => R(e);
ne.args = {
  position: "absolute"
};
const W = (e) => t`<calcite-shell ${i("style", a(e))}>
    <calcite-shell-panel collapse-disabled slot="panel-start" id="shell-panel-start" heading="Map">
      <calcite-action-bar slot="action-bar">
        <calcite-action id="target-element" text="Save" icon="save" indicator></calcite-action>
        <calcite-action active icon="map" text="Map"></calcite-action>
        <calcite-action icon="layer" text="Layer"></calcite-action>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>

    <!--  Popover here  -->
    <calcite-popover overlay-positioning="fixed" reference-element="target-element" open
      ><p>This is a popover</p></calcite-popover
    >

    <calcite-shell-panel slot="panel-end" id="shell-panel-end" collapsed>
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Layer" icon="sliders-horizontal"></calcite-action>
        <calcite-action text="Styles" icon="shapes"></calcite-action>
        <calcite-action text="Filter" icon="layer-filter"></calcite-action>
        <calcite-action text="Configure" icon="popup"></calcite-action>
      </calcite-action-bar>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>`;
W.args = {
  position: "not set"
};
const oe = (e) => W(e);
oe.args = {
  position: "absolute"
};
const I = (e) => t` <calcite-shell content-behind ${i("style", a(e))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel display-mode="float-all" slot="panel-start" heading="Layers" >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
     <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end" heading="Configure popup" description="Popular Demographics in the United States (Beta) - County">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
        </calcite-action>
        <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
        <calcite-action text-enabled text="Tables" icon="table" slot="menu-actions"> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Tips" icon="lightbulb" slot="actions-end"> </calcite-action>
      </calcite-action-bar>
       <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-top" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-bottom" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action text="Save" icon="save" indicator> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Feedback" icon="speech-bubble-plus" slot="actions-end"></calcite-action>
        <calcite-action text="What's next" icon="mega-phone" slot="actions-end"></calcite-action>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
  </calcite-shell>`;
I.args = {
  position: "not set"
};
const se = (e) => I(e);
se.args = {
  position: "absolute"
};
const n = (e) => t`<calcite-shell ${i("style", a(e))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      collapse-disabled
      focus-trap-disabled
      slot="panel-start"
      id="shell-panel-start"
      resizable
      width="s"
      heading="Map"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Save" icon="save" indicator text-enabled></calcite-action>
        <calcite-action active icon="map" text="Map" text-enabled></calcite-action>
        <calcite-action icon="layer" text="Layer" text-enabled></calcite-action>
      </calcite-action-bar>
      <calcite-dropdown width="m" overlay-positioning="fixed">
        <calcite-button slot="trigger">Select landform</calcite-button>
        <calcite-dropdown-group group-title="Natural places">
          <calcite-dropdown-item>Mountain</calcite-dropdown-item>
          <calcite-dropdown-item>River</calcite-dropdown-item>
          <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
          <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
          <calcite-dropdown-item>Tundra</calcite-dropdown-item>
          <calcite-dropdown-item>Desert</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
    </calcite-shell-panel>
  </calcite-shell>`;
n.play = async ({
  canvasElement: e
}) => {
  const ge = e.querySelector("calcite-shell"), Ne = e.querySelector("calcite-button[slot='trigger']");
  await ge.componentOnReady(), await Ue.click(Ne);
};
n.parameters = {
  chromatic: {
    delay: 0
  }
};
n.args = {
  position: "not set"
};
const b = (e) => n(e);
b.args = {
  position: "absolute"
};
b.play = n.play;
b.parameters = n.parameters;
const U = (e) => t` <calcite-shell content-behind ${i("style", a(e))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel display-mode="float-all" slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
        <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end" heading="Configure popup" description="Popular Demographics in the United States (Beta) - County">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
        </calcite-action>
        <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
        <calcite-action text-enabled text="Tables" icon="table" slot="menu-actions"> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Tips" icon="lightbulb" slot="actions-end"> </calcite-action>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled display-mode="float-all" slot="panel-top" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-bottom" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action text="Save" icon="save" indicator> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Feedback" icon="speech-bubble-plus" slot="actions-end"></calcite-action>
        <calcite-action text="What's next" icon="mega-phone" slot="actions-end"></calcite-action>
      </calcite-action-bar>
       <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
  </calcite-shell>`;
U.args = {
  position: "not set"
};
const re = (e) => U(e);
re.args = {
  position: "absolute"
};
const v = (e) => t` <calcite-shell content-behind ${i("style", a(e))}>
    <div
      style="
            width:100%;
            height:100%;
            background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
            linear-gradient(-45deg, #ccc 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #ccc 75%),
            linear-gradient(-45deg, transparent 75%, #ccc 75%);
            background-size: 20px 20px;
            background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Panel">
      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-start" heading="Panel">
      <calcite-action-bar overflow-actions-disabled slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01"> </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <p>
            Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus
            facilisis congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc
            hendrerit consequat ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum
            commodo. Congue accumsan magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam
            etiam mus turpis, curabitur nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra
            inceptos scelerisque. Morbi leo libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse
            enim.
          </p>
          <p>
            Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse
            blandit fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida
            fames. Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu
            curae; volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras.
            Bibendum litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis
            pellentesque. Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
          </p>
          <p>
            Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis
            vivamus primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis
            lacinia consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id
            imperdiet magna imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin
            adipiscing lacinia. Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa
            facilisis nibh congue at torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
          </p>
          <p>
            Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
            hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras
            consectetur et enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu
            sed gravida. Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
          </p>
          <p>
            Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique
            pellentesque rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue
            risus bibendum hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue
            consectetur vulputate, nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl
            nunc porttitor, dapibus purus semper. Aenean metus interdum nisl eget. Ipsum nulla.
          </p>
          <p>
            Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi
            ligula nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel
            quisque. Litora porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus
            sollicitudin integer vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem
            litora, feugiat velit habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus
            suscipit sed risus. Pretium non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet
            lacinia nullam ullamcorper egestas fermentum eros imperdiet consectetur? Faucibus fringilla?
          </p>
          <p>
            Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus
            ligula consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum
            eu lorem nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad
            suspendisse maecenas eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam
            himenaeos sem cras velit inceptos nisl metus? Dignissim.
          </p>
          <p>
            Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
            aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
            condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
            varius? Elementum imperdiet suscipit nulla! Primis a leo.
          </p>
          <p>
            Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
            maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien
            hendrerit metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor
            sollicitudin proin. Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit
            semper non. Eu arcu vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
          </p>
          <p>
            Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
            Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor
            posuere. Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor
            risus volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam
            pulvinar mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti
            sociosqu sociosqu magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est
            curabitur!
          </p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
  </calcite-shell>`;
v.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 400
        }
      }
    }
  }
};
v.args = {
  position: "not set"
};
const pe = (e) => v(e);
pe.args = {
  position: "absolute"
};
const x = (e) => t`<style>
      #start,
      #end {
        border: 1px solid red;
      }

      #bottom {
        --calcite-shell-panel-height: 200px;
        --calcite-shell-panel-max-height: 200px;
        --calcite-shell-panel-min-height: 200px;
        border: 1px solid green;
      }

      #viewDiv {
        height: 100%;
        width: 100%;
        background-color: #c3e3cc;
      }</style
    ><calcite-shell content-behind ${i("style", a(e))}>
      <div id="viewDiv"></div>
      <calcite-shell-panel id="start" slot="panel-start" collapse-disabled>Start</calcite-shell-panel>
      <calcite-shell-panel collapse-disabled id="bottom" slot="panel-bottom">
        <div>The panel should fill the entire bottom half of the bounding box.</div>
      </calcite-shell-panel>
      <calcite-shell-panel id="end" slot="panel-end" collapse-disabled>End</calcite-shell-panel>
    </calcite-shell>`;
x.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 1200
        }
      }
    },
    cropToViewport: !0
  }
};
x.args = {
  position: "not set"
};
const ue = (e) => x(e);
ue.args = {
  position: "absolute"
};
const f = (e) => t` <calcite-shell content-behind ${i("style", a(e))}>
    <div
      style="
              width:100%;
              height:100%;
              background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
              linear-gradient(-45deg, #ccc 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #ccc 75%),
              linear-gradient(-45deg, transparent 75%, #ccc 75%);
              background-size: 20px 20px;
              background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div
      slot="panel-bottom"
      style="height:66%; --calcite-shell-panel-max-height: auto;
    --calcite-shell-panel-min-height: auto;
    --calcite-shell-panel-height: auto;"
    >
      <calcite-shell-panel
        collapse-disabled
        display-mode="float-content"
        width="l"
        slot="panel-bottom"
        style="height: 100%;"
        heading="Panel"
      >
        <div style="display: flex; flex-direction: row; height: 100%; width:100%">
          <calcite-action-bar
            overflow-actions-disabled
            style="display: flex; flex-direction: column; height: 100%; border-right: 1px solid var(--calcite-color-border-2); overflow-x: hidden;"
            layout="vertical"
            overlay-positioning="absolute"
            scale="m"
          >
            <slot name="custom-action-top"></slot
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div><calcite-action icon="gear" id="editChart" appearance="solid" scale="m"></calcite-action></div>
              <div>
                <calcite-action id="legend" appearance="solid" disabled scale="m" aria-disabled="true"
                  ><calcite-icon icon="legend" scale="s" flip-rtl aria-hidden="true"></calcite-icon
                ></calcite-action>
              </div>
              <div>
                <calcite-action icon="rotate" id="rotateChart" appearance="solid" scale="m"></calcite-action>
              </div> </calcite-action-group
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div>
                <calcite-action
                  icon="selection-filter"
                  id="filterBySelection"
                  appearance="solid"
                  disabled
                  scale="m"
                  aria-disabled="true"
                ></calcite-action>
              </div>
              <div>
                <calcite-action
                  icon="extent-filter"
                  id="filterByExtent"
                  appearance="solid"
                  scale="m"
                  aria-describedby="calcite-tooltip-4ece6511-9e21-cf51-f2a2-5d94d7ce0b49"
                ></calcite-action>
              </div> </calcite-action-group
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div>
                <calcite-action
                  icon="erase"
                  id="clearSelection"
                  appearance="solid"
                  disabled
                  scale="m"
                  aria-disabled="true"
                ></calcite-action>
              </div>

              <div>
                <calcite-action
                  icon="arrow-right-left"
                  id="switchSelection"
                  appearance="solid"
                  scale="m"
                ></calcite-action>
              </div>
            </calcite-action-group>
            <slot name="custom-action-below"></slot>
          </calcite-action-bar>
          <div
            style="flex-grow: 1;
    overflow-y: hidden;"
          >
            <div style="width: 100%; height: 100%; position: static; left: 0.195313px; top: -0.5px;">
              <img
                alt="placeholder image"
                src="${qe({
  width: 631,
  height: 297
})}"
                width="100%"
                height="100%"
              />
            </div>
          </div>
        </div>
      </calcite-shell-panel>
    </div>
    <calcite-shell-panel collapse-disabled display-mode="float-all" slot="panel-start" heading="Panel">
      <calcite-action-bar overflow-actions-disabled slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01"> </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <p>
            Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus
            facilisis congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc
            hendrerit consequat ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum
            commodo. Congue accumsan magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam
            etiam mus turpis, curabitur nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra
            inceptos scelerisque. Morbi leo libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse
            enim.
          </p>
          <p>
            Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse
            blandit fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida
            fames. Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu
            curae; volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras.
            Bibendum litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis
            pellentesque. Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
          </p>
          <p>
            Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis
            vivamus primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis
            lacinia consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id
            imperdiet magna imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin
            adipiscing lacinia. Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa
            facilisis nibh congue at torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
          </p>
          <p>
            Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
            hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras
            consectetur et enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu
            sed gravida. Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
          </p>
          <p>
            Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique
            pellentesque rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue
            risus bibendum hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue
            consectetur vulputate, nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl
            nunc porttitor, dapibus purus semper. Aenean metus interdum nisl eget. Ipsum nulla.
          </p>
          <p>
            Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi
            ligula nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel
            quisque. Litora porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus
            sollicitudin integer vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem
            litora, feugiat velit habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus
            suscipit sed risus. Pretium non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet
            lacinia nullam ullamcorper egestas fermentum eros imperdiet consectetur? Faucibus fringilla?
          </p>
          <p>
            Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus
            ligula consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum
            eu lorem nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad
            suspendisse maecenas eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam
            himenaeos sem cras velit inceptos nisl metus? Dignissim.
          </p>
          <p>
            Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
            aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
            condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
            varius? Elementum imperdiet suscipit nulla! Primis a leo.
          </p>
          <p>
            Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
            maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien
            hendrerit metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor
            sollicitudin proin. Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit
            semper non. Eu arcu vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
          </p>
          <p>
            Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
            Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor
            posuere. Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor
            risus volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam
            pulvinar mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti
            sociosqu sociosqu magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est
            curabitur!
          </p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
  </calcite-shell>`;
f.parameters = {
  chromatic: {
    modes: {
      specific: {
        viewport: {
          width: 1200,
          height: 400
        }
      }
    }
  }
};
f.args = {
  position: "not set"
};
const He = (e) => t`
  <style>
    calcite-shell {
      position: relative;
      width: 1200px;
      max-width: 90%;
      max-height: 90%;
      height: 600px;
      margin: 0 auto;
    }
    .padded-content {
      padding: 0.75rem;
    }
    .padded-content calcite-notice {
      margin-block-end: 0.75rem;
    }
  </style>
  <main>
    <p class="padded-content">
      <calcite-notice width="full" open>
        <span slot="title">Other page content outside of shell</span>
      </calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua...
    </p>
    ${e()}
    <p class="padded-content">
      <calcite-notice width="full" open>
        <span slot="title">Notice outside of shell</span>
      </calcite-notice>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua...
    </p>
  </main>
`, de = (e) => f(e);
de.args = {
  position: "absolute"
};
const V = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <div slot="header">Header Example</div>
    <calcite-dialog open modal slot="dialogs"
      ><span slot="header-content">Dialog slotted in Shell</span></calcite-dialog
    >
    <calcite-alert open slot="alerts" placement="top-end"
      ><span slot="title">Alert slotted in Shell</span>
    </calcite-alert>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="overlay"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel collapse-disabled id="primary-panel" slot="panel-start" position="start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>

    <calcite-shell-panel slot="panel-end" position="end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>

    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`;
V.decorators = [He];
V.args = {
  position: "not set"
};
const y = (e) => t`
  <calcite-shell ${i("style", a(e))}>
    <div slot="header">Header Example</div>
    <calcite-dialog
      slot="dialogs"
      modal
      open
      placement="${e.dialogPlacement}"
      style="--calcite-dialog-size-x: ${e.dialogWidth}; --calcite-dialog-size-y: ${e.dialogHeight}"
    >
      <h3 slot="header-content">Test custom dialog sizes in slotted dialog in shell</h3>
      Expected behavior: none: css var for height + width adhered to. Below width, goes to fullscreen. fullscreen:
      ignores css var for height + width. docked: css var for height + width adhered to. Below width, docks, with
      provided height
      <calcite-button slot="secondary" width="full" appearance="outline">Cancel</calcite-button>
    </calcite-dialog>
    <calcite-alert open slot="alerts" placement="top-end"
      ><span slot="title">Alert slotted in Shell</span>
    </calcite-alert>
    <calcite-shell-panel collapse-disabled slot="panel-start" position="start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>

    <calcite-shell-panel slot="panel-end" position="end" heading="Main content">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>

    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
`, O = (e) => t`
  <h3>layout="vertical" & display-mode="float-all" & height="s"</h3>
  <div style="position:relative; height: 180px">
    <calcite-shell ${i("style", a(e))}>
      <calcite-shell-panel layout="vertical" display-mode="float-all" height="s" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
  <br />
  <h3>layout="horizontal" & display-mode="float-all" & height="m"</h3>
  <div style="position:relative; height: 280px">
    <calcite-shell ${i("style", a(e))}>
      <calcite-shell-panel layout="horizontal" display-mode="float-all" height="m" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
  <br/ >
  <h3>layout="vertical" & display-mode="float-all" & height="l"</h3>
  <div style="position:relative; height: 350px">
    <calcite-shell ${i("style", a(e))}>
      <calcite-shell-panel layout="vertical" display-mode="float-all" height="l" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
`;
O.args = {
  position: "not set"
};
const me = (e) => O(e);
me.args = {
  position: "absolute"
};
const he = (e) => t`
  <style>
    .corner-radius-and-box-shadow {
      display: grid;
      gap: var(--calcite-space-3xl);
      padding: var(--calcite-space-3xl);
    }
    .corner-radius-and-box-shadow > calcite-shell {
      position: relative;
      inline-size: auto;
      block-size: auto;
    }
  </style>
  <div class="corner-radius-and-box-shadow">
    <calcite-shell style="${a(e)}--calcite-shell-corner-radius: var(--calcite-size-xs);">
      ${q}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${s}</calcite-shell-panel
      >
      ${l}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${c}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${o}</calcite-shell-panel
      >
      ${k}
    </calcite-shell>
    <calcite-shell
      style="${a(e)}--calcite-shell-corner-radius: var(--calcite-size-xs); overflow: hidden;"
    >
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${ze}</calcite-shell-panel
      >
      ${l}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${c}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${o}</calcite-shell-panel
      >
    </calcite-shell>
    <calcite-shell style="${a(e)}--calcite-shell-shadow: var(--calcite-shadow-md);">
      ${q}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${s}</calcite-shell-panel
      >
      ${l}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${c}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${o}</calcite-shell-panel
      >
      ${k}
    </calcite-shell>
    <calcite-shell style="${a(e)}--calcite-shell-shadow: var(--calcite-shadow-md);">
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${s}</calcite-shell-panel
      >
      ${l}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${c}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${o}</calcite-shell-panel
      >
    </calcite-shell>
    <calcite-shell
      style="${a(e)}--calcite-shell-corner-radius: var(--calcite-size-xs); --calcite-shell-shadow: var(--calcite-shadow-md);"
    >
      ${q}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${s}</calcite-shell-panel
      >
      ${l}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${c}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${o}</calcite-shell-panel
      >
      ${k}
    </calcite-shell>
    <calcite-shell
      style="${a(e)}--calcite-shell-corner-radius: var(--calcite-size-xs); --calcite-shell-shadow: var(--calcite-shadow-md); overflow: hidden;"
    >
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >${ze}</calcite-shell-panel
      >
      ${l}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >${c}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >${o}</calcite-shell-panel
      >
    </calcite-shell>
  </div>
`, ye = () => t`
  <style>
    .panel-borders {
      display: grid;
      padding: var(--calcite-space-3xl);
    }
    .panel-borders > calcite-shell {
      position: relative;
      inline-size: auto;
      block-size: auto;
      --calcite-shell-border-color: var(--calcite-color-brand);
    }
  </style>
  <div class="panel-borders">
    <calcite-shell>
      <calcite-shell-panel collapse-disabled heading="Layers" slot="panel-start">
        ${Se}
        <p>Population density</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled heading="Legend" resizable slot="panel-end">
        ${Pe}
        <p>People per square kilometer</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled display-mode="float-content" heading="Map tools" slot="panel-top">
        <calcite-action-bar slot="action-bar">
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-bar>
        <p>Distance and area</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled heading="Results" resizable slot="panel-bottom">
        <p>Selected features</p>
      </calcite-shell-panel>
      <calcite-panel heading="Map">
        <p>Map content</p>
      </calcite-panel>
    </calcite-shell>
  </div>
`;
y.args = {
  position: "not set",
  dialogPlacement: "center",
  dialogHeight: "300px",
  dialogWidth: "800px"
};
y.argTypes = {
  dialogPlacement: {
    control: {
      type: "select"
    },
    options: Ve.values
  },
  dialogWidth: {
    control: "text"
  },
  dialogHeight: {
    control: "text"
  }
};
y.decorators = [He];
he.args = {
  position: "not set"
};
P.parameters = {
  ...P.parameters,
  docs: {
    ...P.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell
    \${boolean("content-behind", args.contentBehind)}
    \${optionalAttribute("style", shellPositionStyle(args))}
  >
    \${headerHTML}
    <calcite-shell-panel
      collapse-disabled
      slot="panel-start"
      \${boolean("collapsed", args.collapsed)}
      display-mode="\${args.displayMode}"
      \${boolean("resizable", args.resizable)}
      heading="Advanced panel example"
    >
      \${advancedLeadingPanelHTML}
    </calcite-shell-panel>
    \${contentHTML}
    <calcite-shell-panel
      collapse-disabled
      display-mode="\${args.displayMode}"
      height="\${args.height}"
      position="\${args.centerPanelPosition}"
      slot="panel-bottom"
      heading="Center row content"
    >
      \${centerPanelHTML}
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-end"
      \${boolean("collapsed", args.collapsed)}
      display-mode="\${args.displayMode}"
      \${boolean("resizable", args.resizable)}
    >
      \${advancedTrailingPanelHTMl}
    </calcite-shell-panel>
    \${footerHTML}
  </calcite-shell>
\``,
      ...P.parameters?.docs?.source
    }
  }
};
G.parameters = {
  ...G.parameters,
  docs: {
    ...G.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => simple(args)",
      ...G.parameters?.docs?.source
    }
  }
};
be.parameters = {
  ...be.parameters,
  docs: {
    ...be.parameters?.docs,
    source: {
      originalSource: '(): string => html`\n  <calcite-shell style="${shellAbsolutePositionStyle}">\n    <calcite-shell-panel collapsed heading="Tools" slot="panel-start"> ${leadingPanelHTML} </calcite-shell-panel>\n    ${contentHTML}\n  </calcite-shell>\n`',
      ...be.parameters?.docs?.source
    }
  }
};
ve.parameters = {
  ...ve.parameters,
  docs: {
    ...ve.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .shell-panel-header-slots {
      --calcite-shell-panel-text-color: var(--calcite-color-brand);
      --calcite-shell-panel-background-color: var(--calcite-color-foreground-3);
      --calcite-shell-panel-header-background-color: var(--calcite-color-background);
      --calcite-shell-panel-heading-text-color: var(--calcite-color-status-success);
      --calcite-shell-panel-description-text-color: var(--calcite-color-text-1);
      --calcite-shell-panel-icon-color: var(--calcite-color-brand);
      --calcite-shell-panel-header-top-space: var(--calcite-space-lg);
      --calcite-shell-panel-space: var(--calcite-space-md);
      --calcite-shell-panel-footer-background-color: var(--calcite-color-foreground-2);
      --calcite-shell-panel-footer-space: var(--calcite-space-xl);
    }
  </style>
  <calcite-shell style="\${shellAbsolutePositionStyle}">
    <calcite-shell-panel
      class="shell-panel-header-slots"
      heading-level="2"
      icon="layers"
      menu-open
      menu-placement="bottom-start"
      slot="panel-start"
      top-layer-disabled
    >
      <div slot="header-top">Map tools</div>
      <span slot="heading"><strong>Layers</strong></span>
      <span slot="description">Manage the layers in this map.</span>
      <calcite-action icon="gear" slot="header-menu-actions" text="Layer settings"></calcite-action>
      <calcite-action-bar layout="horizontal" slot="content-top">
        <calcite-action icon="plus" text="Add layer"></calcite-action>
      </calcite-action-bar>
      <p>Layer content</p>
      <calcite-panel heading="Nested layer">
        <p>This panel inherits the Shell Panel styles.</p>
        <calcite-button slot="footer">Edit layer</calcite-button>
      </calcite-panel>
      <calcite-button slot="footer">Add layer</calcite-button>
    </calcite-shell-panel>
    <calcite-shell-panel focus-trap-disabled heading="Tools" slot="panel-end">
      <span slot="heading"></span>
      <p>An empty heading slot falls back to the heading property.</p>
    </calcite-shell-panel>
    \${contentHTML}
  </calcite-shell>
\``,
      ...ve.parameters?.docs?.source
    }
  }
};
xe.parameters = {
  ...xe.parameters,
  docs: {
    ...xe.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .shell-panel-custom-content-full-height {
      position: relative;
      inline-size: 100%;
      block-size: 100vh;
    }

    .shell-panel-custom-content-full-height calcite-panel[slot="custom-content"] {
      --calcite-panel-background-color: var(--calcite-color-foreground-2);
    }
  </style>
  <div class="shell-panel-custom-content-full-height">
    <calcite-shell style="block-size: 100%;">
      <calcite-shell-panel collapse-disabled slot="panel-start" width="s">
        <calcite-panel heading="Full-height custom content" slot="custom-content">
          <p>This custom panel should fill the Shell Panel's full content height.</p>
        </calcite-panel>
      </calcite-shell-panel>
      <calcite-panel heading="Map">Map content</calcite-panel>
    </calcite-shell>
  </div>
\``,
      ...xe.parameters?.docs?.source
    }
  }
};
fe.parameters = {
  ...fe.parameters,
  docs: {
    ...fe.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-shell style="\${shellAbsolutePositionStyle}">
    <calcite-shell-panel disabled heading="Layers" slot="panel-start">
      <calcite-button>Add layer</calcite-button>
    </calcite-shell-panel>
    \${contentHTML}
  </calcite-shell>
\``,
      ...fe.parameters?.docs?.source
    }
  }
};
j.parameters = {
  ...j.parameters,
  docs: {
    ...j.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <h1>Full Resize Horizontal</h1>
  \${fullResizeHorizontal(fullResizeArgs)}
  <h1>Full Resize Horizontal Float</h1>
  \${fullResizeHorizontalFloat(fullResizeArgs)}
  <h1>Full Resize Horizontal Float All</h1>
  \${fullResizeHorizontalFloatAll(fullResizeArgs)}
  <h1>Full Resize Vertical</h1>
  \${fullResizeVertical(fullResizeArgs)}
  <h1>Full Resize Vertical Float</h1>
  \${fullResizeVerticalFloat(fullResizeArgs)}
  <h1>Full Resize Vertical Float All</h1>
  \${fullResizeVerticalFloatAll(fullResizeArgs)}
\``,
      ...j.parameters?.docs?.source
    }
  }
};
r.parameters = {
  ...r.parameters,
  docs: {
    ...r.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
\``,
      ...r.parameters?.docs?.source
    }
  }
};
p.parameters = {
  ...p.parameters,
  docs: {
    ...p.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
\``,
      ...p.parameters?.docs?.source
    }
  }
};
u.parameters = {
  ...u.parameters,
  docs: {
    ...u.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-start"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-end"
      resizable
      style="
        --calcite-shell-panel-min-width: 0;
        --calcite-shell-panel-max-width: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
\``,
      ...u.parameters?.docs?.source
    }
  }
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
\``,
      ...d.parameters?.docs?.source
    }
  }
};
m.parameters = {
  ...m.parameters,
  docs: {
    ...m.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-content"
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
\``,
      ...m.parameters?.docs?.source
    }
  }
};
h.parameters = {
  ...h.parameters,
  docs: {
    ...h.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-top"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel
      display-mode="float-all"
      slot="panel-bottom"
      resizable
      style="
        --calcite-shell-panel-min-height: 0;
        --calcite-shell-panel-max-height: 100%;
      "
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <calcite-block heading="Symbology" description="Select type, color, and transparency" icon-start="map-pin">
      </calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>
\``,
      ...h.parameters?.docs?.source
    }
  }
};
g.parameters = {
  ...g.parameters,
  docs: {
    ...g.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell dir="rtl" class="calcite-mode-dark" \${optionalAttribute("style", shellPositionStyle(args))}>
    \${headerHTML}
    <calcite-shell-panel collapse-disabled slot="panel-start" display-mode="dock" heading="Advanced panel example">
      \${advancedLeadingPanelHTML}
    </calcite-shell-panel>
    \${contentHTML}
    <calcite-shell-panel collapse-disabled height="s" slot="panel-bottom" heading="Center row content">
      \${centerPanelHTML}
    </calcite-shell-panel>
    \${contentHTML}
    <calcite-shell-panel slot="panel-end" display-mode="dock"> \${advancedTrailingPanelHTMl} </calcite-shell-panel>
    \${footerHTML}
  </calcite-shell>
\``,
      ...g.parameters?.docs?.source
    }
  }
};
A.parameters = {
  ...A.parameters,
  docs: {
    ...A.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => darkModeRTL(args)",
      ...A.parameters?.docs?.source
    }
  }
};
Z.parameters = {
  ...Z.parameters,
  docs: {
    ...Z.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => closedPanelsHtml(args)",
      ...Z.parameters?.docs?.source
    }
  }
};
Y.parameters = {
  ...Y.parameters,
  docs: {
    ...Y.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => closedPanelsHtml(args)",
      ...Y.parameters?.docs?.source
    }
  }
};
Q.parameters = {
  ...Q.parameters,
  docs: {
    ...Q.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => endPanelHtml(args)",
      ...Q.parameters?.docs?.source
    }
  }
};
K.parameters = {
  ...K.parameters,
  docs: {
    ...K.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => endPanelHtml(args)",
      ...K.parameters?.docs?.source
    }
  }
};
C.parameters = {
  ...C.parameters,
  docs: {
    ...C.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <h1>Slotted Dialog And Alert</h1>
  \${slottedDialogAndAlert(args)}
  <h1>Slotted Sheet Overlay</h1>
  \${slottedSheetOverlay(args)}
  <h1>Slotted Sheet Float</h1>
  \${slottedSheetFloat(args)}
  <h1>Slotted Sheet Float Content</h1>
  \${slottedSheetFloatContent(args)}
  <h1>Slotted Panel Top</h1>
  \${slottedPanelTop(args)}
  <h1>Slotted Panel Bottom</h1>
  \${slottedPanelBottom(args)}
  <h1>Slotted Panel Top And Bottom</h1>
  \${slottedPanelTopAndBottom(args)}
  <h1>Slotted Panel Top And Bottom And Sides</h1>
  \${slottedPanelTopAndBottomAndSides(args)}
\``,
      ...C.parameters?.docs?.source
    }
  }
};
L.parameters = {
  ...L.parameters,
  docs: {
    ...L.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
    \${headerHTML}
    <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
      >\${leadingPanelHTML}</calcite-shell-panel
    >
    \${contentHTML}
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >\${centerPanelHTML}</calcite-shell-panel
    >
    <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
      >\${trailingPanelHTML}</calcite-shell-panel
    >
    \${footerHTML}
  </calcite-shell>\``,
      ...L.parameters?.docs?.source
    }
  }
};
J.parameters = {
  ...J.parameters,
  docs: {
    ...J.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => contentBehind(args)",
      ...J.parameters?.docs?.source
    }
  }
};
X.parameters = {
  ...X.parameters,
  docs: {
    ...X.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => contentBehindPanelBottomHtml(args)",
      ...X.parameters?.docs?.source
    }
  }
};
$.parameters = {
  ...$.parameters,
  docs: {
    ...$.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
    \${headerHTML}
    <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
      >\${leadingPanelHTML}</calcite-shell-panel
    >
    \${contentHTML}
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
      >\${centerPanelWithActionBarHTML}</calcite-shell-panel
    >
    <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
      >\${trailingPanelHTML}</calcite-shell-panel
    >
    \${footerHTML}
  </calcite-shell>\``,
      ...$.parameters?.docs?.source
    }
  }
};
ee.parameters = {
  ...ee.parameters,
  docs: {
    ...ee.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => shellCenterRowWithActionBar(args)",
      ...ee.parameters?.docs?.source
    }
  }
};
T.parameters = {
  ...T.parameters,
  docs: {
    ...T.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <calcite-shell
      style="\${shellPositionStyle(args)}
height:400px;
position:relative;
"
    >
      <calcite-shell-panel slot="panel-start" collapsed>
        <calcite-action-bar slot="action-bar">
          <calcite-tooltip slot="expand-tooltip">Expand</calcite-tooltip>
        </calcite-action-bar>
      </calcite-shell-panel>
      <calcite-shell-panel slot="panel-bottom" collapse-disabled>
        <div style="height: 100%; width: 600px; background-color: black;"></div>
      </calcite-shell-panel>
    </calcite-shell>
    <script>
      document.addEventListener("DOMContentLoaded", () => {
        document.querySelector("calcite-tooltip").open = true;
      });
    <\/script>\``,
      ...T.parameters?.docs?.source
    }
  }
};
M.parameters = {
  ...M.parameters,
  docs: {
    ...M.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell
    style="\${shellPositionStyle(args)}
width:100%;
height:500px;
max-height:80%;
position:relative;
"
  >
    <calcite-shell-panel collapse-disabled resizable slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Start Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
        >
          <p>End Panel</p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel resizable slot="panel-top" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Top Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-bottom" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Bottom Panel</p>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...M.parameters?.docs?.source
    }
  }
};
z.parameters = {
  ...z.parameters,
  docs: {
    ...z.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell
    dir="rtl"
    style="\${shellPositionStyle(args)}
width:100%;
height:500px;
max-height:80%;
position:relative;
"
  >
    <calcite-shell-panel collapse-disabled resizable slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Start Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
        >
          <p>End Panel</p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel resizable slot="panel-top" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Top Panel</p>
    </calcite-shell-panel>
    <calcite-shell-panel resizable slot="panel-bottom" collapse-disabled>
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <p>Bottom Panel</p>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...z.parameters?.docs?.source
    }
  }
};
F.parameters = {
  ...F.parameters,
  docs: {
    ...F.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell
    style="\${shellPositionStyle(args)}
width:800px;
height:600px;
position:relative;
"
  >
    <calcite-shell-panel
      collapse-disabled
      display-mode="overlay"
      resizable
      id="primary-panel"
      slot="panel-start"
      heading="Layers"
    >
      <calcite-action-bar slot="action-bar" class="calcite-mode-dark">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-fab slot="fab" id="layer-fab" text="Add layers"></calcite-fab>
      <calcite-tooltip reference-element="layer-fab">Add layers</calcite-tooltip>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="overlay" resizable slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content" id="flow">
        <calcite-flow-item
          heading="Configure popup"
          description="Popular Demographics in the United States (Beta) - County"
          width-scale="m"
        >
          <calcite-action slot="header-actions-end" icon="x" text="Close"> </calcite-action>
          <calcite-block heading="Title" description="County: {NAME}" expandable icon-start="title">
            <div class="combo-control">
              <div class="combo-button">
                <button class="combo-button__main">County: {NAME}</button>
                <calcite-action label="code icon" class="combo-action" scale="s" icon="code"></calcite-action>
              </div>
            </div>
          </calcite-block>
          <calcite-block-group drag-enabled label="Attributes">
            <calcite-block heading="Attributes" description="2/98" expandable icon-start="feature-details">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <calcite-list drag-enabled>
                <calcite-list-item
                  label="2018 Total Households (Esri)"
                  value="Households"
                  description="{TOTHH_CY}"
                ></calcite-list-item>
                <calcite-list-item
                  label="2018 Average Household Size (Esri)"
                  value="Household"
                  description="{AVGHHSZ_CY}"
                ></calcite-list-item>
              </calcite-list>
              <div class="row">
                <calcite-button id="attribute-add" round icon="plus" scale="s" width="full" kind="neutral"
                  >Select attributes</calcite-button
                >
              </div>
            </calcite-block>
            <calcite-block heading="Image" expandable icon-start="image">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <section class="form-section">
                <label>
                  URL
                  <input type="text" value="https://ca-times.brightspotcdn.com/dims4/default/" />
                </label>
              </section>
              <calcite-block-section text="Options">
                <section class="form-section">
                  <label>
                    Title
                    <input type="text" placeholder="My cool title" />
                  </label>
                  <label>
                    Caption
                    <input type="text" placeholder="My cool caption" />
                  </label>
                  <label>
                    State
                    <select placeholder="My cool caption">
                      <option value="Denial">Denial</option>
                      <option value="Grace">Grace</option>
                      <option value="Confusion">Confusion</option>
                    </select>
                  </label>
                </section>
              </calcite-block-section>
              <calcite-block-section text="Advanced options">
                <section class="form-section">
                  <label>
                    Title
                    <input type="text" placeholder="My cool title" />
                  </label>
                  <label>
                    Caption
                    <input type="text" placeholder="My cool caption" />
                  </label>
                  <label>
                    State
                    <select placeholder="My cool caption">
                      <option value="Denial">Denial</option>
                      <option value="Grace">Grace</option>
                      <option value="Confusion">Confusion</option>
                    </select>
                  </label>
                </section>
              </calcite-block-section>
            </calcite-block>
            <calcite-block heading="Text" description="Cool. he {expression/..." expandable icon-start="image">
              <calcite-action label="ellipsis" slot="actions-end" icon="ellipsis" scale="m"></calcite-action>
              <button class="multiline-button">Cool. he {expression/expr1} population is {expression/expr2}%...</button>
            </calcite-block>
          </calcite-block-group>
          <calcite-fab slot="fab" id="label-fab" text="Add label class"></calcite-fab>
          <calcite-tooltip reference-element="label-fab"> Add label class </calcite-tooltip>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      collapse-disabled
      collapsed
      display-mode="overlay"
      resizable
      slot="panel-top"
      heading="Example"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      Example
    </calcite-shell-panel>
    <calcite-shell-panel
      collapse-disabled
      collapsed
      display-mode="overlay"
      resizable
      slot="panel-bottom"
      heading="Example"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      Example
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...F.parameters?.docs?.source
    }
  }
};
B.parameters = {
  ...B.parameters,
  docs: {
    ...B.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel collapse-disabled slot="panel-end" width="l" resizable heading="Map Options">
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Save" icon="save" indicator></calcite-action>
        <calcite-action active icon="map" text="Map"></calcite-action>
        <calcite-action icon="layer" text="Layer"></calcite-action>
      </calcite-action-bar>
      <calcite-button width="half" slot="footer"> Next </calcite-button>
      <calcite-block
        expandable
        heading="Layer effects"
        description="Adjust blur, highlight, and more"
        icon-start="effects"
      >
        <calcite-notice open>
          <div slot="message">Use layer effects sparingly, for emphasis</div>
        </calcite-notice>
      </calcite-block>
      <calcite-block
        expandable
        heading="Symbology"
        description="Select type, color, and transparency"
        icon-start="map-pin"
      >
        <calcite-notice open>
          <div slot="message">The viewers are going to love this</div>
        </calcite-notice>
      </calcite-block>
      <calcite-fab slot="fab"></calcite-fab>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...B.parameters?.docs?.source
    }
  }
};
te.parameters = {
  ...te.parameters,
  docs: {
    ...te.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => panelEndWithPositionStart(args)",
      ...te.parameters?.docs?.source
    }
  }
};
E.parameters = {
  ...E.parameters,
  docs: {
    ...E.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-top" display-mode="float-all" width="m" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled layout="horizontal" overlay-positioning="absolute">
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Save" icon="save" indicator appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="map" text="New" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="collection" text="Open" appearance="solid" scale="m"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action icon="layers" text="Layers" active appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="legend" text="Legend" appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks" appearance="solid" scale="m"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Share" icon="share" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="Print" icon="print" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end" layout="horizontal" overlay-positioning="absolute">
          <calcite-action text="Feedback" icon="speech-bubble-plus" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">
        <calcite-block expanded heading="Preview display-mode" overlay-positioning="absolute">
          <calcite-chip-group id="chip-group-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="dock" appearance="solid" kind="neutral" scale="m">dock</calcite-chip>
            <calcite-chip value="float-content" appearance="solid" kind="neutral" scale="m">float content</calcite-chip>
            <calcite-chip value="overlay" appearance="solid" kind="neutral" scale="m">overlay</calcite-chip>
            <calcite-chip value="float-all" appearance="solid" kind="neutral" scale="m" selected
              >float all</calcite-chip
            >
          </calcite-chip-group>
          <calcite-chip-group id="chip-layout-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="vertical" appearance="solid" kind="neutral" scale="m">Vertical</calcite-chip>
            <calcite-chip selected value="horizontal" appearance="solid" kind="neutral" scale="m"
              >Horizontal</calcite-chip
            >
          </calcite-chip-group>
          <div class="tall-content-example" style="display: none"></div>
        </calcite-block>
      </div>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...E.parameters?.docs?.source
    }
  }
};
ae.parameters = {
  ...ae.parameters,
  docs: {
    ...ae.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => panelTopFloatHorizontal(args)",
      ...ae.parameters?.docs?.source
    }
  }
};
D.parameters = {
  ...D.parameters,
  docs: {
    ...D.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-top" display-mode="float-all" width="m" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled layout="vertical" overlay-positioning="absolute">
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Save" icon="save" indicator appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="map" text="New" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action icon="collection" text="Open" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action icon="layers" text="Layers" active appearance="solid" scale="m"> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action icon="legend" text="Legend" appearance="solid" scale="m" text-enabled slot="menu-actions">
          </calcite-action>
          <calcite-action
            icon="bookmark"
            text="Bookmarks"
            appearance="solid"
            scale="m"
            text-enabled
            slot="menu-actions"
          >
          </calcite-action>
        </calcite-action-group>
        <calcite-action-group layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Share" icon="share" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="Print" icon="print" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end" layout="vertical" overlay-positioning="absolute">
          <calcite-action text="Feedback" icon="speech-bubble-plus" appearance="solid" scale="m"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone" appearance="solid" scale="m"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">
        <calcite-block expanded heading="Preview display-mode" overlay-positioning="absolute">
          <calcite-chip-group id="chip-group-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="dock" appearance="solid" kind="neutral" scale="m">dock</calcite-chip>
            <calcite-chip value="float-content" appearance="solid" kind="neutral" scale="m">float content</calcite-chip>
            <calcite-chip value="overlay" appearance="solid" kind="neutral" scale="m">overlay</calcite-chip>
            <calcite-chip value="float-all" appearance="solid" kind="neutral" scale="m" selected
              >float all</calcite-chip
            >
          </calcite-chip-group>
          <calcite-chip-group id="chip-layout-panel-top" selection-mode="single-persist" scale="m">
            <calcite-chip value="vertical" appearance="solid" kind="neutral" scale="m" selected>Vertical</calcite-chip>
            <calcite-chip value="horizontal" appearance="solid" kind="neutral" scale="m">Horizontal</calcite-chip>
          </calcite-chip-group>
          <div class="tall-content-example" style="display: none"></div>
        </calcite-block>
      </div>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...D.parameters?.docs?.source
    }
  }
};
ie.parameters = {
  ...ie.parameters,
  docs: {
    ...ie.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => panelTopFloatVertical(args)",
      ...ie.parameters?.docs?.source
    }
  }
};
H.parameters = {
  ...H.parameters,
  docs: {
    ...H.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel collapse-disabled id="panel-start" slot="panel-start" resizable heading="Panel 1">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator></calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>
    <calcite-panel heading="Main content"></calcite-panel>
    <calcite-shell-panel collapse-disabled id="panel-end" slot="panel-end" resizable heading="Panel 1">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator></calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...H.parameters?.docs?.source
    }
  }
};
ce.parameters = {
  ...ce.parameters,
  docs: {
    ...ce.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => resizeHandlePositioning(args)",
      ...ce.parameters?.docs?.source
    }
  }
};
N.parameters = {
  ...N.parameters,
  docs: {
    ...N.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel slot="panel-start" id="shell-panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Add" icon="plus"></calcite-action>
          <calcite-action active text="Layers" indicator icon="layers"></calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Undo" icon="undo"></calcite-action>
          <calcite-action text="Redo" indicator icon="redo"></calcite-action>
          <calcite-action text="Save" disabled icon="save"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" icon="question"></calcite-action>
          <calcite-action text="Settings" indicator icon="gear"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block
        expandable
        heading="Symbology"
        description="Select type, color, and transparency"
        icon-start="map-pin"
      >
        <calcite-notice open>
          <div slot="message">The viewers are going to love this</div>
        </calcite-notice>
      </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Content">
      <calcite-tabs>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title selected> Watercraft </calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab selected>
          <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
      </calcite-tabs>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-end" heading="Content">
      <calcite-tabs>
        <calcite-tab-nav slot="title-group">
          <calcite-tab-title selected> Watercraft </calcite-tab-title>
          <calcite-tab-title>Automobiles</calcite-tab-title>
          <calcite-tab-title>Aircraft</calcite-tab-title>
        </calcite-tab-nav>
        <calcite-tab selected>
          <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
          </calcite-notice>
        </calcite-tab>
        <calcite-tab>
          <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
          </calcite-notice>
        </calcite-tab>
      </calcite-tabs>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...N.parameters?.docs?.source
    }
  }
};
le.parameters = {
  ...le.parameters,
  docs: {
    ...le.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => shellPanelWithTabs(args)",
      ...le.parameters?.docs?.source
    }
  }
};
R.parameters = {
  ...R.parameters,
  docs: {
    ...R.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <style>
      #viewDiv {
        padding: 0;
        margin: 0;
        height: 100%;
        width: 100%;
        background-color: gray;
      }
    </style>
    <calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
      <div id="viewDiv"></div>
      <calcite-shell-panel slot="panel-start" collapse-disabled></calcite-shell-panel>
      <calcite-shell-panel slot="panel-end">
        <calcite-flow slot="custom-content">
          <calcite-flow-item heading="panel header">
            <calcite-button id="button" style="margin-top:20px">open popover</calcite-button>
          </calcite-flow-item>
        </calcite-flow>
      </calcite-shell-panel> </calcite-shell
    ><calcite-popover open reference-element="button" offset-distance="-50" offset-skidding="15" style="z-index: 100">
      <calcite-panel height-scale="m" heading="popover panel header" style="height: 400px;"> </calcite-panel
    ></calcite-popover>\``,
      ...R.parameters?.docs?.source
    }
  }
};
ne.parameters = {
  ...ne.parameters,
  docs: {
    ...ne.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => panelWithPopoverZIndex(args)",
      ...ne.parameters?.docs?.source
    }
  }
};
W.parameters = {
  ...W.parameters,
  docs: {
    ...W.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <calcite-shell-panel collapse-disabled slot="panel-start" id="shell-panel-start" heading="Map">
      <calcite-action-bar slot="action-bar">
        <calcite-action id="target-element" text="Save" icon="save" indicator></calcite-action>
        <calcite-action active icon="map" text="Map"></calcite-action>
        <calcite-action icon="layer" text="Layer"></calcite-action>
      </calcite-action-bar>
      <calcite-block heading="Block 1" expandable></calcite-block>
    </calcite-shell-panel>

    <!--  Popover here  -->
    <calcite-popover overlay-positioning="fixed" reference-element="target-element" open
      ><p>This is a popover</p></calcite-popover
    >

    <calcite-shell-panel slot="panel-end" id="shell-panel-end" collapsed>
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Layer" icon="sliders-horizontal"></calcite-action>
        <calcite-action text="Styles" icon="shapes"></calcite-action>
        <calcite-action text="Filter" icon="layer-filter"></calcite-action>
        <calcite-action text="Configure" icon="popup"></calcite-action>
      </calcite-action-bar>
    </calcite-shell-panel>
    <calcite-panel heading="Content"></calcite-panel>
  </calcite-shell>\``,
      ...W.parameters?.docs?.source
    }
  }
};
oe.parameters = {
  ...oe.parameters,
  docs: {
    ...oe.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => popoverZIndex(args)",
      ...oe.parameters?.docs?.source
    }
  }
};
I.parameters = {
  ...I.parameters,
  docs: {
    ...I.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel display-mode="float-all" slot="panel-start" heading="Layers" >
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
     <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end" heading="Configure popup" description="Popular Demographics in the United States (Beta) - County">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
        </calcite-action>
        <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
        <calcite-action text-enabled text="Tables" icon="table" slot="menu-actions"> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Tips" icon="lightbulb" slot="actions-end"> </calcite-action>
      </calcite-action-bar>
       <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-top" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-bottom" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action text="Save" icon="save" indicator> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Feedback" icon="speech-bubble-plus" slot="actions-end"></calcite-action>
        <calcite-action text="What's next" icon="mega-phone" slot="actions-end"></calcite-action>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...I.parameters?.docs?.source
    }
  }
};
se.parameters = {
  ...se.parameters,
  docs: {
    ...se.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => floatAllArrangements(args)",
      ...se.parameters?.docs?.source
    }
  }
};
n.parameters = {
  ...n.parameters,
  docs: {
    ...n.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel
      collapse-disabled
      focus-trap-disabled
      slot="panel-start"
      id="shell-panel-start"
      resizable
      width="s"
      heading="Map"
    >
      <calcite-action-bar slot="action-bar">
        <calcite-action text="Save" icon="save" indicator text-enabled></calcite-action>
        <calcite-action active icon="map" text="Map" text-enabled></calcite-action>
        <calcite-action icon="layer" text="Layer" text-enabled></calcite-action>
      </calcite-action-bar>
      <calcite-dropdown width="m" overlay-positioning="fixed">
        <calcite-button slot="trigger">Select landform</calcite-button>
        <calcite-dropdown-group group-title="Natural places">
          <calcite-dropdown-item>Mountain</calcite-dropdown-item>
          <calcite-dropdown-item>River</calcite-dropdown-item>
          <calcite-dropdown-item>Waterfall</calcite-dropdown-item>
          <calcite-dropdown-item>Rainforest</calcite-dropdown-item>
          <calcite-dropdown-item>Tundra</calcite-dropdown-item>
          <calcite-dropdown-item>Desert</calcite-dropdown-item>
        </calcite-dropdown-group>
      </calcite-dropdown>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...n.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => resizableShellPanelWithDropdown(args)",
      ...b.parameters?.docs?.source
    }
  }
};
U.parameters = {
  ...U.parameters,
  docs: {
    ...U.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
      width:100%;
      height:100%;
      background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel display-mode="float-all" slot="panel-start" heading="Layers">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
        <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end" heading="Configure popup" description="Popular Demographics in the United States (Beta) - County">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
        </calcite-action>
        <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
        <calcite-action text-enabled text="Tables" icon="table" slot="menu-actions"> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Tips" icon="lightbulb" slot="actions-end"> </calcite-action>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled display-mode="float-all" slot="panel-top" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-bottom" heading="Example">
      <calcite-action-bar slot="action-bar" expand-toggle-disabled>
        <calcite-action text="Save" icon="save" indicator> </calcite-action>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action text="Feedback" icon="speech-bubble-plus" slot="actions-end"></calcite-action>
        <calcite-action text="What's next" icon="mega-phone" slot="actions-end"></calcite-action>
      </calcite-action-bar>
       <calcite-block expanded heading="Preview display-mode"> </calcite-block>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...U.parameters?.docs?.source
    }
  }
};
re.parameters = {
  ...re.parameters,
  docs: {
    ...re.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => floatAllArrangementsStart(args)",
      ...re.parameters?.docs?.source
    }
  }
};
v.parameters = {
  ...v.parameters,
  docs: {
    ...v.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
            width:100%;
            height:100%;
            background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
            linear-gradient(-45deg, #ccc 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #ccc 75%),
            linear-gradient(-45deg, transparent 75%, #ccc 75%);
            background-size: 20px 20px;
            background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Panel">
      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel collapse-disabled slot="panel-start" heading="Panel">
      <calcite-action-bar overflow-actions-disabled slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01"> </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <p>
            Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus
            facilisis congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc
            hendrerit consequat ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum
            commodo. Congue accumsan magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam
            etiam mus turpis, curabitur nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra
            inceptos scelerisque. Morbi leo libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse
            enim.
          </p>
          <p>
            Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse
            blandit fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida
            fames. Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu
            curae; volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras.
            Bibendum litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis
            pellentesque. Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
          </p>
          <p>
            Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis
            vivamus primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis
            lacinia consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id
            imperdiet magna imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin
            adipiscing lacinia. Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa
            facilisis nibh congue at torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
          </p>
          <p>
            Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
            hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras
            consectetur et enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu
            sed gravida. Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
          </p>
          <p>
            Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique
            pellentesque rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue
            risus bibendum hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue
            consectetur vulputate, nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl
            nunc porttitor, dapibus purus semper. Aenean metus interdum nisl eget. Ipsum nulla.
          </p>
          <p>
            Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi
            ligula nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel
            quisque. Litora porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus
            sollicitudin integer vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem
            litora, feugiat velit habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus
            suscipit sed risus. Pretium non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet
            lacinia nullam ullamcorper egestas fermentum eros imperdiet consectetur? Faucibus fringilla?
          </p>
          <p>
            Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus
            ligula consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum
            eu lorem nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad
            suspendisse maecenas eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam
            himenaeos sem cras velit inceptos nisl metus? Dignissim.
          </p>
          <p>
            Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
            aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
            condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
            varius? Elementum imperdiet suscipit nulla! Primis a leo.
          </p>
          <p>
            Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
            maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien
            hendrerit metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor
            sollicitudin proin. Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit
            semper non. Eu arcu vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
          </p>
          <p>
            Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
            Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor
            posuere. Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor
            risus volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam
            pulvinar mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti
            sociosqu sociosqu magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est
            curabitur!
          </p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...v.parameters?.docs?.source
    }
  }
};
pe.parameters = {
  ...pe.parameters,
  docs: {
    ...pe.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => panelsWithOverflowingContent(args)",
      ...pe.parameters?.docs?.source
    }
  }
};
x.parameters = {
  ...x.parameters,
  docs: {
    ...x.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`<style>
      #start,
      #end {
        border: 1px solid red;
      }

      #bottom {
        --calcite-shell-panel-height: 200px;
        --calcite-shell-panel-max-height: 200px;
        --calcite-shell-panel-min-height: 200px;
        border: 1px solid green;
      }

      #viewDiv {
        height: 100%;
        width: 100%;
        background-color: #c3e3cc;
      }</style
    ><calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
      <div id="viewDiv"></div>
      <calcite-shell-panel id="start" slot="panel-start" collapse-disabled>Start</calcite-shell-panel>
      <calcite-shell-panel collapse-disabled id="bottom" slot="panel-bottom">
        <div>The panel should fill the entire bottom half of the bounding box.</div>
      </calcite-shell-panel>
      <calcite-shell-panel id="end" slot="panel-end" collapse-disabled>End</calcite-shell-panel>
    </calcite-shell>\``,
      ...x.parameters?.docs?.source
    }
  }
};
ue.parameters = {
  ...ue.parameters,
  docs: {
    ...ue.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => panelsWithHeightsDefined(args)",
      ...ue.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\` <calcite-shell content-behind \${optionalAttribute("style", shellPositionStyle(args))}>
    <div
      style="
              width:100%;
              height:100%;
              background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
              linear-gradient(-45deg, #ccc 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #ccc 75%),
              linear-gradient(-45deg, transparent 75%, #ccc 75%);
              background-size: 20px 20px;
              background-position: 0 0, 0 10px, 10px -10px, -10px 0;"
    ></div>
    <div
      slot="panel-bottom"
      style="height:66%; --calcite-shell-panel-max-height: auto;
    --calcite-shell-panel-min-height: auto;
    --calcite-shell-panel-height: auto;"
    >
      <calcite-shell-panel
        collapse-disabled
        display-mode="float-content"
        width="l"
        slot="panel-bottom"
        style="height: 100%;"
        heading="Panel"
      >
        <div style="display: flex; flex-direction: row; height: 100%; width:100%">
          <calcite-action-bar
            overflow-actions-disabled
            style="display: flex; flex-direction: column; height: 100%; border-right: 1px solid var(--calcite-color-border-2); overflow-x: hidden;"
            layout="vertical"
            overlay-positioning="absolute"
            scale="m"
          >
            <slot name="custom-action-top"></slot
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div><calcite-action icon="gear" id="editChart" appearance="solid" scale="m"></calcite-action></div>
              <div>
                <calcite-action id="legend" appearance="solid" disabled scale="m" aria-disabled="true"
                  ><calcite-icon icon="legend" scale="s" flip-rtl aria-hidden="true"></calcite-icon
                ></calcite-action>
              </div>
              <div>
                <calcite-action icon="rotate" id="rotateChart" appearance="solid" scale="m"></calcite-action>
              </div> </calcite-action-group
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div>
                <calcite-action
                  icon="selection-filter"
                  id="filterBySelection"
                  appearance="solid"
                  disabled
                  scale="m"
                  aria-disabled="true"
                ></calcite-action>
              </div>
              <div>
                <calcite-action
                  icon="extent-filter"
                  id="filterByExtent"
                  appearance="solid"
                  scale="m"
                  aria-describedby="calcite-tooltip-4ece6511-9e21-cf51-f2a2-5d94d7ce0b49"
                ></calcite-action>
              </div> </calcite-action-group
            ><calcite-action-group layout="vertical" overlay-positioning="absolute" scale="m">
              <div>
                <calcite-action
                  icon="erase"
                  id="clearSelection"
                  appearance="solid"
                  disabled
                  scale="m"
                  aria-disabled="true"
                ></calcite-action>
              </div>

              <div>
                <calcite-action
                  icon="arrow-right-left"
                  id="switchSelection"
                  appearance="solid"
                  scale="m"
                ></calcite-action>
              </div>
            </calcite-action-group>
            <slot name="custom-action-below"></slot>
          </calcite-action-bar>
          <div
            style="flex-grow: 1;
    overflow-y: hidden;"
          >
            <div style="width: 100%; height: 100%; position: static; left: 0.195313px; top: -0.5px;">
              <img
                alt="placeholder image"
                src="\${placeholderImage({
  width: 631,
  height: 297
})}"
                width="100%"
                height="100%"
              />
            </div>
          </div>
        </div>
      </calcite-shell-panel>
    </div>
    <calcite-shell-panel collapse-disabled display-mode="float-all" slot="panel-start" heading="Panel">
      <calcite-action-bar overflow-actions-disabled slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Share" icon="share"></calcite-action>
          <calcite-action text="Print" icon="print"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Feedback" icon="speech-bubble-plus"></calcite-action>
          <calcite-action text="What's next" icon="mega-phone"></calcite-action>
        </calcite-action-group>
      </calcite-action-bar>

      <p>
        Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus facilisis
        congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc hendrerit consequat
        ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum commodo. Congue accumsan
        magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam etiam mus turpis, curabitur
        nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra inceptos scelerisque. Morbi leo
        libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse enim.
      </p>
      <p>
        Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse blandit
        fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida fames.
        Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu curae;
        volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras. Bibendum
        litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis pellentesque.
        Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
      </p>
      <p>
        Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis vivamus
        primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis lacinia
        consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id imperdiet magna
        imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin adipiscing lacinia.
        Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa facilisis nibh congue at
        torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
      </p>
      <p>
        Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
        hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras consectetur et
        enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu sed gravida.
        Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
      </p>
      <p>
        Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique pellentesque
        rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue risus bibendum
        hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue consectetur vulputate,
        nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl nunc porttitor, dapibus purus
        semper. Aenean metus interdum nisl eget. Ipsum nulla.
      </p>
      <p>
        Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi ligula
        nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel quisque. Litora
        porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus sollicitudin integer
        vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem litora, feugiat velit
        habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus suscipit sed risus. Pretium
        non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet lacinia nullam ullamcorper egestas
        fermentum eros imperdiet consectetur? Faucibus fringilla?
      </p>
      <p>
        Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus ligula
        consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum eu lorem
        nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad suspendisse maecenas
        eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam himenaeos sem cras velit
        inceptos nisl metus? Dignissim.
      </p>
      <p>
        Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
        aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
        condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
        varius? Elementum imperdiet suscipit nulla! Primis a leo.
      </p>
      <p>
        Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
        maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien hendrerit
        metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor sollicitudin proin.
        Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit semper non. Eu arcu
        vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
      </p>
      <p>
        Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
        Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor posuere.
        Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor risus
        volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam pulvinar
        mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti sociosqu sociosqu
        magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est curabitur!
      </p>
    </calcite-shell-panel>
    <calcite-shell-panel display-mode="float-all" slot="panel-end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="search" text="Search"></calcite-action>
          <calcite-action icon="measure" text="Measure"></calcite-action>
          <calcite-action text-enabled icon="road-sign" text="Directions" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="point" text="Location" slot="menu-actions"></calcite-action>
          <calcite-action text-enabled icon="pencil-square" text="Edit" disabled slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="clock" text="Time" disabled slot="menu-actions"></calcite-action>
        </calcite-action-group>
        <calcite-action-group slot="actions-end">
          <calcite-action text="Tips" id="tip-manager-button">
            <calcite-icon icon="lightbulb" scale="s"></calcite-icon>
          </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01"> </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <p>
            Vehicula per vehicula leo gravida quis tincidunt penatibus nisl. Faucibus egestas eget convallis metus
            facilisis congue consequat dui mollis lorem lacinia. At per venenatis nostra magna purus sed mus nunc
            hendrerit consequat ante mauris. Ipsum, libero cum dolor pellentesque cubilia semper hac netus fermentum
            commodo. Congue accumsan magnis vehicula sapien nam egestas per lacus sapien ut elementum. Sit inceptos quam
            etiam mus turpis, curabitur nostra est. Laoreet augue porta consequat, sit class vestibulum ornare pharetra
            inceptos scelerisque. Morbi leo libero; tincidunt gravida senectus viverra! Aptent morbi facilisi habitasse
            enim.
          </p>
          <p>
            Rutrum natoque porta eros enim mollis ad primis vulputate arcu. Dolor posuere vitae porttitor habitasse
            blandit fermentum sem? Platea elit erat viverra laoreet! A adipiscing ligula augue fames luctus sit gravida
            fames. Sagittis sociis purus, sit torquent ultricies primis interdum! Dapibus iaculis ultrices ac arcu, arcu
            curae; volutpat cubilia hac. Torquent sapien netus per sem a malesuada donec. Pellentesque diam, est cras.
            Bibendum litora ante condimentum ridiculus felis condimentum dolor sapien felis. Eleifend hac elit mollis
            pellentesque. Maecenas natoque nibh mauris penatibus donec vel nostra sociis nostra placerat. Lectus!
          </p>
          <p>
            Pulvinar purus neque, nascetur cursus fusce convallis at! Sapien sed sapien rhoncus quis. Vitae primis
            vivamus primis facilisis quam porttitor nibh vel felis tristique? Nisi varius, torquent odio ligula. Turpis
            lacinia consequat augue, molestie cubilia. Gravida etiam ac class potenti sit fusce mus cum. Rutrum id
            imperdiet magna imperdiet felis luctus condimentum netus elementum fermentum. Cursus proin habitant proin
            adipiscing lacinia. Urna suscipit cursus gravida mus nisl quisque suspendisse sodales posuere. Massa
            facilisis nibh congue at torquent viverra mollis erat venenatis ac. Convallis placerat, nibh.
          </p>
          <p>
            Pharetra accumsan praesent dictumst velit. Maecenas pretium, consequat varius habitant tempor volutpat. Ut
            hendrerit nostra odio primis potenti, blandit cras. Cras ullamcorper etiam pretium dignissim cras
            consectetur et enim cras. Vivamus malesuada sociis primis quam lacinia nisl porta ligula pulvinar sociosqu
            sed gravida. Convallis quisque, sit parturient at nam sapien eros erat. Malesuada.
          </p>
          <p>
            Integer quis vestibulum aptent hac varius nisi cubilia tincidunt. Sapien faucibus integer tristique
            pellentesque rhoncus nostra gravida cum potenti. Lacinia, elementum rhoncus gravida. Dignissim elit congue
            risus bibendum hendrerit cras montes nam nullam cum quam rhoncus. Ante scelerisque risus bibendum congue
            consectetur vulputate, nibh ligula non ultricies nullam et. Consectetur conubia netus aliquet tempor nisl
            nunc porttitor, dapibus purus semper. Aenean metus interdum nisl eget. Ipsum nulla.
          </p>
          <p>
            Ultrices cursus facilisi imperdiet. Ullamcorper in lacinia massa fringilla aliquam hac litora tempor, mi
            ligula nullam! Suspendisse duis, duis magna amet. Curabitur eleifend, dapibus massa magna viverra vel
            quisque. Litora porta, arcu volutpat mauris est. Sociosqu lacinia mus iaculis, vitae ligula iaculis. Metus
            sollicitudin integer vivamus sapien maecenas nulla. Blandit sem pellentesque congue vulputate montes sem
            litora, feugiat velit habitasse litora felis. Felis duis fringilla dictum elementum magna felis leo mus
            suscipit sed risus. Pretium non nascetur feugiat volutpat eleifend! Torquent est iaculis inceptos laoreet
            lacinia nullam ullamcorper egestas fermentum eros imperdiet consectetur? Faucibus fringilla?
          </p>
          <p>
            Inceptos, a a justo aliquam tincidunt risus dictum nec hac. Neque, a orci pharetra ridiculus donec cursus
            ligula consequat tempor. Eu aptent morbi mattis curabitur aliquam commodo curae;. Massa sem aenean interdum
            eu lorem nostra volutpat lectus adipiscing aliquet. Congue maecenas, montes ridiculus dis tellus ad
            suspendisse maecenas eu. Adipiscing mattis eros libero maecenas odio fames curabitur blandit? Tempus aliquam
            himenaeos sem cras velit inceptos nisl metus? Dignissim.
          </p>
          <p>
            Magnis et bibendum facilisis viverra phasellus mollis eget phasellus ultricies platea. Pellentesque lectus
            aliquet blandit? Phasellus orci elit at elit fames tellus egestas quam laoreet class. Mi nostra laoreet
            condimentum at montes porta porttitor et nisi! Aptent eget nostra odio elementum gravida inceptos auctor est
            varius? Elementum imperdiet suscipit nulla! Primis a leo.
          </p>
          <p>
            Suscipit fringilla dui mauris diam tempus porta. Ultricies torquent at dui a? Platea, interdum lacus gravida
            maecenas sodales? Taciti massa leo scelerisque. Vitae nibh pretium habitasse rutrum mattis dui sapien
            hendrerit metus ante. Commodo netus dignissim mollis fermentum pretium dolor et varius habitant dolor
            sollicitudin proin. Nascetur vitae quam est vulputate nec, netus pulvinar. Class fames nam quis hendrerit
            semper non. Eu arcu vulputate, aliquet class gravida! Penatibus laoreet nisi ultricies cubilia.
          </p>
          <p>
            Accumsan inceptos suscipit id litora morbi varius. Mus auctor quisque hac! Enim felis dictumst cras nec.
            Bibendum semper, porta ornare platea proin eget ligula dis dictumst maecenas. Pharetra turpis id dolor
            posuere. Fusce rhoncus fermentum penatibus euismod aliquet sociis leo odio nullam nunc ac auctor! Porttitor
            risus volutpat dui parturient elit erat! Iaculis non, posuere sem elementum montes lacinia accumsan diam
            pulvinar mollis. Etiam at mollis fusce rhoncus blandit ac? Dui, rutrum duis viverra cum sociis potenti
            sociosqu sociosqu magna eu. Id vitae varius quam, primis netus pulvinar orci massa diam. Pharetra semper est
            curabitur!
          </p>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>
  </calcite-shell>\``,
      ...f.parameters?.docs?.source
    }
  }
};
de.parameters = {
  ...de.parameters,
  docs: {
    ...de.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => customPanelWithOverflowingContent(args)",
      ...de.parameters?.docs?.source
    }
  }
};
V.parameters = {
  ...V.parameters,
  docs: {
    ...V.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <div slot="header">Header Example</div>
    <calcite-dialog open modal slot="dialogs"
      ><span slot="header-content">Dialog slotted in Shell</span></calcite-dialog
    >
    <calcite-alert open slot="alerts" placement="top-end"
      ><span slot="title">Alert slotted in Shell</span>
    </calcite-alert>
    <calcite-sheet
      modal
      open
      slot="sheets"
      label="libero nunc"
      position="inline-start"
      display-mode="overlay"
      heading="Ultrices neque"
    >
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
      <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
    </calcite-sheet>
    <calcite-shell-panel collapse-disabled id="primary-panel" slot="panel-start" position="start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>

    <calcite-shell-panel slot="panel-end" position="end">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>

    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
\``,
      ...V.parameters?.docs?.source
    }
  }
};
y.parameters = {
  ...y.parameters,
  docs: {
    ...y.parameters?.docs,
    source: {
      originalSource: `(args: ShellSlottedElementsStoryArgs): string => html\`
  <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
    <div slot="header">Header Example</div>
    <calcite-dialog
      slot="dialogs"
      modal
      open
      placement="\${args.dialogPlacement}"
      style="--calcite-dialog-size-x: \${args.dialogWidth}; --calcite-dialog-size-y: \${args.dialogHeight}"
    >
      <h3 slot="header-content">Test custom dialog sizes in slotted dialog in shell</h3>
      Expected behavior: none: css var for height + width adhered to. Below width, goes to fullscreen. fullscreen:
      ignores css var for height + width. docked: css var for height + width adhered to. Below width, docks, with
      provided height
      <calcite-button slot="secondary" width="full" appearance="outline">Cancel</calcite-button>
    </calcite-dialog>
    <calcite-alert open slot="alerts" placement="top-end"
      ><span slot="title">Alert slotted in Shell</span>
    </calcite-alert>
    <calcite-shell-panel collapse-disabled slot="panel-start" position="start" heading="Panel">
      <calcite-action-bar slot="action-bar">
        <calcite-action-group>
          <calcite-action text="Save" icon="save" indicator> </calcite-action>
          <calcite-action text-enabled icon="map" text="New" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled icon="collection" text="Open" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action icon="layers" text="Layers" active> </calcite-action>
          <calcite-action icon="basemap" text="Basemaps"> </calcite-action>
          <calcite-action icon="legend" text="Legend"> </calcite-action>
          <calcite-action icon="bookmark" text="Bookmarks"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <div class="padded-content">Panel content<br />Padding is fake.</div>
    </calcite-shell-panel>

    <calcite-shell-panel slot="panel-end" position="end" heading="Main content">
      <calcite-action-bar slot="action-bar">
        <calcite-tooltip slot="expand-tooltip">Add layers</calcite-tooltip>
        <calcite-action-group>
          <calcite-action text="Layer properties" icon="sliders-horizontal"> </calcite-action>
          <calcite-action text="Styles" icon="shapes"> </calcite-action>
          <calcite-action text="Filter" icon="layer-filter"> </calcite-action>
          <calcite-action text="Configure pop-ups" icon="popup" active> </calcite-action>
          <calcite-action text-enabled text="Configure attributes" icon="feature-details" slot="menu-actions">
          </calcite-action>
          <calcite-action text-enabled text="Labels" icon="label" slot="menu-actions"> </calcite-action>
          <calcite-action text-enabled text="Table" icon="table" slot="menu-actions"> </calcite-action>
        </calcite-action-group>
      </calcite-action-bar>
      <calcite-flow slot="custom-content">
        <calcite-flow-item heading="Flow 01">
          <div class="padded-content">Flow 01 content<br />Padding is fake.</div>
        </calcite-flow-item>
        <calcite-flow-item heading="Flow 02">
          <div class="padded-content">Flow 02 content<br />Padding is fake.</div>
        </calcite-flow-item>
      </calcite-flow>
    </calcite-shell-panel>

    <calcite-panel heading="Main content">
      <div class="padded-content">The borders are only applied to "known" components.<br />Padding is fake.</div>
    </calcite-panel>
    <footer slot="footer">Footer Example</footer>
  </calcite-shell>
\``,
      ...y.parameters?.docs?.source
    }
  }
};
O.parameters = {
  ...O.parameters,
  docs: {
    ...O.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <h3>layout="vertical" & display-mode="float-all" & height="s"</h3>
  <div style="position:relative; height: 180px">
    <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
      <calcite-shell-panel layout="vertical" display-mode="float-all" height="s" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
  <br />
  <h3>layout="horizontal" & display-mode="float-all" & height="m"</h3>
  <div style="position:relative; height: 280px">
    <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
      <calcite-shell-panel layout="horizontal" display-mode="float-all" height="m" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
  <br/ >
  <h3>layout="vertical" & display-mode="float-all" & height="l"</h3>
  <div style="position:relative; height: 350px">
    <calcite-shell \${optionalAttribute("style", shellPositionStyle(args))}>
      <calcite-shell-panel layout="vertical" display-mode="float-all" height="l" heading="Example" description="example">
      </calcite-shell-panel>
    </calcite-shell>
  </div>
\``,
      ...O.parameters?.docs?.source
    }
  }
};
me.parameters = {
  ...me.parameters,
  docs: {
    ...me.parameters?.docs,
    source: {
      originalSource: "(args: ShellStoryArgs): string => floatAllHeights(args)",
      ...me.parameters?.docs?.source
    }
  }
};
he.parameters = {
  ...he.parameters,
  docs: {
    ...he.parameters?.docs,
    source: {
      originalSource: `(args: ShellStoryArgs): string => html\`
  <style>
    .corner-radius-and-box-shadow {
      display: grid;
      gap: var(--calcite-space-3xl);
      padding: var(--calcite-space-3xl);
    }
    .corner-radius-and-box-shadow > calcite-shell {
      position: relative;
      inline-size: auto;
      block-size: auto;
    }
  </style>
  <div class="corner-radius-and-box-shadow">
    <calcite-shell style="\${shellPositionStyle(args)}--calcite-shell-corner-radius: var(--calcite-size-xs);">
      \${headerHTML}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >\${leadingPanelHTML}</calcite-shell-panel
      >
      \${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >\${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >\${trailingPanelHTML}</calcite-shell-panel
      >
      \${footerHTML}
    </calcite-shell>
    <calcite-shell
      style="\${shellPositionStyle(args)}--calcite-shell-corner-radius: var(--calcite-size-xs); overflow: hidden;"
    >
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >\${leadingPanelOverflowHiddenHTML}</calcite-shell-panel
      >
      \${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >\${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >\${trailingPanelHTML}</calcite-shell-panel
      >
    </calcite-shell>
    <calcite-shell style="\${shellPositionStyle(args)}--calcite-shell-shadow: var(--calcite-shadow-md);">
      \${headerHTML}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >\${leadingPanelHTML}</calcite-shell-panel
      >
      \${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >\${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >\${trailingPanelHTML}</calcite-shell-panel
      >
      \${footerHTML}
    </calcite-shell>
    <calcite-shell style="\${shellPositionStyle(args)}--calcite-shell-shadow: var(--calcite-shadow-md);">
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >\${leadingPanelHTML}</calcite-shell-panel
      >
      \${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >\${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >\${trailingPanelHTML}</calcite-shell-panel
      >
    </calcite-shell>
    <calcite-shell
      style="\${shellPositionStyle(args)}--calcite-shell-corner-radius: var(--calcite-size-xs); --calcite-shell-shadow: var(--calcite-shadow-md);"
    >
      \${headerHTML}
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >\${leadingPanelHTML}</calcite-shell-panel
      >
      \${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >\${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >\${trailingPanelHTML}</calcite-shell-panel
      >
      \${footerHTML}
    </calcite-shell>
    <calcite-shell
      style="\${shellPositionStyle(args)}--calcite-shell-corner-radius: var(--calcite-size-xs); --calcite-shell-shadow: var(--calcite-shadow-md); overflow: hidden;"
    >
      <calcite-shell-panel heading="Leading panel content" collapse-disabled slot="panel-start"
        >\${leadingPanelOverflowHiddenHTML}</calcite-shell-panel
      >
      \${contentHTML}
      <calcite-shell-panel collapse-disabled slot="panel-bottom" heading="Center row content"
        >\${centerPanelHTML}</calcite-shell-panel
      >
      <calcite-shell-panel heading="Trailing panel content" collapse-disabled slot="panel-end"
        >\${trailingPanelHTML}</calcite-shell-panel
      >
    </calcite-shell>
  </div>
\``,
      ...he.parameters?.docs?.source
    }
  }
};
ye.parameters = {
  ...ye.parameters,
  docs: {
    ...ye.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .panel-borders {
      display: grid;
      padding: var(--calcite-space-3xl);
    }
    .panel-borders > calcite-shell {
      position: relative;
      inline-size: auto;
      block-size: auto;
      --calcite-shell-border-color: var(--calcite-color-brand);
    }
  </style>
  <div class="panel-borders">
    <calcite-shell>
      <calcite-shell-panel collapse-disabled heading="Layers" slot="panel-start">
        \${actionBarStartHTML}
        <p>Population density</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled heading="Legend" resizable slot="panel-end">
        \${actionBarEndHTML}
        <p>People per square kilometer</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled display-mode="float-content" heading="Map tools" slot="panel-top">
        <calcite-action-bar slot="action-bar">
          <calcite-action icon="measure" text="Measure"></calcite-action>
        </calcite-action-bar>
        <p>Distance and area</p>
      </calcite-shell-panel>
      <calcite-shell-panel collapse-disabled heading="Results" resizable slot="panel-bottom">
        <p>Selected features</p>
      </calcite-shell-panel>
      <calcite-panel heading="Map">
        <p>Map content</p>
      </calcite-panel>
    </calcite-shell>
  </div>
\``,
      ...ye.parameters?.docs?.source
    }
  }
};
const Rt = ["simple", "simplePositionAbsolute", "collapsedShellPanels", "shellPanelHeaderSlots", "shellPanelCustomContentFullHeight", "disabledShellPanel", "fullResize", "fullResizeHorizontal", "fullResizeHorizontalFloat", "fullResizeHorizontalFloatAll", "fullResizeVertical", "fullResizeVerticalFloat", "fullResizeVerticalFloatAll", "darkModeRTL", "darkModeRTLPositionAbsolute", "closedPanelsFloatContent", "closedPanelsFloatContentPositionAbsolute", "endPanelFloatContent", "endPanelFloatContentPositionAbsolute", "slotted", "contentBehind", "contentBehindPositionAbsolute", "contentBehindPanelBottomFloatContent", "shellCenterRowWithActionBar", "shellCenterRowWithActionBarPositionAbsolute", "shellPanelZIndex", "resizableShellPanels", "resizableShellPanelsRTL", "overlayDisplayMode", "panelEndWithPositionStart", "panelEndWithPositionStartPositionAbsolute", "panelTopFloatHorizontal", "panelTopFloatHorizontalPositionAbsolute", "panelTopFloatVertical", "panelTopFloatVerticalPositionAbsolute", "resizeHandlePositioning", "resizeHandlePositioningPositionAbsolute", "shellPanelWithTabs", "shellPanelWithTabsPositionAbsolute", "panelWithPopoverZIndex", "panelWithPopoverZIndexPositionAbsolute", "popoverZIndex", "popoverZIndexPositionAbsolute", "floatAllArrangements", "floatAllArrangementsPositionAbsolute", "resizableShellPanelWithDropdown", "resizableShellPanelWithDropdownPositionAbsolute", "floatAllArrangementsStart", "floatAllArrangementsStartPositionAbsolute", "panelsWithOverflowingContent", "panelsWithOverflowingContentPositionAbsolute", "panelsWithHeightsDefined", "panelsWithHeightsDefinedPositionAbsolute", "customPanelWithOverflowingContent", "customPanelWithOverflowingContentPositionAbsolute", "embeddedSlots", "embeddedSlotsInteractive", "floatAllHeights", "floatAllHeightsPositionAbsolute", "cornerRadiusAndBoxShadow", "panelBorders"];
export {
  Rt as __namedExportsOrder,
  Z as closedPanelsFloatContent,
  Y as closedPanelsFloatContentPositionAbsolute,
  be as collapsedShellPanels,
  L as contentBehind,
  X as contentBehindPanelBottomFloatContent,
  J as contentBehindPositionAbsolute,
  he as cornerRadiusAndBoxShadow,
  f as customPanelWithOverflowingContent,
  de as customPanelWithOverflowingContentPositionAbsolute,
  g as darkModeRTL,
  A as darkModeRTLPositionAbsolute,
  Nt as default,
  fe as disabledShellPanel,
  V as embeddedSlots,
  y as embeddedSlotsInteractive,
  Q as endPanelFloatContent,
  K as endPanelFloatContentPositionAbsolute,
  I as floatAllArrangements,
  se as floatAllArrangementsPositionAbsolute,
  U as floatAllArrangementsStart,
  re as floatAllArrangementsStartPositionAbsolute,
  O as floatAllHeights,
  me as floatAllHeightsPositionAbsolute,
  j as fullResize,
  r as fullResizeHorizontal,
  p as fullResizeHorizontalFloat,
  u as fullResizeHorizontalFloatAll,
  d as fullResizeVertical,
  m as fullResizeVerticalFloat,
  h as fullResizeVerticalFloatAll,
  F as overlayDisplayMode,
  ye as panelBorders,
  B as panelEndWithPositionStart,
  te as panelEndWithPositionStartPositionAbsolute,
  E as panelTopFloatHorizontal,
  ae as panelTopFloatHorizontalPositionAbsolute,
  D as panelTopFloatVertical,
  ie as panelTopFloatVerticalPositionAbsolute,
  R as panelWithPopoverZIndex,
  ne as panelWithPopoverZIndexPositionAbsolute,
  x as panelsWithHeightsDefined,
  ue as panelsWithHeightsDefinedPositionAbsolute,
  v as panelsWithOverflowingContent,
  pe as panelsWithOverflowingContentPositionAbsolute,
  W as popoverZIndex,
  oe as popoverZIndexPositionAbsolute,
  n as resizableShellPanelWithDropdown,
  b as resizableShellPanelWithDropdownPositionAbsolute,
  M as resizableShellPanels,
  z as resizableShellPanelsRTL,
  H as resizeHandlePositioning,
  ce as resizeHandlePositioningPositionAbsolute,
  $ as shellCenterRowWithActionBar,
  ee as shellCenterRowWithActionBarPositionAbsolute,
  xe as shellPanelCustomContentFullHeight,
  ve as shellPanelHeaderSlots,
  N as shellPanelWithTabs,
  le as shellPanelWithTabsPositionAbsolute,
  T as shellPanelZIndex,
  P as simple,
  G as simplePositionAbsolute,
  C as slotted
};
