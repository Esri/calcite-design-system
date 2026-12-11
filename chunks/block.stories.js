/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { i as T } from "./helpers.js";
import { o as D, b as c, m as W } from "./utils2.js";
import { s as a } from "./index3.js";
import { h as t } from "./formatting.js";
import { A as R } from "./resources34.js";
import { a as j } from "./useFloatingUi.js";
import "./block.js";
import "./block-section.js";
import "./panel.js";
import "./notice.js";
import "./icon.js";
import "./action.js";
import "./label2.js";
var C = Object.freeze, G = Object.defineProperty, M = (e, V) => C(G(e, "raw", { value: C(e.slice()) })), A;
const {
  headingLevelWithNone: _,
  placement: O,
  toggleDisplay: I,
  scale: N
} = R, ne = {
  title: "Components/Block",
  args: {
    menuPlacement: j,
    heading: "Heading",
    description: "description",
    expanded: !0,
    expandable: !0,
    loading: !1,
    disabled: !1,
    dragDisabled: !1,
    sortHandleOpen: !1,
    headingLevel: "",
    iconEnd: "",
    iconStart: "",
    text: "Animals",
    sectionExpanded: !0,
    toggleDisplay: I.defaultValue,
    scale: N.defaultValue
  },
  argTypes: {
    menuPlacement: {
      options: O.values,
      control: {
        type: "select"
      }
    },
    headingLevel: {
      options: _.values,
      control: {
        type: "select"
      }
    },
    iconStart: {
      options: ["", ...T],
      control: {
        type: "select"
      }
    },
    iconEnd: {
      options: ["", ...T],
      control: {
        type: "select"
      }
    },
    toggleDisplay: {
      options: I.values,
      control: {
        type: "select"
      }
    },
    scale: {
      options: N.values,
      control: {
        type: "select"
      }
    }
  }
}, i = (e) => t`
  <calcite-block
    heading="${e.heading}"
    description="${e.description}"
    ${D("icon-start", e.iconStart)}
    ${D("icon-end", e.iconEnd)}
    menu-placement="${e.menuPlacement}"
    ${c("expanded", e.expanded)}
    ${c("expandable", e.expandable)}
    ${c("loading", e.loading)}
    ${c("disabled", e.disabled)}
    ${c("drag-disabled", e.dragDisabled)}
    ${c("sort-handle-open", e.sortHandleOpen)}
    ${D("heading-level", e.headingLevel)}
    scale="${e.scale}"
  >
    <calcite-block-section
      text="${e.text}"
      ${c("expanded", e.sectionExpanded)}
      toggle-display="${e.toggleDisplay}"
    >
      <img alt="demo" src="${a({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="${a({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
  </calcite-block>
`, l = () => t`
  <calcite-block heading="heading" description="description" expanded expandable disabled>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="${a({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
  </calcite-block>
`, s = () => t` <calcite-panel heading="Properties">
    <calcite-block
      heading="Example block heading"
      description="example summary heading"
      expandable
      expanded
      style="--calcite-block-content-space: 0;"
    >
      <div>calcite components ninja</div>
    </calcite-block>
  </calcite-panel>`, n = () => t`
  <calcite-block
    heading="Heading"
    description="description"
    expanded
    expandable
    heading-level="2"
    class="calcite-mode-dark"
    dir="rtl"
  >
    <calcite-block-section text="Animals" expanded toggle-display="button">
      <img alt="demo" src="${a({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="${a({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
  </calcite-block>
`;
n.parameters = {
  themes: W
};
const d = () => t`
  <style>
    calcite-block {
      --calcite-block-background-color: var(--calcite-color-transparent);
      --calcite-block-border-color: var(--calcite-color-transparent);
      --calcite-block-header-background-color-hover: var(--calcite-color-transparent-hover);
      --calcite-block-header-background-color-press: var(--calcite-color-transparent-press);
    }
  </style>
  <calcite-block-group>
    <calcite-block heading="Heading" description="Description" expandable> Block content </calcite-block>
    <calcite-block heading="Heading" description="Description" expandable expanded> Block content </calcite-block>
  </calcite-block-group>
`, r = () => t`<calcite-block expanded heading="Heading" description="description" style="height: 250px">
    <div style="background: red; height: 100%;">should take full width of the content area</div>
  </calcite-block>`, p = () => t`
  <calcite-block heading="Heading"></calcite-block>
  <br />
  <calcite-block description="description"></calcite-block>
  <br />
  <calcite-block heading="Heading" description="description"></calcite-block>
`, m = () => t`
  <calcite-block heading="Block heading" expanded>
    <div>Some text that has padding built in</div>
  </calcite-block>
`, b = () => t`
  <style>
    .valid-status {
      --calcite-block-icon-start-color: var(--calcite-color-status-success);
    }

    .invalid-status {
      --calcite-block-icon-start-color: var(--calcite-color-status-danger);
    }
  </style>
  <calcite-block expandable expanded loading heading="Layer effects" description="Adjust blur">
    With no status
    <calcite-block slot="children" expandable expanded heading="Nested Block" description="Child content">
      Nested default slot content
      <calcite-block
        slot="children"
        heading="Nested child"
        description="Another level of child content"
      ></calcite-block>
    </calcite-block>
    <calcite-block-group slot="children">
      <calcite-block heading="Grouped child" description="Block Group child content"></calcite-block>
    </calcite-block-group>
  </calcite-block>
  <br />
  <calcite-block
    class="valid-status"
    loading
    heading="Valid status"
    description="summary"
    expandable
    icon-start="check-circle"
  >
    With valid status
  </calcite-block>
  <br />
  <calcite-block
    class="invalid-status"
    heading="Invalid status"
    description="summary"
    icon-start="exclamation-mark-triangle"
  >
    With invalid status
  </calcite-block>
`, g = () => t`
  <style>
    .loading-blocks {
      display: flex;
      align-items: flex-start;
      gap: var(--calcite-spacing-lg);
    }
    .loading-block {
      inline-size: 240px;
    }
    .loading-block-content {
      block-size: 80px;
    }
  </style>
  <div class="loading-blocks">
    ${["s", "m", "l"].map((e) => t`
          <calcite-block
            class="loading-block"
            heading="Parent heading wraps onto multiple lines"
            description="Parent header remains uncovered"
            expandable
            expanded
            loading
            scale="${e}"
          >
            <div class="loading-block-content">Default slot content</div>
            <calcite-block heading="Loading child" slot="children" expandable expanded loading scale="${e}">
              <div class="loading-block-content">Nested loading content</div>
              <calcite-block heading="Grandchild" slot="children" scale="${e}"></calcite-block>
            </calcite-block>
            <calcite-block-group slot="children" scale="${e}">
              <calcite-block heading="Grouped child" scale="${e}"></calcite-block>
            </calcite-block-group>
          </calcite-block>
        `).join("")}
  </div>
`, u = () => t`
  <calcite-panel style="width:250px">
    <calcite-block
      expandable
      expanded
      heading="Planes, trains, and automobiles are some examples of modes of transportation"
      description="Planes, trains, and automobiles are some examples of modes of transportation"
    >
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
    </calcite-block>
    <calcite-block
      expandable
      heading="Planes, trains, and automobiles are some examples of modes of transportation"
      description="Planes, trains, and automobiles are some examples of modes of transportation"
    >
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
    </calcite-block>
  </calcite-panel>
`, o = () => t(A || (A = M([`<style>
      calcite-block {
        height: 250px;
        overflow: hidden;
      }

      .scroll-container {
        height: 100%;
        overflow-y: scroll;
      }

      p {
        background: linear-gradient(to bottom, red, transparent);
        height: 500px;
        margin: 0;
      }
    </style>
    <calcite-block heading="Should scroll to the gradient at the bottom" expanded>
      <div class="scroll-container">
        <p></p>
      </div>
    </calcite-block>
    <script>
      (async () => {
        const block = document.querySelector("calcite-block");
        await customElements.whenDefined("calcite-block");
        await block.componentOnReady();

        const scrollContainer = document.querySelector(".scroll-container");
        scrollContainer.scrollTo(0, 500);
      })();
    <\/script>`])));
