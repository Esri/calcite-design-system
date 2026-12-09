import { createRef } from "lit/directives/ref.js";
import { literal } from "lit/static-html.js";
import {
  LitElement,
  property,
  h,
  method,
  state,
  JsxNode,
  LuminaJsx,
  stringOrBoolean,
} from "@arcgis/lumina";
import { useWatchAttributes } from "@arcgis/lumina/controllers";
import { resolveAriaLive } from "../../utils/aria";
import { getLabelText } from "../../utils/label";
import { useLabel } from "../../controllers/useLabel";
import { createObserver, updateRefObserver } from "../../utils/observers";
import { getIconScale } from "../../utils/component";
import { Appearance, AriaAttributesCamelCased, FlipContext, Kind, Scale, Width } from "../types";
import { IconName } from "../icon/types";
import { useT9n } from "../../controllers/useT9n";
import type { Label } from "../label/label";
import { hasVisibleContent } from "../../utils/dom";
import { useFocusable } from "../../controllers/useFocusable";
import { useInteractive } from "../../controllers/useInteractive";
import { useFormTrigger } from "../../controllers/useFormTrigger";
import T9nStrings from "./assets/t9n/messages.en.json";
import { ButtonAlignment } from "./types";
import { CSS } from "./resources";
import { styles } from "./button.scss";
import { toAriaBoolean } from "../../utils/aria";

declare global {
  interface DeclareElements {
    "calcite-button": Button;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-button-background-color": "*";
    /**
     * Specifies the component's border color.
     *
     * @public
     */
    "--calcite-button-border-color": "*";
    /**
     * Specifies the component's corner radius.
     *
     * @public
     */
    "--calcite-button-corner-radius": "*";
    /**
     * Specifies the component's `iconStart` and `iconEnd` color.
     *
     * @public
     */
    "--calcite-button-icon-color": "*";
    /**
     * Specifies the component's loader color.
     *
     * @public
     */
    "--calcite-button-loader-color": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-button-text-color": "*";
    /**
     * Specifies the component's shadow.
     *
     * @public
     */
    "--calcite-button-shadow": "*";
  }
}

/** @public */
interface ButtonSlots {
  /**
   * A slot for adding text.
   *
   * @public
   */
  "": Node[];
}

/**
 * @public
 * @privateRemarks
 *
 * Passing a 'href' will render an anchor link, instead of a button. Role will be set to link, or button, depending on this.
 *
 * It is the consumers responsibility to add aria information, rel, target, for links, and any button attributes for form submission
 *
 * @docGroup Buttons
 */
