import { LitElement, property, h, state, JsxNode } from "@arcgis/lumina";
import { createRef } from "lit/directives/ref.js";
import { createObserver } from "../../utils/observers";
import { Scale } from "../types";
import { slotChangeHasContent } from "../../utils/dom";
import { useT9n } from "../../controllers/useT9n";
import type { Loader } from "../loader/loader";
import { CSS, BREAKPOINTS } from "./resources";
import type CommonT9nStrings from "../../../assets/common/t9n/messages.en.json";
import { styles } from "./scrim.scss";

declare global {
  interface DeclareElements {
    "calcite-scrim": Scrim;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-scrim-background": "*";
    /**
     * Specifies the size of the loading indicator. When omitted, the size adapts to the component's dimensions.
     *
     * @public
     */
    "--calcite-scrim-loader-size": "*";
  }
}

/** @public */
interface ScrimSlots {
  /**
   * A slot for adding custom content, primarily loading information.
   *
   * @public
   */
  "": Node[];
}

/** @public */
export class Scrim extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ScrimSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private loaderRef = createRef<Loader["el"]>();

  private resizeObserver = createObserver("resize", () => this.handleResize());

  /**
   * Made into a prop for testing purposes only
   */
  messagesCommon = useT9n<typeof CommonT9nStrings>({ name: "common" });

  //#endregion

  //#region State Properties

  @state() hasContent = false;

  @state() autoLoaderScale?: Scale;

  //#endregion

  //#region Public Properties

  /**
   * Specifies the text displayed by the loader.
   *
   * @public
   */
  @property() loaderText?: string;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: Pick<typeof this.messagesCommon._overrides, "loading">;
  /**
   * When `true`, a busy indicator is displayed.
   *
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) loading = false;

  //#endregion

  //#region Lifecycle

  override connectedCallback(): void {
    this.resizeObserver?.observe(this.el);
  }

  override disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
  }

  //#endregion

  //#region Private Methods

  private handleDefaultSlotChange(event: Event): void {
    this.hasContent = slotChangeHasContent(event);
  }

  private getScale(size: number): Scale {
    if (size < BREAKPOINTS.s) {
      return "s";
    } else if (size >= BREAKPOINTS.l) {
      return "l";
    } else {
      return "m";
    }
  }

  private handleResize(): void {
    const { el } = this;

    this.autoLoaderScale = this.getScale(Math.min(el.clientHeight, el.clientWidth) ?? 0);
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const { hasContent, loaderText, loading, messagesCommon } = this;
    const loaderScale = this.autoLoaderScale;

    return (
      <div class={CSS.scrim}>
        {loading && loaderScale ? (
          <calcite-loader
            label={messagesCommon.loading}
            ref={this.loaderRef}
            scale={loaderScale}
            text={loaderText}
          />
        ) : null}
        <div class={CSS.content} hidden={!hasContent}>
          <slot onSlotChange={this.handleDefaultSlotChange} />
        </div>
      </div>
    );
  }

  //#endregion
}