o.parameters = {
  chromatic: {
    delay: 500
  }
};
const k = () => t`<calcite-block expanded heading="Calcite block" style="width:150px">
    <calcite-block-section id="block-section" expanded text="Calcite block's super long text" toggle-display="switch">
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
    </calcite-block-section>
  </calcite-block>`, h = () => t`
  <calcite-block heading="Heading" description="summary" expandable expanded>
    <calcite-block-section
      text="Planes, trains, and automobiles are some examples of modes of transportation"
      expanded
      icon-end="pen"
      icon-start="pen"
      toggle-display="switch"
    >
      <p>Block section content</p>
    </calcite-block-section>

    <calcite-block-section
      text="Planes, trains, and automobiles are some examples of modes of transportation"
      expanded
      icon-end="pen"
      icon-start="pen"
      toggle-display="button"
    >
      <p>Block section content</p>
    </calcite-block-section>
  </calcite-block>
`, x = () => t`
  <h1>content-start, content-end and actions-end</h1>

  <calcite-block
    heading="Valid status"
    description="summary"
    expandable
    icon-start="pen"
    icon-end="pen"
    style="width: 500px"
  >
    <calcite-icon
      icon="compass"
      slot="content-start"
      style="color: var(--calcite-color-status-success)"
      scale="s"
    ></calcite-icon>

    <calcite-icon
      icon="compass"
      slot="content-end"
      style="color: var(--calcite-color-status-success)"
      scale="s"
    ></calcite-icon>

    <calcite-action appearance="transparent" icon="ellipsis" text="menu" label="menu" slot="actions-end" />
  </calcite-block>

  <h1>loading and actions-end</h1>

  <calcite-block heading="Valid status" expandable icon-start="pen" icon-end="pen" loading style="width: 500px">
    <calcite-action appearance="transparent" icon="ellipsis" text="menu" label="menu" slot="actions-end" />
  </calcite-block>
`, P = (e) => t`
  <calcite-block
    heading="Heading"
    description="description"
    expanded
    expandable
    scale="${e}"
    icon-start="layers"
    icon-end="layers"
  >
    <calcite-action
      label="Add"
      icon="plus"
      text="Add item"
      text-enabled
      slot="header-menu-actions"
      scale="${e}"
    ></calcite-action>
    <calcite-action
      label="Add"
      icon="plus"
      text="Add item"
      text-enabled
      slot="actions-end"
      scale="${e}"
    ></calcite-action>
    <calcite-block-section text="block-section"> </calcite-block-section>
  </calcite-block>
`, v = () => t` <style>
      .container {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
    </style>
    <div class="container">${P("s")} ${P("m")} ${P("l")}</div>`, y = () => t` <calcite-block-group drag-enabled label="Layer effects">
    <calcite-block
      icon-end="3d-building"
      heading="Layer effects"
      description="Adjust blur, highlight, and more"
      icon-start="effects"
      loading
    >
      <div slot="content-start">
        <calcite-action icon="information"></calcite-action>
      </div>
      <div slot="content-end">
        <calcite-action icon="information"></calcite-action>
      </div>
      <calcite-action icon="layers" slot="actions-end"></calcite-action>
      <div slot="header-menu-actions">
        <calcite-action text="Information" icon="information" text-enabled></calcite-action>
      </div>
      <p>Block content</p>
    </calcite-block>
  </calcite-block-group>`, f = () => t`
  <calcite-block expanded calcite-hydrated>
    <calcite-label layout="inline-space-between">
      <div>Favorite vegetable</div>
      <calcite-icon icon="information" />
    </calcite-label>
  </calcite-block>
`, S = () => t`
  <calcite-block heading="Heading" description="description" toggle-display="switch" expandable> </calcite-block>
`, E = (e = !0) => t`
  <calcite-block
    heading="Road network"
    description="Highways, arterials, and local streets"
    ${e ? 'slot="children"' : ""}
    expandable
    expanded
  >
    <calcite-block heading="County roads" description="County roads" slot="children"></calcite-block>
    <calcite-block heading="Local Streets" description="Local streets" slot="children"></calcite-block>
  </calcite-block>
`, $ = () => t`
  <calcite-block heading="Transportation" description="Roads, rail, and transit overlays" expandable expanded>
    ${E()}
  </calcite-block>
  <calcite-block heading="Hydrology" description="Rivers, lakes, and watershed boundaries"></calcite-block>
`, w = () => t`
  <calcite-block heading="Transportation" description="Roads, rail, and transit overlays" expandable expanded>
    <calcite-block-group slot="children"> ${E(!1)} </calcite-block-group>
  </calcite-block>
`, L = () => t`
  <style>
    calcite-block {
      width: 400px;
    }
  </style>
  <p>Slotted calcite-text in heading & description with truncate-position="end"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" truncate-position="end">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" truncate-position="end">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
  <br />
  <p>Slotted calcite-text in heading & description with truncate-position="middle"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" truncate-position="middle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" truncate-position="middle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
  <br />
  <p>Slotted calcite-text in heading & description with max-lines="2"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" max-lines="2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" max-lines="2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
`, H = () => t`
  <calcite-block>
    <div slot="heading">Slotted Heading</div>
  </calcite-block>
`, B = () => t`
  <calcite-block>
    <div slot="description">Slotted Description</div>
  </calcite-block>
`;
i.parameters = {
  ...i.parameters,
  docs: {
    ...i.parameters?.docs,
    source: {
      originalSource: `(args: BlockStoryArgs): string => html\`
  <calcite-block
    heading="\${args.heading}"
    description="\${args.description}"
    \${optionalAttribute("icon-start", args.iconStart)}
    \${optionalAttribute("icon-end", args.iconEnd)}
    menu-placement="\${args.menuPlacement}"
    \${boolean("expanded", args.expanded)}
    \${boolean("expandable", args.expandable)}
    \${boolean("loading", args.loading)}
    \${boolean("disabled", args.disabled)}
    \${boolean("drag-disabled", args.dragDisabled)}
    \${boolean("sort-handle-open", args.sortHandleOpen)}
    \${optionalAttribute("heading-level", args.headingLevel)}
    scale="\${args.scale}"
  >
    <calcite-block-section
      text="\${args.text}"
      \${boolean("expanded", args.sectionExpanded)}
      toggle-display="\${args.toggleDisplay}"
    >
      <img alt="demo" src="\${placeholderImage({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="\${placeholderImage({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
  </calcite-block>
\``,
      ...i.parameters?.docs?.source
    }
  }
};
l.parameters = {
  ...l.parameters,
  docs: {
    ...l.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block heading="heading" description="description" expanded expandable disabled>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="\${placeholderImage({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
  </calcite-block>
\``,
      ...l.parameters?.docs?.source
    }
  }
};
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <calcite-panel heading="Properties">
    <calcite-block
      heading="Example block heading"
      description="example summary heading"
      expandable
      expanded
      style="--calcite-block-content-space: 0;"
    >
      <div>calcite components ninja</div>
    </calcite-block>
  </calcite-panel>\``,
      ...s.parameters?.docs?.source
    }
  }
};
n.parameters = {
  ...n.parameters,
  docs: {
    ...n.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block
    heading="Heading"
    description="description"
    expanded
    expandable
    heading-level="2"
    class="calcite-mode-dark"
    dir="rtl"
  >
    <calcite-block-section text="Animals" expanded toggle-display="button">
      <img alt="demo" src="\${placeholderImage({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
    <calcite-block-section text="Nature" expanded>
      <img alt="demo" src="\${placeholderImage({
  width: 320,
  height: 240
})}" />
    </calcite-block-section>
  </calcite-block>