export class Button extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: ButtonSlots;

  //#endregion

  //#region Static Members

  static formAssociated = true;

  static override styles = styles;

  //#endregion

  //#region Private Properties

  attributeWatch = useWatchAttributes(["aria-expanded"], this.handleGlobalAttributesChanged);

  /** the rendered child element */
  private childEl?: HTMLElement;

  private contentRef = createRef<HTMLSpanElement>();

  labelEl?: Label["el"];

  /** watches for changing text content */
  private mutationObserver = createObserver("mutation", () => this.updateHasContent());

  private resizeObserver = createObserver("resize", () => this.setTooltipText());

  private focusSetter = useFocusable<this>()(this).setFocus;

  /**
   * Made into a prop for testing purposes only
   */
  messages = useT9n<typeof T9nStrings>();

  private interactiveContainer = useInteractive(this);

  //#endregion

  //#region State Properties

  /** determine if there is slotted content for styling purposes */
  @state() private hasContent = false;

  /** keeps track of the tooltipText */
  @state() tooltipText?: string;

  //#endregion

  //#region Public Properties

  /**
   * When `width` is not `"auto"`, specifies the alignment of the component's elements.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) alignment: ButtonAlignment = "center";

  /**
   * Specifies the appearance style of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) appearance: Extract<
    "outline" | "outline-fill" | "solid" | "transparent",
    Appearance
  > = "solid";

  /**
   * When specified, overrides the live region setting on the component's internal button or link.
   *
   * @public
   */
  @property() aria?: Partial<Pick<AriaAttributesCamelCased, "live">>;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) disabled = false;

  /**
   * Prompts the user to save the linked URL instead of navigating to it. Can be used with or without a value:
   * Without a value, the browser will suggest a filename/extension.
   *
   * @public
   * @see [MDN - Global download attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).
   */
  @property({ reflect: true, converter: stringOrBoolean, useDefault: true }) download:
    | string
    | boolean = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) form?: string;

  /**
   * Specifies the URL of the linked resource, which can be set as an absolute or relative path.
   *
   * @public
   */
  @property({ reflect: true }) href?: string;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconEnd?: IconName;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconFlipRtl?: FlipContext;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) iconStart?: IconName;

  /**
   * Specifies the kind of the component, which will apply to the border and background if applicable.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) kind: Extract<
    "brand" | "danger" | "inverse" | "neutral",
    Kind
  > = "brand";

  /**
   * @public
   * @copyDoc
   */
  @property() label?: string;

  /**
   * When `true`, a busy indicator is displayed.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) loading = false;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: typeof this.messages._overrides;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true }) name?: string;

  /**
   * Defines the relationship between the `href` value and the current document.
   *
   * @public
   * @see [MDN - rel](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel)
   */
  @property({ reflect: true }) rel?: string;

  /**
   * When `true`, adds a round style to the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) round = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Specifies if the component is a child of a `calcite-split-button`.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) splitChild: "primary" | "secondary" | false =
    false;

  /**
   * Specifies where to open the linked document defined in the `href` property.
   *
   * @public
   * @see [MDN - target](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#attr-target)
   */
  @property({ reflect: true }) target?: string;

  /**
   * Specifies the default behavior of the component.
   *
   * @public
   * @see [MDN - type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-type)
   */
  @property({ reflect: true, useDefault: true }) type: HTMLButtonElement["type"] = "button";

  /**
   * Specifies the width of the component.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) width: Extract<Width, "auto" | "half" | "full"> =
    "auto";

  //#endregion

  //#region Public Methods

  /**
   * Sets focus on the component.
   *
   * @public
   * @param options - When specified an optional object customizes the component's focusing process. When `preventScroll` is `true`, scrolling will not occur on the component.
   * @see [MDN - focus(options)](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus#options)
   */
  @method()
  async setFocus(options?: FocusOptions): Promise<void> {
    return this.focusSetter(() => this.childEl, options);
  }

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    useFormTrigger({ disabled: () => !!this.href })(this);
    useLabel(this);
  }

  override connectedCallback(): void {
    this.setupTextContentObserver();
  }

  async load(): Promise<void> {
    this.updateHasContent();
  }

  loaded(): void {
    this.setTooltipText();
  }

  override disconnectedCallback(): void {
    this.mutationObserver?.disconnect();
    this.resizeObserver?.disconnect();
  }

  //#endregion

  //#region Private Methods

  private handleGlobalAttributesChanged(): void {
    this.requestUpdate();
  }

  private updateHasContent() {
    this.hasContent = hasVisibleContent(this.el);
  }

  private setupTextContentObserver() {
    this.mutationObserver?.observe(this.el, { childList: true, subtree: true });
  }

  onLabelClick(): void {
    this.setFocus();
  }

  private setTooltipText(): void {
    const {
      contentRef: { value: contentEl },
    } = this;
    if (contentEl) {
      this.tooltipText =
        contentEl.offsetWidth < contentEl.scrollWidth ? this.el.innerText || undefined : undefined;
    }
  }

  private setChildEl(el: HTMLAnchorElement | HTMLButtonElement | undefined): void {
    updateRefObserver(this.resizeObserver, this.childEl, el);
    this.childEl = el;
  }

  //#endregion

  //#region Rendering

  override render(): JsxNode {
    const childElType = this.href ? "a" : "button";
    const DynamicHtmlTag = this.href
      ? (literal`a` as unknown as "a")
      : (literal`button` as unknown as `button`);
    const loaderNode = this.loading ? (
      <div class={CSS.buttonLoader}>
        <calcite-loader
          class={this.loading ? CSS.loadingIn : CSS.loadingOut}
          inline
          label={this.messages.loading}
          scale={this.scale === "l" ? "m" : "s"}
        />
      </div>
    ) : null;
    const noStartEndIcons = !this.iconStart && !this.iconEnd;

    const iconStartEl = (
      <calcite-icon
        class={{ [CSS.icon]: true, [CSS.iconStart]: true }}
        flipRtl={this.iconFlipRtl === "start" || this.iconFlipRtl === "both"}
        icon={this.iconStart}
        scale={getIconScale(this.scale)}
      />
    );

    const iconEndEl = (
      <calcite-icon
        class={{ [CSS.icon]: true, [CSS.iconEnd]: true }}
        flipRtl={this.iconFlipRtl === "end" || this.iconFlipRtl === "both"}
        icon={this.iconEnd}
        scale={getIconScale(this.scale)}
      />
    );

    const contentEl = (
      <span class={CSS.content} ref={this.contentRef}>
        <slot />
      </span>
    );

    return (
      <this.interactiveContainer disabled={this.disabled}>
        <DynamicHtmlTag
          ariaBusy={toAriaBoolean(this.loading, undefined)}
          ariaExpanded={
            this.el.ariaExpanded
              ? (this.el.ariaExpanded as LuminaJsx.HTMLElementTags["button"]["ariaExpanded"])
              : undefined
          }
          ariaLabel={!this.loading ? getLabelText(this) || undefined : this.messages.loading}
          ariaLive={resolveAriaLive(this.aria?.live)}
          class={{
            [CSS.buttonPadding]: noStartEndIcons,
            [CSS.buttonPaddingShrunk]: !noStartEndIcons,
            [CSS.contentSlotted]: this.hasContent,
            [CSS.iconStartEmpty]: !this.iconStart,
            [CSS.iconEndEmpty]: !this.iconEnd,
          }}
          data-testid="button-control"
          disabled={childElType === "button" ? this.disabled : undefined}
          download={
            childElType === "a"
              ? this.download === true || this.download === ""
                ? ""
                : this.download || undefined
              : undefined
          }
          href={childElType === "a" ? this.href : undefined}
          name={childElType === "button" ? this.name : undefined}
          ref={this.setChildEl}
          rel={childElType === "a" ? this.rel : undefined}
          tabIndex={this.disabled ? -1 : undefined}
          target={childElType === "a" ? this.target : undefined}
          title={this.tooltipText}
          type={childElType === "button" ? this.type : undefined}
        >
          {loaderNode}
          {this.iconStart ? iconStartEl : null}
          {this.hasContent ? contentEl : null}
          {this.iconEnd ? iconEndEl : null}
        </DynamicHtmlTag>
      </this.interactiveContainer>
    );
  }

  //#endregion
}
