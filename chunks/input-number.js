/* COPYRIGHT Esri - https://js.arcgis.com/6.0/LICENSE.txt */
import { a as O, L as F, c as p, H as z, o as M, s as o, b as u, A as v, C as P, d as A } from "./index.js";
import { l as W } from "./live.js";
import { i as L } from "./keyed.js";
import { e as g, n as x } from "./ref.js";
import { b as j, u as U } from "./index2.js";
import { A as C, j as $ } from "./dom.js";
import { u as q, U as _, i as K, C as G, I as Y, a as Z } from "./useAffixWidth.js";
import { n as J } from "./key.js";
import { g as Q } from "./label.js";
import { u as X } from "./useLabel.js";
import { i as m, n as r, B as ee, p as te, s as ie, e as ne, f as ae } from "./locale.js";
import { g as re } from "./component.js";
import { C as le } from "./ClearButton.js";
import { I as oe } from "./InternalLabel.js";
import { V as ce } from "./Validation.js";
import { u as se } from "./useT9n.js";
import { u as ue } from "./useFocusable.js";
import { u as de } from "./useInteractive.js";
import { u as he } from "./useForm.js";
const a = {
  loader: "loader",
  clearButton: "clear-button",
  clearable: "clearable",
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
}, S = {
  validationMessage: "inputNumberValidationMessage"
}, pe = {
  action: "action"
}, B = {
  chevronUp: "chevron-up",
  chevronDown: "chevron-down"
}, D = {
  up: "up",
  down: "down"
}, me = 150, be = O`:host([disabled]){opacity:var(--calcite-opacity-disabled);cursor:default;-webkit-user-select:none;user-select:none}:host([disabled]) *,:host([disabled]) ::slotted(*){pointer-events:none}:host{display:block;--calcite-internal-input-number-focus-outline-color: var( --calcite-color-focus, var(--calcite-ui-focus-color, var(--calcite-color-brand)) );--calcite-internal-input-number-number-button-item-height: auto;--calcite-internal-input-affix-prefix-width: unset;--calcite-internal-input-affix-suffix-width: unset}:host([scale=s]){--calcite-internal-input-number-icon-padding-inline: var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) input,:host([scale=s]) .prefix,:host([scale=s]) .suffix{font-size:var(--calcite-font-size-relative-sm);line-height:var(--calcite-font-line-height-sm);block-size:var(--calcite-input-number-height, 1.5rem)}:host([scale=s]) input{padding-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .prefix{padding-inline:var(--calcite-theme-space-sm, var(--calcite-spacing-sm)) 0}:host([scale=s]) .suffix{padding-inline:0 var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .number-button-wrapper,:host([scale=s]) .action-wrapper{block-size:var(--calcite-input-number-height, 1.5rem)}:host([scale=s]) .clear-button{block-size:var(--calcite-theme-space-2xl, var(--calcite-spacing-xxl))}:host([scale=s]):host([number-button-type=horizontal]){--calcite-internal-input-number-number-button-item-horizontal-padding: var( --calcite-theme-space-2xs, var(--calcite-spacing-xxs) )}:host([scale=s]):host([number-button-type=vertical]){--calcite-internal-input-number-number-button-item-height: 8px;--calcite-internal-input-number-number-button-item-horizontal-padding: var( --calcite-theme-space-2xs, var(--calcite-spacing-xxs) );--calcite-internal-input-number-number-button-item-vertical-padding: 3px}:host([scale=m]){--calcite-internal-input-number-icon-padding-inline: var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=m]) input,:host([scale=m]) .prefix,:host([scale=m]) .suffix{font-size:var(--calcite-font-size-relative-base);line-height:var(--calcite-font-line-height-base);block-size:var(--calcite-input-number-height, 2rem)}:host([scale=m]) input{padding-inline:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=m]) .prefix{padding-inline:var(--calcite-theme-space-md, var(--calcite-spacing-md)) 0}:host([scale=m]) .suffix{padding-inline:0 var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=m]) .number-button-wrapper,:host([scale=m]) .action-wrapper{block-size:var(--calcite-input-number-height, 2rem)}:host([scale=m]):host([number-button-type=horizontal]){--calcite-internal-input-number-number-button-item-horizontal-padding: var(--calcite-space-sm)}:host([scale=m]):host([number-button-type=vertical]){--calcite-internal-input-number-number-button-item-height: 11px;--calcite-internal-input-number-number-button-item-horizontal-padding: var(--calcite-space-sm);--calcite-internal-input-number-number-button-item-vertical-padding: var(--calcite-space-2xs)}:host([scale=l]){--calcite-internal-input-number-icon-padding-inline: var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) input,:host([scale=l]) .prefix,:host([scale=l]) .suffix{font-size:var(--calcite-font-size-relative-md);line-height:var(--calcite-font-line-height-md);block-size:var(--calcite-input-number-height, 2.75rem)}:host([scale=l]) input{padding-inline:var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .prefix{padding-inline:var(--calcite-theme-space-lg, var(--calcite-spacing-lg)) 0}:host([scale=l]) .suffix{padding-inline:0 var(--calcite-theme-space-lg, var(--calcite-spacing-lg))}:host([scale=l]) .number-button-wrapper,:host([scale=l]) .action-wrapper{block-size:var(--calcite-input-number-height, 2.75rem)}:host([scale=l]):host([number-button-type=horizontal]){--calcite-internal-input-number-number-button-item-horizontal-padding: var( --calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus) )}:host([scale=l]):host([number-button-type=vertical]){--calcite-internal-input-number-number-button-item-height: 16px;--calcite-internal-input-number-number-button-item-horizontal-padding: var( --calcite-theme-space-sm-plus, var(--calcite-spacing-sm-plus) );--calcite-internal-input-number-number-button-item-vertical-padding: 5px}:host([disabled]) ::slotted([calcite-hydrated][disabled]),:host([disabled]) [calcite-hydrated][disabled]{opacity:var(--calcite-opacity-full)}.interaction-container{display:contents}input{transition:var(--calcite-animation-timing),block-size 0,outline-offset 0s;-webkit-appearance:none;box-sizing:border-box;display:flex;flex:1 1 0%;font-family:inherit;font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));margin:var(--calcite-space-none);max-block-size:100%;max-inline-size:100%;position:relative;text-overflow:ellipsis;inline-size:100%;outline:none;background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-number-text-color, var(--calcite-color-text-1));text-align:var(--calcite-internal-input-number-alignment)}input:placeholder-shown{text-overflow:ellipsis}.element-wrapper,input{border-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}.has-prefix input,.element-wrapper:has(.icon) input{border-start-start-radius:0;border-end-start-radius:0}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=down]) input,.element-wrapper:has(.icon) input{border-inline-start-width:0}.has-prefix input:not(.inline-child:not(.inline-editing)){border-inline-start-width:0}.element-wrapper:has(.clear-button) input,.element-wrapper:has(.number-button-item--horizontal[data-adjustment=up]) input,.element-wrapper:has(.number-button-item) input{border-inline-end-width:0}.has-suffix input:not(.inline-child:not(.inline-editing)){border-inline-end-width:0}.has-suffix input,.clearable input,:host(:not([read-only])) input,.suffix,.clear-button{border-start-end-radius:0;border-end-end-radius:0}.has-prefix :is(.prefix:first-child,.loader+.prefix),:host([number-button-type=horizontal]) .number-button-item[data-adjustment=down],.element-wrapper:has(.icon) :is(.icon:first-child,.loader+.icon){border-start-start-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));border-end-start-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}:host([read-only]) .suffix,:host([read-only]) .wrapper:not(.has-suffix) .clear-button,:host([number-button-type=horizontal]) .number-button-item[data-adjustment=up]{border-end-end-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));border-start-end-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}:host([number-button-type=vertical]) .number-button-item[data-adjustment=down]{border-block-start-width:var(--calcite-border-width-none);border-end-end-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}:host([number-button-type=vertical]) .number-button-item[data-adjustment=up]{border-start-end-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)))}:host(:not([read-only])[number-button-type=horizontal]) .prefix,:host(:not([read-only])[number-button-type=horizontal]) input,.has-prefix input{border-start-start-radius:0;border-end-start-radius:0}input{border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-number-border-color, var(--calcite-color-border-input))}input:focus{border-color:var(--calcite-color-brand);color:var(--calcite-input-number-text-color-focus, var(--calcite-color-text-1))}input[readonly]{font-weight:var(--calcite-font-weight-medium);background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}input[readonly]:focus{color:var(--calcite-input-number-text-color-focus, var(--calcite-color-text-1))}:host([read-only]) .prefix,:host([read-only]) .icon,:host([read-only]) .clear-button,:host([read-only]) .suffix{background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-1, var(--calcite-color-background)))}.element-wrapper{position:relative;display:inline-flex;flex:1 1 0%;align-items:center;order:3;isolation:isolate}.element-wrapper:has(input:focus){outline:var(--calcite-border-width-md) solid var(--calcite-internal-input-number-focus-outline-color);outline-offset:calc(var(--calcite-border-width-sm) * -2)}.element-wrapper:has(input:focus) input{z-index:calc(var(--calcite-z-index) * -1)}:host([status=invalid]) .prefix,:host([status=invalid]) .icon,:host([status=invalid]) input,:host([status=invalid]) .clear-button,:host([status=invalid]) .suffix,:host([status=invalid]) .number-button-item{border-color:var(--calcite-color-status-danger)}:host([status=invalid]){--calcite-internal-input-number-focus-outline-color: var(--calcite-color-status-danger)}.icon{box-sizing:border-box;display:flex;align-self:stretch;border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-number-border-color, var(--calcite-color-border-input));border-inline-end-width:var(--calcite-border-width-none);background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));align-items:center;padding-inline-start:var(--calcite-internal-input-number-icon-padding-inline)}.icon calcite-icon{color:var(--calcite-input-number-icon-color, var(--calcite-icon-color, var(--calcite-color-text-3)))}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=down]) .icon,.has-prefix .icon{border-inline-start-width:0}.clear-button{box-sizing:border-box;display:flex;align-self:stretch;order:4;border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-number-border-color, var(--calcite-color-border-input));border-inline-start-width:var(--calcite-border-width-none);background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.has-suffix .clear-button,.element-wrapper:has(.number-button-item.number-button-item--horizontal[data-adjustment=up]) .clear-button,.element-wrapper:has(.number-button-item) .clear-button{border-inline-end-width:0}.loader{inset-block-start:var(--calcite-border-width-sm);inset-inline:var(--calcite-border-width-sm);pointer-events:none;position:absolute;display:block}.loader calcite-progress{--calcite-progress-background-color: var(--calcite-input-loading-background-color);--calcite-progress-fill-color: var(--calcite-input-loading-fill-color)}.inline-edit{order:7}.action-wrapper{order:8;display:flex}.prefix,.suffix{box-sizing:border-box;display:flex;block-size:auto;min-block-size:100%;-webkit-user-select:none;user-select:none;align-content:center;align-items:center;overflow-wrap:break-word;border-width:var(--calcite-border-width-sm);border-style:solid;line-height:var(--calcite-font-line-height-relative-base);font-weight:var(--calcite-font-weight-regular);border-color:var(--calcite-input-number-border-color, var(--calcite-color-border-input))}.prefix{order:0;border-inline-end-width:var(--calcite-border-width-none);inline-size:var(--calcite-internal-input-affix-prefix-width, var(--calcite-input-prefix-size, auto));background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-prefix-text-color, var(--calcite-color-text-2))}.suffix{order:5;border-inline-start-width:var(--calcite-border-width-none);inline-size:var(--calcite-internal-input-affix-suffix-width, var(--calcite-input-suffix-size, auto));background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));color:var(--calcite-input-suffix-text-color, var(--calcite-color-text-2))}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=down]) .prefix{border-inline-start-width:var(--calcite-border-width-none)}.element-wrapper:has(.number-button-item--horizontal[data-adjustment=up]) .suffix,.element-wrapper:has(.number-button-item) .suffix{border-inline-end-width:var(--calcite-border-width-none)}:host([alignment=start]){--calcite-internal-input-number-alignment: start}:host([alignment=center]){--calcite-internal-input-number-alignment: center}:host([alignment=end]){--calcite-internal-input-number-alignment: end}.number-button-wrapper{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;pointer-events:none;box-sizing:border-box;display:flex;flex-direction:column;order:6}:host([number-button-type=vertical]) .wrapper{flex-direction:row;display:flex}:host([number-button-type=vertical]) input{order:2}:host([number-button-type=horizontal]) .calcite--rtl .number-button-item[data-adjustment=down] calcite-action{transform:rotate(-90deg)}:host([number-button-type=horizontal]) .calcite--rtl .number-button-item[data-adjustment=up] calcite-action{transform:rotate(-90deg)}.number-button-item.number-button-item--horizontal[data-adjustment=down],.number-button-item.number-button-item--horizontal[data-adjustment=up]{max-block-size:100%;min-block-size:100%;align-self:stretch;order:1}.number-button-item.number-button-item--horizontal[data-adjustment=down] calcite-action,.number-button-item.number-button-item--horizontal[data-adjustment=up] calcite-action{transform:rotate(90deg)}.number-button-item.number-button-item--horizontal[data-adjustment=down]{border-inline-start-width:var(--calcite-border-width-sm);border-inline-end-width:var(--calcite-border-width-none);order:0;padding-inline-start:var(--calcite-internal-input-number-number-button-item-horizontal-padding)}.number-button-item.number-button-item--horizontal[data-adjustment=up]{order:5;padding-inline-end:var(--calcite-internal-input-number-number-button-item-horizontal-padding)}:host([number-button-type=vertical]) .number-button-item{padding-inline-end:var(--calcite-internal-input-number-number-button-item-horizontal-padding)}:host([number-button-type=vertical]) .number-button-item[data-adjustment=up]{border-start-end-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));border-block-end-width:var(--calcite-border-width-none);padding-block-start:var(--calcite-internal-input-number-number-button-item-vertical-padding)}:host([number-button-type=vertical]) .number-button-item[data-adjustment=down]{border-block-start-width:var(--calcite-border-width-none);border-end-end-radius:var(--calcite-input-number-corner-radius, var(--calcite-theme-corner-radius-none, var(--calcite-corner-radius-sharp)));padding-block-end:var(--calcite-internal-input-number-number-button-item-vertical-padding)}.number-button-item{max-block-size:50%;min-block-size:50%;pointer-events:initial;box-sizing:border-box;display:flex;cursor:pointer;align-items:center;align-self:center;border-width:var(--calcite-border-width-sm);border-style:solid;border-color:var(--calcite-input-number-border-color, var(--calcite-color-border-input));background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)));border-inline-start-width:var(--calcite-border-width-none)}.number-button-item:hover calcite-action{--calcite-action-background-color: var( --calcite-input-actions-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color-hover, var(--calcite-color-text-1))}.number-button-item:active calcite-action{--calcite-action-background-color: var( --calcite-input-actions-background-color-press, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color-press, var(--calcite-color-text-1))}.number-button-item calcite-action{--calcite-internal-action-height: var(--calcite-internal-input-number-number-button-item-height);--calcite-internal-action-padding-inline: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-internal-action-padding-block: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-action-background-color: var(--calcite-input-actions-background-color);--calcite-action-text-color: var(--calcite-input-actions-icon-color)}.number-button-item calcite-action:hover{--calcite-action-background-color-hover: var(--calcite-input-actions-background-color-hover);--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-hover)}.number-button-item calcite-action:active{--calcite-action-background-color-press: var(--calcite-input-actions-background-color-press);--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-press)}.wrapper{position:relative;display:flex;flex-direction:row;align-items:center}:host(.no-bottom-border) input{border-block-end-width:var(--calcite-border-width-none)}:host(.border-top-color-one) input{border-block-start-color:var(--calcite-color-border-1)}input.inline-child{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out}input.inline-child.inline-editable-child{background-color:var(--calcite-color-transparent)}input.inline-child .inline-editing{background-color:inherit}input.inline-child:not(.inline-editing){border-color:var(--calcite-color-transparent);display:flex;cursor:pointer;text-overflow:ellipsis;padding-inline-start:0}.element-wrapper:has(input.inline-child:not(.inline-editing)) .loader,.element-wrapper:has(input.inline-child:not(.inline-editing)) .number-button-item,.element-wrapper:has(input.inline-child:not(.inline-editing)) .prefix,.element-wrapper:has(input.inline-child:not(.inline-editing)) .icon,.element-wrapper:has(input.inline-child:not(.inline-editing)) .clear-button,.element-wrapper:has(input.inline-child:not(.inline-editing)) .suffix{display:none}:host([inline-edit]:not([inline-editing])) .wrapper:hover input,:host([inline-edit]:not([inline-editing])) .wrapper:hover .inline-edit,:host([inline-edit]:not([inline-editing])) .wrapper:hover .action-wrapper,:host:has(input.inline-child:not(.inline-editable-child):not(.inline-editing)) .wrapper:hover input,:host:has(input.inline-child:not(.inline-editable-child):not(.inline-editing)) .wrapper:hover .inline-edit,:host:has(input.inline-child:not(.inline-editable-child):not(.inline-editing)) .wrapper:hover .action-wrapper{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;background-color:var(--calcite-input-number-inline-edit-background-color-hover, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)))}:host([inline-edit]) input,:host([inline-edit]) .inline-edit,:host([inline-edit]) .action-wrapper{transition-property:background-color,block-size,border-color,box-shadow,color,inset-block-end,inset-block-start,inset-inline-end,inset-inline-start,inset-size,opacity,outline-color,transform;transition-duration:var(--calcite-animation-timing);transition-timing-function:ease-in-out;background-color:var(--calcite-input-number-background-color, var(--calcite-theme-color-surface-2, var(--calcite-color-foreground-1)))}.internal-label-alignment--center{align-items:center}.internal-label-alignment--end{align-items:end}.internal-label--container{display:flex;justify-content:space-between;color:var(--calcite-color-text-1)}.internal-label-required--indicator{font-weight:var(--calcite-font-weight-medium);color:var(--calcite-color-status-danger);padding-inline:var(--calcite-theme-space-base, var(--calcite-spacing-base))}.internal-label-required--indicator:hover{cursor:help}.internal-label--text{line-height:1}:host([scale=s]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-2xs, var(--calcite-spacing-xxs))}:host([scale=s]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=s]) .internal-label--text{font-size:var(--calcite-font-size-relative-sm)}:host([scale=m]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=m]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=m]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=m]) .internal-label--text{font-size:var(--calcite-font-size-relative-base)}:host([scale=l]) .internal-label-spacing--bottom{margin-block-end:var(--calcite-theme-space-sm, var(--calcite-spacing-sm))}:host([scale=l]) .internal-label-spacing-inline--end{margin-inline-end:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label-spacing-inline--start{margin-inline-start:var(--calcite-theme-space-md, var(--calcite-spacing-md))}:host([scale=l]) .internal-label--text{font-size:var(--calcite-font-size-relative-md)}.validation-container{display:flex;flex-direction:column;align-items:flex-start;align-self:stretch}:host([scale=m]) .validation-container,:host([scale=l]) .validation-container{padding-block-start:.5rem}:host([scale=s]) .validation-container{padding-block-start:.25rem}:host([hidden]){display:none}[hidden]{display:none}::placeholder{font-weight:var(--calcite-theme-font-weight-regular, var(--calcite-font-weight-normal));color:var(--calcite-input-number-placeholder-text-color, var(--calcite-color-text-3))}.clear-button--container{display:flex;cursor:pointer;align-items:center}.clear-button--container:hover calcite-action{--calcite-action-background-color: var( --calcite-input-actions-background-color-hover, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color-hover, var(--calcite-color-text-1))}.clear-button--container:active calcite-action{--calcite-action-background-color: var(--calcite-input-actions-background-color-press, var(--calcite-color-border-2));--calcite-action-text-color: var(--calcite-input-actions-icon-color-press, var(--calcite-color-text-1))}.clear-button--container calcite-action{--calcite-internal-action-height: 100%;--calcite-internal-action-padding-inline: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-internal-action-padding-block: var(--calcite-theme-space-none, var(--calcite-spacing-none));--calcite-action-background-color: var( --calcite-input-actions-background-color, var(--calcite-theme-color-surface-3, var(--calcite-color-foreground-2)) );--calcite-action-text-color: var(--calcite-input-actions-icon-color)}.clear-button--container calcite-action:hover{--calcite-action-background-color-hover: var( --calcite-input-actions-background-color-hover, var(--calcite-theme-color-surface-4, var(--calcite-color-foreground-3)) );--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-hover)}.clear-button--container calcite-action:active{--calcite-action-background-color-press: var(--calcite-input-actions-background-color-press, var(--calcite-input-actions-background-color));--calcite-action-text-color-press: var(--calcite-input-actions-icon-color-press)}:host([scale=s]) .clear-button--container{padding:var(--calcite-space-2xs)}:host([scale=m]) .clear-button--container{padding:var(--calcite-space-2xs);padding-inline-end:var(--calcite-space-sm)}:host([scale=l]) .clear-button--container{padding-inline-end:var(--calcite-space-sm-plus)}.inline-edit--container{display:flex;cursor:pointer;align-items:center}.inline-edit--container .enable-editing,.inline-edit--container .confirm-changes,.inline-edit--container .cancel-editing{margin-inline-start:var(--calcite-space-2xs)}.inline-edit--container .enable-editing{--calcite-action-text-color: var(--calcite-input-number-inline-edit-control-text-color, var(--calcite-color-text-1))}.inline-edit--container calcite-action{--calcite-action-background-color: var(--calcite-input-number-inline-edit-control-background-color);--calcite-action-corner-radius: var(--calcite-input-number-inline-edit-control-corner-radius);--calcite-action-loader-color: var(--calcite-input-number-inline-edit-control-loader-color);--calcite-action-text-color: var(--calcite-input-number-inline-edit-control-text-color)}.inline-edit--container calcite-action:hover{--calcite-action-background-color-hover: var(--calcite-input-number-inline-edit-control-background-color-hover, var(--calcite-input-number-inline-edit-control-background-color));--calcite-action-text-color-press: var(--calcite-input-number-inline-edit-control-text-color-press, var(--calcite-input-number-inline-edit-control-text-color))}.inline-edit--container calcite-action:active{--calcite-action-background-color-press: var(--calcite-input-number-inline-edit-control-background-color-press, var(--calcite-input-number-inline-edit-control-background-color));--calcite-action-text-color-press: var(--calcite-input-number-inline-edit-control-text-color-press, var(--calcite-input-number-inline-edit-control-text-color))}`;
class ge extends F {
  constructor() {
    super(), this.actionWrapperRef = g(), this.attributeWatch = j(["autofocus", "enterkeyhint", "inputmode"], this.handleGlobalAttributesChanged), this.childNumberRef = g(), this.prefixRef = g(), this.suffixRef = g(), this._affixWidth = q({
      getTrailingWidth: (e) => e === "suffix" ? Math.ceil(this.numberButtonWrapperRef.value?.getBoundingClientRect().width ?? 0) : 0,
      trailingWidthReady: async () => {
        const e = this.numberButtonWrapperRef.value?.querySelectorAll("calcite-action") ?? [];
        await Promise.all(Array.from(e, (t) => t.componentOnReady()));
      },
      trailingWidthProperties: ["numberButtonType", "readOnly"]
    })(this), this.numberButtonWrapperRef = g(), this.enableInlineEditingButtonRef = g(), this.direction = U(), this.formSupport = he({
      inputType: "number"
    })(this), this.inputWrapperRef = g(), this.previousValueOrigin = "initial", this.userChangedValue = !1, this._value = "", this.messages = se({ blocking: !0 }), this.focusSetter = ue()(this).setFocus, this.interactiveContainer = de(this), this.inlineEditManager = new _({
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
        await this.setFocus(), this.inlineEditManager.setCaretPosition(this.childNumberRef.value, e);
      },
      emitCancel: () => {
        this.calciteInputNumberInlineEditingCancel.emit();
      },
      emitConfirm: () => {
        this.calciteInputNumberInlineEditingConfirm.emit();
      },
      emitEnableEditingChange: () => {
        this.calciteInputNumberInlineEditingChange.emit();
      }
    }), this.inlineEditingLoading = !1, this.slottedActionElDisabledInternally = !1, this.alignment = "start", this.clearable = !1, this.disabled = !1, this.inlineEditing = !1, this.inlineEdit = !1, this.groupSeparator = !1, this.iconFlipRtl = !1, this.integer = !1, this.loading = !1, this.localeFormat = !1, this.numberButtonType = "vertical", this.readOnly = !1, this.required = !1, this.scale = "m", this.status = "idle", this.calciteInputNumberChange = p({ cancelable: !1 }), this.calciteInputNumberInlineEditingCancel = p({ cancelable: !1 }), this.calciteInputNumberInlineEditingChange = p({ cancelable: !1 }), this.calciteInputNumberInlineEditingConfirm = p({ cancelable: !1 }), this.calciteInputNumberInput = p(), this.calciteInternalInputNumberBlur = p({ cancelable: !1 }), this.calciteInternalInputNumberFocus = p({ cancelable: !1 }), this.calciteInternalAffixChange = p({ cancelable: !1 }), X(this), this.listen("click", this.clickHandler), this.listen("keydown", this.keyDownHandler), this.listen("luminaFormResetCallback", () => {
      this.defaultValue === "" && this.setNumberValue({ origin: "direct", value: "" });
    });
  }
  static {
    this.properties = { affixWidth: 32, draftValue: 16, displayedValue: 16, inlineEditingLoading: 16, slottedActionElDisabledInternally: 16, alignment: 3, autocomplete: 1, clearable: 7, disabled: 7, inlineEditing: 7, inlineEdit: [3, { converter: K }], inlineEditingBeforeConfirm: 0, form: 3, groupSeparator: 7, icon: [3, { converter: z }], iconFlipRtl: 7, integer: 5, label: 1, labelText: 1, loading: 7, localeFormat: 5, max: 11, messageOverrides: 0, min: 11, name: 3, numberButtonType: 3, numberingSystem: 3, placeholder: 1, prefixText: 1, readOnly: 7, required: 7, scale: 3, status: 3, step: 3, suffixText: 1, validationIcon: [3, { converter: z }], validationMessage: 1, validity: 32, value: 1 };
  }
  static {
    this.formAssociated = !0;
  }
  static {
    this.styles = be;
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
    return this.clearable && this.valueForEditing.length > 0;
  }
  get value() {
    return this._value;
  }
  set value(e) {
    const t = this._value;
    e !== t && (this._value = e, this.valueWatcher(e, t), e && this._value === "" && this.setNumberValue({
      origin: "reset",
      value: t
    }));
  }
  async selectText() {
    this.childNumberRef.value?.select();
  }
  async setFocus(e) {
    return this.focusSetter(() => this.childNumberRef.value, e);
  }
  connectedCallback() {
    super.connectedCallback(), this.inlineEditableEl = this.el.closest("calcite-inline-editable") ?? void 0;
  }
  async load() {
    this.maxString = this.max?.toString(), this.minString = this.min?.toString(), this.requestedIcon = C({}, this.icon, "number"), this.setPreviousEmittedNumberValue(this.value), this.setPreviousNumberValue(this.value), this.warnAboutInvalidNumberValue(this.value), this.value === "Infinity" || this.value === "-Infinity" ? (this.displayedValue = this.value, this.previousEmittedNumberValue = this.value) : this.setNumberValue({
      origin: "connected",
      value: m(this.value) ? this.value : ""
    });
  }
  willUpdate(e) {
    e.has("inlineEditing") && this.inlineEditing && this.inlineEditManager.captureValuePriorToEditing(), e.has("max") && (this.maxString = this.max?.toString() || void 0), e.has("min") && (this.minString = this.min?.toString() || void 0), e.has("icon") && (this.requestedIcon = C({}, this.icon, "number")), e.has("messages") && (r.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: !1
    }), e.has("readOnly") && this.stopNudging();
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
      if (e === "Infinity" || e === "-Infinity") {
        this.displayedValue = e, this.previousEmittedNumberValue = e;
        return;
      }
      this.setNumberValue({
        origin: "direct",
        previousValue: t,
        value: e == null || e == "" ? "" : m(e) ? e : this.previousValue || ""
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
      this.isClearable && e.key === "Escape" && (!this.hasInlineEditContext || this.inlineEditingEnabledInContext) && (this.clearInputValue(e), e.preventDefault()), e.key === "Enter" && this.formSupport.active && (this.formSupport.requestSubmit(), e.preventDefault());
    }
  }
  onLabelClick() {
    if (this.selfManagedInlineEdit && !this.inlineEditing) {
      this.inlineEditManager.enable();
      return;
    }
    this.setFocus();
  }
  incrementOrDecrementNumberValue(e, t, i, l) {
    const n = this.valueForEditing;
    if (n === "Infinity" || n === "-Infinity")
      return;
    const c = e === "up" ? 1 : -1, s = this.integer && typeof this.step == "number" ? Math.round(this.step) : this.step, b = s === "any" ? 1 : Math.abs(s || 1), h = new ee(n !== "" ? n : "0").add(`${b * c}`), f = () => typeof i == "number" && !isNaN(i) && h.subtract(`${i}`).isNegative, E = () => typeof t == "number" && !isNaN(t) && !h.subtract(`${t}`).isNegative, y = f() ? `${i}` : E() ? `${t}` : h.toString();
    this.setNumberValue({
      committing: !0,
      nativeEvent: l,
      origin: "user",
      value: y
    });
  }
  clearInputValue(e) {
    this.setNumberValue({
      committing: !0,
      nativeEvent: e,
      origin: "user",
      value: ""
    });
  }
  clearButtonPointerDownHandler(e) {
    this.hasInlineEditContext && this.inlineEditingEnabledInContext && e.preventDefault();
  }
  commitInlineEditingValue() {
    const e = this.draftValue;
    e !== void 0 && (this.draftValue = void 0, e !== this.value && (this.previousValueOrigin = "user", this.userChangedValue = !0, this.value = e, this.calciteInputNumberChange.emit(), this.setPreviousEmittedNumberValue(e)));
  }
  emitChangeIfUserModified() {
    this.isStagingInlineEditingValue || this.previousValueOrigin === "user" && this.value !== this.previousEmittedNumberValue && (this.calciteInputNumberChange.emit(), this.setPreviousEmittedNumberValue(this.value));
  }
  inputNumberBlurHandler() {
    this.stopNudging(), this.isStagingInlineEditingValue && this.inlineEditControlsDisabled && this.commitInlineEditingValue(), this.calciteInternalInputNumberBlur.emit(), this.selfManagedInlineEdit && this.inlineEditing && this.inlineEditControlsDisabled && (this.inlineEditManager.disable(), this.calciteInputNumberInlineEditingChange.emit()), this.emitChangeIfUserModified();
  }
  clickHandler(e) {
    if (this.disabled)
      return;
    const t = e.composedPath(), i = t.some((l) => l instanceof HTMLElement && l.classList.contains(G.container));
    if (!(!t.includes(this.inputWrapperRef.value) || t.includes(this.actionWrapperRef.value) || i)) {
      if (this.selfManagedInlineEdit && !this.inlineEditing) {
        e.preventDefault(), this.inlineEditManager.enable();
        return;
      }
      this.setFocus();
    }
  }
  inputNumberFocusHandler() {
    this.calciteInternalInputNumberFocus.emit();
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
  inputNumberInputHandler(e) {
    if (this.disabled || this.readOnly || this.value === "Infinity" || this.value === "-Infinity")
      return;
    const t = e.target.value;
    r.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    };
    const i = r.delocalize(t);
    e.inputType === "insertFromPaste" ? ((!m(i) || this.integer && (i.includes("e") || i.includes("."))) && e.preventDefault(), this.setNumberValue({
      nativeEvent: e,
      origin: "user",
      value: te(i)
    }), this.childNumberRef.value && (this.childNumberRef.value.value = this.displayedValue)) : this.setNumberValue({
      nativeEvent: e,
      origin: "user",
      value: i
    });
  }
  async inputNumberKeyDownHandler(e) {
    if (this.disabled || this.readOnly)
      return;
    const t = this.valueForEditing, i = this.childNumberRef.value;
    if (t === "Infinity" || t === "-Infinity") {
      e.preventDefault(), (e.key === "Backspace" || e.key === "Delete") && this.clearInputValue(e);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault(), this.nudgeNumberValue("up", e);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault(), this.nudgeNumberValue("down", e);
      return;
    }
    const l = [
      ...J,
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
    if (l.includes(e.key) || n) {
      if (e.key === "Enter") {
        if (this.isStagingInlineEditingValue) {
          e.preventDefault();
          const c = e.currentTarget;
          this.inlineEditControlsDisabled ? c.blur() : (await this.inlineEditManager.confirm(this.inlineEditingBeforeConfirm, (s) => {
            this.inlineEditingLoading = s;
          }), this.focusEnableInlineEditingButton());
          return;
        }
        this.emitChangeIfUserModified();
      }
      return;
    }
    if (r.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    }, e.key === r.decimal && !this.integer) {
      const c = i?.value.indexOf(r.decimal);
      if (!t && !i?.value || t && c === -1 || t && i?.selectionStart == 0 && i?.selectionEnd == i?.value.length || t && Number(c) >= Number(i?.selectionStart) && Number(c) < Number(i?.selectionEnd))
        return;
    }
    /[eE]/.test(e.key) && !this.integer && (!t && !i?.value || t && i && !/[eE]/.test(i.value)) || e.key === "-" && i && i.value.split("-").length <= 2 || e.preventDefault();
  }
  nudgeNumberValue(e, t) {
    if (t instanceof KeyboardEvent && t.repeat)
      return;
    const i = this.maxString ? parseFloat(this.maxString) : null, l = this.minString ? parseFloat(this.minString) : null;
    this.incrementOrDecrementNumberValue(e, i, l, t), this.nudgeNumberValueIntervalId && this.stopNudging();
    let n = !0;
    this.nudgeNumberValueIntervalId = window.setInterval(() => {
      if (n) {
        n = !1;
        return;
      }
      this.incrementOrDecrementNumberValue(e, i, l, t);
    }, me);
  }
  nudgeButtonPointerUpHandler(e) {
    $(e) && this.stopNudging();
  }
  nudgeButtonPointerOutHandler() {
    this.stopNudging();
  }
  nudgeButtonPointerDownHandler(e) {
    if (!$(e))
      return;
    e.preventDefault();
    const t = e.currentTarget.dataset.adjustment;
    this.disabled || this.nudgeNumberValue(t, e);
  }
  setInputNumberValue(e) {
    this.childNumberRef.value && (this.childNumberRef.value.value = e);
  }
  setPreviousEmittedNumberValue(e) {
    this.previousEmittedNumberValue = this.normalizeValue(e);
  }
  normalizeValue(e) {
    return m(e) ? e : "";
  }
  setPreviousNumberValue(e) {
    this.previousValue = this.normalizeValue(e);
  }
  restoreInlineEditingValue(e) {
    this.draftValue = void 0, this.setNumberValue({ origin: "direct", value: e });
  }
  setNumberValue({ committing: e = !1, nativeEvent: t, origin: i, previousValue: l, value: n }) {
    r.numberFormatOptions = {
      locale: this.messages._lang,
      numberingSystem: this.numberingSystem,
      useGrouping: this.groupSeparator
    }, n = ie(n);
    const c = this.valueForEditing, s = i === "user" && this.isStagingInlineEditingValue, b = this.integer ? n.replace(/[e.]/g, "") : n, w = n.length > 1 && n.endsWith("."), h = b.charAt(0) === "-", f = b.match(/^-?(0+)\d/), E = ne(b), y = n && !E ? m(this.previousValue) ? this.previousValue : "" : m(n) ? E : "";
    let d = n === "." ? r.decimal : r.localize(n);
    i !== "connected" && !w && (d = ae(d, y, r)), w && (d = `${d}${r.decimal}`), f && (d = `${h ? d.charAt(0) : ""}${r.localize("0").repeat(f[1].length)}${h ? d.slice(1) : d}`), this.displayedValue = d, this.setPreviousNumberValue(l ?? c), this.previousValueOrigin = i;
    const I = ["-", "."].includes(y) ? "" : y;
    s ? this.draftValue = I : (this.userChangedValue = i === "user" && this.value !== I, this.value = I);
    const V = !!n && !m(n) && i !== "connected", T = V ? this.messages.invalidNumber : void 0;
    this.formSupport.setValidity({ badInput: V }, T);
    const R = /* @__PURE__ */ new Set([
      "e",
      "E",
      r.decimal,
      r.minusSign,
      r.group,
      ...r.digits
    ]), k = this.childNumberRef.value?.value;
    if (k) {
      const N = Array.from(k).filter((H) => R.has(H)).join("");
      N !== k && this.setInputNumberValue(N);
    }
    i === "direct" && (this.draftValue = void 0, this.setInputNumberValue(d), this.setPreviousEmittedNumberValue(I)), t && !s && (this.calciteInputNumberInput.emit().defaultPrevented ? (this.value = this.previousValue, this.displayedValue = r.localize(this.previousValue)) : e && !s && this.emitChangeIfUserModified());
  }
  inputNumberKeyUpHandler() {
    this.stopNudging();
  }
  warnAboutInvalidNumberValue(e) {
    e && !m(e) && M.warn(`The specified value "${e}" cannot be parsed, or is out of range.`);
  }
  render() {
    const e = this.direction, t = u`<div class=${o(a.loader)}><calcite-progress .label=${this.messages.loading} type=indeterminate></calcite-progress></div>`, i = u`<div class=${o(a.clearButton)} @click=${this.disabled || this.readOnly ? void 0 : this.clearInputValue} @pointerdown=${this.clearButtonPointerDownHandler}>${le({ ariaLabel: this.messages.clear, disabled: this.disabled || this.readOnly, scale: this.scale, title: this.messages.clear })}</div>`, l = u`<div class=${o(a.inputIcon)}><calcite-icon .flipRtl=${this.iconFlipRtl} .icon=${this.requestedIcon} .scale=${re(this.scale)}></calcite-icon></div>`, n = this.numberButtonType === "horizontal", c = u`<div aria-hidden=true class=${o({
      [a.numberButtonItem]: !0,
      [a.buttonItemHorizontal]: n
    })} data-adjustment=${D.up} data-testid=number-button-up @pointerdown=${this.nudgeButtonPointerDownHandler} @pointerout=${this.nudgeButtonPointerOutHandler} @pointerup=${this.nudgeButtonPointerUpHandler}><calcite-action .disabled=${this.disabled || this.readOnly} .icon=${B.chevronUp} .scale=${this.scale} tabindex=-1 text></calcite-action></div>`, s = u`<div aria-hidden=true class=${o({
      [a.numberButtonItem]: !0,
      [a.buttonItemHorizontal]: n
    })} data-adjustment=${D.down} data-testid=number-button-down @pointerdown=${this.nudgeButtonPointerDownHandler} @pointerout=${this.nudgeButtonPointerOutHandler} @pointerup=${this.nudgeButtonPointerUpHandler}><calcite-action .disabled=${this.disabled || this.readOnly} .icon=${B.chevronDown} .scale=${this.scale} tabindex=-1 text></calcite-action></div>`, b = u`<div class=${o(a.numberButtonWrapper)} ${x(this.numberButtonWrapperRef)}>${c}${s}</div>`, w = u`<div class=${o(a.prefix)} ${x(this.prefixRef)}>${this.prefixText}</div>`, h = u`<div class=${o(a.suffix)} ${x(this.suffixRef)}>${this.suffixText}</div>`, f = L("localized-input", u`<input aria-errormessage=${S.validationMessage} .ariaInvalid=${this.status === "invalid"} .ariaLabel=${Q(this)} autocomplete=${this.autocomplete ?? v} .autofocus=${this.el.autofocus} class=${o({
      [a.inlineEditing]: this.inlineEditingEnabledInContext,
      [a.inlineChild]: this.hasInlineEditContext,
      [a.inlineEditableChild]: !!this.inlineEditableEl
      // `calcite-inline-editable` deprecated in v5.2.0, removal target v7.0.0
    })} value=${this.defaultValue ?? v} .disabled=${this.disabled} enterkeyhint=${this.el.enterKeyHint ?? v} inputmode=${(this.el.inputMode || "decimal") ?? v} @blur=${this.inputNumberBlurHandler} @focus=${this.inputNumberFocusHandler} @input=${this.inputNumberInputHandler} @keydown=${this.inputNumberKeyDownHandler} @keyup=${this.inputNumberKeyUpHandler} placeholder=${(this.placeholder || "") ?? v} .readOnly=${this.readOnly} .required=${this.required} tabindex=${(this.disabled || this.hasInlineEditContext && !this.inlineEditingEnabledInContext ? -1 : void 0) ?? v} type=text .value=${W(this.displayedValue ?? "")} ${x(this.childNumberRef)}>`);
    return this.interactiveContainer({ disabled: this.disabled, children: u`${this.labelText && oe({ labelText: this.labelText, onClick: this.onLabelClick, required: this.required, tooltipText: this.messages.required }) || ""}<div class=${o({
      [a.inputWrapper]: !0,
      [P.rtl]: e === "rtl",
      [a.hasSuffix]: this.suffixText,
      [a.hasPrefix]: this.prefixText,
      [a.clearable]: this.isClearable
    })} ${x(this.inputWrapperRef)}><div class=${o(a.wrapper)}>${this.loading ? t : null}${this.numberButtonType === "horizontal" && !this.readOnly ? s : null}${this.prefixText ? w : null}${this.requestedIcon ? l : null}${f}${this.isClearable ? i : null}${this.suffixText ? h : null}${this.numberButtonType === "horizontal" && !this.readOnly ? c : null}${this.numberButtonType === "vertical" && !this.readOnly ? b : null}</div>${this.selfManagedInlineEdit && u`<div class=${o(a.inlineEdit)}>${Y({ cancelEditingLabel: this.messages.cancelInlineEditing, confirmChangesLabel: this.messages.confirmInlineEditingChanges, enableEditingButtonRef: this.enableInlineEditingButtonRef, enableEditingLabel: this.messages.enableInlineEditing, inlineEditing: this.inlineEditing, loading: this.inlineEditingLoading, onCancelEditing: this.inlineEditCancelEditingHandler, onConfirmChanges: this.inlineEditConfirmChangesHandler, onEnableEditing: () => this.inlineEditManager.enable(Z.editButton), scale: this.scale, showControls: this.inlineEditing && !this.inlineEditControlsDisabled })}</div>` || ""}<div class=${o(a.actionWrapper)} ${x(this.actionWrapperRef)}><slot name=${pe.action}></slot></div></div>${this.validationMessage && this.status === "invalid" ? ce({ icon: this.validationIcon, id: S.validationMessage, message: this.validationMessage, scale: this.scale, status: this.status }) : null}` });
  }
}
A("calcite-input-number", ge);
export {
  ge as InputNumber
};
