/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as F, L as H, c as x, s as f, b as S, C as z, d as U, x as _, B as W } from "./index.js";
import { i as C } from "./keyed.js";
import { u as N, i as P } from "./useSizeOverride.js";
import { e as w, n as k } from "./ref.js";
import { u as K } from "./index2.js";
import { a as Z } from "./useFloatingUi.js";
import { S as h } from "./resources14.js";
import { G as A, a as I, b as j, k as n, d as G } from "./dom.js";
import { c as V } from "./observers.js";
import { g as M } from "./dynamicClasses.js";
import { u as q } from "./useInteractive.js";
import { a as R } from "./aria.js";
import { u as Y } from "./useT9n.js";
import { u as J } from "./useFocusTrap.js";
import { u as Q } from "./useFocusable.js";
import { i as X } from "./resources6.js";
import { I as O, C as p, S as r } from "./resources25.js";
const ee = F`.calcite-animate{opacity:0;animation-fill-mode:both;animation-duration:var(--calcite-animation-timing)}.calcite-animate__in{animation-name:in}.calcite-animate__in-down{animation-name:in-down}.calcite-animate__in-up{animation-name:in-up}.calcite-animate__in-right{animation-name:in-right}.calcite-animate__in-left{animation-name:in-left}.calcite-animate__in-scale{animation-name:in-scale}@keyframes in{0%{opacity:0}to{opacity:1}}@keyframes in-down{0%{opacity:0;transform:translate3D(0,-5px,0)}to{opacity:1;transform:translateZ(0)}}@keyframes in-up{0%{opacity:0;transform:translate3D(0,5px,0)}to{opacity:1;transform:translateZ(0)}}@keyframes in-right{0%{opacity:0;transform:translate3D(-5px,0,0)}to{opacity:1;transform:translateZ(0)}}@keyframes in-left{0%{opacity:0;transform:translate3D(5px,0,0)}to{opacity:1;transform:translateZ(0)}}@keyframes in-scale{0%{opacity:0;transform:scale3D(.95,.95,1)}to{opacity:1;transform:scaleZ(1)}}`, te = F`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}calcite-panel{--calcite-panel-corner-radius: var(--calcite-shell-panel-corner-radius);--calcite-panel-heading-text-color: var(--calcite-shell-panel-heading-text-color);--calcite-panel-icon-color: var(--calcite-shell-panel-icon-color);--calcite-panel-description-text-color: var(--calcite-shell-panel-description-text-color);--calcite-panel-border-color: var(--calcite-shell-panel-border-color);--calcite-panel-background-color: var(--calcite-shell-panel-background-color);--calcite-panel-content-top-space: var(--calcite-shell-panel-content-top-space);--calcite-panel-content-bottom-space: var(--calcite-shell-panel-content-bottom-space);--calcite-panel-header-top-space: var(--calcite-shell-panel-header-top-space);--calcite-panel-header-background-color: var(--calcite-shell-panel-header-background-color);--calcite-panel-header-action-background-color: var(--calcite-shell-panel-header-action-background-color);--calcite-panel-header-action-background-color-hover: var(--calcite-shell-panel-header-action-background-color-hover);--calcite-panel-header-action-background-color-press: var(--calcite-shell-panel-header-action-background-color-press);--calcite-panel-header-action-text-color: var(--calcite-shell-panel-header-action-text-color);--calcite-panel-header-action-text-color-press: var(--calcite-shell-panel-header-action-text-color-press);--calcite-panel-footer-background-color: var(--calcite-shell-panel-footer-background-color);--calcite-panel-space: var(--calcite-shell-panel-space);--calcite-panel-header-content-space: var(--calcite-shell-panel-header-content-space);--calcite-panel-footer-space: var(--calcite-shell-panel-footer-space);--calcite-popover-border-color: var(--calcite-shell-panel-action-menu-border-color, var(--calcite-color-border-1))}slot:not([name]){color:var(--calcite-shell-panel-text-color, var(--calcite-color-text-2))}:host{position:relative;pointer-events:none;display:flex;flex:0 1 auto;align-items:stretch;z-index:var(--calcite-shell-panel-z-index, var(--calcite-z-index));--calcite-shell-panel-max-height: unset;--calcite-internal-shell-panel-shadow-block-start: 0 4px 8px -1px rgba(0, 0, 0, .08), 0 2px 4px -1px rgba(0, 0, 0, .04);--calcite-internal-shell-panel-shadow-block-end: 0 -4px 8px -1px rgba(0, 0, 0, .08), 0 -2px 4px -1px rgba(0, 0, 0, .04);--calcite-internal-shell-panel-shadow-inline-start: 4px 0 8px -1px rgba(0, 0, 0, .08), 2px 0 4px -1px rgba(0, 0, 0, .04);--calcite-internal-shell-panel-shadow-inline-end: -4px 0 8px -1px rgba(0, 0, 0, .08), -2px 0 4px -1px rgba(0, 0, 0, .04)}.calcite--rtl.content--overlay{--calcite-internal-shell-panel-shadow-inline-start: -4px 0 8px -1px rgba(0, 0, 0, .08), -2px 0 4px -1px rgba(0, 0, 0, .04);--calcite-internal-shell-panel-shadow-inline-end: 4px 0 8px -1px rgba(0, 0, 0, .08), 2px 0 4px -1px rgba(0, 0, 0, .04)}:host([layout=vertical]){z-index:var(--calcite-shell-panel-z-index, calc(var(--calcite-z-index) + 1))}:host([layout=vertical][display-mode=overlay]){z-index:var(--calcite-shell-panel-z-index, calc(var(--calcite-z-index-header) + 1))}:host([layout=vertical][display-mode=float-all]) .content{flex:2}:host([layout=vertical]:not([display-mode=float-all])) .width-s{--calcite-internal-shell-panel-width: var(--calcite-shell-panel-width, 12vw);--calcite-internal-shell-panel-max-width: var(--calcite-shell-panel-max-width, 300px);--calcite-internal-shell-panel-min-width: var(--calcite-shell-panel-min-width, 150px)}:host([layout=vertical][display-mode=float-all]) .width-s{--calcite-internal-shell-panel-width: var(--calcite-shell-panel-width, 12vw);--calcite-internal-shell-panel-min-width: var(--calcite-shell-panel-min-width, 150px)}:host([layout=vertical]:not([display-mode=float-all])) .width-m{--calcite-internal-shell-panel-width: var(--calcite-shell-panel-width, 20vw);--calcite-internal-shell-panel-max-width: var(--calcite-shell-panel-max-width, 420px);--calcite-internal-shell-panel-min-width: var(--calcite-shell-panel-min-width, 240px)}:host([layout=vertical][display-mode=float-all]) .width-m{--calcite-internal-shell-panel-width: var(--calcite-shell-panel-width, 20vw);--calcite-internal-shell-panel-min-width: var(--calcite-shell-panel-min-width, 240px)}:host([layout=vertical]:not([display-mode=float-all])) .width-l{--calcite-internal-shell-panel-width: var(--calcite-shell-panel-width, 45vw);--calcite-internal-shell-panel-max-width: var(--calcite-shell-panel-max-width, 680px);--calcite-internal-shell-panel-min-width: var(--calcite-shell-panel-min-width, 340px)}:host([layout=vertical][display-mode=float-all]) .width-l{--calcite-internal-shell-panel-width: var(--calcite-shell-panel-width, 45vw);--calcite-internal-shell-panel-min-width: var(--calcite-shell-panel-min-width, 340px)}:host([layout=horizontal]) .content{--calcite-internal-shell-panel-height: var(--calcite-shell-panel-height);--calcite-internal-shell-panel-min-height: var(--calcite-shell-panel-min-height, 5vh);--calcite-internal-shell-panel-max-height: var(--calcite-shell-panel-max-height, 30vh)}:host([layout=horizontal]) .height-s{--calcite-internal-shell-panel-height: var(--calcite-shell-panel-height);--calcite-internal-shell-panel-min-height: var(--calcite-shell-panel-min-height, 5vh);--calcite-internal-shell-panel-max-height: var(--calcite-shell-panel-max-height, 20vh)}:host([layout=horizontal]) .height-l{--calcite-internal-shell-panel-height: var(--calcite-shell-panel-height);--calcite-internal-shell-panel-min-height: var(--calcite-shell-panel-min-height, 5vh);--calcite-internal-shell-panel-max-height: var(--calcite-shell-panel-max-height, 40vh)}:host([display-mode=float-all][height=s]) .content{min-block-size:var(--calcite-shell-panel-height, 20vh)}:host([display-mode=float-all][height=m]) .content{min-block-size:var(--calcite-shell-panel-height, 30vh)}:host([display-mode=float-all][height=l]) .content{min-block-size:var(--calcite-shell-panel-height, 40vh)}.container{font-size:var(--calcite-font-size-relative-base);pointer-events:none;box-sizing:border-box;display:flex;flex:1 1 auto;align-items:stretch;background-color:var(--calcite-color-transparent);block-size:100%;color:var(--calcite-shell-panel-text-color, var(--calcite-color-text-2))}.container *{box-sizing:border-box}.container.float-all{margin-block:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));margin-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}.float-all{max-block-size:var(--calcite-internal-shell-panel-max-height, calc(100% - 1rem) );box-shadow:var(--calcite-shell-panel-shadow, var(--calcite-shadow-sm));border-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));overflow:hidden}:host([layout=vertical][position=start]) .float-all{border-inline-start:var(--calcite-border-width-sm) solid var(--calcite-shell-panel-border-color, var(--calcite-color-border-3))}:host([layout=vertical][position=end]) .float-all{border-inline-end:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-shell-panel-border-color, var(--calcite-color-border-3)))}:host([layout=horizontal]) .float-all{border-inline:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-shell-panel-border-color, var(--calcite-color-border-3)))}:host([layout=horizontal]) .container{inline-size:100%;block-size:auto;flex-direction:column}:host([disabled]){opacity:var(--calcite-opacity-full)}:host([disabled]) .content-container{opacity:var(--calcite-opacity-disabled)}:host([disabled]) .action-bar-container{background-color:var(--calcite-action-bar-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}:host([disabled]) .action-bar-container slot[name=action-bar]::slotted(*){opacity:var(--calcite-opacity-disabled)}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}.resize-handle{outline:var(--calcite-border-width-md) solid transparent;outline-offset:var(--calcite-border-width-md);position:absolute;display:flex;justify-content:center;align-items:center;-webkit-user-select:none;user-select:none;box-sizing:border-box;--calcite-internal-shell-panel-resize-handle-offset: calc( (var(--calcite-size-fixed-xxl) - var(--calcite-size-fixed-sm-plus)) / 2 * -1 );z-index:var(--calcite-z-index-header);touch-action:none}.resize-handle:active .resize-handle-bar,.resize-handle:hover .resize-handle-bar{color:var(--calcite-shell-panel-resize-icon-color, var(--calcite-color-text-1));background-color:var(--calcite-shell-panel-resize-background-color, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)))}.resize-handle-bar{display:flex;justify-content:center;align-items:center;pointer-events:none;color:var(--calcite-shell-panel-resize-icon-color, var(--calcite-color-border-input));background-color:var(--calcite-shell-panel-resize-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}.resize-handle:focus .resize-handle-bar{outline:var(--calcite-border-width-md) solid var(--calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)))}:host([position=start][layout=vertical]) .resize-handle{inline-size:var(--calcite-size-fixed-xxl);inset-inline-end:var(--calcite-internal-shell-panel-resize-handle-offset);block-size:100%}:host([position=start][layout=vertical]) .resize-handle-bar{block-size:100%;inline-size:var(--calcite-size-fixed-sm-plus);border-inline-start:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-color-border-3))}:host([position=start][layout=vertical]):host([display-mode^=float]) .resize-handle-bar{border-start-end-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));border-end-end-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}:host([position=end][layout=vertical]) .resize-handle{inline-size:var(--calcite-size-fixed-xxl);inset-inline-start:var(--calcite-internal-shell-panel-resize-handle-offset);block-size:100%}:host([position=end][layout=vertical]) .resize-handle-bar{block-size:100%;inline-size:var(--calcite-size-fixed-sm-plus);border-inline-end:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-color-border-3))}:host([position=end][layout=vertical]):host([display-mode^=float]) .resize-handle-bar{border-start-start-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));border-end-start-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}:host([position=start][layout=horizontal]) .resize-handle{block-size:var(--calcite-size-fixed-xxl);inline-size:100%;inset-block-end:var(--calcite-internal-shell-panel-resize-handle-offset)}:host([position=start][layout=horizontal]) .resize-handle-bar{inline-size:100%;block-size:var(--calcite-size-fixed-sm-plus);border-block-start:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-color-border-3))}:host([position=start][layout=horizontal]):host([display-mode^=float]) .resize-handle-bar{border-end-end-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));border-end-start-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}:host([position=end][layout=horizontal]) .resize-handle{block-size:var(--calcite-size-fixed-xxl);inline-size:100%;inset-block-start:var(--calcite-internal-shell-panel-resize-handle-offset)}:host([position=end][layout=horizontal]) .resize-handle-bar{inline-size:100%;block-size:var(--calcite-size-fixed-sm-plus);border-block-end:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-color-border-3))}:host([position=end][layout=horizontal]):host([display-mode^=float]) .resize-handle-bar{border-start-start-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));border-start-end-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)))}::slotted(calcite-panel),::slotted(calcite-flow){block-size:100%;inline-size:100%;flex:1 1 auto;max-block-size:unset;max-inline-size:unset}.action-bar-container{pointer-events:auto;display:flex;flex:1 1 auto;box-sizing:border-box}.content-container{display:flex;flex:1 1 auto;align-items:stretch;align-self:stretch;position:relative;box-sizing:border-box;inline-size:100%;block-size:100%}:host([layout=horizontal]) .action-bar-container,:host([layout=horizontal]) .content-container{flex-direction:column}.content{pointer-events:auto;display:flex;flex-direction:column;flex-wrap:nowrap;align-items:stretch;align-self:stretch;padding:var(--calcite-space-none);position:relative;box-sizing:border-box;flex:1 1 auto;background-color:var(--calcite-shell-panel-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)));transition:max-block-size var(--calcite-animation-timing),max-inline-size var(--calcite-animation-timing)}:host([layout=vertical]:not([display-mode=float-all])) .content{inline-size:var(--calcite-internal-shell-panel-width);max-inline-size:var(--calcite-internal-shell-panel-max-width);min-inline-size:var(--calcite-internal-shell-panel-min-width)}:host([layout=vertical][display-mode=float-all]) .content{inline-size:var(--calcite-internal-shell-panel-width);min-inline-size:var(--calcite-internal-shell-panel-min-width)}:host([layout=horizontal]) .content{block-size:var(--calcite-internal-shell-panel-height);max-block-size:var(--calcite-internal-shell-panel-max-height);min-block-size:var(--calcite-internal-shell-panel-min-height)}:host([resizable][layout=vertical][position=start]) .content{padding-inline-end:var(--calcite-size-fixed-sm-plus)}:host([resizable][layout=vertical][position=end]) .content{padding-inline-start:var(--calcite-size-fixed-sm-plus)}:host([resizable][layout=horizontal][position=start]) .content{padding-block-end:var(--calcite-size-fixed-sm-plus)}:host([resizable][layout=horizontal][position=end]) .content{padding-block-start:var(--calcite-size-fixed-sm-plus)}.content--overlay{position:absolute;box-shadow:var(--calcite-shell-panel-shadow, var(--calcite-shadow-sm))}:host([layout=vertical]) .content--overlay{inset-block-start:var(--calcite-space-none);block-size:100%}:host([layout=horizontal]) .content--overlay{inset-inline-start:var(--calcite-space-none);inline-size:100%}:host([layout=vertical][position=start]) .content--overlay{inset-inline-start:100%;box-shadow:var(--calcite-internal-shell-panel-shadow-inline-start)}:host([layout=vertical][position=end]) .content--overlay{inset-inline-end:100%;box-shadow:var(--calcite-internal-shell-panel-shadow-inline-end)}:host([layout=horizontal][position=start]) .content--overlay{inset-block-start:100%;box-shadow:var(--calcite-internal-shell-panel-shadow-block-start)}:host([layout=horizontal][position=end]) .content--overlay{inset-block-end:100%;box-shadow:var(--calcite-internal-shell-panel-shadow-block-end)}.float--content{margin-block-end:auto;block-size:auto;overflow:hidden;box-shadow:var(--calcite-shell-panel-shadow, var(--calcite-shadow-sm));border-radius:var(--calcite-shell-panel-corner-radius, var(--calcite-theme-corner-radius-sm, var(--calcite-corner-radius-round)));margin-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));margin-block-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm));max-block-size:var(--calcite-internal-shell-panel-max-height, calc(100% - 1rem) )}.float--content ::slotted(calcite-panel),.float--content ::slotted(calcite-flow){max-block-size:unset}:host([layout=horizontal]) .float--content{margin-block:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([position=start]) .float--content .panel,:host([position=start]) .float--content ::slotted(calcite-panel),:host([position=start]) .float--content ::slotted(calcite-flow),:host([position=end]) .float--content .panel,:host([position=end]) .float--content ::slotted(calcite-panel),:host([position=end]) .float--content ::slotted(calcite-flow){border-style:none}slot[name=action-bar]::slotted(calcite-action-bar),.content ::slotted(calcite-flow),.content ::slotted(calcite-panel:not([closed])),.content .panel:not([closed]){border:var(--calcite-border-width-sm) solid var(--calcite-shell-border-color, var(--calcite-color-border-3))}:host([position=start]:not([slot=panel-end])) slot[name=action-bar]::slotted(calcite-action-bar),:host([position=start]:not([slot=panel-end])) .content ::slotted(calcite-flow),:host([position=start]:not([slot=panel-end])) .content ::slotted(calcite-panel),:host([position=start]:not([slot=panel-end])) .content .panel,:host([position=end][slot=panel-start]) slot[name=action-bar]::slotted(calcite-action-bar),:host([position=end][slot=panel-start]) .content ::slotted(calcite-flow),:host([position=end][slot=panel-start]) .content ::slotted(calcite-panel),:host([position=end][slot=panel-start]) .content .panel{border-inline-start:none}:host([resizable][layout=vertical]) .content ::slotted(calcite-flow),:host([resizable][layout=vertical]) .content ::slotted(calcite-panel),:host([resizable][layout=vertical]) .content .panel{border-inline-start:none;border-inline-end:none}:host([resizable][layout=horizontal]) .content ::slotted(calcite-flow),:host([resizable][layout=horizontal]) .content ::slotted(calcite-panel),:host([resizable][layout=horizontal]) .content .panel{border-block-start:none;border-block-end:none}:host([position=end]:not([slot=panel-start])) slot[name=action-bar]::slotted(calcite-action-bar),:host([position=end]:not([slot=panel-start])) .content ::slotted(calcite-flow),:host([position=end]:not([slot=panel-start])) .content ::slotted(calcite-panel),:host([position=end]:not([slot=panel-start])) .content .panel,:host([position=start][slot=panel-end]) slot[name=action-bar]::slotted(calcite-action-bar),:host([position=start][slot=panel-end]) .content ::slotted(calcite-flow),:host([position=start][slot=panel-end]) .content ::slotted(calcite-panel),:host([position=start][slot=panel-end]) .content .panel{border-inline-end:none}:host([layout=horizontal]) slot[name=action-bar]::slotted(calcite-action-bar){border-inline:0}:host([layout=horizontal][position=start]) .content ::slotted(calcite-flow),:host([layout=horizontal][position=start]) .content ::slotted(calcite-panel),:host([layout=horizontal][position=start]) .content .panel{border-inline:0;border-block-start:0}:host([layout=horizontal][position=end]) .content ::slotted(calcite-flow),:host([layout=horizontal][position=end]) .content ::slotted(calcite-panel),:host([layout=horizontal][position=end]) .content .panel{border-inline:0;border-block-end:0}:host([display-mode=dock]) .resize-handle-bar,:host([display-mode=float-all]) .resize-handle-bar,:host([display-mode=overlay]) .resize-handle-bar{border-block-start:var(--calcite-border-width-sm) solid var(--calcite-color-border-3);border-inline-end:var(--calcite-border-width-sm) solid var(--calcite-color-border-3);border-block-end:var(--calcite-border-width-sm) solid var(--calcite-color-border-3)}:host([hidden]){display:none}[hidden]{display:none}`;
class ae extends H {
  constructor() {
    super(), this.direction = K(), this.resizeHandleRef = w(), this.interactiveContainer = q(this), this.actionBars = [], this.contentRef = w(), this.panelRef = w(), this.containerRef = w(), this.focusTrapVisible = !1, this.visibilityResizeObserver = V("resize", () => this.updateFocusTrapVisibility()), this.headingSlotRef = w(), this.focusTrap = J({
      focusTrapOptions: {
        fallbackFocus: () => this.containerRef.value,
        checkCanFocusTrap: async () => {
          await this.updateComplete;
        },
        clickOutsideDeactivates: (e) => {
          const t = e.composedPath(), a = t[0] ?? e.target;
          for (const l of B)
            l.el !== this.el && !l.focusTrapContainers.some((i) => t.includes(i) || a instanceof Node && i.contains(a)) && l.focusTrap.deactivateTrap({ returnFocus: !1 });
          return !0;
        },
        onActivate: () => {
          this.focusTrapContainers ??= this.resolveFocusTrapContainers(), B.add(this);
        },
        onDeactivate: () => {
          B.delete(this);
        },
        escapeDeactivates: (e) => (this.keyDownHandler(e), !1)
      }
    })(this), this.focusSetter = Q()(this).setFocus, this.keyDownHandler = (e) => {
      e.key !== "Escape" || e.defaultPrevented || this.collapsed || this.collapseDisabled || this.disabled || (e.preventDefault(), this.collapseContent());
    }, this.messages = Y(), this.sizeOverride = N({
      targetElement: this.contentRef,
      getBounds: () => ({
        inline: {
          min: this.resizeValues.minInlineSize,
          max: this.getMaxInlineSize()
        },
        block: {
          min: this.resizeValues.minBlockSize,
          max: this.getMaxBlockSize()
        }
      }),
      onResize: () => this.updateResizeValues()
    }), this.observeFocusTrapVisibility = () => {
      this.visibilityMutationObserver?.disconnect(), this.visibilityMutationObserver = V("mutation", (e) => {
        e.some(({ attributeName: t }) => t === "slot" || t === "name") ? this.observeFocusTrapVisibility() : this.updateFocusTrapVisibility();
      });
      for (let e = this.containerRef.value; e; e = (e instanceof HTMLElement ? e.assignedSlot : null) || e.parentElement || A(I(e)))
        this.visibilityMutationObserver?.observe(e, { attributes: !0 });
      this.visibilityResizeObserver?.observe(this.containerRef.value), this.updateFocusTrapVisibility();
    }, this.resizeValues = {
      inlineSize: null,
      blockSize: null,
      minInlineSize: null,
      minBlockSize: null,
      maxInlineSize: null,
      maxBlockSize: null
    }, this.headingSlotElements = [], this.collapseDisabled = !1, this.disabled = !1, this.focusTrapDisabled = !1, this.iconFlipRtl = !1, this.loading = !1, this.menuOpen = !1, this.menuPlacement = Z, this.overlayPositioning = "absolute", this.scale = "m", this.topLayerDisabled = !1, this.collapsed = !1, this.displayMode = "dock", this.layout = "vertical", this.position = "start", this.resizable = !1, this.width = "m", this.calciteInternalShellPanelResizeEnd = x({ cancelable: !1 }), this.calciteInternalShellPanelResizeStart = x({ cancelable: !1 }), this.calciteShellPanelCollapse = x({ cancelable: !1 }), this.calciteShellPanelExpand = x({ cancelable: !1 }), this.calciteShellPanelScroll = x({ cancelable: !1 }), this.listen("keydown", this.keyDownHandler);
  }
  static {
    this.properties = { resizeValues: 16, headingSlotElements: 16, collapseDisabled: 7, description: 1, disabled: 7, focusTrapDisabled: 7, focusTrapOptions: 0, heading: 1, headingLevel: 11, icon: [3, { type: String }], iconFlipRtl: 7, loading: 7, menuFlipPlacements: 0, menuOpen: 7, menuPlacement: 3, overlayPositioning: 3, scale: 3, topLayerDisabled: 7, collapsed: 7, displayMode: 3, layout: 3, messageOverrides: 0, position: 3, resizable: 7, shellSizingDataProvider: 0, height: 3, width: 3 };
  }
  static {
    this.styles = [te, ee];
  }
  get focusTrapDisabledByProps() {
    return this.collapsed || this.collapseDisabled || this.disabled || this.focusTrapDisabled;
  }
  async scrollContentTo(e) {
    await this.panelRef.value?.scrollContentTo(e);
  }
  async setFocus(e) {
    return this.focusSetter(() => this.el, e);
  }
  async updateFocusTrapElements(e) {
    this.focusTrap.setExtraContainers(e), this.focusTrap.updateContainerElements(), this.focusTrapExtraContainers = [
      this.focusTrapOptions?.extraContainers ?? [],
      e ?? []
    ].flat(), this.focusTrapContainers && (this.focusTrapContainers = this.resolveFocusTrapContainers());
  }
  async updateSize(e) {
    this.updateSizeInternal(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.hasUpdated && (this.refreshResize(), this.handleHeadingSlotChange(), this.observeFocusTrapVisibility());
  }
  load() {
    this.listenOn(window, "resize", this.handleWindowResize);
  }
  willUpdate(e) {
    let t = !1;
    e.has("layout") && (this.hasUpdated || this.layout !== "vertical") && (this.setActionBarsLayout(this.actionBars), this.updateSizeInternal({ inline: null, block: null }), t = !0), (e.has("direction") && this.hasUpdated || e.has("position") && (this.hasUpdated || this.position !== "start")) && (t = !0), (e.has("collapsed") && (this.hasUpdated || this.collapsed !== !1) || e.has("resizable") && (this.hasUpdated || this.resizable !== !1) || e.has("disabled")) && (t = !this.disabled && this.resizable && !this.collapsed, t || this.cleanUpInteractions()), t && this.refreshResize(), e.has("collapsed") && this.hasUpdated && (this.collapsed ? this.calciteShellPanelCollapse.emit() : this.calciteShellPanelExpand.emit());
  }
  firstUpdated() {
    this.observeFocusTrapVisibility();
  }
  updated(e) {
    (e.has("collapsed") || e.has("collapseDisabled") || e.has("disabled")) && this.updateFocusTrap();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cleanUpInteractions(), this.visibilityResizeObserver?.disconnect(), this.visibilityMutationObserver?.disconnect(), this.visibilityMutationObserver = void 0, this.focusTrapVisible = !1;
  }
  focusTrapDisabledOverride() {
    return this.focusTrapDisabledByProps || !this.focusTrapVisible;
  }
  resolveFocusTrapContainers() {
    const e = this.focusTrapExtraContainers ?? [this.focusTrapOptions?.extraContainers ?? []].flat();
    return [this.el, ...e].map((t) => typeof t == "string" ? this.el.ownerDocument.querySelector(t) : t);
  }
  updateFocusTrapVisibility() {
    let e = this.containerRef.value.checkVisibility({ visibilityProperty: !0 });
    for (let t = this.containerRef.value; e && t; t = (t instanceof HTMLElement ? t.assignedSlot : null) || t.parentElement || A(I(t)))
      e = !t.hasAttribute("inert");
    e !== this.focusTrapVisible && (this.focusTrapVisible = e, this.updateFocusTrap());
  }
  updateFocusTrap() {
    this.collapsed || this.collapseDisabled || this.disabled || !this.focusTrapVisible ? this.focusTrap.deactivate() : this.focusTrap.activate();
  }
  handleHeadingSlotChange() {
    const e = this.headingSlotRef.value;
    if (!e) {
      this.headingSlotElements = [];
      return;
    }
    this.headingSlotElements = j(e);
  }
  async collapseContent() {
    if (this.collapsed = !0, await this.updateComplete, !this.collapsed)
      return;
    (I(this.el).activeElement === this.el || this.el.ownerDocument.activeElement === this.el.ownerDocument.body) && this.containerRef.value.focus();
  }
  async handleInternalPanelCloseClick(e) {
    e.target === this.panelRef.value && (e.stopPropagation(), !e.defaultPrevented && (e.preventDefault(), await this.collapseContent()));
  }
  handleInternalPanelScroll(e) {
    e.target === this.panelRef.value && (e.stopPropagation(), this.calciteShellPanelScroll.emit());
  }
  handleWindowResize() {
    this.resizable && !this.collapsed && this.refreshResize();
  }
  updateSizeInternal(e) {
    this.contentRef.value && this.sizeOverride.resize(e);
  }
  handleKeyDown(e) {
    const { key: t, defaultPrevented: a, shiftKey: l } = e, { position: i, layout: o, resizable: s, contentRef: c, resizeValues: { maxBlockSize: m, maxInlineSize: b, minBlockSize: g, minInlineSize: v } } = this, y = [...o === "horizontal" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"], "Home", "End"];
    if (this.disabled || !s || !c.value || a || !y.includes(t))
      return;
    const u = c.value.getBoundingClientRect(), $ = this.direction === "rtl" ? -1 : 1, d = l ? _ : W;
    switch (t) {
      case "ArrowUp":
        this.updateSizeInternal({
          block: u.height + (o === "horizontal" && i === "end" ? d : -d)
        }), e.preventDefault();
        break;
      case "ArrowDown":
        this.updateSizeInternal({
          block: u.height + (o === "horizontal" && i === "end" ? -d : d)
        }), e.preventDefault();
        break;
      case "ArrowLeft":
        this.updateSizeInternal({
          inline: u.width + (o === "vertical" && i === "end" ? d : -d) * $
        }), e.preventDefault();
        break;
      case "ArrowRight":
        this.updateSizeInternal({
          inline: u.width + (o === "vertical" && i === "end" ? -d : d) * $
        }), e.preventDefault();
        break;
      case "Home":
        this.updateSizeInternal(o === "horizontal" ? { block: g } : { inline: v }), e.preventDefault();
        break;
      case "End":
        this.updateSizeInternal(o === "horizontal" ? { block: m } : { inline: b }), e.preventDefault();
        break;
    }
  }
  cleanUpInteractions() {
    this.interaction?.unset();
  }
  updateResizeValues() {
    const { contentRef: e, layout: t } = this;
    if (!e.value)
      return;
    const a = window.getComputedStyle(e.value), l = n(a.maxInlineSize) || window.innerWidth, i = n(a.maxBlockSize) || window.innerHeight, o = t === "vertical" ? this.getAvailableInlineSize() : null, s = t === "horizontal" ? this.getAvailableBlockSize() : null;
    this.resizeValues = {
      inlineSize: n(a.inlineSize),
      blockSize: n(a.blockSize),
      minInlineSize: n(a.minInlineSize),
      minBlockSize: n(a.minBlockSize),
      maxInlineSize: o === null ? l : Math.min(l, o),
      maxBlockSize: s === null ? i : Math.min(i, s)
    };
  }
  getAvailableBlockSize() {
    return this.getAvailableSize("block");
  }
  getAvailableInlineSize() {
    return this.getAvailableSize("inline");
  }
  getAvailableSize(e) {
    const t = e === "inline" ? "width" : "height", a = this.shellSizingDataProvider?.(e), l = this.actionBarContainerEl?.getBoundingClientRect()[t] ?? 0, i = Math.max(l, this.actionBars.reduce((m, b) => m + b.getBoundingClientRect()[t], 0));
    if (!a)
      return null;
    const { availableSize: o } = a, s = this.getContainerSpacingSize(e), c = this.getContentSpacingSize(e);
    return Math.max(Math.floor(o) - Math.ceil(i) - Math.ceil(s) - Math.ceil(c), 0);
  }
  getContentSpacingSize(e) {
    const t = this.contentRef.value;
    if (!t)
      return 0;
    const a = window.getComputedStyle(t);
    return e === "inline" ? n(a.marginInlineStart) + n(a.marginInlineEnd) + n(a.borderInlineStartWidth) + n(a.borderInlineEndWidth) : n(a.marginBlockStart) + n(a.marginBlockEnd) + n(a.borderBlockStartWidth) + n(a.borderBlockEndWidth);
  }
  getContainerSpacingSize(e) {
    const t = this.containerRef.value;
    if (!t)
      return 0;
    const a = window.getComputedStyle(t);
    return e === "inline" ? n(a.marginInlineStart) + n(a.marginInlineEnd) + n(a.borderInlineStartWidth) + n(a.borderInlineEndWidth) : n(a.marginBlockStart) + n(a.marginBlockEnd) + n(a.borderBlockStartWidth) + n(a.borderBlockEndWidth);
  }
  getMaxBlockSize() {
    const { layout: e, contentRef: t } = this;
    if (e !== "horizontal")
      return this.resizeValues.maxBlockSize;
    if (!t.value)
      return this.resizeValues.maxBlockSize;
    const a = window.getComputedStyle(t.value), l = n(a.maxBlockSize) || window.innerHeight, i = this.getAvailableBlockSize();
    return i === null ? l : Math.min(l, i);
  }
  getMaxInlineSize() {
    const { layout: e, contentRef: t } = this;
    if (e !== "vertical")
      return this.resizeValues.maxInlineSize;
    if (!t.value)
      return this.resizeValues.maxInlineSize;
    const a = window.getComputedStyle(t.value), l = n(a.maxInlineSize) || window.innerWidth, i = this.getAvailableInlineSize();
    return i === null ? l : Math.min(l, i);
  }
  async refreshResize() {
    await this.componentOnReady(), await this.updateComplete, this.updateResizeValues(), this.setUpResizeInteractions();
  }
  setUpResizeInteractions() {
    this.cleanUpInteractions();
    const { el: e, contentRef: t, resizable: a, position: l, collapsed: i, resizeHandleRef: o, layout: s } = this, c = o.value;
    if (!t.value || i || this.disabled || !a || !c)
      return;
    const m = this.direction === "rtl", b = this.resizeValues.minInlineSize === null || this.resizeValues.minBlockSize === null ? void 0 : {
      width: this.resizeValues.minInlineSize,
      height: this.resizeValues.minBlockSize
    };
    this.interaction = P(t.value, {
      context: e.ownerDocument
    }).resizable({
      edges: {
        top: l === "end" && s === "horizontal" ? c : !1,
        right: l === (m ? "end" : "start") && s === "vertical" ? c : !1,
        bottom: l === "start" && s === "horizontal" ? c : !1,
        left: l === (m ? "start" : "end") && s === "vertical" ? c : !1
      },
      modifiers: [P.modifiers.restrictSize({ min: b })],
      listeners: {
        resizestart: () => {
          this.calciteInternalShellPanelResizeStart.emit();
        },
        resizeend: () => {
          this.calciteInternalShellPanelResizeEnd.emit();
        },
        move: ({ rect: g }) => {
          const v = s === "horizontal";
          this.updateSize(v ? { block: g.height } : { inline: g.width });
        }
      }
    });
  }
  setActionBarsLayout(e) {
    e.forEach((t) => t.layout = this.layout);
  }
  handleActionBarSlotChange(e) {
    const t = G(e).filter(X);
    this.actionBars = t, this.setActionBarsLayout(t);
  }
  getResizeIcon() {
    const { layout: e } = this;
    return e === "horizontal" ? O.dragVertical : O.dragHorizontal;
  }
  render() {
    const { collapsed: e, position: t, resizable: a, layout: l, displayMode: i, resizeValues: o } = this, s = !this.focusTrapDisabledByProps, c = this.headingSlotElements, m = c.length > 0, b = c.some((E) => !!E.textContent?.trim()), v = (this.heading ?? "").trim(), T = b || v.length > 0, y = this.direction, u = l === "horizontal", $ = !e && a ? C("resize-handle", S`<div .ariaLabel=${this.messages.resize} .ariaOrientation=${u ? "vertical" : "horizontal"} .ariaValueMax=${R(u ? "block" : "inline", o.maxBlockSize, o.maxInlineSize)} .ariaValueMin=${R(u ? "block" : "inline", o.minBlockSize, o.minInlineSize)} .ariaValueNow=${R(u ? "block" : "inline", o.blockSize, o.inlineSize)} class=${f(p.resizeHandle)} @keydown=${this.handleKeyDown} role=separator tabindex=0 ${k(this.resizeHandleRef)}><div class=${f(p.resizeHandleBar)}><calcite-icon .icon=${this.getResizeIcon()} scale=s></calcite-icon></div></div>`) : null, d = () => l === "horizontal" ? t === "start" ? z.calciteAnimateInDown : z.calciteAnimateInUp : y === "ltr" && t === "end" || y === "rtl" && t === "start" ? z.calciteAnimateInLeft : z.calciteAnimateInRight, L = S`<div class=${f(p.contentContainer)}>${C("content", S`<div class=${f({
      [z.rtl]: y === "rtl",
      [p.content]: !0,
      [p.contentOverlay]: i === "overlay",
      [p.floatContent]: i === "float-content",
      [z.calciteAnimate]: i === "overlay",
      [d()]: i === "overlay",
      [M("width", this.width)]: !0,
      [M("height", this.height)]: !!this.height
    })} .hidden=${e} ${k(this.contentRef)}><slot name=${r.customContent}><calcite-panel class=${f(p.panel)} .closable=${!this.collapseDisabled} .closed=${e} .description=${this.description} .disabled=${this.disabled} focus-trap-disabled .heading=${this.heading} .headingLevel=${this.headingLevel} .icon=${this.icon} .iconFlipRtl=${this.iconFlipRtl} .loading=${this.loading} .menuFlipPlacements=${this.menuFlipPlacements} .menuOpen=${this.menuOpen} .menuPlacement=${this.menuPlacement} .messageOverrides=${this.messageOverrides} @calcitePanelClose=${this.handleInternalPanelCloseClick} @calcitePanelScroll=${this.handleInternalPanelScroll} .overlayPositioning=${this.overlayPositioning} .scale=${this.scale} .topLayerDisabled=${this.topLayerDisabled} ${k(this.panelRef)}><slot name=${r.alerts} slot=${h.alerts}></slot><slot name=${r.headerActionsStart} slot=${h.headerActionsStart}></slot><slot name=${r.headerActionsEnd} slot=${h.headerActionsEnd}></slot><slot name=${r.headerTop} slot=${h.headerTop}></slot><slot name=${r.description} slot=${h.description}></slot><slot name=${r.heading} @slotchange=${this.handleHeadingSlotChange} slot=${h.heading} ${k(this.headingSlotRef)}></slot><slot name=${r.headerContent} slot=${h.headerContent}></slot><slot name=${r.headerMenuActions} slot=${h.headerMenuActions}></slot><slot name=${r.fab} slot=${h.fab}></slot><slot name=${r.contentTop} slot=${h.contentTop}></slot><slot name=${r.contentBottom} slot=${h.contentBottom}></slot><slot name=${r.footerStart} slot=${h.footerStart}></slot><slot name=${r.footer} slot=${h.footer}></slot><slot name=${r.footerEnd} slot=${h.footerEnd}></slot><slot></slot></calcite-panel></slot>${$}</div>`)}</div>`, D = [C("action-bar-container", S`<div class=${f(p.actionBarContainer)}><slot name=${r.actionBar} @slotchange=${this.handleActionBarSlotChange}></slot></div>`), L];
    return t === "end" && D.reverse(), this.interactiveContainer({ disabled: this.disabled, children: S`<div .ariaLabel=${s && v ? v : void 0} .ariaLabelledByElements=${s && !v && m ? c : void 0} class=${f({ [p.container]: !0, [p.floatAll]: i === "float-all" })} .role=${s && T ? "dialog" : void 0} tabindex=-1 ${k(this.containerRef)}>${D}</div>` });
  }
}
const B = /* @__PURE__ */ new Set();
U("calcite-shell-panel", ae);
export {
  ae as ShellPanel
};
