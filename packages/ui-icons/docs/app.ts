import "calcite-web/dist/css/calcite-web.min.css";
import calciteWebUrl from "calcite-web/dist/js/calcite-web.min.js?url&no-inline";
import catalogUrl from "./icons.json?url&no-inline";
import type { IconCatalog, IconMetadata, IconPath, IconSize } from "../types.js";

declare const calcite: {
  bus: { on(event: "modal:close", callback: (fromOpen: boolean) => void): void };
  init(): void;
};

const sizes = [16, 24, 32] as const;
const buttons = new Map<string, HTMLButtonElement>();

function getElement<T extends Element = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Missing gallery element: ${selector}`);
  }
  return element;
}

function loadCalciteWeb(): Promise<void> {
  return new Promise((resolve, reject) => {
    // Calcite Web's UMD build exposes its global only when loaded as a classic script.
    const script = document.createElement("script");
    script.src = calciteWebUrl;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load Calcite Web"));
    document.head.append(script);
  });
}

function getSVG(paths: IconPath | undefined, size: IconSize): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  if (paths === undefined) {
    return svg;
  }
  for (const path of typeof paths === "string" ? [paths] : paths) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", "path");
    element.setAttribute("d", typeof path === "string" ? path : path.d);
    if (typeof path !== "string" && path.opacity) {
      element.setAttribute("opacity", path.opacity);
    }
    svg.append(element);
  }
  return svg;
}

function showDetail(name: string, icon: IconMetadata): void {
  const filled = name.endsWith("-f");
  const baseName = filled ? name.slice(0, -2) : name;
  const baseURL =
    "https://raw.githubusercontent.com/Esri/calcite-design-system/dev/packages/calcite-ui-icons/icons/" +
    encodeURIComponent(baseName);

  const aliases = getElement(".js-detail-aliases");
  const tags = icon.alias.map((alias) => {
    const tag = document.createElement("span");
    tag.classList.add("label", "inline-block", "margin-right-quarter", "trailer-quarter");
    tag.textContent = alias;
    return tag;
  });

  window.location.hash = encodeURIComponent(name);
  getElement(".js-detail-name").textContent = name;
  aliases.replaceChildren(...(tags.length ? tags : ["---"]));
  getElement(".js-detail-category").textContent = icon.category || "---";
  getElement(".js-detail-release").textContent = icon.release || "---";
  for (const size of sizes) {
    getElement<HTMLAnchorElement>(`.js-link-${size}`).href = `${baseURL}-${size}${filled ? "-f" : ""}.svg`;
    getElement(`.js-detail-${size}`).replaceChildren(getSVG(icon[size], size));
  }
}

async function start(): Promise<void> {
  const [response] = await Promise.all([fetch(catalogUrl), loadCalciteWeb()]);
  if (!response.ok) {
    throw new Error(`Could not load the icon catalog: ${response.status}`);
  }
  const { icons, version }: IconCatalog = await response.json();
  getElement(".js-version").textContent = version;
  getElement(".js-loader").classList.add("hide");
  const container = getElement(".js-icons");

  for (const [name, icon] of Object.entries(icons)) {
    const button = document.createElement("button");
    button.className =
      "js-modal-toggle block padding-leader-2 padding-trailer-2 trailer-1 js-icon-select icon-select btn btn-transparent";
    button.setAttribute("data-icon", name);
    button.setAttribute("data-modal", "iconDetail");
    button.setAttribute("aria-label", `View details of icon: ${name}`);
    const label = document.createElement("span");
    label.textContent = name;
    label.classList.add("icon-select--name");
    button.append(getSVG(icon[32], 32), label);
    container.append(button);
    button.addEventListener("click", () => showDetail(name, icon));
    buttons.set(name, button);
  }

  const search = getElement<HTMLInputElement>(".js-search");
  search.addEventListener("input", () => {
    const terms = search.value.toLowerCase().split(" ");
    for (const [name, button] of buttons) {
      const text = (name + icons[name].alias.join("")).toLowerCase();
      button.classList.toggle("hide", !terms.every((term) => text.includes(term)));
    }
  });

  calcite.bus.on("modal:close", (fromOpen) => {
    if (!fromOpen) {
      window.location.hash = "?";
    }
  });
  calcite.init();
  buttons.get(window.location.hash.slice(1))?.click();
}

void start();
