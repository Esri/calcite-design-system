/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { D as qt, o as Gt } from "./index.js";
import { m as Kt } from "./index2.js";
import { d as Jt } from "./debounce.js";
const $t = ["top", "right", "bottom", "left"], bt = ["start", "end"], Ot = /* @__PURE__ */ $t.reduce((t, e) => t.concat(e, e + "-" + bt[0], e + "-" + bt[1]), []), J = Math.min, X = Math.max, nt = Math.round, et = Math.floor, W = (t) => ({
  x: t,
  y: t
}), Qt = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Nt(t, e, n) {
  return X(t, J(e, n));
}
function G(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function V(t) {
  return t.split("-")[0];
}
function F(t) {
  return t.split("-")[1];
}
function Wt(t) {
  return t === "x" ? "y" : "x";
}
function wt(t) {
  return t === "y" ? "height" : "width";
}
function k(t) {
  const e = t[0];
  return e === "t" || e === "b" ? "y" : "x";
}
function yt(t) {
  return Wt(k(t));
}
function _t(t, e, n) {
  n === void 0 && (n = !1);
  const o = F(t), i = yt(t), r = wt(i);
  let s = i === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return e.reference[r] > e.floating[r] && (s = it(s)), [s, it(s)];
}
function Zt(t) {
  const e = it(t);
  return [ot(t), e, ot(e)];
}
function ot(t) {
  return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
}
const Rt = ["left", "right"], Pt = ["right", "left"], te = ["top", "bottom"], ee = ["bottom", "top"];
function ne(t, e, n) {
  switch (t) {
    case "top":
    case "bottom":
      return n ? e ? Pt : Rt : e ? Rt : Pt;
    case "left":
    case "right":
      return e ? te : ee;
    default:
      return [];
  }
}
function oe(t, e, n, o) {
  const i = F(t);
  let r = ne(V(t), n === "start", o);
  return i && (r = r.map((s) => s + "-" + i), e && (r = r.concat(r.map(ot)))), r;
}
function it(t) {
  const e = V(t);
  return Qt[e] + t.slice(e.length);
}
function ie(t) {
  var e, n, o, i;
  return {
    top: (e = t.top) != null ? e : 0,
    right: (n = t.right) != null ? n : 0,
    bottom: (o = t.bottom) != null ? o : 0,
    left: (i = t.left) != null ? i : 0
  };
}
function Bt(t) {
  return typeof t != "number" ? ie(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function rt(t) {
  const {
    x: e,
    y: n,
    width: o,
    height: i
  } = t;
  return {
    width: o,
    height: i,
    top: n,
    left: e,
    right: e + o,
    bottom: n + i,
    x: e,
    y: n
  };
}
function At(t, e, n) {
  let {
    reference: o,
    floating: i
  } = t;
  const r = k(e), s = yt(e), c = wt(s), f = V(e), l = r === "y", g = o.x + o.width / 2 - i.width / 2, u = o.y + o.height / 2 - i.height / 2, m = o[c] / 2 - i[c] / 2;
  let d;
  switch (f) {
    case "top":
      d = {
        x: g,
        y: o.y - i.height
      };
      break;
    case "bottom":
      d = {
        x: g,
        y: o.y + o.height
      };
      break;
    case "right":
      d = {
        x: o.x + o.width,
        y: u
      };
      break;
    case "left":
      d = {
        x: o.x - i.width,
        y: u
      };
      break;
    default:
      d = {
        x: o.x,
        y: o.y
      };
  }
  const a = F(e);
  return a && (d[s] += m * (a === "end" ? 1 : -1) * (n && l ? -1 : 1)), d;
}
async function re(t, e) {
  var n;
  e === void 0 && (e = {});
  const {
    x: o,
    y: i,
    platform: r,
    rects: s,
    elements: c,
    strategy: f
  } = t, {
    boundary: l = "clippingAncestors",
    rootBoundary: g = "viewport",
    elementContext: u = "floating",
    altBoundary: m = !1,
    padding: d = 0
  } = G(e, t), a = Bt(d), w = c[m ? u === "floating" ? "reference" : "floating" : u], h = rt(await r.getClippingRect({
    element: (n = await (r.isElement == null ? void 0 : r.isElement(w))) == null || n ? w : w.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(c.floating)),
    boundary: l,
    rootBoundary: g,
    strategy: f
  })), y = u === "floating" ? {
    x: o,
    y: i,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, v = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(c.floating)), O = await (r.isElement == null ? void 0 : r.isElement(v)) && await (r.getScale == null ? void 0 : r.getScale(v)) || {
    x: 1,
    y: 1
  }, R = rt(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: c,
    rect: y,
    offsetParent: v,
    strategy: f
  }) : y);
  return {
    top: (h.top - R.top + a.top) / O.y,
    bottom: (R.bottom - h.bottom + a.bottom) / O.y,
    left: (h.left - R.left + a.left) / O.x,
    right: (R.right - h.right + a.right) / O.x
  };
}
const se = 50, ce = async (t, e, n) => {
  const {
    placement: o = "bottom",
    strategy: i = "absolute",
    middleware: r = [],
    platform: s
  } = n, c = s.detectOverflow ? s : {
    ...s,
    detectOverflow: re
  }, f = await (s.isRTL == null ? void 0 : s.isRTL(e));
  let l = await s.getElementRects({
    reference: t,
    floating: e,
    strategy: i
  }), {
    x: g,
    y: u
  } = At(l, o, f), m = o, d = 0;
  const a = {};
  for (let p = 0; p < r.length; p++) {
    const w = r[p];
    if (!w)
      continue;
    const {
      name: h,
      fn: y
    } = w, {
      x: v,
      y: O,
      data: R,
      reset: b
    } = await y({
      x: g,
      y: u,
      initialPlacement: o,
      placement: m,
      strategy: i,
      middlewareData: a,
      rects: l,
      platform: c,
      elements: {
        reference: t,
        floating: e
      }
    });
    g = v ?? g, u = O ?? u, a[h] = {
      ...a[h],
      ...R
    }, b && d < se && (d++, typeof b == "object" && (b.placement && (m = b.placement), b.rects && (l = b.rects === !0 ? await s.getElementRects({
      reference: t,
      floating: e,
      strategy: i
    }) : b.rects), {
      x: g,
      y: u
    } = At(l, m, f)), p = -1);
  }
  return {
    x: g,
    y: u,
    placement: m,
    strategy: i,
    middlewareData: a
  };
}, le = (t) => ({
  name: "arrow",
  options: t,
  async fn(e) {
    const {
      x: n,
      y: o,
      placement: i,
      rects: r,
      platform: s,
      elements: c,
      middlewareData: f
    } = e, {
      element: l,
      padding: g = 0
    } = G(t, e) || {};
    if (l == null)
      return {};
    const u = Bt(g), m = {
      x: n,
      y: o
    }, d = yt(i), a = wt(d), p = await s.getDimensions(l), w = d === "y", h = w ? "top" : "left", y = w ? "bottom" : "right", v = w ? "clientHeight" : "clientWidth", O = r.reference[a] + r.reference[d] - m[d] - r.floating[a], R = m[d] - r.reference[d], b = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(l));
    let A = b ? b[v] : 0;
    (!A || !await (s.isElement == null ? void 0 : s.isElement(b))) && (A = c.floating[v] || r.floating[a]);
    const E = O / 2 - R / 2, P = A / 2 - p[a] / 2 - 1, x = J(u[h], P), S = J(u[y], P), z = A - p[a] - S, L = A / 2 - p[a] / 2 + E, T = Nt(x, L, z), U = !f.arrow && F(i) != null && L !== T && r.reference[a] / 2 - (L < x ? x : S) - p[a] / 2 < 0, N = U ? L < x ? L - x : L - z : 0;
    return {
      [d]: m[d] + N,
      data: {
        [d]: T,
        centerOffset: L - T - N,
        ...U && {
          alignmentOffset: N
        }
      },
      reset: U
    };
  }
});
function ae(t, e, n) {
  return (t ? [...n.filter((i) => F(i) === t), ...n.filter((i) => F(i) !== t)] : n.filter((i) => V(i) === i)).filter((i) => t ? F(i) === t || (e ? ot(i) !== i : !1) : !0);
}
const fe = function(t) {
  return t === void 0 && (t = {}), {
    name: "autoPlacement",
    options: t,
    async fn(e) {
      var n, o, i;
      const {
        rects: r,
        middlewareData: s,
        placement: c,
        platform: f,
        elements: l
      } = e, {
        crossAxis: g = !1,
        alignment: u,
        allowedPlacements: m = Ot,
        autoAlignment: d = !0,
        ...a
      } = G(t, e), p = u !== void 0 || m === Ot ? ae(u || null, d, m) : m, w = ((n = s.autoPlacement) == null ? void 0 : n.index) || 0, h = p[w];
      if (h == null)
        return {};
      if (c !== h)
        return {
          reset: {
            placement: p[0]
          }
        };
      const y = await f.detectOverflow(e, a), v = _t(h, r, await (f.isRTL == null ? void 0 : f.isRTL(l.floating))), O = [y[V(h)], y[v[0]], y[v[1]]], R = [...((o = s.autoPlacement) == null ? void 0 : o.overflows) || [], {
        placement: h,
        overflows: O
      }], b = p[w + 1];
      if (b)
        return {
          data: {
            index: w + 1,
            overflows: R
          },
          reset: {
            placement: b
          }
        };
      const A = R.map((x) => {
        const S = F(x.placement);
        return [x.placement, S && g ? (
          // Check along the mainAxis and main crossAxis side.
          x.overflows.slice(0, 2).reduce((z, L) => z + L, 0)
        ) : (
          // Check only the mainAxis.
          x.overflows[0]
        ), x.overflows];
      }).sort((x, S) => x[1] - S[1]), P = ((i = A.filter((x) => x[2].slice(
        0,
        // Aligned placements should not check their opposite crossAxis
        // side.
        F(x[0]) ? 2 : 3
      ).every((S) => S <= 0))[0]) == null ? void 0 : i[0]) || A[0][0];
      return P !== c ? {
        data: {
          index: w + 1,
          overflows: R
        },
        reset: {
          placement: P
        }
      } : {};
    }
  };
}, ue = function(t) {
  return t === void 0 && (t = {}), {
    name: "flip",
    options: t,
    async fn(e) {
      var n, o;
      const {
        placement: i,
        middlewareData: r,
        rects: s,
        initialPlacement: c,
        platform: f,
        elements: l
      } = e, {
        mainAxis: g = !0,
        crossAxis: u = !0,
        fallbackPlacements: m,
        fallbackStrategy: d = "bestFit",
        fallbackAxisSideDirection: a = "none",
        flipAlignment: p = !0,
        ...w
      } = G(t, e);
      if ((n = r.arrow) != null && n.alignmentOffset)
        return {};
      const h = V(i), y = k(c), v = V(c) === c, O = await (f.isRTL == null ? void 0 : f.isRTL(l.floating)), R = m || (v || !p ? [it(c)] : Zt(c)), b = a !== "none";
      !m && b && R.push(...oe(c, p, a, O));
      const A = [c, ...R], E = await f.detectOverflow(e, w), P = [];
      let x = ((o = r.flip) == null ? void 0 : o.overflows) || [];
      if (g && P.push(E[h]), u) {
        const T = _t(i, s, O);
        P.push(E[T[0]], E[T[1]]);
      }
      if (x = [...x, {
        placement: i,
        overflows: P
      }], !P.every((T) => T <= 0)) {
        var S, z;
        const T = (((S = r.flip) == null ? void 0 : S.index) || 0) + 1, U = A[T];
        if (U && (!(u === "alignment" ? y !== k(U) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        x.every((D) => k(D.placement) === y ? D.overflows[0] > 0 : !0)))
          return {
            data: {
              index: T,
              overflows: x
            },
            reset: {
              placement: U
            }
          };
        let N = (z = x.filter((I) => I.overflows[0] <= 0).sort((I, D) => I.overflows[1] - D.overflows[1])[0]) == null ? void 0 : z.placement;
        if (!N)
          switch (d) {
            case "bestFit": {
              var L;
              const I = (L = x.filter((D) => {
                if (b) {
                  const B = k(D.placement);
                  return B === y || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  B === "y";
                }
                return !0;
              }).map((D) => [D.placement, D.overflows.filter((B) => B > 0).reduce((B, Yt) => B + Yt, 0)]).sort((D, B) => D[1] - B[1])[0]) == null ? void 0 : L[0];
              I && (N = I);
              break;
            }
            case "initialPlacement":
              N = c;
              break;
          }
        if (i !== N)
          return {
            reset: {
              placement: N
            }
          };
      }
      return {};
    }
  };
};
function Et(t, e) {
  return {
    top: t.top - e.height,
    right: t.right - e.width,
    bottom: t.bottom - e.height,
    left: t.left - e.width
  };
}
function Ct(t) {
  return $t.some((e) => t[e] >= 0);
}
const de = function(t) {
  return t === void 0 && (t = {}), {
    name: "hide",
    options: t,
    async fn(e) {
      const {
        rects: n,
        platform: o
      } = e, {
        strategy: i = "referenceHidden",
        ...r
      } = G(t, e);
      switch (i) {
        case "referenceHidden": {
          const s = await o.detectOverflow(e, {
            ...r,
            elementContext: "reference"
          }), c = Et(s, n.reference);
          return {
            data: {
              referenceHiddenOffsets: c,
              referenceHidden: Ct(c)
            }
          };
        }
        case "escaped": {
          const s = await o.detectOverflow(e, {
            ...r,
            altBoundary: !0
          }), c = Et(s, n.floating);
          return {
            data: {
              escapedOffsets: c,
              escaped: Ct(c)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, me = /* @__PURE__ */ new Set(["left", "top"]);
async function ge(t, e) {
  const {
    placement: n,
    platform: o,
    elements: i
  } = t, r = await (o.isRTL == null ? void 0 : o.isRTL(i.floating)), s = V(n), c = F(n), f = k(n) === "y", l = me.has(s) ? -1 : 1, g = r && f ? -1 : 1, u = G(e, t);
  let {
    mainAxis: m,
    crossAxis: d,
    alignmentAxis: a
  } = typeof u == "number" ? {
    mainAxis: u,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: u.mainAxis || 0,
    crossAxis: u.crossAxis || 0,
    alignmentAxis: u.alignmentAxis
  };
  return c && typeof a == "number" && (d = c === "end" ? a * -1 : a), f ? {
    x: d * g,
    y: m * l
  } : {
    x: m * l,
    y: d * g
  };
}
const pe = function(t) {
  return t === void 0 && (t = 0), {
    name: "offset",
    options: t,
    async fn(e) {
      var n, o;
      const {
        x: i,
        y: r,
        placement: s,
        middlewareData: c
      } = e, f = await ge(e, t);
      return s === ((n = c.offset) == null ? void 0 : n.placement) && (o = c.arrow) != null && o.alignmentOffset ? {} : {
        x: i + f.x,
        y: r + f.y,
        data: {
          ...f,
          placement: s
        }
      };
    }
  };
}, he = function(t) {
  return t === void 0 && (t = {}), {
    name: "shift",
    options: t,
    async fn(e) {
      const {
        x: n,
        y: o,
        placement: i,
        platform: r
      } = e, {
        mainAxis: s = !0,
        crossAxis: c = !1,
        limiter: f = {
          fn: (y) => {
            let {
              x: v,
              y: O
            } = y;
            return {
              x: v,
              y: O
            };
          }
        },
        ...l
      } = G(t, e), g = {
        x: n,
        y: o
      }, u = await r.detectOverflow(e, l), m = k(i), d = Wt(m);
      let a = g[d], p = g[m];
      const w = (y, v) => Nt(v + u[y === "y" ? "top" : "left"], v, v - u[y === "y" ? "bottom" : "right"]);
      s && (a = w(d, a)), c && (p = w(m, p));
      const h = f.fn({
        ...e,
        [d]: a,
        [m]: p
      });
      return {
        ...h,
        data: {
          x: h.x - n,
          y: h.y - o,
          enabled: {
            [d]: s,
            [m]: c
          }
        }
      };
    }
  };
};
function st() {
  return typeof window < "u";
}
function Q(t) {
  return kt(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function C(t) {
  var e;
  return (t == null || (e = t.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function _(t) {
  var e;
  return (e = (kt(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : e.documentElement;
}
function kt(t) {
  return st() ? t instanceof Node || t instanceof C(t).Node : !1;
}
function M(t) {
  return st() ? t instanceof Element || t instanceof C(t).Element : !1;
}
function H(t) {
  return st() ? t instanceof HTMLElement || t instanceof C(t).HTMLElement : !1;
}
function St(t) {
  return !st() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof C(t).ShadowRoot;
}
function ct(t) {
  const {
    overflow: e,
    overflowX: n,
    overflowY: o,
    display: i
  } = $(t);
  return /auto|scroll|overlay|hidden|clip/.test(e + o + n) && i !== "inline" && i !== "contents";
}
function we(t) {
  return /^(table|td|th)$/.test(Q(t));
}
function lt(t) {
  try {
    if (t.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
const ye = /transform|translate|scale|rotate|perspective|filter/, ve = /paint|layout|strict|content/, j = (t) => !!t && t !== "none";
let dt;
function at(t) {
  const e = M(t) ? $(t) : t;
  return j(e.transform) || j(e.translate) || j(e.scale) || j(e.rotate) || j(e.perspective) || !vt() && (j(e.backdropFilter) || j(e.filter)) || ye.test(e.willChange || "") || ve.test(e.contain || "");
}
function xe(t) {
  let e = Y(t);
  for (; H(e) && !Z(e); ) {
    if (at(e))
      return e;
    if (lt(e))
      return null;
    e = Y(e);
  }
  return null;
}
function vt() {
  return dt == null && (dt = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), dt;
}
function Z(t) {
  return /^(html|body|#document)$/.test(Q(t));
}
function $(t) {
  return C(t).getComputedStyle(t);
}
function ft(t) {
  return M(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function Y(t) {
  if (Q(t) === "html")
    return t;
  const e = (
    // Step into the shadow DOM of the parent of a slotted node.
    t.assignedSlot || // DOM Element detected.
    t.parentNode || // ShadowRoot detected.
    St(t) && t.host || // Fallback.
    _(t)
  );
  return St(e) ? e.host : e;
}
function Vt(t) {
  const e = Y(t);
  return Z(e) ? (t.ownerDocument || t).body : H(e) && ct(e) ? e : Vt(e);
}
function tt(t, e, n) {
  var o;
  e === void 0 && (e = []), n === void 0 && (n = !0);
  const i = Vt(t), r = i === ((o = t.ownerDocument) == null ? void 0 : o.body), s = C(i);
  if (r) {
    const c = pt(s);
    return e.concat(s, s.visualViewport || [], ct(i) ? i : [], c && n ? tt(c) : []);
  } else
    return e.concat(i, tt(i, [], n));
}
function pt(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
function Ht(t) {
  const e = $(t);
  let n = parseFloat(e.width) || 0, o = parseFloat(e.height) || 0;
  const i = H(t), r = i ? t.offsetWidth : n, s = i ? t.offsetHeight : o, c = nt(n) !== r || nt(o) !== s;
  return c && (n = r, o = s), {
    width: n,
    height: o,
    $: c
  };
}
function xt(t) {
  return M(t) ? t : t.contextElement;
}
function K(t) {
  const e = xt(t);
  if (!H(e))
    return W(1);
  const n = e.getBoundingClientRect(), {
    width: o,
    height: i,
    $: r
  } = Ht(e);
  let s = (r ? nt(n.width) : n.width) / o, c = (r ? nt(n.height) : n.height) / i;
  return (!s || !Number.isFinite(s)) && (s = 1), (!c || !Number.isFinite(c)) && (c = 1), {
    x: s,
    y: c
  };
}
const be = /* @__PURE__ */ W(0);
function zt(t) {
  const e = C(t);
  return !vt() || !e.visualViewport ? be : {
    x: e.visualViewport.offsetLeft,
    y: e.visualViewport.offsetTop
  };
}
function Oe(t, e, n) {
  return e === void 0 && (e = !1), !!n && e && n === C(t);
}
function q(t, e, n, o) {
  e === void 0 && (e = !1), n === void 0 && (n = !1);
  const i = t.getBoundingClientRect(), r = xt(t);
  let s = W(1);
  e && (o ? M(o) && (s = K(o)) : s = K(t));
  const c = Oe(r, n, o) ? zt(r) : W(0);
  let f = (i.left + c.x) / s.x, l = (i.top + c.y) / s.y, g = i.width / s.x, u = i.height / s.y;
  if (r && o) {
    const m = C(r), d = M(o) ? C(o) : o;
    let a = m, p = pt(a);
    for (; p && d !== a; ) {
      const w = K(p), h = p.getBoundingClientRect(), y = $(p), v = h.left + (p.clientLeft + parseFloat(y.paddingLeft)) * w.x, O = h.top + (p.clientTop + parseFloat(y.paddingTop)) * w.y;
      f *= w.x, l *= w.y, g *= w.x, u *= w.y, f += v, l += O, a = C(p), p = pt(a);
    }
  }
  return rt({
    width: g,
    height: u,
    x: f,
    y: l
  });
}
function ut(t, e) {
  const n = ft(t).scrollLeft;
  return e ? e.left + n : q(_(t)).left + n;
}
function Ut(t, e) {
  const n = t.getBoundingClientRect(), o = n.left + e.scrollLeft - ut(t, n), i = n.top + e.scrollTop;
  return {
    x: o,
    y: i
  };
}
function Re(t) {
  let {
    elements: e,
    rect: n,
    offsetParent: o,
    strategy: i
  } = t;
  const r = i === "fixed", s = _(o), c = e ? lt(e.floating) : !1;
  if (o === s || c && r)
    return n;
  let f = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = W(1);
  const g = W(0), u = H(o);
  if ((u || !r) && ((Q(o) !== "body" || ct(s)) && (f = ft(o)), u)) {
    const d = q(o);
    l = K(o), g.x = d.x + o.clientLeft, g.y = d.y + o.clientTop;
  }
  const m = s && !u && !r ? Ut(s, f) : W(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - f.scrollLeft * l.x + g.x + m.x,
    y: n.y * l.y - f.scrollTop * l.y + g.y + m.y
  };
}
function Pe(t) {
  return t.getClientRects ? Array.from(t.getClientRects()) : [];
}
function Ae(t) {
  const e = ft(t), n = t.ownerDocument.body, o = X(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth), i = X(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let r = -e.scrollLeft + ut(t);
  const s = -e.scrollTop;
  return $(n).direction === "rtl" && (r += X(t.clientWidth, n.clientWidth) - o), {
    width: o,
    height: i,
    x: r,
    y: s
  };
}
const Ee = 25;
function Ce(t, e, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", i = C(t), r = _(t), s = i.visualViewport;
  let c = r.clientWidth, f = r.clientHeight, l = 0, g = 0;
  if (s) {
    const m = !vt() || e === "fixed";
    o ? m || (l = -s.offsetLeft, g = -s.offsetTop) : (c = s.width, f = s.height, m && (l = s.offsetLeft, g = s.offsetTop));
  }
  if (ut(r) <= 0) {
    const m = r.ownerDocument, d = m.body, a = getComputedStyle(d), p = m.compatMode === "CSS1Compat" && parseFloat(a.marginLeft) + parseFloat(a.marginRight) || 0, w = Math.abs(r.clientWidth - d.clientWidth - p), h = getComputedStyle(r).scrollbarGutter === "stable both-edges" ? w / 2 : w;
    h <= Ee && (c -= h);
  }
  return {
    width: c,
    height: f,
    x: l,
    y: g
  };
}
function Se(t, e) {
  const n = q(t, !0, e === "fixed"), o = n.top + t.clientTop, i = n.left + t.clientLeft, r = K(t), s = t.clientWidth * r.x, c = t.clientHeight * r.y, f = i * r.x, l = o * r.y;
  return {
    width: s,
    height: c,
    x: f,
    y: l
  };
}
function Lt(t, e, n) {
  let o;
  if (e === "viewport" || e === "layoutViewport")
    o = Ce(t, n, e);
  else if (e === "document")
    o = Ae(_(t));
  else if (M(e))
    o = Se(e, n);
  else {
    const i = zt(t);
    o = {
      x: e.x - i.x,
      y: e.y - i.y,
      width: e.width,
      height: e.height
    };
  }
  return rt(o);
}
function Le(t, e) {
  const n = e.get(t);
  if (n)
    return n;
  let o = tt(t, [], !1).filter((c) => M(c) && Q(c) !== "body"), i = null;
  const r = $(t).position === "fixed";
  let s = r ? Y(t) : t;
  for (; M(s) && !Z(s); ) {
    const c = $(s), f = at(s), l = i ? i.position : r ? "fixed" : "";
    !f && (l === "fixed" || l === "absolute" && c.position === "static") ? o = o.filter((u) => u !== s) : i = c, s = Y(s);
  }
  return e.set(t, o), o;
}
function Te(t) {
  let {
    element: e,
    boundary: n,
    rootBoundary: o,
    strategy: i
  } = t;
  const s = [...n === "clippingAncestors" ? lt(e) ? [] : Le(e, this._c) : [].concat(n), o], c = Lt(e, s[0], i);
  let f = c.top, l = c.right, g = c.bottom, u = c.left;
  for (let m = 1; m < s.length; m++) {
    const d = Lt(e, s[m], i);
    f = X(d.top, f), l = J(d.right, l), g = J(d.bottom, g), u = X(d.left, u);
  }
  return {
    width: l - u,
    height: g - f,
    x: u,
    y: f
  };
}
function De(t) {
  const {
    width: e,
    height: n
  } = Ht(t);
  return {
    width: e,
    height: n
  };
}
function Fe(t, e, n) {
  const o = H(e), i = _(e), r = n === "fixed", s = q(t, !0, r, e);
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const f = W(0);
  if ((o || !r) && ((Q(e) !== "body" || ct(i)) && (c = ft(e)), o)) {
    const m = q(e, !0, r, e);
    f.x = m.x + e.clientLeft, f.y = m.y + e.clientTop;
  }
  !o && i && (f.x = ut(i));
  const l = i && !o && !r ? Ut(i, c) : W(0), g = s.left + c.scrollLeft - f.x - l.x, u = s.top + c.scrollTop - f.y - l.y;
  return {
    x: g,
    y: u,
    width: s.width,
    height: s.height
  };
}
function mt(t) {
  return $(t).position === "static";
}
function Tt(t, e) {
  if (!H(t) || $(t).position === "fixed")
    return null;
  if (e)
    return e(t);
  let n = t.offsetParent;
  return _(t) === n && (n = n.ownerDocument.body), n;
}
function It(t, e) {
  const n = C(t);
  if (lt(t))
    return n;
  if (!H(t)) {
    let i = Y(t);
    for (; i && !Z(i); ) {
      if (M(i) && !mt(i))
        return i;
      i = Y(i);
    }
    return n;
  }
  let o = Tt(t, e);
  for (; o && we(o) && mt(o); )
    o = Tt(o, e);
  return o && Z(o) && mt(o) && !at(o) ? n : o || xe(t) || n;
}
const Me = async function(t) {
  const e = this.getOffsetParent || It, n = this.getDimensions, o = await n(t.floating);
  return {
    reference: Fe(t.reference, await e(t.floating), t.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function $e(t) {
  return $(t).direction === "rtl";
}
const ht = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Re,
  getDocumentElement: _,
  getClippingRect: Te,
  getOffsetParent: It,
  getElementRects: Me,
  getClientRects: Pe,
  getDimensions: De,
  getScale: K,
  isElement: M,
  isRTL: $e
};
function jt(t, e) {
  return t.x === e.x && t.y === e.y && t.width === e.width && t.height === e.height;
}
function Ne(t, e, n) {
  let o = null, i;
  const r = _(t);
  function s() {
    var g;
    clearTimeout(i), (g = o) == null || g.disconnect(), o = null;
  }
  function c(g, u) {
    g === void 0 && (g = !1), u === void 0 && (u = 1), s();
    const m = t.getBoundingClientRect(), {
      left: d,
      top: a,
      width: p,
      height: w
    } = m;
    if (g || e(), !p || !w)
      return;
    const h = et(a), y = et(r.clientWidth - (d + p)), v = et(r.clientHeight - (a + w)), O = et(d), b = {
      rootMargin: -h + "px " + -y + "px " + -v + "px " + -O + "px",
      threshold: X(0, J(1, u)) || 1
    };
    let A = !0;
    function E(P) {
      const x = P[0].intersectionRatio;
      if (!jt(m, t.getBoundingClientRect()))
        return c();
      if (x !== u) {
        if (!A)
          return c();
        x ? c(!1, x) : i = setTimeout(() => {
          c(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
    }
    try {
      o = new IntersectionObserver(E, {
        ...b,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(E, b);
    }
    o.observe(t);
  }
  const f = C(t), l = () => c(n);
  return f.addEventListener("resize", l), c(!0), () => {
    f.removeEventListener("resize", l), s();
  };
}
function We(t, e, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: i = !0,
    ancestorResize: r = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: c = typeof IntersectionObserver == "function",
    animationFrame: f = !1
  } = o, l = xt(t), g = i || r ? [...l ? tt(l) : [], ...e ? tt(e) : []] : [];
  g.forEach((h) => {
    i && h.addEventListener("scroll", n), r && h.addEventListener("resize", n);
  });
  const u = l && c ? Ne(l, n, r) : null;
  let m = -1, d = null;
  s && (d = new ResizeObserver((h) => {
    let [y] = h;
    y && y.target === l && d && e && (d.unobserve(e), cancelAnimationFrame(m), m = requestAnimationFrame(() => {
      var v;
      (v = d) == null || v.observe(e);
    })), n();
  }), l && !f && d.observe(l), e && d.observe(e));
  let a, p = f ? q(t) : null;
  f && w();
  function w() {
    const h = q(t);
    p && !jt(p, h) && n(), p = h, a = requestAnimationFrame(w);
  }
  return n(), () => {
    var h;
    g.forEach((y) => {
      i && y.removeEventListener("scroll", n), r && y.removeEventListener("resize", n);
    }), u?.(), (h = d) == null || h.disconnect(), d = null, f && cancelAnimationFrame(a);
  };
}
const _e = pe, Be = fe, ke = he, Ve = ue, He = de, ze = le, Ue = (t, e, n) => {
  const o = /* @__PURE__ */ new Map(), i = n ?? {}, r = {
    ...ht,
    ...i.platform,
    _c: o
  };
  return ce(t, e, {
    ...i,
    platform: r
  });
};
function Ie(t) {
  return je(t);
}
function gt(t) {
  return t.assignedSlot ? t.assignedSlot : t.parentNode instanceof ShadowRoot ? t.parentNode.host : t.parentNode;
}
function je(t) {
  for (let e = t; e; e = gt(e)) if (e instanceof Element && getComputedStyle(e).display === "none") return null;
  for (let e = gt(t); e; e = gt(e)) {
    if (!(e instanceof Element)) continue;
    const n = getComputedStyle(e);
    if (n.display !== "contents" && (n.position !== "static" || at(n) || e.tagName === "BODY"))
      return e;
  }
  return null;
}
(function() {
  {
    const e = ht.getOffsetParent;
    ht.getOffsetParent = (n) => e(n, Ie);
  }
})();
function Dt(t) {
  const e = window.devicePixelRatio || 1;
  return Math.round(t * e) / e;
}
const Xe = (
  /* we export arrow function to allow us to spy on it during testing */
  (async (t, e, n) => {
    const { arrowEl: o, direction: i, type: r } = e, {
      flipDisabled: s,
      floatingEl: c,
      offsetDistance: f,
      offsetSkidding: l,
      overlayPositioning: g = "absolute",
      placement: u,
      referenceEl: m
    } = t;
    if (!m || !c)
      return;
    const d = i === "rtl", {
      x: a,
      y: p,
      placement: w,
      strategy: h,
      middlewareData: y
    } = await Ue(m, c, {
      strategy: g,
      placement: u === "auto" || u === "auto-start" || u === "auto-end" ? void 0 : Ft(u, d),
      middleware: qe({
        placement: u,
        flipDisabled: s,
        flipPlacements: n?.map((b) => Ft(b, d)),
        offsetDistance: f,
        offsetSkidding: l,
        arrowEl: o,
        type: r
      })
    });
    if (o && y.arrow) {
      const { x: b, y: A } = y.arrow, E = w.split("-")[0], P = b != null ? "left" : "top", x = Je[E], S = { left: "", top: "", bottom: "", right: "" };
      "floatingLayout" in t && (t.floatingLayout = E === "left" || E === "right" ? "horizontal" : "vertical"), Object.assign(o.style, {
        ...S,
        [P]: `${P == "left" ? b : A}px`,
        [E]: "100%",
        transform: x
      });
    }
    const O = y.hide?.referenceHidden ? "hidden" : null, R = O ? "none" : null;
    c.setAttribute(Ye, w), Object.assign(c.style, {
      pointerEvents: R,
      position: h,
      transform: `translate(${Dt(a)}px,${Dt(p)}px)`,
      visibility: O
    });
  })
), Ye = "data-placement", en = [
  // auto placements
  "auto",
  "auto-start",
  "auto-end",
  // placements
  "top",
  "top-start",
  "top-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "right",
  "right-start",
  "right-end",
  "left",
  "left-start",
  "left-end",
  // variation placements
  "leading-start",
  "leading",
  "leading-end",
  "trailing-end",
  "trailing",
  "trailing-start"
], nn = ["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"], Xt = [
  "top",
  "bottom",
  "right",
  "left",
  "top-start",
  "top-end",
  "bottom-start",
  "bottom-end",
  "right-start",
  "right-end",
  "left-start",
  "left-end",
  "leading",
  "trailing",
  "leading-start",
  "leading-end",
  "trailing-start",
  "trailing-end"
], on = "bottom-start", rn = "bottom-end", sn = {
  animation: "calcite-floating-ui-anim",
  animationActive: "calcite-floating-ui-anim--active"
};
function qe({
  placement: t,
  flipDisabled: e,
  flipPlacements: n,
  offsetDistance: o,
  offsetSkidding: i,
  arrowEl: r,
  type: s
}) {
  const c = "layoutViewport", f = t === "auto" || t === "auto-start" || t === "auto-end", l = [
    ke({
      rootBoundary: c
    })
  ];
  if (l.push(
    _e({
      mainAxis: typeof o == "number" ? o : 0,
      crossAxis: typeof i == "number" ? i : 0
    })
  ), f && l.push(
    Be({
      alignment: t === "auto-start" ? "start" : t === "auto-end" ? "end" : null,
      rootBoundary: c
    })
  ), !e && (!f || s === "menu")) {
    const u = s === "menu" ? n || ["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"] : n;
    l.push(Ve(u ? { fallbackPlacements: u, rootBoundary: c } : { rootBoundary: c }));
  }
  return r && l.push(
    ze({
      element: r
    })
  ), l.push(
    He({
      rootBoundary: c
    })
  ), l;
}
function Ge(t) {
  return Xt.includes(t);
}
function Ke(t, e) {
  const n = t.filter(Ge);
  return n.length !== t.length && Gt.warn(
    `${e.tagName}: Invalid value found in: flipPlacements. Try any of these: ${Xt.map((o) => `"${o}"`).join(", ").trim()}`,
    { el: e }
  ), n;
}
function Ft(t, e = !1) {
  const n = ["left", "right"];
  return e && n.reverse(), t.replace(/leading/gi, n[0]).replace(/trailing/gi, n[1]);
}
const Je = {
  top: "",
  left: "rotate(-90deg)",
  bottom: "rotate(180deg)",
  right: "rotate(90deg)"
}, cn = (t) => Kt((e, n) => {
  let o, i, r = {
    filtered: void 0,
    source: void 0
  };
  const s = (a, p) => Xe(a, p, r.filtered), c = Jt(s, qt.reposition, {
    edges: ["leading", "trailing"]
  }), f = () => {
    const { flipPlacements: a } = e;
    r = {
      filtered: a ? Ke(a, e.el) : void 0,
      source: a
    };
  }, l = () => {
    o?.state === "active" && o.cleanup(), o = void 0, c.cancel();
  }, g = () => {
    const { floatingEl: a } = e;
    a && Object.assign(a.style, {
      display: "",
      left: "",
      pointerEvents: "",
      position: "",
      top: "",
      transform: "",
      visibility: ""
    });
  }, u = async (a = !1) => {
    const { floatingEl: p, open: w, overlayPositioning: h, referenceEl: y } = e;
    if (!w || !p || !y)
      return;
    if (Object.assign(p.style, {
      display: "block",
      inset: "unset",
      // initial positioning based on https://floating-ui.com/docs/computePosition#initial-layout
      left: "0",
      position: h ?? "absolute",
      top: "0"
    }), !o)
      return m();
    await (a ? c : s)(e, {
      arrowEl: t.arrowEl?.value,
      direction: e.direction,
      type: t.type
    });
  }, m = async () => {
    const { floatingEl: a, referenceEl: p } = e;
    if (!a?.isConnected || !p)
      return;
    const w = We;
    o = { state: "pending" };
    let h;
    return o = { cleanup: w(
      p,
      a,
      // callback is invoked immediately
      () => {
        const v = u();
        h || (h = v);
      }
    ), state: "active" }, h;
  }, d = async () => {
    const { floatingEl: a, open: p, referenceEl: w } = e;
    if (g(), l(), !(!a || !w || !p))
      return m();
  };
  return n.onConnected(() => {
    f(), d();
  }), n.onUpdate((a) => {
    !a.has("flipPlacements") || e.flipPlacements === r.source || (f(), u(!0));
  }), n.onUpdated(() => {
    const a = t.arrowEl?.value;
    a !== i && (i = a, u(!0));
  }), n.onDisconnected(l), {
    connect: d,
    hide: g,
    reposition: u
  };
}), Mt = 4, ln = Math.ceil(Math.hypot(Mt, Mt));
export {
  sn as F,
  rn as a,
  ln as b,
  on as d,
  nn as m,
  en as p,
  cn as u
};
