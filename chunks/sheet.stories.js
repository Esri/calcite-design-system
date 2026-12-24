/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { b as x, m as E } from "./utils2.js";
import { h as e } from "./formatting.js";
import { A as I } from "./resources34.js";
import "./action.js";
import "./button.js";
import "./dropdown-group.js";
import "./dropdown-item.js";
import "./panel.js";
import "./sheet.js";
const { expect: C, waitFor: N } = __STORYBOOK_MODULE_TEST__, {
  logicalFlowPosition: A,
  displayMode: H,
  scale: o
} = I, G = {
  title: "Components/Sheet",
  args: {
    modal: !0,
    open: !0,
    resizable: !1,
    position: A.values[0],
    displayMode: H.values[1],
    width: o.defaultValue,
    height: o.defaultValue
  },
  argTypes: {
    position: {
      options: A.values,
      control: {
        type: "select"
      }
    },
    displayMode: {
      options: H.values,
      control: {
        type: "select"
      }
    },
    width: {
      options: o.values,
      control: {
        type: "select"
      }
    },
    height: {
      options: o.values,
      control: {
        type: "select"
      }
    }
  },
  parameters: {
    chromatic: {
      delay: 1e3
    }
  }
}, t = e`
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
    aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
    sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
  </p>
  <calcite-button slot="footer" width="half" appearance="outline">tincidunt lobortis</calcite-button>
  <calcite-button slot="footer" width="half" appearance="outline">amet porttitor</calcite-button>
`, s = (a) => e`
  <calcite-sheet
    close-disabled
    label="libero nunc"
    ${x("modal", a.modal)}
    ${x("open", a.open)}
    ${x("resizable", a.resizable)}
    position="${a.position}"
    display-mode="${a.displayMode}"
    width="${a.width}"
    height="${a.height}"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >
`, c = () => e`
  <style>
    .sheet-header-slots {
      --calcite-sheet-text-color: var(--calcite-color-brand);
      --calcite-sheet-background-color: var(--calcite-color-foreground-3);
      --calcite-sheet-header-background-color: var(--calcite-color-background);
      --calcite-sheet-heading-text-color: var(--calcite-color-status-success);
      --calcite-sheet-description-text-color: var(--calcite-color-text-1);
      --calcite-sheet-icon-color: var(--calcite-color-brand);
      --calcite-sheet-header-top-space: var(--calcite-space-lg);
      --calcite-sheet-space: var(--calcite-space-md);
      --calcite-sheet-footer-background-color: var(--calcite-color-foreground-2);
      --calcite-sheet-footer-space: var(--calcite-space-xl);
    }
  </style>
  <calcite-sheet
    class="sheet-header-slots"
    heading-level="2"
    icon="layers"
    label="Map layers"
    menu-placement="bottom-start"
    modal
    open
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
      <p>This panel inherits the Sheet styles.</p>
      <calcite-button slot="footer">Edit layer</calcite-button>
    </calcite-panel>
    <calcite-button slot="footer">Add layer</calcite-button>
  </calcite-sheet>
`, r = () => e`
  <style>
    .sheet-custom-panel-background {
      --calcite-panel-background-color: var(--calcite-color-foreground-2);
      --calcite-sheet-background-color: var(--calcite-color-foreground-3);
    }
  </style>
  <calcite-sheet class="sheet-custom-panel-background" label="Map layers" modal open>
    <calcite-panel heading="Layers" slot="custom-content">
      <p>Population density</p>
    </calcite-panel>
  </calcite-sheet>
`, d = () => e`
  <calcite-sheet disabled heading="Layers" label="Map layers" modal open resizable>
    <calcite-button>Add layer</calcite-button>
  </calcite-sheet>
`, u = () => e`
  <calcite-sheet disabled label="Map layers" modal open resizable>
    <calcite-panel heading="Layers" slot="custom-content">
      <calcite-button>Add layer</calcite-button>
    </calcite-panel>
  </calcite-sheet>
`, p = () => e`
  <style>
    .disabled-sheet-background {
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        45deg,
        var(--calcite-color-brand) 0 var(--calcite-space-lg),
        var(--calcite-color-background) var(--calcite-space-lg) calc(2 * var(--calcite-space-lg))
      );
    }
  </style>
  <div class="disabled-sheet-background"></div>
  <calcite-sheet disabled heading="Built-in panel" label="Built-in panel" open resizable width="s">
    <p>The background stripes must not show through this disabled sheet.</p>
    <calcite-button slot="footer">Add layer</calcite-button>
  </calcite-sheet>
  <calcite-sheet disabled display-mode="float" label="Custom panel" open position="inline-end" resizable width="s">
    <calcite-panel heading="Custom panel" slot="custom-content">
      <p>The background stripes must not show through this disabled sheet.</p>
      <calcite-button slot="footer">Add layer</calcite-button>
    </calcite-panel>
  </calcite-sheet>
`, l = (a) => e`
  <calcite-sheet
    close-disabled
    label="libero nunc"
    modal
    ${x("open", a.open)}
    position="${a.position}"
    display-mode="${a.displayMode}"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >
`;
l.parameters = {
  themes: E
};
const m = () => e`
  <calcite-sheet close-disabled label="Non-modal inline sheet" open position="inline-end" heading="Ultrices neque"
    >${t}</calcite-sheet
  >
`, h = () => e`
  <calcite-sheet close-disabled label="Non-modal block sheet" open position="block-end" heading="Ultrices neque"
    >${t}</calcite-sheet
  >
`, b = () => e`<calcite-sheet
    close-disabled
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, g = () => e`<calcite-sheet
    close-disabled
    dir="rtl"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, i = () => e`<calcite-sheet
    close-disabled
    focus-trap-disabled
    width="s"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Map"
    id="panel-start"
  >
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
  </calcite-sheet>`;
