/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { m as T } from "./index2.js";
import { I as q, J as w, K as S } from "./index.js";
import { B as j } from "./dom.js";
const x = ["date", "datetime-local", "month", "number", "range", "time", "week"], L = ["email", "password", "search", "tel", "text", "url"], A = ["email", "password", "search", "tel", "text", "textarea", "url"];
function v(a, e, t, s) {
  const r = t.toLowerCase(), l = a[t];
  s && l != null ? e.setAttribute(r, `${l}`) : e.removeAttribute(r);
}
function N(a, e, t) {
  t.type = a;
  const s = x.includes(a), r = e;
  v(r, t, "min", s), v(r, t, "max", s), v(r, t, "step", s);
  const l = A.includes(a), c = e;
  v(c, t, "minLength", l), v(c, t, "maxLength", l);
  const u = L.includes(a);
  v(c, t, "pattern", u);
}
function O(a) {
  const e = a === "textarea" ? "text" : a;
  return x.includes(e) || L.includes(e) || A.includes(e);
}
const R = ["text", "email", "search", "hidden", "tel", "url"], F = Object.freeze({ validity: {}, validationMessage: "" }), U = [
  "badInput",
  "customError",
  "patternMismatch",
  "rangeOverflow",
  "rangeUnderflow",
  "stepMismatch",
  "tooLong",
  "tooShort",
  "typeMismatch",
  "valueMissing"
];
function D({
  component: a,
  input: e,
  value: t
}) {
  if (!Array.isArray(t)) {
    if (a && e.type === "radio") {
      const l = a.elementInternals.form?.elements.namedItem(a.name);
      if (l) {
        const u = ("length" in l ? Array.from(l) : [l]).filter(
          (i) => i.tagName === a.el.tagName
        ), M = u.some((i) => i.required), b = u.some((i) => i.checked), o = u.filter((i) => i !== a.el), f = M && !b;
        e.required = !!f;
        const I = m(e.validity), C = e.validationMessage;
        o?.length > 0 && o.forEach((i) => {
          f !== i.validity?.valueMissing && i.setValidity && i.setValidity(I, C);
        });
      }
    }
    return V(e, t) ? F : {
      validity: m(e.validity),
      validationMessage: e.validationMessage
    };
  }
  if (R.includes(e.type))
    return V(e, t.join(",")) ? F : {
      validity: m(e.validity),
      validationMessage: e.validationMessage
    };
  const s = {}, r = [];
  for (const l of t)
    V(e, l) || (Object.assign(s, m(e.validity)), e.validationMessage && r.push(e.validationMessage));
  return {
    validity: s,
    validationMessage: r.join("; ")
  };
}
function V(a, e) {
  if (a.type === "file") {
    a.value = "";
    const t = !e || e instanceof FileList && e.length === 0;
    return !a.required || !t;
  }
  return a.value = e == null ? "" : String(e), a.validity.valid;
}
function m(a) {
  const e = {};
  for (const t of U)
    a[t] && (e[t] = !0);
  return e;
}
const P = [
  "calcite-input",
  "calcite-input-number",
  "calcite-input-text",
  "calcite-text-area"
];
function $(a) {
  return `${w(S(a))}${P.includes(a) ? "Input" : "Change"}`;
}
function z(a) {
  return "form" in a && "name" in a && j(a);
}
function K(a, { status: e, message: t, icon: s }) {
  "status" in a && (a.status = e), "validationIcon" in a && typeof a.validationIcon != "string" && (a.validationIcon = s), "validationMessage" in a && !a.validationMessage && (a.validationMessage = t);
}
function E(a, e) {
  "status" in a && (a.status = "idle"), "validationIcon" in a && (!a.validationIcon || a.validationIcon === !0) && (a.validationIcon = !1), "validationMessage" in a && a.validationMessage === e && (a.validationMessage = "");
}
function B(a, e) {
  const { disabled: t, name: s, required: r } = a;
  e.disabled = t, e.name = s || "", e.required = !!r, h(a) ? e.checked = a.checked : G(a, e) && N(e.type, a, e);
}
function h(a) {
  return "checked" in a;
}
function G(a, e) {
  return a && O(e.type);
}
function H(a) {
  const e = Array.from(a.elements);
  requestAnimationFrame(() => {
    const t = e.filter(
      (s) => s.matches("[status=invalid]") && z(s)
    );
    for (const s of t)
      if (s.validationMessage) {
        s.setFocus();
        break;
      }
  });
}
const Y = (a) => T((e, t) => {
  let s = "", r, l, c = null, u = a.inputType;
  u && (l = document.createElement("input"));
  function M(i) {
    if (i.defaultPrevented)
      return;
    i.preventDefault();
    const d = i.currentTarget;
    H(d);
  }
  function b() {
    "status" in e && (e.status = "idle"), "validationIcon" in e && (e.validationIcon = !1), "validationMessage" in e && (e.validationMessage = ""), h(e) && (e.checked = e.defaultChecked), e.value = e.defaultValue;
  }
  e.listen("luminaFormResetCallback", () => {
    b();
  }), e.listen("luminaFormAssociatedCallback", ({ detail: [i] }) => {
    i ? i.addEventListener("invalid", M, { capture: !0 }) : c?.removeEventListener("invalid", M, { capture: !0 }), c = i;
  });
  function o() {
    const i = r ? e.elementInternals.validationMessage : s || l?.validationMessage || "";
    K(e, {
      message: i,
      icon: !0,
      status: "invalid"
    }), e.el.dispatchEvent(
      // allows users to set custom validation messages
      new CustomEvent("calciteInvalid", { bubbles: !0, composed: !0 })
    );
    const d = $(e.el.tagName.toLowerCase());
    e.listen(
      d,
      () => {
        if (E(e, i), l?.type === "radio") {
          const n = e.elementInternals.form?.elements.namedItem(e.name);
          if (n) {
            const k = ("length" in n ? Array.from(n) : [n]).filter(
              (y) => y.tagName === e.el.tagName
            ).filter((y) => y !== e.el);
            k?.length > 0 && k.forEach((y) => {
              E(y);
            });
          }
        }
      },
      { once: !0 }
    );
  }
  t.onConnected(() => {
    e.el.addEventListener("invalid", o);
  }), t.onDisconnected(() => {
    e.el.removeEventListener("invalid", o);
  }), t.onUpdate((i) => {
    e.hasUpdated || (e.defaultValue = e.value, h(e) && (e.defaultChecked = e.checked)), (i.has("name") || i.has("value") || h(e) && i.has("checked")) && e.elementInternals.setFormValue(C()), e.hasUpdated && f();
  }), t.onLoaded(() => f());
  function f() {
    const { disabled: i, elementInternals: d } = e;
    let n = {}, g = "";
    i || (l && (l.type = u, B(e, l), { validity: n, validationMessage: g } = D({ component: e, input: l, value: I() })), r && (n = { ...n, ...r.validity }, g = r.validationMessage), s && (n = { ...n, customError: !0 }, g = s)), d.setValidity(n, g), "validity" in e && q(() => {
      e.validity = d.validity;
    });
  }
  function I() {
    return a.getValue ? a.getValue() : e.value;
  }
  function C() {
    const i = I();
    if (Array.isArray(i) || i instanceof FileList) {
      const d = new FormData();
      for (const n of i)
        d.append(e.name, n);
      return d;
    }
    return h(e) ? e.checked ? i || "on" : null : i;
  }
  return {
    get active() {
      return !!e.elementInternals.form;
    },
    overrideDefaultValue: (i) => {
      e.defaultValue = i;
    },
    overrideInputType: (i) => {
      u = i, f();
    },
    requestSubmit: () => {
      e.elementInternals.form?.requestSubmit();
    },
    setCustomValidity: (i) => {
      s = i, f();
    },
    setValidity: (i, d = "") => {
      const n = m(i);
      Object.keys(n).length > 0 ? r = { validity: n, validationMessage: d } : r = void 0, f();
    }
  };
});
export {
  E as c,
  K as d,
  Y as u
};
