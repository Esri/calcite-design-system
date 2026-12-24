/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { i as v } from "./helpers.js";
import { b as n, o as a, c as E, m as P } from "./utils2.js";
import { h as t } from "./formatting.js";
import { A as T } from "./resources34.js";
import "./button.js";
import "./input-text.js";
import "./label2.js";
var b = Object.freeze, L = Object.defineProperty, q = (e, i) => b(L(e, "raw", { value: b(e.slice()) })), $;
const {
  scale: y,
  status: S,
  alignment: w
} = T, z = {
  title: "Components/Controls/Input Text",
  args: {
    scale: y.defaultValue,
    status: S.defaultValue,
    alignment: w.defaultValue,
    prefixText: "",
    suffixText: "",
    loading: !1,
    clearable: !1,
    disabled: !1,
    icon: "",
    iconFlipRtl: !1,
    labelText: "Label text",
    maxLength: void 0,
    minLength: void 0,
    readOnly: !1,
    required: !1,
    value: "",
    placeholder: "Placeholder text",
    validationMessage: "",
    validationIcon: "",
    inlineEdit: !1
  },
  argTypes: {
    scale: {
      options: y.values,
      control: {
        type: "select"
      }
    },
    status: {
      options: S.values,
      control: {
        type: "select"
      }
    },
    alignment: {
      options: w.values,
      control: {
        type: "select"
      }
    },
    maxLength: {
      control: {
        type: "number"
      }
    },
    minLength: {
      control: {
        type: "number"
      }
    },
    validationIcon: {
      options: v,
      control: {
        type: "select"
      }
    },
    icon: {
      options: ["", ...v],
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
    <calcite-input-text
      scale="${e.scale}"
      status="${e.status}"
      alignment="${e.alignment}"
      prefix-text="${e.prefixText}"
      suffix-text="${e.suffixText}"
      ${n("loading", e.loading)}
      ${n("clearable", e.clearable)}
      ${n("disabled", e.disabled)}
      ${a("icon", e.icon)}
      ${n("icon-flip-rtl", e.iconFlipRtl)}
      ${a("label-text", e.labelText)}
      ${a("max-length", e.maxLength)}
      ${a("min-length", e.minLength)}
      ${n("read-only", e.readOnly)}
      ${n("required", e.required)}
      value="${e.value}"
      placeholder="${e.placeholder}"
      validation-message="${e.validationMessage}"
      ${n("inline-edit", e.inlineEdit === !0)}
      ${a("inline-edit", e.inlineEdit === "controls-disabled" ? e.inlineEdit : "")}
      ${a("validation-icon", e.validationIcon)}
    >
    </calcite-input-text>
  </div>
`, o = () => t`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text id="input-with-slotted-action" status="idle" alignment="start" placeholder="Placeholder text">
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input-text>
  </div>
`, l = () => t`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text
      id="input-dark-mode"
      status="idle"
      alignment="start"
      placeholder="Placeholder text"
      validation-message="This should not appear because the status is not 'invalid'"
    >
    </calcite-input-text>
  </div>
`;
l.parameters = {
  themes: P
};
const r = () => t`
  <calcite-label scale="l">
    Input Label
    <calcite-input-text placeholder="Placeholder" scale="l"></calcite-input-text>
    <calcite-input-text
      placeholder="Placeholder"
      scale="l"
      icon="search"
      clearable
      value="sample input to show x"
    ></calcite-input-text>
  </calcite-label>
`, d = () => E(t`
    <style>
      .breakpoint-story-container {
        flex-wrap: wrap;
      }
      .breakpoint-story-container > * {
        flex-basis: 100%;
      }
    </style>
    <calcite-input-text
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-text>
    <calcite-input-text
      scale="{scale}"
      value="Value: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-text>
  `), u = () => t`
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
    <calcite-input-text
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input-text>
    <calcite-input-text
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input-text>
    <calcite-input-text
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="test"
    ></calcite-input-text>
  </div>
`, p = () => t` <style>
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
            <calcite-input-text
              scale="${e}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input-text>
          `).join("")}
    </div>`, m = () => t`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text alignment="start" placeholder="Placeholder text"></calcite-input-text>
    <br />
    <calcite-input-text alignment="center" placeholder="Placeholder text"></calcite-input-text>
    <br />
    <calcite-input-text alignment="end" placeholder="Placeholder text"></calcite-input-text>
  </div>
`, x = () => t` <style>
      .overlay {
        position: absolute;
        inset: 0;
        background-color: white;
        opacity: 0.75;
      }
    </style>
    <calcite-input-text icon="check-square-f"></calcite-input-text>
    <div class="overlay"></div>`, f = () => t`<calcite-input-text inline-edit value="Editable text"></calcite-input-text> `, g = () => t`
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
                  <calcite-input-text
                    dir="${e}"
                    prefix-text="Prefix"
                    scale="${i}"
                    suffix-text="Suffix"
                    value="Value"
                  ></calcite-input-text>
                `).join("")}
          </div>
        `).join("")}
    <span>Without suffix</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input-text
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    scale="${i}"
                    value="Value"
                  ></calcite-input-text>
                `).join("")}
          </div>
        `).join("")}
    <span>With suffix (hidden)</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input-text
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    scale="${i}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input-text>
                `).join("")}
          </div>
        `).join("")}
    <span>With suffix (editing)</span>
    ${["ltr", "rtl"].map((e) => t`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => t`
                  <calcite-input-text
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="${i}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input-text>
                `).join("")}
          </div>
        `).join("")}
  </div>
`, s = () => t($ || ($ = q([`
  <calcite-input-text
    id="inline-edit-confirm-loading"
    inline-edit
    inline-editing
    value="Editable text"
  ></calcite-input-text>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input-text");
      const input = await document.querySelector("#inline-edit-confirm-loading").componentOnReady();
      input.inlineEditingBeforeConfirm = () => new Promise(() => {});
      input.shadowRoot.querySelector(".confirm-changes").click();
    })();
  <\/script>
`])));
s.parameters = {
  chromatic: {
    delay: 500
  }
};
const h = () => t`<calcite-input-text inline-edit="controls-disabled" value="Editable text"></calcite-input-text> `;
c.parameters = {
  ...c.parameters,
  docs: {
    ...c.parameters?.docs,
    source: {
      originalSource: `(args: InputTextStoryArgs): string => html\`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text
      scale="\${args.scale}"
      status="\${args.status}"
      alignment="\${args.alignment}"
      prefix-text="\${args.prefixText}"
      suffix-text="\${args.suffixText}"
      \${boolean("loading", args.loading)}
      \${boolean("clearable", args.clearable)}
      \${boolean("disabled", args.disabled)}
      \${optionalAttribute("icon", args.icon)}
      \${boolean("icon-flip-rtl", args.iconFlipRtl)}
      \${optionalAttribute("label-text", args.labelText)}
      \${optionalAttribute("max-length", args.maxLength)}
      \${optionalAttribute("min-length", args.minLength)}
      \${boolean("read-only", args.readOnly)}
      \${boolean("required", args.required)}
      value="\${args.value}"
      placeholder="\${args.placeholder}"
      validation-message="\${args.validationMessage}"
      \${boolean("inline-edit", args.inlineEdit === true)}
      \${optionalAttribute("inline-edit", args.inlineEdit === "controls-disabled" ? args.inlineEdit : "")}
      \${optionalAttribute("validation-icon", args.validationIcon)}
    >
    </calcite-input-text>
  </div>
\``,
      ...c.parameters?.docs?.source
    }
  }
};
o.parameters = {
  ...o.parameters,
  docs: {
    ...o.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text id="input-with-slotted-action" status="idle" alignment="start" placeholder="Placeholder text">
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input-text>
  </div>
\``,
      ...o.parameters?.docs?.source
    }
  }
};
l.parameters = {
  ...l.parameters,
  docs: {
    ...l.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text
      id="input-dark-mode"
      status="idle"
      alignment="start"
      placeholder="Placeholder text"
      validation-message="This should not appear because the status is not 'invalid'"
    >
    </calcite-input-text>
  </div>
\``,
      ...l.parameters?.docs?.source
    }
  }
};
r.parameters = {
  ...r.parameters,
  docs: {
    ...r.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-label scale="l">
    Input Label
    <calcite-input-text placeholder="Placeholder" scale="l"></calcite-input-text>
    <calcite-input-text
      placeholder="Placeholder"
      scale="l"
      icon="search"
      clearable
      value="sample input to show x"
    ></calcite-input-text>
  </calcite-label>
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
      originalSource: `(): string => createBreakpointStories(html\`
    <style>
      .breakpoint-story-container {
        flex-wrap: wrap;
      }
      .breakpoint-story-container > * {
        flex-basis: 100%;
      }
    </style>
    <calcite-input-text
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-text>
    <calcite-input-text
      scale="{scale}"
      value="Value: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-text>
  \`)`,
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
    <calcite-input-text
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input-text>
    <calcite-input-text
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input-text>
    <calcite-input-text
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="test"
    ></calcite-input-text>
  </div>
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
            <calcite-input-text
              scale="\${scale}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input-text>
          \`).join("")}
    </div>\``,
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
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-text alignment="start" placeholder="Placeholder text"></calcite-input-text>
    <br />
    <calcite-input-text alignment="center" placeholder="Placeholder text"></calcite-input-text>
    <br />
    <calcite-input-text alignment="end" placeholder="Placeholder text"></calcite-input-text>
  </div>
\``,
      ...m.parameters?.docs?.source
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
    <calcite-input-text icon="check-square-f"></calcite-input-text>
    <div class="overlay"></div>\``,
      ...x.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-input-text inline-edit value="Editable text"></calcite-input-text> `',
      ...f.parameters?.docs?.source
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
                  <calcite-input-text
                    dir="\${direction}"
                    prefix-text="Prefix"
                    scale="\${scale}"
                    suffix-text="Suffix"
                    value="Value"
                  ></calcite-input-text>
                \`).join("")}
          </div>
        \`).join("")}
    <span>Without suffix</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input-text
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    scale="\${scale}"
                    value="Value"
                  ></calcite-input-text>
                \`).join("")}
          </div>
        \`).join("")}
    <span>With suffix (hidden)</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input-text
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    scale="\${scale}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input-text>
                \`).join("")}
          </div>
        \`).join("")}
    <span>With suffix (editing)</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input-text
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="\${scale}"
                    suffix-text="suffix"
                    value="Value"
                  ></calcite-input-text>
                \`).join("")}
          </div>
        \`).join("")}
  </div>
\``,
      ...g.parameters?.docs?.source
    }
  }
};
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-input-text
    id="inline-edit-confirm-loading"
    inline-edit
    inline-editing
    value="Editable text"
  ></calcite-input-text>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input-text");
      const input = await document.querySelector("#inline-edit-confirm-loading").componentOnReady();
      input.inlineEditingBeforeConfirm = () => new Promise(() => {});
      input.shadowRoot.querySelector(".confirm-changes").click();
    })();
  <\/script>
\``,
      ...s.parameters?.docs?.source
    }
  }
};
h.parameters = {
  ...h.parameters,
  docs: {
    ...h.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-input-text inline-edit="controls-disabled" value="Editable text"></calcite-input-text> `',
      ...h.parameters?.docs?.source
    }
  }
};
const _ = ["simple", "withSlottedAction", "darkModeRTL", "mediumIconForLargeScaleStyling", "widthSetToBreakpoints", "validationMessageAllScales", "fontSizeSetAtRoot", "alignmentAllOptions", "overlayDoesNotObscureIcon", "inlineEdit", "inlineEditSuffixAlignment", "inlineEditConfirmLoading", "inlineEditControlsDisabled"];
export {
  _ as __namedExportsOrder,
  m as alignmentAllOptions,
  l as darkModeRTL,
  z as default,
  p as fontSizeSetAtRoot,
  f as inlineEdit,
  s as inlineEditConfirmLoading,
  h as inlineEditControlsDisabled,
  g as inlineEditSuffixAlignment,
  r as mediumIconForLargeScaleStyling,
  x as overlayDoesNotObscureIcon,
  c as simple,
  u as validationMessageAllScales,
  d as widthSetToBreakpoints,
  o as withSlottedAction
};
