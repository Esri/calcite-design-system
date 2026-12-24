/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { i as e } from "./helpers.js";
import { s as w } from "./index3.js";
import { o as M, b as u, m as S } from "./utils2.js";
import { h as c } from "./formatting.js";
import { A as x } from "./resources34.js";
import "./chip.js";
import "./avatar.js";
import "./chip-group.js";
var y = Object.freeze, A = Object.defineProperty, N = (a, r) => y(A(a, "raw", { value: y(a.slice()) })), v;
const {
  scale: $,
  appearance: k,
  kind: f
} = x, q = {
  title: "Components/Chip",
  args: {
    scale: $.defaultValue,
    appearance: k.defaultValue,
    icon: "",
    kind: f.values[4],
    closable: !1,
    disabled: !1,
    selected: !1,
    label: "My great chip"
  },
  argTypes: {
    scale: {
      options: $.values,
      control: {
        type: "select"
      }
    },
    appearance: {
      options: k.values.filter((a) => a !== "transparent"),
      control: {
        type: "select"
      }
    },
    kind: {
      options: f.values.filter((a) => a !== "danger" && a !== "info" && a !== "warning" && a !== "success"),
      control: {
        type: "select"
      }
    },
    label: {
      control: {
        type: "text"
      }
    },
    icon: {
      options: ["", ...e],
      control: {
        type: "select"
      }
    }
  }
}, t = (a) => c`
  <div style="background-color:white;padding:100px">
    <calcite-chip
      scale="${a.scale}"
      appearance="${a.appearance}"
      kind="${a.kind}"
      ${M("icon", a.icon)}
      label="${a.label}"
      ${u("closable", a.closable)}
      ${u("disabled", a.disabled)}
      ${u("selected", a.selected)}
      >My great chip</calcite-chip
    >
  </div>
`, s = (a) => c`
  <div style="background-color:white;padding:100px">
    <calcite-chip icon="${e[0]}" scale="m" appearance="solid" kind="neutral" label="${a.label}">
      My great chip</calcite-chip
    >
  </div>
`, o = (a) => c`
  <div style="background-color:white;padding:100px">
    <calcite-chip scale="m" appearance="solid" kind="neutral" label="${a.label}">
      <img slot="image" src="${w({
  width: 50,
  height: 50
})}" />
      My great chip</calcite-chip
    >
  </div>
`, p = () => c`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" label="Username">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  `, d = () => c`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" icon="layer" label="Username">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  `, m = (a) => c`
  <div
    style="display: grid; background-color:var(--calcite-color-surface-highlight); padding: 50px; gap:var(--calcite-space-2xs);"
  >
    <calcite-chip icon="${e[0]}" scale="m" appearance="solid" kind="neutral" label="${a.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${e[0]}" scale="m" appearance="solid" kind="brand" label="${a.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${e[0]}" scale="m" appearance="solid" kind="inverse" label="${a.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${e[0]}" scale="m" appearance="outline" kind="neutral" label="${a.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${e[0]}" scale="m" appearance="outline" kind="brand" label="${a.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="${e[0]}" scale="m" appearance="outline" kind="inverse" label="${a.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="${e[0]}"
      scale="m"
      appearance="outline-fill"
      kind="neutral"
      label="${a.label}"
      closable
    >
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="${e[0]}"
      scale="m"
      appearance="outline-fill"
      kind="brand"
      label="${a.label}"
      closable
    >
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="${e[0]}"
      scale="m"
      appearance="outline-fill"
      kind="inverse"
      label="${a.label}"
      closable
    >
      My great chip</calcite-chip
    >
  </div>
`, h = () => c`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" label="Username" closable icon="layer">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  `, i = () => c(v || (v = N([`
  <calcite-chip-group label="Layers" selection-mode="multiple">
    <calcite-chip closable label="Roads">Roads</calcite-chip>
  </calcite-chip-group>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-chip-group");
      await document.querySelector("calcite-chip-group").setFocus();
    })();
  <\/script>
`])));
i.parameters = {
  chromatic: {
    delay: 1e3
  }
};
const l = () => c`
  <calcite-chip-group label="Layers" selection-mode="multiple">
    <calcite-chip closable label="Roads">Roads</calcite-chip>
  </calcite-chip-group>
`;
l.play = async ({
  canvasElement: a
}) => {
  const r = a.querySelector("calcite-chip-group");
  await r.componentOnReady(), await r.setFocus();
  const g = r.querySelector("calcite-chip");
  await g.componentOnReady(), await g.shadowRoot.querySelector("calcite-action").setFocus();
};
l.parameters = {
  chromatic: {
    delay: 1e3
  }
};
const b = () => c`<calcite-chip icon="banana" style="--calcite-icon-color: #ac9f42" label="Banana" closable>Banana</calcite-chip>`, n = (a) => c`
  <div style="background-color:#2b2b2b;padding:100px" dir="rtl">
    <calcite-chip class="calcite-mode-dark" label="${a.label}">My great chip</calcite-chip>
  </div>
`;
n.parameters = {
  themes: S
};
t.parameters = {
  ...t.parameters,
  docs: {
    ...t.parameters?.docs,
    source: {
      originalSource: `(args: ChipStoryArgs): string => html\`
  <div style="background-color:white;padding:100px">
    <calcite-chip
      scale="\${args.scale}"
      appearance="\${args.appearance}"
      kind="\${args.kind}"
      \${optionalAttribute("icon", args.icon)}
      label="\${args.label}"
      \${boolean("closable", args.closable)}
      \${boolean("disabled", args.disabled)}
      \${boolean("selected", args.selected)}
      >My great chip</calcite-chip
    >
  </div>
\``,
      ...t.parameters?.docs?.source
    }
  }
};
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `(args: ChipStoryArgs): string => html\`
  <div style="background-color:white;padding:100px">
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="solid" kind="neutral" label="\${args.label}">
      My great chip</calcite-chip
    >
  </div>
\``,
      ...s.parameters?.docs?.source
    }
  }
};
o.parameters = {
  ...o.parameters,
  docs: {
    ...o.parameters?.docs,
    source: {
      originalSource: `(args: ChipStoryArgs): string => html\`
  <div style="background-color:white;padding:100px">
    <calcite-chip scale="m" appearance="solid" kind="neutral" label="\${args.label}">
      <img slot="image" src="\${placeholderImage({
  width: 50,
  height: 50
})}" />
      My great chip</calcite-chip
    >
  </div>
\``,
      ...o.parameters?.docs?.source
    }
  }
};
p.parameters = {
  ...p.parameters,
  docs: {
    ...p.parameters?.docs,
    source: {
      originalSource: `(): string => {
  return html\`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" label="Username">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  \`;
}`,
      ...p.parameters?.docs?.source
    }
  }
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: `(): string => {
  return html\`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" icon="layer" label="Username">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  \`;
}`,
      ...d.parameters?.docs?.source
    }
  }
};
m.parameters = {
  ...m.parameters,
  docs: {
    ...m.parameters?.docs,
    source: {
      originalSource: `(args: ChipStoryArgs): string => html\`
  <div
    style="display: grid; background-color:var(--calcite-color-surface-highlight); padding: 50px; gap:var(--calcite-space-2xs);"
  >
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="solid" kind="neutral" label="\${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="solid" kind="brand" label="\${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="solid" kind="inverse" label="\${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="outline" kind="neutral" label="\${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="outline" kind="brand" label="\${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip icon="\${iconNames[0]}" scale="m" appearance="outline" kind="inverse" label="\${args.label}" closable>
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="\${iconNames[0]}"
      scale="m"
      appearance="outline-fill"
      kind="neutral"
      label="\${args.label}"
      closable
    >
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="\${iconNames[0]}"
      scale="m"
      appearance="outline-fill"
      kind="brand"
      label="\${args.label}"
      closable
    >
      My great chip</calcite-chip
    >
    <calcite-chip
      icon="\${iconNames[0]}"
      scale="m"
      appearance="outline-fill"
      kind="inverse"
      label="\${args.label}"
      closable
    >
      My great chip</calcite-chip
    >
  </div>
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
      originalSource: `(): string => {
  return html\`
    <div style="background-color:white;padding:100px">
      <calcite-chip scale="m" appearance="solid" kind="neutral" label="Username" closable icon="layer">
        <calcite-avatar
          slot="image"
          scale="m"
          user-id="25684463a00c449585dbb32a065f6b74"
          full-name="user name"
        ></calcite-avatar>
        User Name
      </calcite-chip>
    </div>
  \`;
}`,
      ...h.parameters?.docs?.source
    }
  }
};
i.parameters = {
  ...i.parameters,
  docs: {
    ...i.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-chip-group label="Layers" selection-mode="multiple">
    <calcite-chip closable label="Roads">Roads</calcite-chip>
  </calcite-chip-group>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-chip-group");
      await document.querySelector("calcite-chip-group").setFocus();
    })();
  <\/script>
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
  <calcite-chip-group label="Layers" selection-mode="multiple">
    <calcite-chip closable label="Roads">Roads</calcite-chip>
  </calcite-chip-group>
\``,
      ...l.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-chip icon="banana" style="--calcite-icon-color: #ac9f42" label="Banana" closable>Banana</calcite-chip>`',
      ...b.parameters?.docs?.source
    }
  }
};
n.parameters = {
  ...n.parameters,
  docs: {
    ...n.parameters?.docs,
    source: {
      originalSource: `(args: ChipStoryArgs): string => html\`
  <div style="background-color:#2b2b2b;padding:100px" dir="rtl">
    <calcite-chip class="calcite-mode-dark" label="\${args.label}">My great chip</calcite-chip>
  </div>
\``,
      ...n.parameters?.docs?.source
    }
  }
};
const B = ["simple", "withIcon", "withImage", "withAvatar", "withAvatarAndIcon", "withClosable", "withAvatarAndIconAndClosable", "closablePrimaryFocus", "closableCloseFocus", "overriddenIconColor", "darkModeRTL"];
export {
  B as __namedExportsOrder,
  l as closableCloseFocus,
  i as closablePrimaryFocus,
  n as darkModeRTL,
  q as default,
  b as overriddenIconColor,
  t as simple,
  p as withAvatar,
  d as withAvatarAndIcon,
  h as withAvatarAndIconAndClosable,
  m as withClosable,
  s as withIcon,
  o as withImage
};
