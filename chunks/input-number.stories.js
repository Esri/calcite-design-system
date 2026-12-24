/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { i as $ } from "./helpers.js";
import { b as t, o as r, c as j, m as A } from "./utils2.js";
import { h as n } from "./formatting.js";
import { A as z } from "./resources34.js";
import "./button.js";
import "./input-number.js";
import "./label2.js";
var S = Object.freeze, R = Object.defineProperty, q = (e, i) => S(R(e, "raw", { value: S(e.slice()) })), w;
const {
  scale: E,
  status: T,
  alignment: P,
  layout: k
} = z, C = {
  title: "Components/Controls/Input Number",
  args: {
    scale: E.defaultValue,
    status: T.defaultValue,
    alignment: P.defaultValue,
    numberButtonType: k.defaultValue,
    min: 0,
    max: 100,
    step: 1,
    prefixText: "",
    suffixText: "",
    loading: !1,
    clearable: !1,
    disabled: !1,
    groupSeparator: !1,
    icon: "",
    iconFlipRtl: !1,
    integer: !1,
    labelText: "Label text",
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
      options: E.values,
      control: {
        type: "select"
      }
    },
    status: {
      options: T.values,
      control: {
        type: "select"
      }
    },
    alignment: {
      options: P.values,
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
}, s = (e) => n`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number
      scale="${e.scale}"
      status="${e.status}"
      alignment="${e.alignment}"
      number-button-type="${e.numberButtonType}"
      min="${e.min}"
      max="${e.max}"
      step="${e.step}"
      prefix-text="${e.prefixText}"
      suffix-text="${e.suffixText}"
      ${t("loading", e.loading)}
      ${t("clearable", e.clearable)}
      ${t("disabled", e.disabled)}
      ${t("group-separator", e.groupSeparator)}
      ${r("icon", e.icon)}
      ${t("icon-flip-rtl", e.iconFlipRtl)}
      ${t("integer", e.integer)}
      ${r("label-text", e.labelText)}
      ${t("read-only", e.readOnly)}
      ${t("required", e.required)}
      value="${e.value}"
      placeholder="${e.placeholder}"
      validation-message="${e.validationMessage}"
      ${t("inline-edit", e.inlineEdit === !0)}
      ${r("inline-edit", e.inlineEdit === "controls-disabled" ? e.inlineEdit : "")}
      ${r("validation-icon", e.validationIcon)}
    >
    </calcite-input-number>
  </div>
`, c = () => n`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number
      id="input-with-slotted-action"
      status="idle"
      alignment="start"
      number-button-type="horizontal"
      min="0"
      max="100"
      step="1"
      placeholder="Placeholder text"
    >
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input-number>
  </div>
`, a = () => n`
  <div dir="rtl" style="width:300px;max-width:100%;text-align:center;">
    <calcite-label class="calcite-mode-dark" status="idle" for="input-dark-mode">
      My great label
      <calcite-input-number
        id="input-dark-mode"
        status="idle"
        alignment="start"
        number-button-type="horizontal"
        min="0"
        max="100"
        step="1"
        placeholder="Placeholder text"
        validation-message="This should not appear because the status is not 'invalid'"
      >
      </calcite-input-number>
    </calcite-label>
  </div>
`;
a.parameters = {
  themes: A
};
const o = () => n`<calcite-input-number value="Infinity"></calcite-input-number>`, u = () => n`
  <calcite-input-number number-button-type="vertical" lang="ar-EG" value="123456" scale="l"></calcite-input-number
  ><calcite-input-number
    number-button-type="vertical"
    lang="ar-EG"
    value="123456"
    scale="l"
    icon="pen"
  ></calcite-input-number>
  <calcite-input-number number-button-type="horizontal" lang="ar-EG" value="123456" scale="l"></calcite-input-number
  ><calcite-input-number
    number-button-type="horizontal"
    lang="ar-EG"
    value="123456"
    scale="l"
    icon="pen"
  ></calcite-input-number>
`, m = () => n`<calcite-input-number lang="ar-EG" numbering-system="latn" value="123456"></calcite-input-number>`, d = () => n`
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
    <calcite-input-number
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input-number>
    <calcite-input-number
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input-number>
    <calcite-input-number
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="123"
    ></calcite-input-number>
  </div>
`, p = () => j(n`
    <style>
      .breakpoint-story-container {
        flex-wrap: wrap;
      }
      .breakpoint-story-container > * {
        flex-basis: 100%;
      }
    </style>
    <calcite-input-number
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-number>
    <calcite-input-number
      scale="{scale}"
      value="123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890"
    ></calcite-input-number>
  `), b = () => n` <style>
      :root {
        font-size: 60px;
      }
      .font-size-set-at-root {
        display: grid;
        gap: var(--calcite-space-md);
      }
    </style>
    <div class="font-size-set-at-root">
      ${["s", "m", "l"].map((e) => n`
            <calcite-input-number
              scale="${e}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input-number>
          `).join("")}
    </div>`, g = () => n`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number alignment="start" placeholder="Placeholder text"></calcite-input-number>
    <br />
    <calcite-input-number alignment="center" placeholder="Placeholder text"></calcite-input-number>
    <br />
    <calcite-input-number alignment="end" placeholder="Placeholder text"></calcite-input-number>
  </div>
`, f = () => n` <style>
      .overlay {
        position: absolute;
        inset: 0;
        background-color: white;
        opacity: 0.75;
      }
    </style>
    <calcite-input-number icon="check-square-f"></calcite-input-number>
    <div class="overlay"></div>`, x = () => n` <calcite-input-number clearable value="123"> </calcite-input-number> `, v = () => n` <calcite-input-number inline-edit value="42"></calcite-input-number> `, h = () => n`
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
    ${["ltr", "rtl"].map((e) => n`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => n`
                  <calcite-input-number
                    dir="${e}"
                    prefix-text="Prefix"
                    scale="${i}"
                    suffix-text="Suffix"
                    value="42"
                  ></calcite-input-number>
                `).join("")}
          </div>
        `).join("")}
    <span>Without suffix</span>
    ${["ltr", "rtl"].map((e) => n`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => n`
                  <calcite-input-number
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    scale="${i}"
                    value="42"
                  ></calcite-input-number>
                `).join("")}
          </div>
        `).join("")}
    <span>With suffix (hidden)</span>
    ${["ltr", "rtl"].map((e) => n`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => n`
                  <calcite-input-number
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    scale="${i}"
                    suffix-text="suffix"
                    value="42"
                  ></calcite-input-number>
                `).join("")}
          </div>
        `).join("")}
    <span>With suffix (editing)</span>
    ${["ltr", "rtl"].map((e) => n`
          <div class="inline-edit-suffix-scales">
            ${["s", "m", "l"].map((i) => n`
                  <calcite-input-number
                    dir="${e}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="${i}"
                    suffix-text="suffix"
                    value="42"
                  ></calcite-input-number>
                `).join("")}
          </div>
        `).join("")}
  </div>
`, l = () => n(w || (w = q([`
  <calcite-input-number id="inline-edit-confirm-loading" inline-edit inline-editing value="42"></calcite-input-number>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input-number");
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
const y = () => n`
  <calcite-input-number inline-edit="controls-disabled" value="42"></calcite-input-number>
`;
s.parameters = {
  ...s.parameters,
  docs: {
    ...s.parameters?.docs,
    source: {
      originalSource: `(args: InputNumberStoryArgs): string => html\`
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number
      scale="\${args.scale}"
      status="\${args.status}"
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
      \${boolean("group-separator", args.groupSeparator)}
      \${optionalAttribute("icon", args.icon)}
      \${boolean("icon-flip-rtl", args.iconFlipRtl)}
      \${boolean("integer", args.integer)}
      \${optionalAttribute("label-text", args.labelText)}
      \${boolean("read-only", args.readOnly)}
      \${boolean("required", args.required)}
      value="\${args.value}"
      placeholder="\${args.placeholder}"
      validation-message="\${args.validationMessage}"
      \${boolean("inline-edit", args.inlineEdit === true)}
      \${optionalAttribute("inline-edit", args.inlineEdit === "controls-disabled" ? args.inlineEdit : "")}
      \${optionalAttribute("validation-icon", args.validationIcon)}
    >
    </calcite-input-number>
  </div>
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
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number
      id="input-with-slotted-action"
      status="idle"
      alignment="start"
      number-button-type="horizontal"
      min="0"
      max="100"
      step="1"
      placeholder="Placeholder text"
    >
      <calcite-button slot="action">Go</calcite-button>
    </calcite-input-number>
  </div>
\``,
      ...c.parameters?.docs?.source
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
      <calcite-input-number
        id="input-dark-mode"
        status="idle"
        alignment="start"
        number-button-type="horizontal"
        min="0"
        max="100"
        step="1"
        placeholder="Placeholder text"
        validation-message="This should not appear because the status is not 'invalid'"
      >
      </calcite-input-number>
    </calcite-label>
  </div>
\``,
      ...a.parameters?.docs?.source
    }
  }
};
o.parameters = {
  ...o.parameters,
  docs: {
    ...o.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-input-number value="Infinity"></calcite-input-number>`',
      ...o.parameters?.docs?.source
    }
  }
};
u.parameters = {
  ...u.parameters,
  docs: {
    ...u.parameters?.docs,
    source: {
      originalSource: `(): string => html\`
  <calcite-input-number number-button-type="vertical" lang="ar-EG" value="123456" scale="l"></calcite-input-number
  ><calcite-input-number
    number-button-type="vertical"
    lang="ar-EG"
    value="123456"
    scale="l"
    icon="pen"
  ></calcite-input-number>
  <calcite-input-number number-button-type="horizontal" lang="ar-EG" value="123456" scale="l"></calcite-input-number
  ><calcite-input-number
    number-button-type="horizontal"
    lang="ar-EG"
    value="123456"
    scale="l"
    icon="pen"
  ></calcite-input-number>
\``,
      ...u.parameters?.docs?.source
    }
  }
};
m.parameters = {
  ...m.parameters,
  docs: {
    ...m.parameters?.docs,
    source: {
      originalSource: '(): string => html`<calcite-input-number lang="ar-EG" numbering-system="latn" value="123456"></calcite-input-number>`',
      ...m.parameters?.docs?.source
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
    .container {
      display: flex;
      flex-direction: column;
      width: 400px;
      height: 200px;
      gap: 20px;
    }
  </style>
  <div class="container">
    <calcite-input-number
      scale="s"
      status="invalid"
      validation-message="This field is required."
      validation-icon="frown"
    ></calcite-input-number>
    <calcite-input-number
      scale="m"
      status="invalid"
      validation-message="Value must be greater than 1337"
      validation-icon
      value="420"
    ></calcite-input-number>
    <calcite-input-number
      scale="l"
      status="invalid"
      validation-message="Exceeds the maximum length of 2 characters"
      validation-icon
      value="123"
    ></calcite-input-number>
  </div>
\``,
      ...d.parameters?.docs?.source
    }
  }
};
p.parameters = {
  ...p.parameters,
  docs: {
    ...p.parameters?.docs,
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
    <calcite-input-number
      scale="{scale}"
      placeholder="Placeholder: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eu ultrices vitae auctor eu augue. Rhoncus dolor purus non enim praesent elementum facilisis."
    ></calcite-input-number>
    <calcite-input-number
      scale="{scale}"
      value="123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890"
    ></calcite-input-number>
  \`)`,
      ...p.parameters?.docs?.source
    }
  }
};
b.parameters = {
  ...b.parameters,
  docs: {
    ...b.parameters?.docs,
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
            <calcite-input-number
              scale="\${scale}"
              placeholder="Placeholder"
              prefix-text="Prefix"
              suffix-text="Suffix"
              icon="search"
            >
              <calcite-button slot="action"> Search </calcite-button>
            </calcite-input-number>
          \`).join("")}
    </div>\``,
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
  <div style="width:300px;max-width:100%;text-align:center;">
    <calcite-input-number alignment="start" placeholder="Placeholder text"></calcite-input-number>
    <br />
    <calcite-input-number alignment="center" placeholder="Placeholder text"></calcite-input-number>
    <br />
    <calcite-input-number alignment="end" placeholder="Placeholder text"></calcite-input-number>
  </div>
\``,
      ...g.parameters?.docs?.source
    }
  }
};
f.parameters = {
  ...f.parameters,
  docs: {
    ...f.parameters?.docs,
    source: {
      originalSource: `(): string => html\` <style>
      .overlay {
        position: absolute;
        inset: 0;
        background-color: white;
        opacity: 0.75;
      }
    </style>
    <calcite-input-number icon="check-square-f"></calcite-input-number>
    <div class="overlay"></div>\``,
      ...f.parameters?.docs?.source
    }
  }
};
x.parameters = {
  ...x.parameters,
  docs: {
    ...x.parameters?.docs,
    source: {
      originalSource: '(): string => html` <calcite-input-number clearable value="123"> </calcite-input-number> `',
      ...x.parameters?.docs?.source
    }
  }
};
v.parameters = {
  ...v.parameters,
  docs: {
    ...v.parameters?.docs,
    source: {
      originalSource: '(): string => html` <calcite-input-number inline-edit value="42"></calcite-input-number> `',
      ...v.parameters?.docs?.source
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
                  <calcite-input-number
                    dir="\${direction}"
                    prefix-text="Prefix"
                    scale="\${scale}"
                    suffix-text="Suffix"
                    value="42"
                  ></calcite-input-number>
                \`).join("")}
          </div>
        \`).join("")}
    <span>Without suffix</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input-number
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    scale="\${scale}"
                    value="42"
                  ></calcite-input-number>
                \`).join("")}
          </div>
        \`).join("")}
    <span>With suffix (hidden)</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input-number
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    scale="\${scale}"
                    suffix-text="suffix"
                    value="42"
                  ></calcite-input-number>
                \`).join("")}
          </div>
        \`).join("")}
    <span>With suffix (editing)</span>
    \${["ltr", "rtl"].map(direction => html\`
          <div class="inline-edit-suffix-scales">
            \${["s", "m", "l"].map(scale => html\`
                  <calcite-input-number
                    dir="\${direction}"
                    alignment="end"
                    inline-edit
                    inline-editing
                    scale="\${scale}"
                    suffix-text="suffix"
                    value="42"
                  ></calcite-input-number>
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
  <calcite-input-number id="inline-edit-confirm-loading" inline-edit inline-editing value="42"></calcite-input-number>
  <script>
    (async () => {
      await customElements.whenDefined("calcite-input-number");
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
      originalSource: '(): string => html`\n  <calcite-input-number inline-edit="controls-disabled" value="42"></calcite-input-number>\n`',
      ...y.parameters?.docs?.source
    }
  }
};
const D = ["simple", "withSlottedAction", "darkModeRTL", "infinityAsValue", "mediumIconForLargeInputStyling", "arabicLocaleWithLatinNumberingSystem", "validationMessageAllScales", "widthSetToBreakpoints", "fontSizeSetAtRoot", "alignmentAllOptions", "overlayDoesNotObscureIcon", "clearable", "inlineEdit", "inlineEditSuffixAlignment", "inlineEditConfirmLoading", "inlineEditControlsDisabled"];
export {
  D as __namedExportsOrder,
  g as alignmentAllOptions,
  m as arabicLocaleWithLatinNumberingSystem,
  x as clearable,
  a as darkModeRTL,
  C as default,
  b as fontSizeSetAtRoot,
  o as infinityAsValue,
  v as inlineEdit,
  l as inlineEditConfirmLoading,
  y as inlineEditControlsDisabled,
  h as inlineEditSuffixAlignment,
  u as mediumIconForLargeInputStyling,
  f as overlayDoesNotObscureIcon,
  s as simple,
  d as validationMessageAllScales,
  p as widthSetToBreakpoints,
  c as withSlottedAction
};