i.play = async ({
  canvasElement: a
}) => {
  const P = a.querySelector("calcite-sheet"), B = a.querySelector("calcite-dropdown"), F = a.querySelector("calcite-dropdown-item");
  await new Promise((D) => {
    P.addEventListener("calciteSheetOpen", () => D(), {
      once: !0
    });
  }), B.open = !0, await N(async () => {
    await C(F).toHaveFocus();
  });
};
i.parameters = {
  chromatic: {
    delay: 0
  }
};
const y = () => e`<calcite-sheet
    close-disabled
    modal
    resizable
    label="libero nunc"
    open
    position="block-start"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, v = () => e`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, f = () => e`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-end"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, q = () => e`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="block-start"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, k = () => e`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="block-end"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, w = () => e`<calcite-sheet modal resizable label="libero nunc" open position="inline-end" close-disabled
    >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel viverra purus. Vestibulum fringilla fringilla orci
    ac elementum. Sed viverra risus eu nibh facilisis imperdiet. Maecenas sed semper lacus, imperdiet placerat risus.
    Sed at urna sit amet tellus egestas condimentum a non nisi. Integer vehicula urna eros. Nunc ante quam, porttitor
    vel ex vel, volutpat ultrices mi. Aenean cursus tempor mi, eget accumsan ligula pellentesque nec. Nulla non
    facilisis libero. Praesent purus risus, suscipit porttitor odio nec, aliquam placerat elit. Vivamus id justo porta,
    pharetra tortor vitae, convallis lorem. Proin at molestie metus. Vestibulum quis mauris neque. Integer ornare, nisi
    a blandit dignissim, odio tortor maximus nisi, at placerat ex dui ut nisi. Aliquam metus dolor, ullamcorper sit amet
    ornare eget, gravida a erat. Quisque a lacus fringilla, fermentum est sed, ultrices eros. Praesent posuere felis eu
    arcu pulvinar commodo at sodales diam. Morbi eu iaculis nunc. Pellentesque habitant morbi tristique senectus et
    netus et malesuada fames ac turpis egestas. Duis sed auctor velit, ut tempus mauris. Donec fermentum sagittis tortor
    et posuere. Pellentesque posuere nunc non augue suscipit cursus. Donec feugiat in nisi non dignissim. Proin
    vulputate, justo ac rhoncus porttitor, velit nunc molestie nisi, ac bibendum erat magna et magna. Interdum et
    malesuada fames ac ante ipsum primis in faucibus. Quisque urna sapien, tempus in tortor eu, elementum dictum ligula.
    Mauris mollis condimentum quam. Curabitur a efficitur velit, non pellentesque massa. Etiam sit amet nulla nulla.
    Cras volutpat eros in velit euismod, at accumsan velit pulvinar.
  </calcite-sheet>`, S = () => e`<calcite-sheet
    close-disabled
    label="libero nunc"
    modal
    open
    position="inline-start"
    display-mode="float"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, $ = () => e`<calcite-sheet
    close-disabled
    label="libero nunc"
    modal
    open
    position="block-start"
    display-mode="float"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, M = () => e`<calcite-sheet close-disabled label="libero nunc" modal open position="inline-start" heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, z = () => e`<calcite-sheet close-disabled label="libero nunc" modal open position="inline-end" heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, U = () => e`<calcite-sheet close-disabled label="libero nunc" modal open position="block-start" heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, L = () => e`<calcite-sheet close-disabled label="libero nunc" modal open position="block-end" heading="Ultrices neque"
    >${t}</calcite-sheet
  >`, n = () => e`<div dir="rtl">
    <calcite-sheet
      close-disabled
      label="libero nunc"
      modal
      open
      position="inline-start"
      display-mode="float"
      heading="Ultrices neque"
      >${t}</calcite-sheet
    >
  </div>`;
