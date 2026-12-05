/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { i as $ } from "./helpers.js";
import { b as n, o as s, c as R, m as z } from "./utils2.js";
import { h as t } from "./formatting.js";
import { A as P } from "./resources34.js";
import "./input.js";
import "./button.js";
import "./label2.js";
var S = Object.freeze, I = Object.defineProperty, L = (e, i) => S(I(e, "raw", { value: S(e.slice()) })), w;
const {
  textType: E,
  alignment: T,
  layout: k,
  scale: q,
  status: j
} = P, M = {
  title: "Components/Controls/Input",
  args: {
    type: E.defaultValue,
    alignment: T.defaultValue,
    numberButtonType: k.defaultValue,
    min: 0,
    max: 100,
    step: 1,
    prefixText: "",
    suffixText: "",
    loading: !1,
    clearable: !1,
    disabled: !1,
    icon: "",
    iconFlipRtl: !1,
    labelText: "Label text",
    value: "",
    readOnly: !1,
    required: !1,
    scale: q.defaultValue,
    status: j.defaultValue,
    placeholder: "Placeholder text",
    validationMessage: "",
    validationIcon: "",
    inlineEdit: !1
  },
  argTypes: {
    type: {
      options: E.values,
      control: {
        type: "select"
      }
    },
    alignment: {
      options: T.values.filter((e) => e !== "center"),
      control: {
        type: "select"
      }
    },
    numberButtonType: {
      options: k.values.filter((e) => e !== "grid" && e !== "inline" && e !== "center" && e !== "auto" && e !== "fixed" && e !== "horizontal-single"),
      control: {
        type: "select"
      }
    },
    scale: {
      options: q.values,
      control: {
        type: "select"
      }
    },
    status: {
      options: j.values,
      control: {
        type: "select"
      }
    },
    validationIcon: {
      options: $,
      control: {
        type: "select"
      }
    },
    icon: {
      options: ["", ...$],
      control: {
        type: "select"
      }
    },
    inlineEdit: {
      options: [!1, !0, "controls-disabled"],
      control: {
        type: "select"
      }
    }
  }
}, c = (e) => t`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input
      id="input-with-label"
      type="${e.type}"
      alignment="${e.alignment}"
      number-button-type="${e.numberButtonType}"
      min="${e.min}"
      max="${e.max}"
      step="${e.step}"
      prefix-text="${e.prefixText}"
      suffix-text="${e.suffixText}"
      ${n("loading", e.loading)}
      ${n("clearable", e.clearable)}
      ${n("disabled", e.disabled)}
      ${s("icon", e.icon)}
      ${n("icon-flip-rtl", e.iconFlipRtl)}
      ${s("label-text", e.labelText)}
      value="${e.value}"
      ${n("read-only", e.readOnly)}
      ${n("required", e.required)}
      scale="${e.scale}"
      status="${e.status}"
      placeholder="${e.placeholder}"
      validation-message="${e.validationMessage}"
      ${n("inline-edit", e.inlineEdit === !0)}
      ${s("inline-edit", e.inlineEdit === "controls-disabled" ? e.inlineEdit : "")}
      ${s("validation-icon", e.validationIcon)}
    ></calcite-input>
  </div>
`, r = () => t`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input
      id="input-with-slotted-action"
      type="text"
      alignment="start"
      number-button-type="horizontal"
      min="0"
      max="100"
      step="1"
      placeholder="Placeholder text"
      scale="m"
      status="idle"
    >
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input>
  </div>
`, o = () => t`<calcite-input disabled value="disabled"></calcite-input>`, a = () => t`
  <div dir="rtl" style="width:300px;max-width:100%;text-align:center;">
    <calcite-label class="calcite-mode-dark" status="idle" for="input-dark-mode">
      My great label
      <calcite-input
        id="input-dark-mode"
        type="text"
        status="idle"
        alignment="start"
        number-button-type="horizontal"
        min="0"
        max="100"
        step="1"
        placeholder="Placeholder text"
        validation-message="This should not appear because the status is not 'invalid'"
      >
      </calcite-input>
    </calcite-label>
  </div>
`;
a.parameters = {
  themes: z
};
const u = () => t` <calcite-input type="number" value="-Infinity"></calcite-input>`, d = () => t` <calcite-input type="number" lang="ar-EG" value="123456"></calcite-input>`, p = () => t`
  <style>
    .container {
      display: flex;
      flex-direction: column;
      width: 400px;
      height: 200px;
      gap: 20px;
    }
  </style>
  <div class="container">
    <calcite-input
      type="number"
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input>
    <calcite-input
      type="number"
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input>
    <calcite-input
      type="number"
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="123"
    ></calcite-input>
  </div>
`, m = () => R(t`
    <style>
      .breakpoint-story-container {
        flex-wrap: wrap;
      }
      .breakpoint-story-container > * {
        flex-basis: 100%;
      }
    </style>
    <calcite-input
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input>
    <calcite-input
      scale="{scale}"
      value="Value: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input>
  `), f = () => t`
  <style>
    .container {
      display: flex;
      flex-direction: column;
      background: #abcdef;
      padding: 8px;
      width: 200px;
    }
  </style>
  <div class="container">
    <calcite-input
      clearable
      icon="date-time"
      step=".001"
      type="datetime-local"
      value="2024-05-09T12:00:00.000"
    ></calcite-input>
  </div>
`, g = () => t` <style>
      :root {
        font-size: 60px;
      }
      .font-size-set-at-root {
        display: grid;
        gap: var(--calcite-space-md);
      }
    </style>
    <div class="font-size-set-at-root">
      ${["s", "m", "l"].map((e) => t`
            <calcite-input
              scale="${e}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              type="text"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input>
          `).join("")}
    </div>`, x = () => t` <style>
      .overlay {
        position: absolute;
        inset: 0;
        background-color: white;
        opacity: 0.75;
      }
    </style>
    <calcite-input icon="check-square-f"></calcite-input>
    <div class="overlay"></div>`, v = () => t`
  <calcite-input type="number" number-button-type="horizontal" value="123" clearable> </calcite-input>
`, b = () => t` <calcite-input inline-edit value="Editable value"></calcite-input> `, h = () => t`
  <style>
    .inline-edit-suffix-alignment {
      display: grid;
      grid-template-columns: auto repeat(2, minmax(0, 1fr));
      gap: var(--calcite-space-sm);
    }
    .inline-edit-suffix-scales {
      display: grid;
      gap: var(--calcite-space-xs);
    }
  </style>
  <p>Scales: small, medium, large</p>
  <div class="inline-edit-suffix-alignment">
    <span></span><strong>LTR</strong><strong>RTL</strong>
    <span>Prefix and suffix</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input
                    dir="${e}"
                    prefix-text="Prefix"
                    scale="${i}"
                    suffix-text="Suffix"
                    value="Value"
                  ></calcite-input>
                `).join("")}
          </div>
        `).join("")}
    <span>Without suffix</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    scale="${i}"
                    value="Value"
                  ></calcite-input>
                `).join("")}
          </div>
        `).join("")}
    <span>With suffix (hidden)</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    scale="${i}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input>
                `).join("")}
          </div>
        `).join("")}
    <span>With suffix (editing)</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="${i}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input>
                `).join("")}
          </div>
        `).join("")}
  </div>
`, l = () => t(w || (w = L([`
  <calcite-input id="inline-edit-confirm-loading" inline-edit inline-editing value="Editable value"></calcite-input>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input");
      const input = await document.querySelector("#inline-edit-confirm-loading").componentOnReady();
      input.inlineEditingBeforeConfirm = () => new Promise(() => {});
      input.shadowRoot.querySelector(".confirm-changes").click();
    })();
  <\/script>
`])));
l.parameters = {
  chromatic: {
    delay: 500
  }
};
const y = () => t`
  <calcite-input inline-edit="controls-disabled" value="Editable value"></calcite-input>
`;
c.parameters = {
  ...c.parameters,
  docs: {
    ...c.parameters?.docs,
    source: {
      originalSource: `(args: InputStoryArgs): string => html\`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input
      id="input-with-label"
      type="\${args.type}"
      alignment="\${args.alignment}"
      number-button-type="\${args.numberButtonType}"
      min="\${args.min}"
      max="\${args.max}"
      step="\${args.step}"
      prefix-text="\${args.prefixText}"
      suffix-text="\${args.suffixText}"
      \${boolean("loading", args.loading)}
      \${boolean("clearable", args.clearable)}
      \${boolean("disabled", args.disabled)}
      \${optionalAttribute("icon", args.icon)}
      \${boolean("icon-flip-rtl", args.iconFlipRtl)}
      \${optionalAttribute("label-text", args.labelText)}
      value="\${args.value}"
      \${boolean("read-only", args.readOnly)}
      \${boolean("required", args.required)}
      scale="\${args.scale}"
      status="\${args.status}"
      placeholder="\${args.placeholder}"
      validation-message="\${args.validationMessage}"
      \${boolean("inline-edit", args.inlineEdit === true)}
      \${optionalAttribute("inline-edit", args.inlineEdit === "controls-disabled" ? args.inlineEdit : "")}
      \${optionalAttribute("validation-icon", args.validationIcon)}
    ></calcite-input>
  </div>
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
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input
      id="input-with-slotted-action"
      type="text"
      alignment="start"
      number-button-type="horizontal"
      min="0"
      max="100"
      step="1"
      placeholder="Placeholder text"
      scale="m"
      status="idle"
    >
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input>
  </div>
\``,
      ...r.parameters?.docs?.source
    }
  }
};
o.parameters = {
  ...o.parameters,
  docs: {
    ...o.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-input disabled value="disabled"></calcite-input>`',
      ...o.parameters?.docs?.source
    }
  }
};
a.parameters = {
  ...a.parameters,
  docs: {
    ...a.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div dir="rtl" style="width:300px;max-width:100%;text-align:center;">
    <calcite-label class="calcite-mode-dark" status="idle" for="input-dark-mode">
      My great label
      <calcite-input
        id="input-dark-mode"
        type="text"
        status="idle"
        alignment="start"
        number-button-type="horizontal"
        min="0"
        max="100"
        step="1"
        placeholder="Placeholder text"
        validation-message="This should not appear because the status is not 'invalid'"
      >
      </calcite-input>
    </calcite-label>
  </div>
\``,
      ...a.parameters?.docs?.source
    }
  }
};
u.parameters = {
  ...u.parameters,
  docs: {
    ...u.parameters?.docs,
    source: {
      originalSource: '(): string => html` <calcite-input type="number" value="-Infinity"></calcite-input>`',
      ...u.parameters?.docs?.source
    }
  }
};
d.parameters = {
  ...d.parameters,
  docs: {
    ...d.parameters?.docs,
    source: {
      originalSource: '(): string => html` <calcite-input type="number" lang="ar-EG" value="123456"></calcite-input>`',
      ...d.parameters?.docs?.source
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
    .container {
      display: flex;
      flex-direction: column;
      width: 400px;
      height: 200px;
      gap: 20px;
    }
  </style>
  <div class="container">
    <calcite-input
      type="number"
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input>
    <calcite-input
      type="number"
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input>
    <calcite-input
      type="number"
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="123"
    ></calcite-input>
  </div>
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
      originalSource: `(): string => createBreakpointStories(html\`
    <style>
      .breakpoint-story-container {
        flex-wrap: wrap;
      }
      .breakpoint-story-container > * {
        flex-basis: 100%;
      }
    </style>
    <calcite-input
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input>
    <calcite-input
      scale="{scale}"
      value="Value: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input>
  \`)`,
      ...m.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <style>
    .container {
      display: flex;
      flex-direction: column;
      background: #abcdef;
      padding: 8px;
      width: 200px;
    }
  </style>
  <div class="container">
    <calcite-input
      clearable
      icon="date-time"
      step=".001"
      type="datetime-local"
      value="2024-05-09T12:00:00.000"
    ></calcite-input>
  </div>
\``,
      ...f.parameters?.docs?.source
    }
  }
};
g.parameters = {
  ...g.parameters,
  docs: {
    ...g.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <style>
      :root {
        font-size: 60px;
      }
      .font-size-set-at-root {
        display: grid;
        gap: var(--calcite-space-md);
      }
    </style>
    <div class="font-size-set-at-root">
      \${["s", "m", "l"].map(scale => html\`
            <calcite-input
              scale="\${scale}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              type="text"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input>
          \`).join("")}
    </div>\``,
      ...g.parameters?.docs?.source
    }
  }
};
x.parameters = {
  ...x.parameters,
  docs: {
    ...x.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <style>
      .overlay {
        position: absolute;
        inset: 0;
        background-color: white;
        opacity: 0.75;
      }
    </style>
    <calcite-input icon="check-square-f"></calcite-input>
    <div class="overlay"></div>\``,
      ...x.parameters?.docs?.source
    }
  }
};
v.parameters = {
  ...v.parameters,
  docs: {
    ...v.parameters?.docs,
    source: {
      originalSource: '(): string => html`\n  <calcite-input type="number" number-button-type="horizontal" value="123" clearable> </calcite-input>\n`',
      ...v.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
    source: {
      originalSource: '(): string => html` <calcite-input inline-edit value="Editable value"></calcite-input> `',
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
  <style>
    .inline-edit-suffix-alignment {
      display: grid;
      grid-template-columns: auto repeat(2, minmax(0, 1fr));
      gap: var(--calcite-space-sm);
    }
    .inline-edit-suffix-scales {
      display: grid;
      gap: var(--calcite-space-xs);
    }
  </style>
  <p>Scales: small, medium, large</p>
  <div class="inline-edit-suffix-alignment">
    <span></span><strong>LTR</strong><strong>RTL</strong>
    <span>Prefix and suffix</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input
                    dir="\${direction}"
                    prefix-text="Prefix"
                    scale="\${scale}"
                    suffix-text="Suffix"
                    value="Value"
                  ></calcite-input>
                \`).join("")}
          </div>
        \`).join("")}
    <span>Without suffix</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    scale="\${scale}"
                    value="Value"
                  ></calcite-input>
                \`).join("")}
          </div>
        \`).join("")}
    <span>With suffix (hidden)</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    scale="\${scale}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input>
                \`).join("")}
          </div>
        \`).join("")}
    <span>With suffix (editing)</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="\${scale}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input>
                \`).join("")}
          </div>
        \`).join("")}
  </div>
\``,
      ...h.parameters?.docs?.source
    }
  }
};
l.parameters = {
  ...l.parameters,
  docs: {
    ...l.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-input id="inline-edit-confirm-loading" inline-edit inline-editing value="Editable value"></calcite-input>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input");
      const input = await document.querySelector("#inline-edit-confirm-loading").componentOnReady();
      input.inlineEditingBeforeConfirm = () => new Promise(() => {});
      input.shadowRoot.querySelector(".confirm-changes").click();
    })();
  <\/script>
\``,
      ...l.parameters?.docs?.source
    }
  }
};
y.parameters = {
  ...y.parameters,
  docs: {
    ...y.parameters?.docs,
    source: {
      originalSource: '(): string => html`\n  <calcite-input inline-edit="controls-disabled" value="Editable value"></calcite-input>\n`',
      ...y.parameters?.docs?.source
    }
  }
};
const W = ["simple", "withSlottedAction", "disabled", "darkModeRTL", "negativeInfinity", "arabicLocaleWithLatinNumberingSystem", "validationMessageAllScales", "widthSetToBreakpoints", "shrinkingInputDoesNotObscureCalendarIcon", "fontSizeSetAtRoot", "overlayDoesNotObscureIcon", "numberHorizontal", "inlineEdit", "inlineEditSuffixAlignment", "inlineEditConfirmLoading", "inlineEditControlsDisabled"];
export {
  W as __namedExportsOrder,
  d as arabicLocaleWithLatinNumberingSystem,
  a as darkModeRTL,
  M as default,
  o as disabled,
  g as fontSizeSetAtRoot,
  b as inlineEdit,
  l as inlineEditConfirmLoading,
  y as inlineEditControlsDisabled,
  h as inlineEditSuffixAlignment,
  u as negativeInfinity,
  v as numberHorizontal,
  x as overlayDoesNotObscureIcon,
  f as shrinkingInputDoesNotObscureCalendarIcon,
  c as simple,
  p as validationMessageAllScales,
  m as widthSetToBreakpoints,
  r as withSlottedAction
};
