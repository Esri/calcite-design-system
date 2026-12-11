/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { s as e, A as $, w as n, b as d } from "./index.js";
import { n as g } from "./ref.js";
import { i as f } from "./keyed.js";
const c = {
  arrow: "calcite-floating-ui-arrow",
  arrowStroke: "calcite-floating-ui-arrow__stroke"
}, k = {
  width: 12,
  height: 6,
  strokeWidth: 1
}, v = ({ floatingLayout: h, key: l, ref: w }) => {
  const { width: t, height: o, strokeWidth: r } = k, i = t / 2, s = h === "vertical", a = `M0,0 H${t} L${t - i},${o} Q${i},${o} ${i},${o} Z`;
  return f(l, d`<svg aria-hidden=true class=${e(c.arrow)} height=${t} viewBox=${`0 0 ${t} ${t + (s ? 0 : r)}`} width=${t + (s ? r : 0)} ${g(w)}>${n`${n`<path class=${e(c.arrowStroke)} d=${a ?? $} fill=none stroke-width=${r + 1} />` || ""}<path d=${a ?? $} stroke=none />`}</svg>`);
};
export {
  v as F
};