n.parameters = {
  themes: E
};
const T = () => e`
  <style>
    :root {
      --calcite-sheet-scrim-background: transparent;
      --calcite-sheet-shadow: 0 8px 24px blue;
    }
  </style>
  <calcite-sheet close-disabled label="overlay + block" modal open position="block-start" heading="Ultrices neque"
    >${t}</calcite-sheet
  >
  <calcite-sheet
    close-disabled
    display-mode="float"
    label="float + block"
    modal
    open
    position="block-end"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >
  <calcite-sheet close-disabled label="overlay + inline" modal open position="inline-start" heading="Ultrices neque"
    >${t}</calcite-sheet
  >
  <calcite-sheet
    close-disabled
    display-mode="float"
    label="float + inline"
    modal
    open
    position="inline-end"
    heading="Ultrices neque"
    >${t}</calcite-sheet
  >
`;
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `(args: SheetStoryArgs): string => html\`
  <calcite-sheet
    close-disabled
    label="libero nunc"
    \${boolean("modal", args.modal)}
    \${boolean("open", args.open)}
    \${boolean("resizable", args.resizable)}
    position="\${args.position}"
    display-mode="\${args.displayMode}"
    width="\${args.width}"
    height="\${args.height}"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
\``,
      ...s.parameters?.docs?.source
    }
  }
};
c.parameters = {
  ...c.parameters,
  docs: {
    ...c.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .sheet-header-slots {
      --calcite-sheet-text-color: var(--calcite-color-brand);
      --calcite-sheet-background-color: var(--calcite-color-foreground-3);
      --calcite-sheet-header-background-color: var(--calcite-color-background);
      --calcite-sheet-heading-text-color: var(--calcite-color-status-success);
      --calcite-sheet-description-text-color: var(--calcite-color-text-1);
      --calcite-sheet-icon-color: var(--calcite-color-brand);
      --calcite-sheet-header-top-space: var(--calcite-space-lg);
      --calcite-sheet-space: var(--calcite-space-md);
      --calcite-sheet-footer-background-color: var(--calcite-color-foreground-2);
      --calcite-sheet-footer-space: var(--calcite-space-xl);
    }
  </style>
  <calcite-sheet
    class="sheet-header-slots"
    heading-level="2"
    icon="layers"
    label="Map layers"
    menu-placement="bottom-start"
    modal
    open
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
      <p>This panel inherits the Sheet styles.</p>
      <calcite-button slot="footer">Edit layer</calcite-button>
    </calcite-panel>
    <calcite-button slot="footer">Add layer</calcite-button>
  </calcite-sheet>
\``,
      ...c.parameters?.docs?.source
    }
  }
};
r.parameters = {
  ...r.parameters,
  docs: {
    ...r.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .sheet-custom-panel-background {
      --calcite-panel-background-color: var(--calcite-color-foreground-2);
      --calcite-sheet-background-color: var(--calcite-color-foreground-3);
    }
  </style>
  <calcite-sheet class="sheet-custom-panel-background" label="Map layers" modal open>
    <calcite-panel heading="Layers" slot="custom-content">
      <p>Population density</p>
    </calcite-panel>
  </calcite-sheet>
\``,
      ...r.parameters?.docs?.source
    }
  }
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-sheet disabled heading="Layers" label="Map layers" modal open resizable>
    <calcite-button>Add layer</calcite-button>
  </calcite-sheet>
