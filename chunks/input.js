/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as D, L as R, c as p, H as k, o as T, s as l, b as c, A as a, C as H, d as O } from "./index.js";
import { l as I } from "./live.js";
import { i as M } from "./keyed.js";
import { e as g, n as x } from "./ref.js";
import { b as P, u as F } from "./index2.js";
import { A as $, j as A } from "./dom.js";
import { n as L } from "./key.js";
import { g as z } from "./label.js";
import { i as f, B as W, n as u, p as U, s as j, e as q, f as _ } from "./locale.js";
import { u as K } from "./useLabel.js";
import { g as G } from "./component.js";
import { I as Y } from "./InternalLabel.js";
import { u as Z, U as J, i as Q, C as X, I as ee, a as te } from "./useAffixWidth.js";
import { V as ie } from "./Validation.js";
import { u as ne } from "./useT9n.js";
import { u as ae } from "./useFocusable.js";
import { u as re } from "./useInteractive.js";
import { C as le } from "./ClearButton.js";
import { u as oe } from "./useForm.js";
const r = {
  loader: "loader",
  clearButton: "clear-button",
  inlineEditing: "inline-editing",
  inlineChild: "inline-child",
  inlineEditableChild: "inline-editable-child",
  // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
  inlineEdit: "inline-edit",
  inputIcon: "icon",
  prefix: "prefix",
  suffix: "suffix",
  numberButtonWrapper: "number-button-wrapper",
  buttonItemHorizontal: "number-button-item--horizontal",
  wrapper: "element-wrapper",
  inputWrapper: "wrapper",
  actionWrapper: "action-wrapper",
  numberButtonItem: "number-button-item",
  hasSuffix: "has-suffix",
  hasPrefix: "has-prefix"
}, E = {
  validationMessage: "inputValidationMessage"
}, V = {
  tel: "phone",
  password: "lock",
  email: "email-address",
  date: "calendar",
  time: "clock",
  search: "search"
}, se = {
  action: "action"
}, C = {
  up: "up",
  down: "down"
}, S = {
  chevronUp: "chevron-up",
  chevronDown: "chevron-down"
}, ce = 150, ue = D`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:block;--calcite-internal-input-focus-outline-color: var( --calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)) );--calcite-internal-input-number-button-item-height: auto;--calcite-internal-input-affix-prefix-width: unset;--calcite-internal-input-affix-suffix-width: unset}:host([scale=s]){--calcite-internal-input-icon-padding-inline: var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) input,:host([scale=s]) .prefix,:host([scale=s]) .suffix{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm);block-size:var(--calcite-space-2xl)}:host([scale=s]) input{padding-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .prefix{padding-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm)) 0}:host([scale=s]) .suffix{padding-inline:0 var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) input[type=file]{min-block-size:var(--calcite-size-sm)}:host([scale=s]) .number-button-wrapper,:host([scale=s]) .action-wrapper{block-size:var(--calcite-space-2xl)}:host([scale=s]) .clear-button{block-size:var(--calcite-theme-space-2xl, var(--calcite-spacing-xxl))}:host([scale=s]):host([number-button-type=horizontal]){--calcite-internal-input-number-button-item-horizontal-padding: var( --calcite-theme-space-2xs, var(--calcite-spacing-xxs) )}:host([scale=s]):host(:is([number-button-type=vertical],:not([number-button-type]))){--calcite-internal-input-number-button-item-height: 8px;--calcite-internal-input-number-button-item-horizontal-padding: var( --calcite-theme-space-2xs, var(--calcite-spacing-xxs) );--calcite-internal-input-number-button-item-vertical-padding: 3px}:host(:is([scale=m],:not([scale]))){--calcite-internal-input-icon-padding-inline: var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))) input,:host(:is([scale=m],:not([scale]))) .prefix,:host(:is([scale=m],:not([scale]))) .suffix{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-base);block-size:var(--calcite-space-3xl)}:host(:is([scale=m],:not([scale]))) input{padding-inline:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))) .prefix{padding-inline:var(--calcite-theme-space-md, var(--calcite-spacing-md)) 0}:host(:is([scale=m],:not([scale]))) .suffix{padding-inline:0 var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host(:is([scale=m],:not([scale]))) input[type=file]{min-block-size:var(--calcite-size-md)}:host(:is([scale=m],:not([scale]))) .number-button-wrapper,:host(:is([scale=m],:not([scale]))) .action-wrapper{block-size:var(--calcite-space-3xl)}:host(:is([scale=m],:not([scale]))):host([number-button-type=horizontal]){--calcite-internal-input-number-button-item-horizontal-padding: var(--calcite-space-sm)}:host(:is([scale=m],:not([scale]))):host(:is([number-button-type=vertical],:not([number-button-type]))){--calcite-internal-input-number-button-item-height: 11px;--calcite-internal-input-number-button-item-horizontal-padding: var(--calcite-space-sm);--calcite-internal-input-number-button-item-vertical-padding: var(--calcite-space-2xs)}:host([scale=l]){--calcite-internal-input-icon-padding-inline: var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) input,:host([scale=l]) .prefix,:host([scale=l]) .suffix{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md);block-size:var(--calcite-space-4xl)}:host([scale=l]) input{padding-inline:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .prefix{padding-inline:var(--calcite-theme-space-lg, var(--calcite-spacing-lg)) 0}:host([scale=l]) .suffix{padding-inline:0 var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) input[type=file]{min-block-size:var(--calcite-size-lg)}:host([scale=l]) .number-button-wrapper,:host([scale=l]) .action-wrapper{block-size:var(--calcite-space-4xl)}:host([scale=l]):host([number-button-type=horizontal]){--calcite-internal-input-number-button-item-horizontal-padding: var( --calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus) )}:host([scale=l]):host(:is([number-button-type=vertical],:not([number-button-type]))){--calcite-internal-input-number-button-item-height: 16px;--calcite-internal-input-number-button-item-horizontal-padding: var( --calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus) );--calcite-internal-input-number-button-item-vertical-padding: 5px}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}input{font-family:inherit;position:relative;margin:var(--calcite-space-none);box-sizing:border-box;display:flex;max-block-size:100%;inline-size:100%;max-inline-size:100%;flex:1 1 0%;font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));border-width:var(--calcite-border-width-sm);border-style:solid;text-overflow:ellipsis;outline:none;border-color:var(--calcite-input-border-color, var(--calcite-color-border-input));background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-text-color, var(--calcite-color-text-1));transition:var(--calcite-animation-timing),block-size 0,outline-offset 0s;-webkit-appearance:none}input:placeholder-shown{text-overflow:ellipsis}.element-wrapper,input{border-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}.has-prefix input,.element-wrapper:has(.icon) input{border-start-start-radius:0;border-end-start-radius:0}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=down]) input,.element-wrapper:has(.icon) input{border-inline-start-width:0}.has-prefix input:not(.inline-child:not(.inline-editing)){border-inline-start-width:0}.element-wrapper:has(.clear-button) input,.element-wrapper:has(.number-button-item--horizontal[data-adjustment=up]) input,.element-wrapper:has(.number-button-item) input{border-inline-end-width:0}.has-suffix input:not(.inline-child:not(.inline-editing)){border-inline-end-width:0}.has-suffix input,.element-wrapper:has(.clear-button) input,:host(:is([number-button-type=vertical],:not([number-button-type]))[type=number]) input,:host([number-button-type=horizontal]) .has-suffix .suffix,:host(:is([number-button-type=vertical],:not([number-button-type]))[type=number]) .has-suffix .suffix,:host(:is([number-button-type=vertical],:not([number-button-type]))[type=number]) .clear-button,:host([number-button-type=horizontal][type=number]) .clear-button{border-start-end-radius:0;border-end-end-radius:0}:host([number-button-type=horizontal]) input{border-start-start-radius:0;border-start-end-radius:0;border-end-start-radius:0;border-end-end-radius:0}.has-prefix :is(.prefix:first-child,.loader+.prefix),:host([number-button-type=horizontal]) .number-button-item[data-adjustment=down],.element-wrapper:has(.icon) :is(.icon:first-child,.loader+.icon){border-start-start-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));border-end-start-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}.has-suffix .suffix,:host(:is([number-button-type=vertical],:not([number-button-type]))[type=number][read-only]) .has-suffix .suffix,:host([clearable]) .clear-button,:host([number-button-type=horizontal]) .number-button-item[data-adjustment=up]{border-end-end-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));border-start-end-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}:host([clearable]) .has-suffix .clear-button{border-end-end-radius:0;border-start-end-radius:0}input[type=search]::-webkit-search-decoration{-webkit-appearance:none}input:focus{border-color:var(--calcite-color-brand);color:var(--calcite-input-text-color, var(--calcite-color-text-1))}input[readonly]{font-weight:var(--calcite-font-weight-medium);background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}input[readonly]:focus{color:var(--calcite-input-text-color, var(--calcite-color-text-1))}:host([read-only]) .prefix,:host([read-only]) .icon,:host([read-only]) .clear-button,:host([read-only]) .suffix{background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}.element-wrapper{position:relative;display:inline-flex;flex:1 1 0%;align-items:center;order:3;isolation:isolate}.element-wrapper:has(input:focus){outline:var(--calcite-border-width-md) solid var(--calcite-internal-input-focus-outline-color);outline-offset:calc(var(--calcite-border-width-sm) * -2)}.element-wrapper:has(input:focus) input{z-index:calc(var(--calcite-z-index) * -1)}:host([status=invalid]) .prefix,:host([status=invalid]) .icon,:host([status=invalid]) input,:host([status=invalid]) .clear-button,:host([status=invalid]) .suffix,:host([status=invalid]) .number-button-item{border-color:var(--calcite-color-status-danger)}:host([status=invalid]){--calcite-internal-input-focus-outline-color: var(--calcite-color-status-danger)}.icon{box-sizing:border-box;display:flex;align-self:stretch;border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-border-color, var(--calcite-color-border-input));border-inline-end-width:var(--calcite-border-width-none);background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-icon-color, var(--calcite-color-text-3));align-items:center;padding-inline-start:var(--calcite-internal-input-icon-padding-inline)}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=down]) .icon,.has-prefix .icon{border-inline-start-width:0}input:is([type=text],[type=password])::-ms-clear,input:is([type=text],[type=password])::-ms-reveal{display:none;inline-size:0;block-size:0}input[type=search]::-webkit-search-decoration,input[type=search]::-webkit-search-cancel-button,input[type=search]::-webkit-search-results-button,input[type=search]::-webkit-search-results-decoration,input[type=date]::-webkit-clear-button,input[type=time]::-webkit-clear-button{display:none}.clear-button{box-sizing:border-box;display:flex;align-self:stretch;order:4;border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-border-color, var(--calcite-color-border-input));border-inline-start-width:var(--calcite-border-width-none);background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.has-suffix .clear-button,.element-wrapper:has(.number-button-item.number-button-item--horizontal[data-adjustment=up]) .clear-button,.element-wrapper:has(.number-button-item) .clear-button{border-inline-end-width:0}.loader{inset-block-start:1px;inset-inline:1px;pointer-events:none;position:absolute;display:block;--calcite-progress-background-color: var(--calcite-input-loading-background-color);--calcite-progress-fill-color: var(--calcite-input-loading-fill-color)}.inline-edit{order:7}.action-wrapper{order:8;display:flex}.prefix,.suffix{box-sizing:border-box;display:flex;block-size:auto;min-block-size:100%;-webkit-user-select:none;user-select:none;align-content:center;align-items:center;overflow-wrap:break-word;border-width:var(--calcite-border-width-sm);border-style:solid;line-height:var(--calcite-font-line-height-relative-base);font-weight:var(--calcite-font-weight-regular);border-color:var(--calcite-input-border-color, var(--calcite-color-border-input))}.prefix{order:0;border-inline-end-width:var(--calcite-border-width-none);inline-size:var(--calcite-internal-input-affix-prefix-width, var(--calcite-input-prefix-size, auto));background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-prefix-text-color, var(--calcite-color-text-2))}.suffix{order:5;border-inline-start-width:var(--calcite-border-width-none);inline-size:var(--calcite-internal-input-affix-suffix-width, var(--calcite-input-suffix-size, auto));background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-suffix-text-color, var(--calcite-color-text-2))}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=down]) .prefix{border-inline-start-width:var(--calcite-border-width-none)}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=up]) .suffix,.element-wrapper:has(.number-button-item) .suffix{border-inline-end-width:var(--calcite-border-width-none)}:host(:is([alignment=start],:not([alignment]))) input{text-align:start}:host([alignment=end]) input{text-align:end}input[type=number]{-moz-appearance:textfield}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;-moz-appearance:textfield;margin:var(--calcite-space-none)}.number-button-wrapper{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;pointer-events:none;box-sizing:border-box;display:flex;flex-direction:column;order:6}:host(:is([number-button-type=vertical],:not([number-button-type]))) .wrapper{flex-direction:row;display:flex}:host(:is([number-button-type=vertical],:not([number-button-type]))) input{order:2}:host([number-button-type=horizontal]) .calcite--rtl .number-button-item[data-adjustment=down] calcite-action{transform:rotate(-90deg)}:host([number-button-type=horizontal]) .calcite--rtl .number-button-item[data-adjustment=up] calcite-action{transform:rotate(-90deg)}.number-button-item.number-button-item--horizontal{border-color:var(--calcite-input-border-color, var(--calcite-color-border-input));max-block-size:100%;min-block-size:100%;align-self:stretch;border-width:var(--calcite-border-width-sm);border-style:solid}.number-button-item.number-button-item--horizontal[data-adjustment=down] calcite-action,.number-button-item.number-button-item--horizontal[data-adjustment=up] calcite-action{transform:rotate(90deg)}.number-button-item.number-button-item--horizontal[data-adjustment=down]{border-inline-end-width:var(--calcite-border-width-none);order:0;padding-inline-start:var(--calcite-internal-input-number-button-item-horizontal-padding)}.number-button-item.number-button-item--horizontal[data-adjustment=up]{border-inline-start-width:var(--calcite-border-width-none);order:5;padding-inline-end:var(--calcite-internal-input-number-button-item-horizontal-padding)}:host(:is([number-button-type=vertical],:not([number-button-type]))) .number-button-item{padding-inline-end:var(--calcite-internal-input-number-button-item-horizontal-padding)}:host(:is([number-button-type=vertical],:not([number-button-type]))) .number-button-item[data-adjustment=up]{border-start-end-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));border-block-end-width:var(--calcite-border-width-none);padding-block-start:var(--calcite-internal-input-number-button-item-vertical-padding)}:host(:is([number-button-type=vertical],:not([number-button-type]))) .number-button-item[data-adjustment=down]{border-block-start-width:var(--calcite-border-width-none);border-end-end-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));padding-block-end:var(--calcite-internal-input-number-button-item-vertical-padding)}.number-button-item{max-block-size:50%;min-block-size:50%;pointer-events:initial;box-sizing:border-box;display:flex;cursor:pointer;align-items:center;align-self:center;border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-border-color, var(--calcite-color-border-input));background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-inline-start-width:var(--calcite-border-width-none)}.number-button-item:hover calcite-action{--calcite-action-background-color: var( --calcite-input-actions-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color-hover, var(--calcite-color-text-1))}.number-button-item:active calcite-action{--calcite-action-background-color: var( --calcite-input-actions-background-color-press, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color-press, var(--calcite-color-text-1))}.number-button-item calcite-action{--calcite-internal-action-height: var(--calcite-internal-input-number-button-item-height);--calcite-internal-action-padding-inline: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-internal-action-padding-block: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-action-background-color: var(--calcite-input-actions-background-color);--calcite-action-text-color: var(--calcite-input-actions-icon-color)}.number-button-item calcite-action:hover{--calcite-action-background-color-hover: var(--calcite-input-actions-background-color-hover);--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-hover)}.number-button-item calcite-action:active{--calcite-action-background-color-press: var(--calcite-input-actions-background-color-press);--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-press)}.wrapper{position:relative;display:flex;flex-direction:row;align-items:center;border-radius:var(--calcite-input-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));box-shadow:var(--calcite-input-shadow, var(--calcite-shadow-none))}input[type=date]::-webkit-input-placeholder{visibility:hidden!important}:host([type=color]) input{padding:var(--calcite-space-2xs)}:host([type=file]) input{background-color:var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1));cursor:pointer;border-width:var(--calcite-border-width-sm);border-style:dashed;text-align:center;border-color:var(--calcite-input-border-color, var(--calcite-color-border-input));block-size:initial}:host([type=file][scale=s]) input{padding-block:var(--calcite-space-px);padding-inline:var(--calcite-space-sm)}:host([type=file]:is([scale=m],:not([scale]))) input{padding-block:var(--calcite-space-2xs);padding-inline:var(--calcite-space-md)}:host([type=file][scale=l]) input{padding-block:var(--calcite-space-sm);padding-inline:var(--calcite-space-lg)}:host(.no-bottom-border) input{border-block-end-width:var(--calcite-border-width-none)}:host(.border-top-color-one) input{border-block-start-color:var(--calcite-color-border-1)}input.inline-child{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out}input.inline-child.inline-editable-child{background-color:transparent}input.inline-child .inline-editing{background-color:inherit}input.inline-child:not(.inline-editing){border-color:var(--calcite-color-transparent);display:flex;cursor:pointer;text-overflow:ellipsis;padding-inline-start:var(--calcite-space-none)}.element-wrapper:has(input.inline-child:not(.inline-editing)) .loader,.element-wrapper:has(input.inline-child:not(.inline-editing)) .number-button-item,.element-wrapper:has(input.inline-child:not(.inline-editing)) .prefix,.element-wrapper:has(input.inline-child:not(.inline-editing)) .icon,.element-wrapper:has(input.inline-child:not(.inline-editing)) .clear-button,.element-wrapper:has(input.inline-child:not(.inline-editing)) .suffix{display:none}:host([inline-edit]:not([inline-editing])) .wrapper:hover input,:host([inline-edit]:not([inline-editing])) .wrapper:hover .inline-edit,:host([inline-edit]:not([inline-editing])) .wrapper:hover .action-wrapper,:host:has(input.inline-child:not(.inline-editable-child):not(.inline-editing)) .wrapper:hover input,:host:has(input.inline-child:not(.inline-editable-child):not(.inline-editing)) .wrapper:hover .inline-edit,:host:has(input.inline-child:not(.inline-editable-child):not(.inline-editing)) .wrapper:hover .action-wrapper{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;background-color:var(--calcite-input-inline-edit-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)))}:host([inline-edit]) .inline-edit,:host([inline-edit]) .action-wrapper{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;background-color:var(--calcite-input-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}:host([type=datetime-local]) .element-wrapper{inline-size:100%}:host([type=datetime-local]) .element-wrapper input{display:inline-block;min-inline-size:0}.internal-label-alignment--center{align-items:center}.internal-label-alignment--end{align-items:end}.internal-label--container{display:flex;justify-content:space-between;color:var(--calcite-color-text-1)}.internal-label-required--indicator{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-color-status-danger);padding-inline:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.internal-label-required--indicator:hover{cursor:help}.internal-label--text{line-height:1}:host([scale=s]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label--text{font-size:var(--calcite-font-size-relative-sm)}:host(:is([scale=m],:not([scale]))) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host(:is([scale=m],:not([scale]))) .internal-label--text{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label--text{font-size:var(--calcite-font-size-relative-md)}.validation-container{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch}:host(:is([scale=m],:not([scale]))) .validation-container,:host([scale=l]) .validation-container{padding-block-start:.5rem}:host([scale=s]) .validation-container{padding-block-start:.25rem}:host([hidden]){display:none}[hidden]{display:none}::placeholder{font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));color:var(--calcite-input-placeholder-text-color, var(--calcite-color-text-3))}.clear-button--container{display:flex;cursor:pointer;align-items:center}.clear-button--container:hover calcite-action{--calcite-action-background-color: var( --calcite-input-actions-background-color-hover, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color-hover, var(--calcite-color-text-1))}.clear-button--container:active calcite-action{--calcite-action-background-color: var(--calcite-input-actions-background-color-press, var(--calcite-color-border-2));--calcite-action-text-color: var(--calcite-input-actions-icon-color-press, var(--calcite-color-text-1))}.clear-button--container calcite-action{--calcite-internal-action-height: 100%;--calcite-internal-action-padding-inline: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-internal-action-padding-block: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-action-background-color: var( --calcite-input-actions-background-color, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color)}.clear-button--container calcite-action:hover{--calcite-action-background-color-hover: var( --calcite-input-actions-background-color-hover, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)) );--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-hover)}.clear-button--container calcite-action:active{--calcite-action-background-color-press: var(--calcite-input-actions-background-color-press, var(--calcite-input-actions-background-color));--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-press)}:host([scale=s]) .clear-button--container{padding:var(--calcite-space-2xs)}:host(:is([scale=m],:not([scale]))) .clear-button--container{padding:var(--calcite-space-2xs);padding-inline-end:var(--calcite-space-sm)}:host([scale=l]) .clear-button--container{padding-inline-end:var(--calcite-space-sm-plus)}.inline-edit--container{display:flex;cursor:pointer;align-items:center}.inline-edit--container .enable-editing,.inline-edit--container .confirm-changes,.inline-edit--container .cancel-editing{margin-inline-start:var(--calcite-space-2xs)}.inline-edit--container .enable-editing{--calcite-action-text-color: var(--calcite-input-inline-edit-control-text-color, var(--calcite-color-text-1))}.inline-edit--container calcite-action{--calcite-action-background-color: var(--calcite-input-inline-edit-control-background-color);--calcite-action-corner-radius: var(--calcite-input-inline-edit-control-corner-radius);--calcite-action-loader-color: var(--calcite-input-inline-edit-control-loader-color);--calcite-action-text-color: var(--calcite-input-inline-edit-control-text-color)}.inline-edit--container calcite-action:hover{--calcite-action-background-color-hover: var(--calcite-input-inline-edit-control-background-color-hover, var(--calcite-input-inline-edit-control-background-color));--calcite-action-text-color-press: var(--calcite-input-inline-edit-control-text-color-press, var(--calcite-input-inline-edit-control-text-color))}.inline-edit--container calcite-action:active{--calcite-action-background-color-press: var(--calcite-input-inline-edit-control-background-color-press, var(--calcite-input-inline-edit-control-background-color));--calcite-action-text-color-press: var(--calcite-input-inline-edit-control-text-color-press, var(--calcite-input-inline-edit-control-text-color))}`;
class de extends R {
  constructor() {
    super(), this.actionWrapperRef = g(), this.attributeWatch = P(["autofocus", "enterkeyhint", "inputmode", "spellcheck"], this.handleGlobalAttributesChanged), this.childRef = g(), this.childNumberRef = g(), this.prefixRef = g(), this.suffixRef = g(), this._affixWidth = Z({
      getTrailingWidth: (e) => e === "suffix" ? Math.ceil(this.numberButtonWrapperRef.value?.getBoundingClientRect().width ?? 0) : 0,
      trailingWidthReady: async () => {
        const e = this.numberButtonWrapperRef.value?.querySelectorAll("calcite-action") ?? [];
        await Promise.all(Array.from(e, (t) => t.componentOnReady()));
      },
      trailingWidthProperties: ["numberButtonType", "readOnly", "type"]
    })(this), this.numberButtonWrapperRef = g(), this.enableInlineEditingButtonRef = g(), this.direction = F(), this.formSupport = oe({
      inputType: "text",
      getValue: () => this.type === "file" ? this.childRef.value?.files ?? null : this.value
    })(this), this.inputWrapperRef = g(), this.previousValueOrigin = "initial", this.userChangedValue = !1, this._value = "", this.messages = ne({ blocking: !0 }), this.focusSetter = ae()(this).setFocus, this.interactiveContainer = re(this), this.inlineEditManager = new J({
      getInlineEditing: () => this.inlineEditing,
      setInlineEditing: (e) => {
        this.inlineEditing = e;
      },
      getValue: () => this.value,
      restoreValue: (e) => {
        this.restoreInlineEditingValue(e);
      },
      commitValue: () => this.commitInlineEditingValue(),
      setFocus: async (e) => {
        await this.setFocus();
        const t = this.type === "number" ? this.childNumberRef.value : this.childRef.value;
        this.inlineEditManager.setCaretPosition(t, e);
      },
      emitCancel: () => {
        this.calciteInputInlineEditingCancel.emit();
      },
      emitConfirm: () => {
        this.calciteInputInlineEditingConfirm.emit();
      },
      emitEnableEditingChange: () => {
        this.calciteInputInlineEditingChange.emit();
      }
    }), this.inlineEditingLoading = !1, this.slottedActionElDisabledInternally = !1, this.alignment = "start", this.clearable = !1, this.disabled = !1, this.inlineEditing = !1, this.inlineEdit = !1, this.groupSeparator = !1, this.iconFlipRtl = !1, this.loading = !1, this.localeFormat = !1, this.multiple = !1, this.numberButtonType = "vertical", this.readOnly = !1, this.required = !1, this.scale = "m", this.status = "idle", this.type = "text", this.calciteInputChange = p({ cancelable: !1 }), this.calciteInputInlineEditingCancel = p({ cancelable: !1 }), this.calciteInputInlineEditingChange = p({ cancelable: !1 }), this.calciteInputInlineEditingConfirm = p({ cancelable: !1 }), this.calciteInputInput = p(), this.calciteInternalInputBlur = p({ cancelable: !1 }), this.calciteInternalAffixChange = p({ cancelable: !1 }), this.calciteInternalInputFocus = p({ cancelable: !1 }), this.calciteInternalInputClear = p({ cancelable: !1 }), K(this), this.listen("click", this.clickHandler), this.listen("keydown", this.keyDownHandler), this.listen("luminaFormResetCallback", () => {
      this.defaultValue === "" && this.setValue({ origin: "direct", value: "" });
    });
  }
  static {
    this.properties = { affixWidth: 160, draftValue: 16, displayedValue: 16, inlineEditingLoading: 16, slottedActionElDisabledInternally: 16, accept: 1, alignment: 131, aria: 0, autocomplete: 1, inputRole: 1, clearable: 135, disabled: 135, inlineEditing: 135, inlineEdit: [131, { converter: Q }], inlineEditingBeforeConfirm: 0, files: 0, form: 3, groupSeparator: 135, icon: [3, { converter: k }], iconFlipRtl: 135, label: 1, labelText: 1, loading: 135, localeFormat: 133, max: 11, maxLength: 11, messageOverrides: 0, min: 11, minLength: 11, multiple: 133, name: 3, numberButtonType: 131, numberingSystem: 3, pattern: 1, placeholder: 1, prefixText: 1, readOnly: 135, required: 135, scale: 131, status: 131, step: 3, suffixText: 1, type: 131, validationIcon: [3, { converter: k }], validationMessage: 1, validity: 32, value: 129 };
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.styles = ue;
  }
  get affixWidth() {
    return this._affixWidth;
  }
  get selfManagedInlineEdit() {
    return !!this.inlineEdit && !this.inlineEditableEl;
  }
  get hasInlineEditContext() {
    return !!this.inlineEdit || !!this.inlineEditableEl;
  }
  get inlineEditControlsDisabled() {
    return this.inlineEdit === "controls-disabled";
  }
  get inlineEditingEnabledInContext() {
    return this.inlineEditableEl ? this.inlineEditableEl.editingEnabled : this.inlineEditing;
  }
  get isStagingInlineEditingValue() {
    return this.selfManagedInlineEdit && this.inlineEditing;
  }
  get valueForEditing() {
    return this.draftValue ?? this.value;
  }
  get isClearable() {
    return (this.clearable || this.type === "search") && this.valueForEditing.length > 0;
  }
  get value() {
    return this._value;
  }
  set value(e) {
    const t = this._value;
    e !== t && (this._value = e, this.valueWatcher(e, t), e && this._value === "" && this.setValue({
      origin: "reset",
      value: t
    }));
  }
  async selectText() {
    (this.type === "number" ? this.childNumberRef : this.childRef).value?.select();
  }
  async setFocus(e) {
    return this.focusSetter(() => this.type === "number" ? this.childNumberRef.value : this.childRef.value, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.inlineEditableEl = this.el.closest("calcite-inline-editable") ?? void 0;
  }
  async load() {
    this.maxString = this.max?.toString(), this.minString = this.min?.toString(), this.requestedIcon = $(V, this.icon, this.type), this.setPreviousEmittedValue(this.value), this.setPreviousValue(this.value), this.type === "number" && (this.value === "Infinity" || this.value === "-Infinity" ? (this.displayedValue = this.value, this.previousEmittedValue = this.value) : (this.warnAboutInvalidNumberValue(this.value), this.setValue({
      origin: "connected",
      value: f(this.value) ? this.value : ""
    })));
  }
  willUpdate(e) {
    e.has("inlineEditing") && this.inlineEditing && this.inlineEditManager.captureValuePriorToEditing(), e.has("max") && (this.maxString = this.max?.toString() ?? void 0), e.has("min") && (this.minString = this.min?.toString() ?? void 0), (e.has("icon") || e.has("type") && (this.hasUpdated || this.type !== "text")) && (this.requestedIcon = $(V, this.icon, this.type)), e.has("readOnly") && this.stopNudging(), e.has("type") && (this.hasUpdated || this.type !== "text") && (e.get("type") === "number" && this.formSupport.setValidity({}), this.formSupport.overrideInputType(this.type));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopNudging();
  }
  stopNudging() {
    window.clearInterval(this.nudgeNumberValueIntervalId);
  }
  handleGlobalAttributesChanged() {
    this.requestUpdate();
  }
  valueWatcher(e, t) {
    if (!this.userChangedValue) {
      if (this.type === "number" && (e === "Infinity" || e === "-Infinity")) {
        this.displayedValue = e, this.previousEmittedValue = e;
        return;
      }
      this.setValue({
        origin: "direct",
        previousValue: t,
        value: e == null || e == "" ? "" : this.type === "number" ? f(e) ? e : this.previousValue || "" : e
      }), this.warnAboutInvalidNumberValue(e);
    }
    this.userChangedValue = !1;
  }
  keyDownHandler(e) {
    if (!(this.readOnly || this.disabled || e.defaultPrevented)) {
      if (this.selfManagedInlineEdit && this.inlineEditing && e.key === "Escape") {
        if (e.preventDefault(), this.isClearable) {
          this.clearInputValue(e);
          return;
        }
        this.inlineEditManager.cancelEditing(), requestAnimationFrame(() => {
          this.enableInlineEditingButtonRef.value?.setFocus();
        });
        return;
      }
      this.isClearable && e.key === "Escape" && (!this.hasInlineEditContext || this.inlineEditingEnabledInContext) && (this.clearInputValue(e), e.preventDefault()), e.key === "Enter" && this.formSupport.active && (e.preventDefault(), this.formSupport.requestSubmit());
    }
  }
  onLabelClick() {
    if (this.selfManagedInlineEdit && !this.inlineEditing) {
      this.inlineEditManager.enable();
      return;
    }
    this.setFocus();
  }
  incrementOrDecrementNumberValue(e, t, i, o) {
    const n = this.valueForEditing;
    if (n === "Infinity" || n === "-Infinity")
      return;
    const s = e === "up" ? 1 : -1, h = this.step === "any" ? 1 : Math.abs(this.step || 1), b = new W(n !== "" ? n : "0").add(`${h * s}`), v = () => typeof i == "number" && !isNaN(i) && b.subtract(`${i}`).isNegative, d = () => typeof t == "number" && !isNaN(t) && !b.subtract(`${t}`).isNegative, m = v() ? `${i}` : d() ? `${t}` : b.toString();
    this.setValue({
      committing: !0,
      nativeEvent: o,
      origin: "user",
      value: m
    });
  }
  clearInputValue(e) {
    this.setValue({
      committing: !0,
      nativeEvent: e,
      origin: "user",
      value: ""
    });
  }
  clearButtonPointerDownHandler(e) {
    e.preventDefault();
  }
  clearButtonClickHandler(e) {
    e.preventDefault(), e.stopPropagation(), this.clearInputValue(e), this.calciteInternalInputClear.emit(), (this.type === "number" ? this.childNumberRef.value : this.childRef.value)?.focus();
  }
  commitInlineEditingValue() {
    const e = this.draftValue;
    e !== void 0 && (this.draftValue = void 0, e !== this.value && (this.previousValueOrigin = "user", this.userChangedValue = !0, this.value = e, this.calciteInputChange.emit(), this.setPreviousEmittedValue(e)));
  }
  emitChangeIfUserModified() {
    this.isStagingInlineEditingValue || this.previousValueOrigin === "user" && this.value !== this.previousEmittedValue && (this.calciteInputChange.emit(), this.setPreviousEmittedValue(this.value));
  }
  inputBlurHandler() {
    this.stopNudging(), this.isStagingInlineEditingValue && this.inlineEditControlsDisabled && this.commitInlineEditingValue(), this.calciteInternalInputBlur.emit(), this.selfManagedInlineEdit && this.inlineEditing && this.inlineEditControlsDisabled && (this.inlineEditManager.disable(), this.calciteInputInlineEditingChange.emit()), this.emitChangeIfUserModified();
  }
  clickHandler(e) {
    if (this.disabled)
      return;
    const t = e.composedPath(), i = t.some((o) => o instanceof HTMLElement && o.classList.contains(X.container));
    if (!(!t.includes(this.inputWrapperRef.value) || t.includes(this.actionWrapperRef.value) || i)) {
      if (this.selfManagedInlineEdit && !this.inlineEditing) {
        e.preventDefault(), this.inlineEditManager.enable();
        return;
      }
      this.setFocus();
    }
  }
  inputFocusHandler() {
    this.calciteInternalInputFocus.emit();
  }
  focusEnableInlineEditingButton() {
    this.updateComplete.then(() => {
      requestAnimationFrame(() => {
        this.enableInlineEditingButtonRef.value?.setFocus();
      });
    });
  }
  inlineEditCancelEditingHandler() {
    this.inlineEditManager.cancelEditing(), this.focusEnableInlineEditingButton();
  }
  async inlineEditConfirmChangesHandler() {
    await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (e) => {
      this.inlineEditingLoading = e;
    }), this.focusEnableInlineEditingButton();
  }
  inputInputHandler(e) {
    this.disabled || this.readOnly || (this.type === "file" && (this.files = this.childRef.value.files ?? void 0), this.setValue({
      nativeEvent: e,
      origin: "user",
      value: e.target.value
    }));
  }
  async inputKeyDownHandler(e) {
    if (!(this.disabled || this.readOnly) && e.key === "Enter") {
      if (this.isStagingInlineEditingValue) {
        e.preventDefault();
        const t = e.currentTarget;
        this.inlineEditControlsDisabled ? t.blur() : (await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (i) => {
          this.inlineEditingLoading = i;
        }), this.focusEnableInlineEditingButton());
        return;
      }
      this.emitChangeIfUserModified();
    }
  }
  inputNumberInputHandler(e) {
    if (this.disabled || this.readOnly || this.value === "Infinity" || this.value === "-Infinity")
      return;
    const t = e.target.value;
    u.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    };
    const i = u.delocalize(t);
    e.inputType === "insertFromPaste" ? (f(i) || e.preventDefault(), this.setValue({
      nativeEvent: e,
      origin: "user",
      value: U(i)
    }), this.childNumberRef.value && (this.childNumberRef.value.value = this.displayedValue)) : this.setValue({
      nativeEvent: e,
      origin: "user",
      value: i
    });
  }
  async inputNumberKeyDownHandler(e) {
    if (this.type !== "number" || this.disabled || this.readOnly)
      return;
    const t = e.currentTarget, i = this.valueForEditing;
    if (i === "Infinity" || i === "-Infinity") {
      e.preventDefault(), (e.key === "Backspace" || e.key === "Delete") && this.clearInputValue(e);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault(), this.nudgeNumberValue("up", e);
      return;
    }
    if (e.key === "ArrowDown") {
      this.nudgeNumberValue("down", e);
      return;
    }
    const o = [
      ...L,
      "ArrowLeft",
      "ArrowRight",
      "Backspace",
      "Delete",
      "Enter",
      "Escape",
      "Tab"
    ];
    if (e.altKey || e.ctrlKey || e.metaKey)
      return;
    const n = e.shiftKey && e.key === "Tab";
    if (o.includes(e.key) || n) {
      if (e.key === "Enter") {
        if (this.isStagingInlineEditingValue) {
          e.preventDefault(), this.inlineEditControlsDisabled ? t.blur() : (await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (s) => {
            this.inlineEditingLoading = s;
          }), this.focusEnableInlineEditingButton());
          return;
        }
        this.emitChangeIfUserModified();
      }
      return;
    }
    if (u.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    }, e.key === u.decimal) {
      const s = t.value.indexOf(u.decimal);
      if (!i && !t.value || i && s === -1 || i && Number(s) >= Number(t.selectionStart) && Number(s) < Number(t.selectionEnd))
        return;
    }
    /[eE]/.test(e.key) && (!i && !t.value || i && !/[eE]/.test(t.value)) || e.key === "-" && t.value.split("-").length <= 2 || e.preventDefault();
  }
  nudgeNumberValue(e, t) {
    if (t instanceof KeyboardEvent && t.repeat || this.type !== "number")
      return;
    const i = this.maxString ? parseFloat(this.maxString) : null, o = this.minString ? parseFloat(this.minString) : null;
    this.incrementOrDecrementNumberValue(e, i, o, t), this.nudgeNumberValueIntervalId && this.stopNudging();
    let n = !0;
    this.nudgeNumberValueIntervalId = window.setInterval(() => {
      if (n) {
        n = !1;
        return;
      }
      this.incrementOrDecrementNumberValue(e, i, o, t);
    }, ce);
  }
  numberButtonPointerUpAndOutHandler() {
    this.stopNudging();
  }
  numberButtonPointerDownHandler(e) {
    if (!A(e))
      return;
    e.preventDefault();
    const t = e.currentTarget.dataset.adjustment;
    this.disabled || this.nudgeNumberValue(t, e);
  }
  setInputValue(e) {
    const t = this.type === "number" ? this.childNumberRef : this.childRef;
    t.value && (t.value.value = e);
  }
  setPreviousEmittedValue(e) {
    this.previousEmittedValue = this.normalizeValue(e);
  }
  normalizeValue(e) {
    return this.type === "number" ? f(e) ? e : "" : e;
  }
  setPreviousValue(e) {
    this.previousValue = this.normalizeValue(e);
  }
  restoreInlineEditingValue(e) {
    this.draftValue = void 0, this.setValue({ origin: "direct", value: e });
  }
  setValue({ committing: e = !1, nativeEvent: t, origin: i, previousValue: o, value: n }) {
    const s = this.valueForEditing, h = i === "user" && this.isStagingInlineEditingValue;
    if (this.setPreviousValue(o ?? s), this.previousValueOrigin = i, this.type === "number") {
      u.numberFormatOptions = {
        locale: this.messages._lang,
        numberingSystem: this.numberingSystem,
        useGrouping: this.groupSeparator,
        signDisplay: "never"
      }, n = j(n);
      const y = n.length > 1 && n.endsWith("."), b = q(n), v = n && !b ? f(this.previousValue) ? this.previousValue : "" : f(n) ? b : "";
      let d = n === "." ? u.decimal : u.localize(n);
      i !== "connected" && !y && (d = _(d, v, u)), y && (d = `${d}${u.decimal}`), this.displayedValue = d;
      const m = ["-", "."].includes(v) ? "" : v;
      h ? this.draftValue = m : (this.userChangedValue = i === "user" && this.value !== m, this.value = m), this.updateValidity(n);
    } else
      h ? this.draftValue = n : (this.userChangedValue = i === "user" && this.value !== n, this.value = n);
    i === "direct" && (this.draftValue = void 0, this.setInputValue(n), this.previousEmittedValue = n), t && !h && (this.calciteInputInput.emit().defaultPrevented ? (this.value = this.previousValue, this.displayedValue = this.type === "number" ? u.localize(this.previousValue) : this.previousValue, this.type === "number" && this.updateValidity()) : e && !h && this.emitChangeIfUserModified());
  }
  updateValidity(e = this.value) {
    const t = !!e && !f(e), i = t ? this.messages.invalidNumber : void 0;
    this.formSupport.setValidity({ badInput: t }, i);
  }
  inputKeyUpHandler() {
    this.stopNudging();
  }
  warnAboutInvalidNumberValue(e) {
    this.type === "number" && e && !f(e) && T.warn(`The specified value "${e}" cannot be parsed, or is out of range.`);
  }
  render() {
    const e = this.direction, t = c`<div class=${l(r.loader)}><calcite-progress .label=${this.messages.loading} type=indeterminate></calcite-progress></div>`, i = c`<div class=${l(r.clearButton)} @click=${this.disabled || this.readOnly ? void 0 : this.clearButtonClickHandler} @pointerdown=${this.disabled || this.readOnly ? void 0 : this.clearButtonPointerDownHandler}>${le({ ariaLabel: this.messages.clear, disabled: this.disabled || this.readOnly, scale: this.scale, title: this.messages.clear })}</div>`, o = c`<div class=${l(r.inputIcon)}><calcite-icon .flipRtl=${this.iconFlipRtl} .icon=${this.requestedIcon} .scale=${G(this.scale)}></calcite-icon></div>`, n = this.numberButtonType === "horizontal", s = c`<div aria-hidden=true class=${l({
      [r.numberButtonItem]: !0,
      [r.buttonItemHorizontal]: n
    })} data-adjustment=${C.up} data-testid=number-button-up @pointerdown=${this.numberButtonPointerDownHandler} @pointerout=${this.numberButtonPointerUpAndOutHandler} @pointerup=${this.numberButtonPointerUpAndOutHandler}><calcite-action .disabled=${this.disabled || this.readOnly} .icon=${S.chevronUp} .scale=${this.scale} tabindex=-1 text></calcite-action></div>`, h = c`<div aria-hidden=true class=${l({
      [r.numberButtonItem]: !0,
      [r.buttonItemHorizontal]: n
    })} data-adjustment=${C.down} data-testid=number-button-down @pointerdown=${this.numberButtonPointerDownHandler} @pointerout=${this.numberButtonPointerUpAndOutHandler} @pointerup=${this.numberButtonPointerUpAndOutHandler}><calcite-action .disabled=${this.disabled || this.readOnly} .icon=${S.chevronDown} .scale=${this.scale} tabindex=-1 text></calcite-action></div>`, y = c`<div class=${l(r.numberButtonWrapper)} ${x(this.numberButtonWrapperRef)}>${s}${h}</div>`, b = c`<div class=${l(r.prefix)} ${x(this.prefixRef)}>${this.prefixText}</div>`, v = c`<div class=${l(r.suffix)} ${x(this.suffixRef)}>${this.suffixText}</div>`, d = this.el.autofocus, m = this.el.enterKeyHint, w = this.el.inputMode, B = this.type === "number" ? M("localized-input", c`<input accept=${this.accept ?? a} aria-errormessage=${E.validationMessage} .ariaActiveDescendantElement=${this.aria?.activeDescendantElement} .ariaAutoComplete=${this.aria?.autoComplete} .ariaControlsElements=${this.aria?.controlsElements} .ariaExpanded=${this.aria?.expanded} .ariaHasPopup=${this.aria?.hasPopup} .ariaInvalid=${this.status === "invalid"} .ariaLabel=${this.aria?.label ?? z(this)} autocomplete=${this.autocomplete ?? a} .autofocus=${d} class=${l({
      [r.inlineEditing]: this.inlineEditingEnabledInContext,
      [r.inlineChild]: this.hasInlineEditContext,
      [r.inlineEditableChild]: !!this.inlineEditableEl
      // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
    })} value=${this.defaultValue ?? a} .disabled=${this.disabled} enterkeyhint=${m ?? a} inputmode=${w ?? a} maxlength=${this.maxLength ?? a} minlength=${this.minLength ?? a} .multiple=${this.multiple} @blur=${this.inputBlurHandler} @focus=${this.inputFocusHandler} @input=${this.inputNumberInputHandler} @keydown=${this.inputNumberKeyDownHandler} @keyup=${this.inputKeyUpHandler} pattern=${this.pattern ?? a} placeholder=${(this.placeholder || "") ?? a} .readOnly=${this.readOnly} .required=${this.required} .role=${this.inputRole} tabindex=${(this.disabled || this.hasInlineEditContext && !this.inlineEditingEnabledInContext ? -1 : void 0) ?? a} type=text .value=${I(this.displayedValue ?? "")} ${x(this.childNumberRef)}>`) : null, N = this.type !== "number" ? c`<input accept=${this.accept ?? a} aria-errormessage=${E.validationMessage} .ariaActiveDescendantElement=${this.aria?.activeDescendantElement} .ariaAutoComplete=${this.aria?.autoComplete} .ariaControlsElements=${this.aria?.controlsElements} .ariaExpanded=${this.aria?.expanded} .ariaHasPopup=${this.aria?.hasPopup} .ariaInvalid=${this.status === "invalid"} .ariaLabel=${this.aria?.label ?? z(this)} autocomplete=${this.autocomplete ?? a} .autofocus=${d} class=${l({
      [r.inlineEditing]: this.inlineEditingEnabledInContext,
      [r.inlineChild]: this.hasInlineEditContext,
      [r.inlineEditableChild]: !!this.inlineEditableEl
      // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
    })} value=${this.defaultValue ?? a} .disabled=${this.disabled} enterkeyhint=${m ?? a} inputmode=${w ?? a} max=${this.maxString ?? a} maxlength=${this.maxLength ?? a} min=${this.minString ?? a} minlength=${this.minLength ?? a} .multiple=${this.multiple} name=${this.name ?? a} @blur=${this.inputBlurHandler} @focus=${this.inputFocusHandler} @input=${this.inputInputHandler} @keydown=${this.inputKeyDownHandler} @keyup=${this.inputKeyUpHandler} pattern=${this.pattern ?? a} placeholder=${(this.placeholder || "") ?? a} .readOnly=${this.readOnly} .required=${this.required} .role=${this.inputRole} spellcheck=${this.el.spellcheck ?? a} step=${this.step ?? a} tabindex=${(this.disabled || this.hasInlineEditContext && !this.inlineEditingEnabledInContext ? -1 : void 0) ?? a} type=${this.type ?? a} .value=${I(this.valueForEditing ?? "")} ${x(this.childRef)}>` : null;
    return this.interactiveContainer({ disabled: this.disabled, children: c`${this.labelText && Y({ labelText: this.labelText, onClick: this.onLabelClick, required: this.required, tooltipText: this.messages.required }) || ""}<div class=${l({
      [r.inputWrapper]: !0,
      [H.rtl]: e === "rtl",
      [r.hasSuffix]: this.suffixText,
      [r.hasPrefix]: this.prefixText
    })} ${x(this.inputWrapperRef)}><div class=${l(r.wrapper)}>${this.loading ? t : null}${this.type === "number" && this.numberButtonType === "horizontal" && !this.readOnly ? h : null}${this.prefixText ? b : null}${this.requestedIcon ? o : null}${B}${N}${this.isClearable ? i : null}${this.suffixText ? v : null}${this.type === "number" && this.numberButtonType === "horizontal" && !this.readOnly ? s : null}${this.type === "number" && this.numberButtonType === "vertical" && !this.readOnly ? y : null}</div>${this.selfManagedInlineEdit && c`<div class=${l(r.inlineEdit)}>${ee({ cancelEditingLabel: this.messages.cancelInlineEditing, confirmChangesLabel: this.messages.confirmInlineEditingChanges, enableEditingButtonRef: this.enableInlineEditingButtonRef, enableEditingLabel: this.messages.enableInlineEditing, inlineEditing: this.inlineEditing, loading: this.inlineEditingLoading, onCancelEditing: this.inlineEditCancelEditingHandler, onConfirmChanges: this.inlineEditConfirmChangesHandler, onEnableEditing: () => this.inlineEditManager.enable(te.editButton), scale: this.scale, showControls: this.inlineEditing && !this.inlineEditControlsDisabled })}</div>` || ""}<div class=${l(r.actionWrapper)} ${x(this.actionWrapperRef)}><slot name=${se.action}></slot></div></div>${this.validationMessage && this.status === "invalid" ? ie({ icon: this.validationIcon, id: E.validationMessage, message: this.validationMessage, scale: this.scale, status: this.status }) : null}` });
  }
}
O("calcite-input", de);
export {
  de as Input
};
