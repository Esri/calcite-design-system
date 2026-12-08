import { PropertyValues } from "lit";
import { LitElement, property, createEvent, h, method, state, JsxNode } from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { useDirection } from "@arcgis/lumina/controllers";
import {
  defaultOffsetDistance,
  FloatingCSS,
  type FloatingLayout,
  type FloatingUIComponent,
  type LogicalPlacement,
  type OverlayPositioning,
  type ReferenceElement,
  useFloatingUi,
} from "../../controllers/useFloatingUi";
import { toggleOpenClose } from "../../utils/openCloseComponent";
import { FloatingArrow } from "../functional/FloatingArrow";
import { Scale } from "../types";
import { useTopLayer } from "../../controllers/useTopLayer";
import {
  ReferenceElementComponent,
  ReferenceElementType,
  useReferenceElement,
} from "../../controllers/useReferenceElement";
import { referenceElementManager } from "../../controllers/useReferenceElement/manager";
import { CSS } from "./resources";
import { styles } from "./tooltip.scss";

declare global {
  interface DeclareElements {
    "calcite-tooltip": Tooltip;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-tooltip-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-tooltip-border-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-tooltip-corner-radius": "*";
    /**
     * Specifies the component's maximum width.
     *
     * @public
     */
    "--calcite-tooltip-max-size-x": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-tooltip-text-color": "*";
  }
}

/** @public */
interface TooltipSlots {
  /**
   * A slot for adding text.
   *
   * @public
   */
  "": Node[];
}

const manager = referenceElementManager({ hover: true });

/** @public */
export class Tooltip extends LitElement implements FloatingUIComponent, ReferenceElementComponent {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: TooltipSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private arrowRef = createRef<SVGSVGElement>();

  direction = useDirection();

  floatingEl?: HTMLDivElement;

  private floatingUi = useFloatingUi<this>({
    arrowEl: this.arrowRef,
    type: "tooltip",
  })(this);

  referenceElementType: ReferenceElementType = "hover";

  referenceElementController = useReferenceElement({ manager })(this);

  transitionProp = "opacity" as const;

  transitionRef = createRef<HTMLDivElement>();

  private topLayer = useTopLayer<this>({
    disabledOverride: () => this.open && !this.referenceEl,
    target: () => this.floatingEl,
  })(this);

  //#endregion

  //#region State Properties

  @state() floatingLayout: FloatingLayout = "vertical";

  @state() referenceEl?: ReferenceElement;

  //#endregion

  //#region Public Properties

  /**
   * Closes the component when the `referenceElement` is clicked.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) closeOnClick = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, type: Number, useDefault: true }) offsetDistance =
    defaultOffsetDistance;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) offsetSkidding = 0;

  /**
   * When `true`, the component is open.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) open = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) overlayPositioning: OverlayPositioning =
    "absolute";

  /**
   * Determines where the component will be positioned relative to the `referenceElement`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) placement: LogicalPlacement = "auto";

  /**
   * When `true`, removes the caret pointer.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) pointerDisabled = false;

  /**
   * @public
   * @copyDoc
   */
  @property() referenceElement: ReferenceElement | string | undefined;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * @public
   * @copyDoc
   * @see [MDN - Top Layer](https://developer.mozilla.org/en-US/docs/Glossary/Top_layer)
   */
  @property({ reflect: true, useDefault: true }) topLayerDisabled = false;

  //#endregion

  //#region Public Methods

  /**
   * @public
   * @copyDoc
   * @param delayed
   */
  @method()
  async reposition(delayed = false): Promise<void> {
    return this.floatingUi.reposition(delayed);
  }

  //#endregion

  //#region Events

  /**
   * Fires when the component is requested to be closed and before the closing transition begins.
   *
   * @public
   */
  calciteTooltipBeforeClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is added to the DOM but not rendered, and before the opening transition begins.
   *
   * @public
   */
  calciteTooltipBeforeOpen = createEvent({ cancelable: false });

  /**
   * Fires when the component is closed and animation is complete.
   *
   * @public
   */
  calciteTooltipClose = createEvent({ cancelable: false });

  /**
   * Fires when the component is open and animation is complete.
   *
   * @public
   */
  calciteTooltipOpen = createEvent({ cancelable: false });

  //#endregion

  //#region Lifecycle

  override willUpdate(changes: PropertyValues<this>): void {
    /* TODO: [MIGRATION] First time Lit calls willUpdate(), changes will include not just properties provided by the user, but also any default values your component set.
    To account for this semantics change, the checks for (this.hasUpdated || value != defaultValue) was added in this method
    Please refactor your code to reduce the need for this check.
    Docs: https://webgis.esri.com/arcgis-components/?path=/docs/lumina-transition-from-stencil--docs#watching-for-property-changes */
    if (
      (changes.has("offsetDistance") &&
        (this.hasUpdated || this.offsetDistance !== defaultOffsetDistance)) ||
      (changes.has("offsetSkidding") && (this.hasUpdated || this.offsetSkidding !== 0)) ||
      (changes.has("overlayPositioning") &&
        (this.hasUpdated || this.overlayPositioning !== "absolute")) ||
      (changes.has("placement") && (this.hasUpdated || this.placement !== "auto"))
    ) {
      this.reposition(true);
    }

    if (
      changes.has("open") &&
      changes.get("open") !== this.open &&
      (this.hasUpdated || this.open !== false)
    ) {
      this.openHandler();
    }

    if (changes.has("referenceElement") && !this.referenceElement && this.open) {
      this.topLayer.hide();
    }
  }

  override updated(changes: PropertyValues<this>): void {
    if (changes.has("referenceEl")) {
      this.floatingUi.connect();
    }
  }

  //#endregion

  //#region Private Methods

  private openHandler(): void {
    toggleOpenClose(this);
    this.reposition(true);
  }

  onBeforeOpen(): void {
    this.calciteTooltipBeforeOpen.emit();
    this.topLayer.show();
  }

  onOpen(): void {
    this.calciteTooltipOpen.emit();
  }

  onBeforeClose(): void {
    this.calciteTooltipBeforeClose.emit();
  }

  onClose(): void {
    this.calciteTooltipClose.emit();
    this.floatingUi.hide();
    this.topLayer.hide();
  }

  private setFloatingEl(el: HTMLDivElement): void {
    this.floatingEl = el;
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { referenceEl, open, pointerDisabled, floatingLayout } = this;
    const displayed = referenceEl && open;
    const hidden = !displayed;
    const arrowNode = !pointerDisabled ? (
      <FloatingArrow floatingLayout={floatingLayout} key="floating-arrow" ref={this.arrowRef} />
    ) : null;
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, replace "=" here with "??=" */
    this.el.inert = hidden;
    /* TODO: [MIGRATION] This used <Host> before. In Stencil, <Host> props overwrite user-provided props. If you don't wish to overwrite user-values, replace "=" here with "??=" */
    this.el.role = "tooltip";

    return (
      <div class={CSS.positionContainer} popover="manual" ref={this.setFloatingEl}>
        <div
          class={{
            [FloatingCSS.animation]: true,
            [FloatingCSS.animationActive]: displayed,
          }}
          ref={this.transitionRef}
        >
          {arrowNode}
          <div class={CSS.container}>
            <slot />
          </div>
        </div>
      </div>
    );
  }

  //#endregion
}