\``,
      ...d.parameters?.docs?.source
    }
  }
};
u.parameters = {
  ...u.parameters,
  docs: {
    ...u.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-sheet disabled label="Map layers" modal open resizable>
    <calcite-panel heading="Layers" slot="custom-content">
      <calcite-button>Add layer</calcite-button>
    </calcite-panel>
  </calcite-sheet>
\``,
      ...u.parameters?.docs?.source
    }
  }
};
p.parameters = {
  ...p.parameters,
  docs: {
    ...p.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .disabled-sheet-background {
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        45deg,
        var(--calcite-color-brand) 0 var(--calcite-space-lg),
        var(--calcite-color-background) var(--calcite-space-lg) calc(2 * var(--calcite-space-lg))
      );
    }
  </style>
  <div class="disabled-sheet-background"></div>
  <calcite-sheet disabled heading="Built-in panel" label="Built-in panel" open resizable width="s">
    <p>The background stripes must not show through this disabled sheet.</p>
    <calcite-button slot="footer">Add layer</calcite-button>
  </calcite-sheet>
  <calcite-sheet disabled display-mode="float" label="Custom panel" open position="inline-end" resizable width="s">
    <calcite-panel heading="Custom panel" slot="custom-content">
      <p>The background stripes must not show through this disabled sheet.</p>
      <calcite-button slot="footer">Add layer</calcite-button>
    </calcite-panel>
  </calcite-sheet>
\``,
      ...p.parameters?.docs?.source
    }
  }
};
l.parameters = {
  ...l.parameters,
  docs: {
    ...l.parameters?.docs,
    source: {
      originalSource: `(args: SheetStoryArgs): string => html\`
  <calcite-sheet
    close-disabled
    label="libero nunc"
    modal
    \${boolean("open", args.open)}
    position="\${args.position}"
    display-mode="\${args.displayMode}"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
\``,
      ...l.parameters?.docs?.source
    }
  }
};
m.parameters = {
  ...m.parameters,
  docs: {
    ...m.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-sheet close-disabled label="Non-modal inline sheet" open position="inline-end" heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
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
      originalSource: `(): string => html\`
  <calcite-sheet close-disabled label="Non-modal block sheet" open position="block-end" heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
\``,
      ...h.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...b.parameters?.docs?.source
    }
  }
};
g.parameters = {
  ...g.parameters,
  docs: {
    ...g.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    dir="rtl"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...g.parameters?.docs?.source
    }
  }
};
i.parameters = {
  ...i.parameters,
  docs: {
    ...i.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    focus-trap-disabled
    width="s"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Map"
    id="panel-start"
  >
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
  </calcite-sheet>\``,
      ...i.parameters?.docs?.source
    }
  }
};
y.parameters = {
  ...y.parameters,
  docs: {
    ...y.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    modal
    resizable
    label="libero nunc"
    open
    position="block-start"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...y.parameters?.docs?.source
    }
  }
};
v.parameters = {
  ...v.parameters,
  docs: {
    ...v.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-start"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...v.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="inline-end"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...f.parameters?.docs?.source
    }
  }
};
q.parameters = {
  ...q.parameters,
  docs: {
    ...q.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="block-start"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...q.parameters?.docs?.source
    }
  }
};
k.parameters = {
  ...k.parameters,
  docs: {
    ...k.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    display-mode="float"
    modal
    resizable
    label="libero nunc"
    open
    position="block-end"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...k.parameters?.docs?.source
    }
  }
};
w.parameters = {
  ...w.parameters,
  docs: {
    ...w.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet modal resizable label="libero nunc" open position="inline-end" close-disabled
    >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel viverra purus. Vestibulum fringilla fringilla orci
    ac elementum. Sed viverra risus eu nibh facilisis imperdiet. Maecenas sed semper lacus, imperdiet placerat risus.
    Sed at urna sit amet tellus egestas condimentum a non nisi. Integer vehicula urna eros. Nunc ante quam, porttitor
    vel ex vel, volutpat ultrices mi. Aenean cursus tempor mi, eget accumsan ligula pellentesque nec. Nulla non
    facilisis libero. Praesent purus risus, suscipit porttitor odio nec, aliquam placerat elit. Vivamus id justo porta,
    pharetra tortor vitae, convallis lorem. Proin at molestie metus. Vestibulum quis mauris neque. Integer ornare, nisi
    a blandit dignissim, odio tortor maximus nisi, at placerat ex dui ut nisi. Aliquam metus dolor, ullamcorper sit amet
    ornare eget, gravida a erat. Quisque a lacus fringilla, fermentum est sed, ultrices eros. Praesent posuere felis eu
    arcu pulvinar commodo at sodales diam. Morbi eu iaculis nunc. Pellentesque habitant morbi tristique senectus et
    netus et malesuada fames ac turpis egestas. Duis sed auctor velit, ut tempus mauris. Donec fermentum sagittis tortor
    et posuere. Pellentesque posuere nunc non augue suscipit cursus. Donec feugiat in nisi non dignissim. Proin
    vulputate, justo ac rhoncus porttitor, velit nunc molestie nisi, ac bibendum erat magna et magna. Interdum et
    malesuada fames ac ante ipsum primis in faucibus. Quisque urna sapien, tempus in tortor eu, elementum dictum ligula.
    Mauris mollis condimentum quam. Curabitur a efficitur velit, non pellentesque massa. Etiam sit amet nulla nulla.
    Cras volutpat eros in velit euismod, at accumsan velit pulvinar.
  </calcite-sheet>\``,
      ...w.parameters?.docs?.source
    }
  }
};
S.parameters = {
  ...S.parameters,
  docs: {
    ...S.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    label="libero nunc"
    modal
    open
    position="inline-start"
    display-mode="float"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...S.parameters?.docs?.source
    }
  }
};
$.parameters = {
  ...$.parameters,
  docs: {
    ...$.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<calcite-sheet
    close-disabled
    label="libero nunc"
    modal
    open
    position="block-start"
    display-mode="float"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >\``,
      ...$.parameters?.docs?.source
    }
  }
};
M.parameters = {
  ...M.parameters,
  docs: {
    ...M.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-sheet close-disabled label="libero nunc" modal open position="inline-start" heading="Ultrices neque"\n    >${contentHTML}</calcite-sheet\n  >`',
      ...M.parameters?.docs?.source
    }
  }
};
z.parameters = {
  ...z.parameters,
  docs: {
    ...z.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-sheet close-disabled label="libero nunc" modal open position="inline-end" heading="Ultrices neque"\n    >${contentHTML}</calcite-sheet\n  >`',
      ...z.parameters?.docs?.source
    }
  }
};
U.parameters = {
  ...U.parameters,
  docs: {
    ...U.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-sheet close-disabled label="libero nunc" modal open position="block-start" heading="Ultrices neque"\n    >${contentHTML}</calcite-sheet\n  >`',
      ...U.parameters?.docs?.source
    }
  }
};
L.parameters = {
  ...L.parameters,
  docs: {
    ...L.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-sheet close-disabled label="libero nunc" modal open position="block-end" heading="Ultrices neque"\n    >${contentHTML}</calcite-sheet\n  >`',
      ...L.parameters?.docs?.source
    }
  }
};
n.parameters = {
  ...n.parameters,
  docs: {
    ...n.parameters?.docs,
    source: {
      originalSource: `(): string => html\`<div dir="rtl">
    <calcite-sheet
      close-disabled
      label="libero nunc"
      modal
      open
      position="inline-start"
      display-mode="float"
      heading="Ultrices neque"
      >\${contentHTML}</calcite-sheet
    >
  </div>\``,
      ...n.parameters?.docs?.source
    }
  }
};
T.parameters = {
  ...T.parameters,
  docs: {
    ...T.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    :root {
      --calcite-sheet-scrim-background: transparent;
      --calcite-sheet-shadow: 0 8px 24px blue;
    }
  </style>
  <calcite-sheet close-disabled label="overlay + block" modal open position="block-start" heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
  <calcite-sheet
    close-disabled
    display-mode="float"
    label="float + block"
    modal
    open
    position="block-end"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
  <calcite-sheet close-disabled label="overlay + inline" modal open position="inline-start" heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
  <calcite-sheet
    close-disabled
    display-mode="float"
    label="float + inline"
    modal
    open
    position="inline-end"
    heading="Ultrices neque"
    >\${contentHTML}</calcite-sheet
  >
\``,
      ...T.parameters?.docs?.source
    }
  }
};
const J = ["simple", "headerSlots", "customPanelBackground", "disabled", "disabledCustomContent", "disabledBackgroundOcclusion", "simpleDarkMode", "nonModalInlineEnd", "nonModalBlockEnd", "resizable", "resizableRTL", "resizableWithDropdown", "resizableBlockStart", "resizableFloatInlineStart", "resizableFloatInlineEnd", "resizableFloatBlockStart", "resizableFloatBlockEnd", "resizableLoremIpsum", "inlineStartFloat", "blockStartFloat", "inlineStart", "inlineEnd", "blockStart", "blockEnd", "darkModeFloatRTL", "shadowAcrossModesAndPositions"];
export {
  J as __namedExportsOrder,
  L as blockEnd,
  U as blockStart,
  $ as blockStartFloat,
  r as customPanelBackground,
  n as darkModeFloatRTL,
  G as default,
  d as disabled,
  p as disabledBackgroundOcclusion,
  u as disabledCustomContent,
  c as headerSlots,
  z as inlineEnd,
  M as inlineStart,
  S as inlineStartFloat,
  h as nonModalBlockEnd,
  m as nonModalInlineEnd,
  b as resizable,
  y as resizableBlockStart,
  k as resizableFloatBlockEnd,
  q as resizableFloatBlockStart,
  f as resizableFloatInlineEnd,
  v as resizableFloatInlineStart,
  w as resizableLoremIpsum,
  g as resizableRTL,
  i as resizableWithDropdown,
  T as shadowAcrossModesAndPositions,
  s as simple,
  l as simpleDarkMode
};
