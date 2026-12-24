/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as O, L as T, c as p, z as P, s as d, C as B, b as g, d as V, x as E, B as L } from "./index.js";
import { i as A } from "./keyed.js";
import { u as U, i as $ } from "./useSizeOverride.js";
import { e as k, n as v } from "./ref.js";
import { u as F } from "./index2.js";
import { S as s } from "./resources14.js";
import { k as h } from "./dom.js";
import { c as M } from "./observers.js";
import { t as H } from "./openCloseComponent.js";
import { g as C } from "./dynamicClasses.js";
import { a as y } from "./aria.js";
import { u as K } from "./useT9n.js";
import { u as _ } from "./usePreventDocumentScroll.js";
import { u as j } from "./useFocusTrap.js";
import { u as q } from "./useFocusable.js";
import { a as N } from "./useFloatingUi.js";
import { u as W } from "./useTopLayer.js";
import { I as D, a as I, S as a, C as r } from "./resources24.js";
const Y = O`:host([disabled]) .content{opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) .content *,:host([disabled]) .content ::slotted(*){pointer-events:none}calcite-panel{--calcite-panel-corner-radius: var(--calcite-sheet-corner-radius);--calcite-panel-heading-text-color: var(--calcite-sheet-heading-text-color);--calcite-panel-icon-color: var(--calcite-sheet-icon-color);--calcite-panel-description-text-color: var(--calcite-sheet-description-text-color);--calcite-panel-border-color: var(--calcite-sheet-border-color);--calcite-panel-background-color: var( --calcite-sheet-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)) );--calcite-panel-content-top-space: var(--calcite-sheet-content-top-space);--calcite-panel-content-bottom-space: var(--calcite-sheet-content-bottom-space);--calcite-panel-header-top-space: var(--calcite-sheet-header-top-space);--calcite-panel-header-background-color: var(--calcite-sheet-header-background-color);--calcite-panel-header-action-background-color: var(--calcite-sheet-header-action-background-color);--calcite-panel-header-action-background-color-hover: var(--calcite-sheet-header-action-background-color-hover);--calcite-panel-header-action-background-color-press: var(--calcite-sheet-header-action-background-color-press);--calcite-panel-header-action-text-color: var(--calcite-sheet-header-action-text-color);--calcite-panel-header-action-text-color-press: var(--calcite-sheet-header-action-text-color-press);--calcite-panel-footer-background-color: var(--calcite-sheet-footer-background-color);--calcite-panel-space: var(--calcite-sheet-space);--calcite-panel-header-content-space: var(--calcite-sheet-header-content-space);--calcite-panel-footer-space: var(--calcite-sheet-footer-space);--calcite-popover-border-color: var(--calcite-sheet-action-menu-border-color, var(--calcite-color-border-1))}slot:not([name]){color:var(--calcite-sheet-text-color, var(--calcite-color-text-2))}:host{display:flex;position:absolute;inset:var(--calcite-space-none);visibility:hidden!important;--calcite-sheet-scrim-background-internal: rgba(0, 0, 0, .85);--calcite-scrim-shadow-block-start-internal: 0 4px 8px -1px rgba(0, 0, 0, .08), 0 2px 4px -1px rgba(0, 0, 0, .04);--calcite-scrim-shadow-block-end-internal: 0 -4px 8px -1px rgba(0, 0, 0, .08), 0 -2px 4px -1px rgba(0, 0, 0, .04);--calcite-scrim-shadow-inline-start-internal: 4px 0 8px -1px rgba(0, 0, 0, .08), 2px 0 4px -1px rgba(0, 0, 0, .04);--calcite-scrim-shadow-inline-end-internal: -4px 0 8px -1px rgba(0, 0, 0, .08), -2px 0 4px -1px rgba(0, 0, 0, .04)}:host([embedded]){z-index:var(--calcite-z-index-overlay)}.calcite--rtl{--calcite-scrim-shadow-inline-start-internal: -4px 0 8px -1px rgba(0, 0, 0, .08), -2px 0 4px -1px rgba(0, 0, 0, .04);--calcite-scrim-shadow-inline-end-internal: 4px 0 8px -1px rgba(0, 0, 0, .08), 2px 0 4px -1px rgba(0, 0, 0, .04)}:host([opened]),:host([data-closing]){visibility:visible!important}.container{box-sizing:border-box;position:fixed;display:flex;opacity:0;visibility:hidden;color:var(--calcite-sheet-text-color, var(--calcite-color-text-2));transition:visibility 0ms linear var(--calcite-internal-animation-timing-medium),opacity var(--calcite-internal-animation-timing-medium) ease-in-out}:host([top-layer-disabled]) .container,:host([embedded]) .container{z-index:var(--calcite-z-index-overlay)}:host(:not([modal])),:host(:not([modal])) .container{pointer-events:none}:host(:is([position=inline-start],:not([position]))) .container{justify-content:flex-start;inset-block:0;inset-inline:0 auto;--calcite-sheet-hidden-position-internal: translate3d(-1rem, 0, 0)}:host([position=inline-end]) .container{justify-content:flex-end;inset-block:0;inset-inline:auto 0;--calcite-sheet-hidden-position-internal: translate3d(1rem, 0, 0)}:host([position=block-start]) .container{align-items:flex-start;inset-block:0 auto;inset-inline:0;--calcite-sheet-hidden-position-internal: translate3d(0, -1rem, 0)}:host([position=block-end]) .container{align-items:flex-end;inset-block:auto 0;inset-inline:0;--calcite-sheet-hidden-position-internal: translate3d(0, 1rem, 0)}:host([display-mode=float]) .content{box-shadow:var(--calcite-sheet-shadow, var(--calcite-shadow-sm))}:host(:is([display-mode=overlay],:not([display-mode])):is([position=inline-start],:not([position]))) .content{box-shadow:var(--calcite-scrim-shadow-inline-start-internal)}:host(:is([display-mode=overlay],:not([display-mode]))[position=inline-end]) .content{box-shadow:var(--calcite-scrim-shadow-inline-end-internal)}:host(:is([display-mode=overlay],:not([display-mode]))[position=block-start]) .content{box-shadow:var(--calcite-scrim-shadow-block-start-internal)}:host(:is([display-mode=overlay],:not([display-mode]))[position=block-end]) .content{box-shadow:var(--calcite-scrim-shadow-block-end-internal)}:host(:is([position^=inline],:not([position]))) .content{inline-size:var(--calcite-sheet-width-internal);max-inline-size:var(--calcite-sheet-max-width-internal);min-inline-size:var(--calcite-sheet-min-width-internal)}:host([position^=block]) .content{block-size:var(--calcite-sheet-height-internal);max-block-size:var(--calcite-sheet-max-height-internal);min-block-size:var(--calcite-sheet-min-height-internal)}:host(:is([position^=inline],:not([position]))) .width-s{--calcite-sheet-width-internal: var(--calcite-sheet-width, 15vw);--calcite-sheet-max-width-internal: var(--calcite-sheet-max-width, 360px);--calcite-sheet-min-width-internal: var(--calcite-sheet-min-width, 260px)}:host(:is([position^=inline],:not([position]))) .width-m{--calcite-sheet-width-internal: var(--calcite-sheet-width, 25vw);--calcite-sheet-max-width-internal: var(--calcite-sheet-max-width, 420px);--calcite-sheet-min-width-internal: var(--calcite-sheet-min-width, 300px)}:host(:is([position^=inline],:not([position]))) .width-l{--calcite-sheet-width-internal: var(--calcite-sheet-width, 45vw);--calcite-sheet-max-width-internal: var(--calcite-sheet-max-width, 680px);--calcite-sheet-min-width-internal: var(--calcite-sheet-min-width, 340px)}:host([position^=block]) .height-s{--calcite-sheet-min-height-internal: var(--calcite-sheet-min-height, 160px);--calcite-sheet-height-internal: var(--calcite-sheet-height, 30vh);--calcite-sheet-max-height-internal: var(--calcite-sheet-max-height, 30vh)}:host([position^=block]) .height-m{--calcite-sheet-min-height-internal: var(--calcite-sheet-min-height, 200px);--calcite-sheet-height-internal: var(--calcite-sheet-height, 45vh);--calcite-sheet-max-height-internal: var(--calcite-sheet-max-height, 50vh)}:host([position^=block]) .height-l{--calcite-sheet-min-height-internal: var(--calcite-sheet-min-height, 240px);--calcite-sheet-height-internal: var(--calcite-sheet-height, 60vh);--calcite-sheet-max-height-internal: var(--calcite-sheet-max-height, 70vh)}.scrim{--calcite-scrim-background: var(--calcite-sheet-scrim-background, var(--calcite-sheet-scrim-background-internal));position:fixed;inset:var(--calcite-space-none);display:flex;overflow:hidden;z-index:calc(var(--calcite-z-index) * -1)}:host([top-layer-disabled]) .scrim{z-index:unset}[popover]{padding:0;margin:0;border:none;background-color:transparent;position:fixed;display:flex;inline-size:100%;block-size:100%}[popover]:popover-open{display:flex}.content{display:flex;position:relative;box-sizing:border-box;padding:var(--calcite-space-none);max-inline-size:100%;background-color:var(--calcite-sheet-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));max-block-size:100%;visibility:hidden;transition:transform var(--calcite-internal-animation-timing-medium) ease-in-out,visibility 0ms linear var(--calcite-internal-animation-timing-medium),opacity var(--calcite-internal-animation-timing-medium) ease-in-out;transform:var(--calcite-sheet-hidden-position-internal)}:host([disabled]) .content{opacity:var(--calcite-opacity-full)}:host([disabled]) .content .content-container,:host([disabled]) .content .resize-handle{opacity:var(--calcite-opacity-disabled)}:host([disabled]) .content ::slotted([calcite-hydrated][disabled]),:host([disabled]) .content [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}:host([top-layer-disabled]),:host([top-layer-disabled]) .content,:host([embedded]) .content{z-index:var(--calcite-z-index-modal)}.content-container{display:flex;flex:1 1 0%;position:relative;max-block-size:100%;max-inline-size:100%;overflow:hidden}.content-container ::slotted(*){block-size:auto}.container--open .content{transform:translateZ(0)}:host([display-mode=float]) .content,:host([display-mode=float]) .container,:host([display-mode=float]) .content-container{border-radius:var(--calcite-sheet-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}:host([display-mode=float]) .container{padding:var(--calcite-theme-space-md, var(--calcite-spacing-md))}.container--open{opacity:var(--calcite-opacity-full);visibility:visible;transition-delay:0ms}.container--open .content{pointer-events:auto;visibility:visible;opacity:var(--calcite-opacity-full);transition:transform var(--calcite-internal-animation-timing-medium) ease-in-out,visibility 0ms linear,opacity var(--calcite-internal-animation-timing-medium) ease-in-out,max-inline-size var(--calcite-internal-animation-timing-medium) ease-in-out,max-block-size var(--calcite-internal-animation-timing-medium) ease-in-out;transition-delay:0ms}@starting-style{.container--open{opacity:0;visibility:hidden}}:host(:is([position=inline-start],:not([position]))) .content,:host([position=inline-end]) .content{block-size:100%}:host(:is([position=inline-start],:not([position]))) .content{flex-direction:row}:host([position=inline-end]) .content{flex-direction:row-reverse}:host([position=block-start]) .content,:host([position=block-end]) .content{inline-size:100%}:host([position=block-start]) .content{flex-direction:column}:host([position=block-end]) .content{flex-direction:column-reverse}:host([resizable]:is([position=inline-start],:not([position]))) .content{padding-inline-end:var(--calcite-size-fixed-sm-plus)}:host([resizable][position=inline-end]) .content{padding-inline-start:var(--calcite-size-fixed-sm-plus)}:host([resizable][position=block-start]) .content{padding-block-end:var(--calcite-size-fixed-sm-plus)}:host([resizable][position=block-end]) .content{padding-block-start:var(--calcite-size-fixed-sm-plus)}.resize-handle{outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md);position:absolute;display:flex;justify-content:center;align-items:center;-webkit-user-select:none;user-select:none;box-sizing:border-box;--calcite-internal-sheet-resize-handle-offset: calc( (var(--calcite-size-fixed-xxl) - var(--calcite-size-fixed-sm-plus)) / 2 * -1 );z-index:var(--calcite-z-index-header)}.resize-handle:active .resize-handle-bar,.resize-handle:hover .resize-handle-bar{color:var(--calcite-sheet-resize-icon-color, var(--calcite-color-text-1));background-color:var(--calcite-sheet-resize-background-color, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}.resize-handle-bar{display:flex;justify-content:center;align-items:center;pointer-events:none;color:var(--calcite-sheet-resize-icon-color, var(--calcite-color-border-input));background-color:var(--calcite-sheet-resize-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}.resize-handle:focus .resize-handle-bar{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)))}:host(:is([position=inline-start],:not([position]))) .resize-handle{inline-size:var(--calcite-size-fixed-xxl);inset-inline-end:var(--calcite-internal-sheet-resize-handle-offset);block-size:100%}:host(:is([position=inline-start],:not([position]))) .resize-handle-bar{block-size:100%;inline-size:var(--calcite-size-fixed-sm-plus);border-inline-start:var(--calcite-border-width-sm) solid var(--calcite-sheet-border-color, var(--calcite-color-border-3))}:host(:is([position=inline-start],:not([position]))):host([display-mode=float]) .resize-handle-bar{border-start-end-radius:var(--calcite-sheet-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));border-end-end-radius:var(--calcite-sheet-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}:host([position=inline-end]) .resize-handle{inline-size:var(--calcite-size-fixed-xxl);inset-inline-start:var(--calcite-internal-sheet-resize-handle-offset);block-size:100%}:host([position=inline-end]) .resize-handle-bar{block-size:100%;inline-size:var(--calcite-size-fixed-sm-plus);border-inline-end:var(--calcite-border-width-sm) solid var(--calcite-sheet-border-color, var(--calcite-color-border-3))}:host([position=inline-end]):host([display-mode=float]) .resize-handle-bar{border-start-start-radius:var(--calcite-space-2xs);border-end-start-radius:var(--calcite-space-2xs)}:host([position=block-start]) .resize-handle{block-size:var(--calcite-size-fixed-xxl);inline-size:100%;inset-block-end:var(--calcite-internal-sheet-resize-handle-offset)}:host([position=block-start]) .resize-handle-bar{inline-size:100%;block-size:var(--calcite-size-fixed-sm-plus);border-block-start:var(--calcite-border-width-sm) solid var(--calcite-sheet-border-color, var(--calcite-color-border-3))}:host([position=block-start]):host([display-mode=float]) .resize-handle-bar{border-end-end-radius:var(--calcite-space-2xs);border-end-start-radius:var(--calcite-space-2xs)}:host([position=block-end]) .resize-handle{block-size:var(--calcite-size-fixed-xxl);inline-size:100%;inset-block-start:var(--calcite-internal-sheet-resize-handle-offset)}:host([position=block-end]) .resize-handle-bar{inline-size:100%;block-size:var(--calcite-size-fixed-sm-plus);border-block-end:var(--calcite-border-width-sm) solid var(--calcite-sheet-border-color, var(--calcite-color-border-3))}:host([position=block-end]):host([display-mode=float]) .resize-handle-bar{border-start-start-radius:var(--calcite-sheet-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));border-start-end-radius:var(--calcite-sheet-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}:host .container.container--embedded{position:absolute;pointer-events:auto;inline-size:100%;max-inline-size:100%;min-inline-size:100%;block-size:100%;max-block-size:100%;min-block-size:100%}:host .container.container--embedded calcite-scrim{position:absolute}:host([hidden]){display:none}[hidden]{display:none}`;
class Z extends T {
  constructor() {
    super(), this.panelRef = k(), this.contentRef = k(), this.direction = F(), this.focusTrap = j({
      triggerProp: "open",
      focusTrapOptions: {
        fallbackFocus: () => this.transitionRef.value,
        checkCanFocusTrap: async () => {
          await this.updateComplete;
        },
        // scrim closes on click, so we let it take over
        clickOutsideDeactivates: () => !this.modal || this.embedded,
        escapeDeactivates: (e) => (!e.defaultPrevented && (!this.disabled || this.modal) && !this.escapeDisabled && (this.open = !1, e.preventDefault()), !1)
      }
    })(this), this.usePreventDocumentScroll = _()(this), this.messages = K(), this.mutationObserver = M("mutation", () => this.handleMutationObserver()), this._open = !1, this.openProp = "opened", this.transitionProp = "opacity", this.transitionRef = k(), this.focusSetter = q()(this).setFocus, this.keyDownHandler = (e) => {
      const { defaultPrevented: i, key: n } = e;
      !i && (!this.disabled || this.modal) && !this.escapeDisabled && this.open && n === "Escape" && (e.preventDefault(), this.open = !1);
    }, this.sizeOverride = U({
      targetElement: this.contentRef,
      getBounds: () => ({
        inline: {
          min: this.resizeValues.minInlineSize,
          max: this.resizeValues.maxInlineSize
        },
        block: {
          min: this.resizeValues.minBlockSize,
          max: this.resizeValues.maxBlockSize
        }
      }),
      onResize: () => this.updateResizeValues()
    }), this.topLayer = W({
      disabledOverride: () => this.embedded,
      target: this.transitionRef
    })(this), this.panelClosing = !1, this.resizeValues = {
      inlineSize: null,
      blockSize: null,
      minInlineSize: null,
      minBlockSize: null,
      maxInlineSize: null,
      maxBlockSize: null
    }, this.closeDisabled = !1, this.disabled = !1, this.iconFlipRtl = !1, this.loading = !1, this.menuOpen = !1, this.menuPlacement = N, this.overlayPositioning = "absolute", this.scale = "m", this.displayMode = "overlay", this.embedded = !1, this.escapeDisabled = !1, this.focusTrapDisabled = !1, this.height = "m", this.modal = !1, this.opened = !1, this.outsideCloseDisabled = !1, this.position = "inline-start", this.resizable = !1, this.topLayerDisabled = !1, this.width = "m", this.calciteSheetBeforeClose = p({ cancelable: !1 }), this.calciteSheetBeforeOpen = p({ cancelable: !1 }), this.calciteSheetClose = p({ cancelable: !1 }), this.calciteSheetOpen = p({ cancelable: !1 }), this.calciteSheetScroll = p({ cancelable: !1 }), this.listen("keydown", this.keyDownHandler);
  }
  static {
    this.properties = { panelClosing: 16, resizeValues: 16, beforeClose: 0, closeDisabled: 135, description: 1, disabled: 135, heading: 1, headingLevel: 11, icon: [3, { type: String }], iconFlipRtl: 135, loading: 135, menuFlipPlacements: 0, menuOpen: 135, menuPlacement: 131, overlayPositioning: 131, scale: 131, displayMode: 131, embedded: 135, escapeDisabled: 135, focusTrapDisabled: 135, focusTrapOptions: 0, height: 131, label: 1, messageOverrides: 0, modal: 135, open: 135, opened: 135, outsideCloseDisabled: 135, position: 131, resizable: 135, topLayerDisabled: 135, width: 131 };
  }
  static {
    this.styles = Y;
  }
  get preventDocumentScroll() {
    return !this.embedded && this.modal;
  }
  get open() {
    return this._open;
  }
  set open(e) {
    const i = this._open;
    e !== i && this.setOpenState(e);
  }
  async scrollContentTo(e) {
    await this.panelRef.value?.scrollContentTo(e);
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  async updateFocusTrapElements(e) {
    this.focusTrap.setExtraContainers(e), this.focusTrap.updateContainerElements();
  }
  async updateSize(e) {
    this.updateSizeInternal(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.mutationObserver?.observe(this.el, { childList: !0, subtree: !0 }), this.hasUpdated && this.refreshResize();
  }
  willUpdate(e) {
    e.has("opened") && e.get("opened") !== this.opened && (this.hasUpdated || this.opened !== !1) && this.transitionRef.value && H(this), e.has("modal") && this.hasUpdated && this.requestUpdate("preventDocumentScroll", !this.embedded && e.get("modal")), (e.has("open") && (this.hasUpdated || this.open !== !1) || e.has("position") && (this.hasUpdated || this.position !== "inline-start") || e.has("resizable") && (this.hasUpdated || this.resizable !== !1) || e.has("disabled") && e.get("disabled") !== this.disabled || e.has("direction")) && this.refreshResize();
  }
  updated(e) {
    const i = e.has("disabled") && e.get("disabled") !== this.disabled;
    i && this.modal && this.open && (this.focusTrap.updateContainerElements(), this.disabled && this.transitionRef.value.focus()), !e.has("open") && (e.has("focusTrapDisabled") || e.has("modal") || i && !this.modal) && this.open && (this.focusTrapDisabledOverride() ? this.focusTrap.deactivate() : this.focusTrap.activate());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.mutationObserver?.disconnect(), this.embedded = !1, this.cleanUpInteractions();
  }
  handleInternalPanelCloseClick(e) {
    e.target === this.panelRef.value && (e.defaultPrevented || (e.preventDefault(), e.stopPropagation(), this.open = !1));
  }
  handleInternalPanelScroll(e) {
    e.target === this.panelRef.value && (e.stopPropagation(), this.calciteSheetScroll.emit());
  }
  handlePanelKeyDown(e) {
    this.escapeDisabled && e.key === "Escape" && e.preventDefault();
  }
  async setOpenState(e) {
    if (this.beforeClose && !e)
      try {
        await this.beforeClose?.(this.el);
      } catch {
        return;
      }
    const i = this._open;
    this._open = e, this.requestUpdate("open", i), e && await this.componentOnReady(), this.opened = e;
  }
  getResizeIcon() {
    const { position: e } = this;
    return e === "block-start" || e === "block-end" ? D.dragVertical : D.dragHorizontal;
  }
  handleKeyDown(e) {
    const { key: i, defaultPrevented: n, shiftKey: o } = e, { contentRef: l, position: t, resizable: f, resizeValues: { maxBlockSize: m, maxInlineSize: z, minBlockSize: x, minInlineSize: b } } = this, R = [...t === "block-end" || t === "block-start" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"], "Home", "End"];
    if (this.disabled || !f || !l.value || n || !R.includes(i))
      return;
    const u = l.value.getBoundingClientRect(), S = this.direction === "rtl" ? -1 : 1, c = o ? E : L;
    switch (i) {
      case "ArrowUp":
        this.updateSizeInternal({
          block: u.height + (t === "block-end" ? c : -c)
        }), e.preventDefault();
        break;
      case "ArrowDown":
        this.updateSizeInternal({
          block: u.height + (t === "block-end" ? -c : c)
        }), e.preventDefault();
        break;
      case "ArrowLeft":
        this.updateSizeInternal({
          inline: u.width + (t === "inline-end" ? c : -c) * S
        }), e.preventDefault();
        break;
      case "ArrowRight":
        this.updateSizeInternal({
          inline: u.width + (t === "inline-end" ? -c : c) * S
        }), e.preventDefault();
        break;
      case "Home":
        this.updateSizeInternal(t === "block-start" || t === "block-end" ? { block: x } : { inline: b }), e.preventDefault();
        break;
      case "End":
        this.updateSizeInternal(t === "block-start" || t === "block-end" ? { block: m } : { inline: z }), e.preventDefault();
        break;
    }
  }
  updateSizeInternal(e) {
    this.contentRef.value && this.sizeOverride.resize(e);
  }
  cleanUpInteractions() {
    this.interaction?.unset();
  }
  updateResizeValues() {
    const { contentRef: e } = this;
    if (!e.value)
      return;
    const i = window.getComputedStyle(e.value);
    this.resizeValues = {
      inlineSize: h(i.inlineSize),
      blockSize: h(i.blockSize),
      minInlineSize: h(i.minInlineSize),
      minBlockSize: h(i.minBlockSize),
      maxInlineSize: h(i.maxInlineSize) || window.innerWidth,
      maxBlockSize: h(i.maxBlockSize) || window.innerHeight
    };
  }
  refreshResize() {
    this.updateResizeValues(), this.setUpResizeInteractions();
  }
  setUpResizeInteractions() {
    this.cleanUpInteractions();
    const { contentRef: e, el: i, resizable: n, position: o, open: l, resizeHandleEl: t, disabled: f } = this;
    if (!e.value || !l || !n || f || !t)
      return;
    const m = this.direction === "rtl", z = this.resizeValues.minInlineSize === null || this.resizeValues.minBlockSize === null ? void 0 : {
      width: this.resizeValues.minInlineSize,
      height: this.resizeValues.minBlockSize
    }, x = this.resizeValues.maxInlineSize === null || this.resizeValues.maxBlockSize === null ? void 0 : {
      width: this.resizeValues.maxInlineSize,
      height: this.resizeValues.maxBlockSize
    };
    this.interaction = $(e.value, {
      context: i.ownerDocument
    }).resizable({
      edges: {
        top: o === "block-end" ? t : !1,
        right: o === (m ? "inline-end" : "inline-start") ? t : !1,
        bottom: o === "block-start" ? t : !1,
        left: o === (m ? "inline-start" : "inline-end") ? t : !1
      },
      modifiers: [
        $.modifiers.restrictSize({
          min: z,
          max: x
        })
      ],
      listeners: {
        move: ({ rect: b }) => {
          const w = o === "block-start" || o === "block-end";
          this.updateSizeInternal(w ? { block: b.height } : { inline: b.width });
        }
      }
    });
  }
  onBeforeOpen() {
    this.panelClosing = !1, this.el.removeAttribute("data-closing"), this.calciteSheetBeforeOpen.emit(), this.topLayer.show();
  }
  onOpen() {
    this.focusTrapDisabled && this.setFocus(), this.focusTrap.activate(), this.calciteSheetOpen.emit();
  }
  onBeforeClose() {
    this.panelClosing = !0, this.el.setAttribute("data-closing", ""), this.calciteSheetBeforeClose.emit();
  }
  onClose() {
    this.panelClosing = !1, this.el.removeAttribute("data-closing"), this.calciteSheetClose.emit(), this.focusTrap.deactivate(), this.topLayer.hide();
  }
  setResizeHandleEl(e) {
    this.resizeHandleEl = e, this.refreshResize();
  }
  handleOutsideClose() {
    this.disabled || this.outsideCloseDisabled || (this.open = !1);
  }
  handleMutationObserver() {
    this.focusTrap.updateContainerElements();
  }
  focusTrapDisabledOverride() {
    return !this.modal && (this.focusTrapDisabled || this.disabled);
  }
  render() {
    const { resizable: e, position: i, resizeValues: n } = this, o = this.direction, l = i === "block-start" || i === "block-end";
    return P(this.el, "aria-describedby", I.sheetContent), this.el.ariaLabel = this.label, this.el.ariaModal = this.modal ? "true" : "false", this.el.role = "dialog", g`<div class=${d({
      [r.container]: !0,
      [r.containerOpen]: this.opened,
      [r.containerEmbedded]: this.embedded,
      [B.rtl]: o === "rtl",
      [C("width", this.width)]: !0,
      [C("height", this.height)]: !0
    })} .popover=${this.embedded ? void 0 : "manual"} tabindex=-1 ${v(this.transitionRef)}>${this.modal ? g`<calcite-scrim class=${d(r.scrim)} @click=${this.handleOutsideClose}></calcite-scrim>` : null}<div class=${d(r.content)} id=${I.sheetContent} .inert=${this.disabled} ${v(this.contentRef)}><div class=${d(r.contentContainer)}><slot name=${a.customContent}><calcite-panel class=${d(r.panel)} .closable=${!this.closeDisabled} .closed=${!this.opened && !this.panelClosing} .description=${this.description} .disabled=${this.disabled} focus-trap-disabled .heading=${this.heading} .headingLevel=${this.headingLevel} .icon=${this.icon} .iconFlipRtl=${this.iconFlipRtl} .loading=${this.loading} .menuFlipPlacements=${this.menuFlipPlacements} .menuOpen=${this.menuOpen} .menuPlacement=${this.menuPlacement} .messageOverrides=${this.messageOverrides} @calcitePanelClose=${this.handleInternalPanelCloseClick} @calcitePanelScroll=${this.handleInternalPanelScroll} @keydown=${this.handlePanelKeyDown} .overlayPositioning=${this.overlayPositioning} .scale=${this.scale} .topLayerDisabled=${this.topLayerDisabled} ${v(this.panelRef)}><slot name=${a.alerts} slot=${s.alerts}></slot><slot name=${a.headerActionsStart} slot=${s.headerActionsStart}></slot><slot name=${a.headerActionsEnd} slot=${s.headerActionsEnd}></slot><slot name=${a.headerTop} slot=${s.headerTop}></slot><slot name=${a.description} slot=${s.description}></slot><slot name=${a.heading} slot=${s.heading}></slot><slot name=${a.headerContent} slot=${s.headerContent}></slot><slot name=${a.headerMenuActions} slot=${s.headerMenuActions}></slot><slot name=${a.fab} slot=${s.fab}></slot><slot name=${a.contentTop} slot=${s.contentTop}></slot><slot name=${a.contentBottom} slot=${s.contentBottom}></slot><slot name=${a.footerStart} slot=${s.footerStart}></slot><slot name=${a.footer} slot=${s.footer}></slot><slot name=${a.footerEnd} slot=${s.footerEnd}></slot><slot></slot></calcite-panel></slot></div>${e ? A("resize-handle", g`<div .ariaLabel=${this.messages.resizeEnabled} .ariaOrientation=${l ? "vertical" : "horizontal"} .ariaValueMax=${y(l ? "block" : "inline", n.maxBlockSize, n.maxInlineSize)} .ariaValueMin=${y(l ? "block" : "inline", n.minBlockSize, n.minInlineSize)} .ariaValueNow=${y(l ? "block" : "inline", n.blockSize, n.inlineSize)} class=${d(r.resizeHandle)} @keydown=${this.handleKeyDown} role=separator tabindex=0 touch-action=none ${v(this.setResizeHandleEl)}><div class=${d(r.resizeHandleBar)}><calcite-icon .icon=${this.getResizeIcon()} scale=s></calcite-icon></div></div>`) : null}</div></div>`;
  }
}
V("calcite-sheet", Z);
export {
  Z as Sheet
};