\``,
      ...n.parameters?.docs?.source
    }
  }
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    calcite-block {
      --calcite-block-background-color: var(--calcite-color-transparent);
      --calcite-block-border-color: var(--calcite-color-transparent);
      --calcite-block-header-background-color-hover: var(--calcite-color-transparent-hover);
      --calcite-block-header-background-color-press: var(--calcite-color-transparent-press);
    }
  </style>
  <calcite-block-group>
    <calcite-block heading="Heading" description="Description" expandable> Block content </calcite-block>
    <calcite-block heading="Heading" description="Description" expandable expanded> Block content </calcite-block>
  </calcite-block-group>
\``,
      ...d.parameters?.docs?.source
    }
  }
};
r.parameters = {
  ...r.parameters,
  docs: {
    ...r.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-block expanded heading="Heading" description="description" style="height: 250px">\n    <div style="background: red; height: 100%;">should take full width of the content area</div>\n  </calcite-block>`',
      ...r.parameters?.docs?.source
    }
  }
};
p.parameters = {
  ...p.parameters,
  docs: {
    ...p.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block heading="Heading"></calcite-block>
  <br />
  <calcite-block description="description"></calcite-block>
  <br />
  <calcite-block heading="Heading" description="description"></calcite-block>
\``,
      ...p.parameters?.docs?.source
    }
  }
};
m.parameters = {
  ...m.parameters,
  docs: {
    ...m.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block heading="Block heading" expanded>
    <div>Some text that has padding built in</div>
  </calcite-block>
\``,
      ...m.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .valid-status {
      --calcite-block-icon-start-color: var(--calcite-color-status-success);
    }

    .invalid-status {
      --calcite-block-icon-start-color: var(--calcite-color-status-danger);
    }
  </style>
  <calcite-block expandable expanded loading heading="Layer effects" description="Adjust blur">
    With no status
    <calcite-block slot="children" expandable expanded heading="Nested Block" description="Child content">
      Nested default slot content
      <calcite-block
        slot="children"
        heading="Nested child"
        description="Another level of child content"
      ></calcite-block>
    </calcite-block>
    <calcite-block-group slot="children">
      <calcite-block heading="Grouped child" description="Block Group child content"></calcite-block>
    </calcite-block-group>
  </calcite-block>
  <br />
  <calcite-block
    class="valid-status"
    loading
    heading="Valid status"
    description="summary"
    expandable
    icon-start="check-circle"
  >
    With valid status
  </calcite-block>
  <br />
  <calcite-block
    class="invalid-status"
    heading="Invalid status"
    description="summary"
    icon-start="exclamation-mark-triangle"
  >
    With invalid status
  </calcite-block>
\``,
      ...b.parameters?.docs?.source
    }
  }
};
g.parameters = {
  ...g.parameters,
  docs: {
    ...g.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .loading-blocks {
      display: flex;
      align-items: flex-start;
      gap: var(--calcite-spacing-lg);
    }
    .loading-block {
      inline-size: 240px;
    }
    .loading-block-content {
      block-size: 80px;
    }
  </style>
  <div class="loading-blocks">
    \${(["s", "m", "l"] as const).map(scale => html\`
          <calcite-block
            class="loading-block"
            heading="Parent heading wraps onto multiple lines"
            description="Parent header remains uncovered"
            expandable
            expanded
            loading
            scale="\${scale}"
          >
            <div class="loading-block-content">Default slot content</div>
            <calcite-block heading="Loading child" slot="children" expandable expanded loading scale="\${scale}">
              <div class="loading-block-content">Nested loading content</div>
              <calcite-block heading="Grandchild" slot="children" scale="\${scale}"></calcite-block>
            </calcite-block>
            <calcite-block-group slot="children" scale="\${scale}">
              <calcite-block heading="Grouped child" scale="\${scale}"></calcite-block>
            </calcite-block-group>
          </calcite-block>
        \`).join("")}
  </div>
\``,
      ...g.parameters?.docs?.source
    }
  }
};
u.parameters = {
  ...u.parameters,
  docs: {
    ...u.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-panel style="width:250px">
    <calcite-block
      expandable
      expanded
      heading="Planes, trains, and automobiles are some examples of modes of transportation"
      description="Planes, trains, and automobiles are some examples of modes of transportation"
    >
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
    </calcite-block>
    <calcite-block
      expandable
      heading="Planes, trains, and automobiles are some examples of modes of transportation"
      description="Planes, trains, and automobiles are some examples of modes of transportation"
    >
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
      <calcite-block-section
        expanded
        text="Planes, trains, and automobiles are some examples of modes of transportation"
      >
        <p>Block section content</p>
      </calcite-block-section>
    </calcite-block>
  </calcite-panel>
\``,
      ...u.parameters?.docs?.source
    }
  }
};
o.parameters = {
  ...o.parameters,
  docs: {
    ...o.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<style>
      calcite-block {
        height: 250px;
        overflow: hidden;
      }

      .scroll-container {
        height: 100%;
        overflow-y: scroll;
      }

      p {
        background: linear-gradient(to bottom, red, transparent);
        height: 500px;
        margin: 0;
      }
    </style>
    <calcite-block heading="Should scroll to the gradient at the bottom" expanded>
      <div class="scroll-container">
        <p></p>
      </div>
    </calcite-block>
    <script>
      (async () => {
        const block = document.querySelector("calcite-block");
        await customElements.whenDefined("calcite-block");
        await block.componentOnReady();

        const scrollContainer = document.querySelector(".scroll-container");
        scrollContainer.scrollTo(0, 500);
      })();
    <\/script>\``,
      ...o.parameters?.docs?.source
    }
  }
};
k.parameters = {
  ...k.parameters,
  docs: {
    ...k.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-block expanded heading="Calcite block" style="width:150px">
    <calcite-block-section id="block-section" expanded text="Calcite block's super long text" toggle-display="switch">
      <calcite-notice open>
        <div slot="message">Some more complex options.</div>
      </calcite-notice>
    </calcite-block-section>
  </calcite-block>\``,
      ...k.parameters?.docs?.source
    }
  }
};
h.parameters = {
  ...h.parameters,
  docs: {
    ...h.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block heading="Heading" description="summary" expandable expanded>
    <calcite-block-section
      text="Planes, trains, and automobiles are some examples of modes of transportation"
      expanded
      icon-end="pen"
      icon-start="pen"
      toggle-display="switch"
    >
      <p>Block section content</p>
    </calcite-block-section>

    <calcite-block-section
      text="Planes, trains, and automobiles are some examples of modes of transportation"
      expanded
      icon-end="pen"
      icon-start="pen"
      toggle-display="button"
    >
      <p>Block section content</p>
    </calcite-block-section>
  </calcite-block>
\``,
      ...h.parameters?.docs?.source
    }
  }
};
x.parameters = {
  ...x.parameters,
  docs: {
    ...x.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <h1>content-start, content-end and actions-end</h1>

  <calcite-block
    heading="Valid status"
    description="summary"
    expandable
    icon-start="pen"
    icon-end="pen"
    style="width: 500px"
  >
    <calcite-icon
      icon="compass"
      slot="content-start"
      style="color: var(--calcite-color-status-success)"
      scale="s"
    ></calcite-icon>

    <calcite-icon
      icon="compass"
      slot="content-end"
      style="color: var(--calcite-color-status-success)"
      scale="s"
    ></calcite-icon>

    <calcite-action appearance="transparent" icon="ellipsis" text="menu" label="menu" slot="actions-end" />
  </calcite-block>

  <h1>loading and actions-end</h1>

  <calcite-block heading="Valid status" expandable icon-start="pen" icon-end="pen" loading style="width: 500px">
    <calcite-action appearance="transparent" icon="ellipsis" text="menu" label="menu" slot="actions-end" />
  </calcite-block>
\``,
      ...x.parameters?.docs?.source
    }
  }
};
v.parameters = {
  ...v.parameters,
  docs: {
    ...v.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <style>
      .container {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
    </style>
    <div class="container">\${blockHTML("s")} \${blockHTML("m")} \${blockHTML("l")}</div>\``,
      ...v.parameters?.docs?.source
    }
  }
};
y.parameters = {
  ...y.parameters,
  docs: {
    ...y.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <calcite-block-group drag-enabled label="Layer effects">
    <calcite-block
      icon-end="3d-building"
      heading="Layer effects"
      description="Adjust blur, highlight, and more"
      icon-start="effects"
      loading
    >
      <div slot="content-start">
        <calcite-action icon="information"></calcite-action>
      </div>
      <div slot="content-end">
        <calcite-action icon="information"></calcite-action>
      </div>
      <calcite-action icon="layers" slot="actions-end"></calcite-action>
      <div slot="header-menu-actions">
        <calcite-action text="Information" icon="information" text-enabled></calcite-action>
      </div>
      <p>Block content</p>
    </calcite-block>
  </calcite-block-group>\``,
      ...y.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block expanded calcite-hydrated>
    <calcite-label layout="inline-space-between">
      <div>Favorite vegetable</div>
      <calcite-icon icon="information" />
    </calcite-label>
  </calcite-block>
\``,
      ...f.parameters?.docs?.source
    }
  }
};
S.parameters = {
  ...S.parameters,
  docs: {
    ...S.parameters?.docs,
    source: {
      originalSource: '(): string => html`\n  <calcite-block heading="Heading" description="description" toggle-display="switch" expandable> </calcite-block>\n`',
      ...S.parameters?.docs?.source
    }
  }
};
$.parameters = {
  ...$.parameters,
  docs: {
    ...$.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block heading="Transportation" description="Roads, rail, and transit overlays" expandable expanded>
    \${nestedBlockHTML()}
  </calcite-block>
  <calcite-block heading="Hydrology" description="Rivers, lakes, and watershed boundaries"></calcite-block>
\``,
      ...$.parameters?.docs?.source
    }
  }
};
w.parameters = {
  ...w.parameters,
  docs: {
    ...w.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block heading="Transportation" description="Roads, rail, and transit overlays" expandable expanded>
    <calcite-block-group slot="children"> \${nestedBlockHTML(false)} </calcite-block-group>
  </calcite-block>
\``,
      ...w.parameters?.docs?.source
    }
  }
};
L.parameters = {
  ...L.parameters,
  docs: {
    ...L.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    calcite-block {
      width: 400px;
    }
  </style>
  <p>Slotted calcite-text in heading & description with truncate-position="end"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" truncate-position="end">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" truncate-position="end">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
  <br />
  <p>Slotted calcite-text in heading & description with truncate-position="middle"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" truncate-position="middle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" truncate-position="middle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
  <br />
  <p>Slotted calcite-text in heading & description with max-lines="2"</p>
  <calcite-block>
    <calcite-action icon="information" slot="content-start"></calcite-action>
    <calcite-text slot="heading" max-lines="2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
    <calcite-text slot="description" max-lines="2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
    </calcite-text>
  </calcite-block>
\``,
      ...L.parameters?.docs?.source
    }
  }
};
H.parameters = {
  ...H.parameters,
  docs: {
    ...H.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block>
    <div slot="heading">Slotted Heading</div>
  </calcite-block>
\``,
      ...H.parameters?.docs?.source
    }
  }
};
B.parameters = {
  ...B.parameters,
  docs: {
    ...B.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-block>
    <div slot="description">Slotted Description</div>
  </calcite-block>
\``,
      ...B.parameters?.docs?.source
    }
  }
};
const oe = ["simple", "disabled", "paddingDisabled", "darkModeRTL", "transparentAppearance", "contentCanTakeFullHeight", "alignment", "contentSpacing", "loading", "loadingNestedContent", "longWrappingTextInBlockAndBlockSection", "scrollingContainerSetup", "toggleDisplayWithLongText", "icons", "iconStartEnd", "allScales", "nonCollapsible", "emptyHeader", "toggleDisplaySwitch", "nestedBlockInChildrenSlot", "nestedBlockGroupInChildrenSlot", "slottedTextInDescription", "slottedHeadingWithoutDescription", "slottedDescriptionWithoutHeading"];
export {
  oe as __namedExportsOrder,
  p as alignment,
  v as allScales,
  r as contentCanTakeFullHeight,
  m as contentSpacing,
  n as darkModeRTL,
  ne as default,
  l as disabled,
  f as emptyHeader,
  x as iconStartEnd,
  h as icons,
  b as loading,
  g as loadingNestedContent,
  u as longWrappingTextInBlockAndBlockSection,
  w as nestedBlockGroupInChildrenSlot,
  $ as nestedBlockInChildrenSlot,
  y as nonCollapsible,
  s as paddingDisabled,
  o as scrollingContainerSetup,
  i as simple,
  B as slottedDescriptionWithoutHeading,
  H as slottedHeadingWithoutDescription,
  L as slottedTextInDescription,
  S as toggleDisplaySwitch,
  k as toggleDisplayWithLongText,
  d as transparentAppearance
};
