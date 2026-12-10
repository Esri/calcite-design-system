import { createRef } from "lit/directives/ref.js";
import {
  LitElement,
  property,
  createEvent,
  Fragment,
  h,
  method,
  state,
  JsxNode,
} from "@arcgis/lumina";
import { useDirection } from "@arcgis/lumina/controllers";
import { FlipContext, Layout, Scale } from "../types";
import { Direction, slotChangeGetAssignedElements } from "../../utils/dom";
import { getIconScale } from "../../utils/component";
import { CSS_UTILITY } from "../../utils/resources";
import { IconName } from "../icon/types";
import type { Action } from "../action/action";
import { useFocusable } from "../../controllers/useFocusable";
import { CSS, SLOTS, ICONS } from "./resources";
import T9nStrings from "../menu/assets/t9n/messages.en.json";
import { styles } from "./menu-item.scss";

declare global {
  interface DeclareElements {
    "calcite-menu-item": MenuItem;
  }
}

declare module "@arcgis/lumina" {
  interface DeclareCssProperties {
    /**
     * When `active`, specifies the component's border color.
     *
     * @public
     */
    "--calcite-menu-item-accent-color": "*";
    /**
     * Specifies the component's background color.
     *
     * @public
     */
    "--calcite-menu-background-color": "*";
    /**
     * Specifies the submenu's border color.
     *
     * @public
     */
    "--calcite-menu-item-sub-menu-border-color": "*";
    /**
     * Specifies the submenu's border radius.
     *
     * @public
     */
    "--calcite-menu-item-sub-menu-corner-radius": "*";
    /**
     * Specifies the component's text color.
     *
     * @public
     */
    "--calcite-menu-text-color": "*";
  }
}

/** @public */
interface MenuItemSlots {
  /**
   * A slot for adding `calcite-menu-item`s in a submenu.
   *
   * @public
   */
  "submenu-item": Node[];
}

/**
 * @public
 * @docGroup Menu
 * @parent calcite-menu
 */
export class MenuItem extends LitElement {
  //#region Type-only metadata members

  /** @public */
  override ["@slots"]!: MenuItemSlots;

  //#endregion

  //#region Static Members

  static override styles = styles;

  //#endregion

  //#region Private Properties

  private anchorRef = createRef<HTMLAnchorElement>();

  private direction = useDirection();

  private dropdownActionRef = createRef<Action["el"]>();

  private isFocused = false;

  private focusSetter = useFocusable<this>()(this).setFocus;

  //#endregion

  //#region State Properties

  @state() hasSubmenu = false;

  @state() submenuItems?: MenuItem["el"][];

  //#endregion

  //#region Public Properties

  /**
   * When `true`, the component is highlighted.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) active = false;

  /**
   * When `true`, the component displays a breadcrumb trail for use as a navigational aid.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) breadcrumb = false;

  /**
   * Specifies the URL destination of the component, which can be set as an absolute or relative path.
   *
   * @public
   */
  @property() href?: string;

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

  @property({ useDefault: true }) isTopLevelItem = false;

  /**
   * @public
   * @copyDoc
   * @required
   */
  @property() label!: string;

  @property({ reflect: true }) layout!: Layout;

  /**
   * @public
   * @copyDoc
   */
  @property() messageOverrides?: Partial<Pick<typeof T9nStrings, "open" | "submenu">>;

  /** @internal */
  @property({ attribute: false }) internalMessages?: Partial<
    Pick<typeof T9nStrings, "open" | "submenu">
  >;

  /** @internal */
  @property({ attribute: false }) internalMessageOverrides?: Partial<
    Pick<typeof T9nStrings, "open" | "submenu">
  >;

  /**
   * When `true`, the component will display any slotted `calcite-menu-item` in an open overflow menu.
   *
   * @public
   */
  @property({ reflect: true, useDefault: true }) open = false;

  /**
   * @public
   * @copyDoc
   */
  @property({ reflect: true, useDefault: true }) scale: Scale = "m";

  /**
   * Defines the relationship between the `href` value and the current document.
   *
   * @public
   * @see [MDN - rel](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel)
   */
  @property({ reflect: true }) rel?: string;

  /**
   * Specifies where to open the linked document defined in the `href` property.
   *
   * @public
   * @see [MDN - target](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#attr-target)
   */
  @property({ reflect: true }) target?: string;

  /**
   * Specifies the text to display.
   *
   * @public
   */
  @property() text?: string;

  @property() topLevelMenuLayout?: Layout;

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
    return this.focusSetter(() => this.anchorRef.value, options);
  }

  //#endregion

  //#region Events

  /**
   * Emits when the component is selected.
   *
   * @public
   */
  calciteMenuItemSelect = createEvent();

  //#endregion

  //#region Lifecycle

  constructor() {
    super();
    this.listen("focusout", this.handleFocusOut);
    this.listen("blur", this.blurHandler);
    this.listen("focus", this.focusHandler);
  }

  load(): void {
    this.listenOn(document, "click", this.handleClickOut);
  }

  override disconnectedCallback(): void {
    this.internalMessages = undefined;
    this.internalMessageOverrides = undefined;
  }

  //#endregion

  //#region Private Methods

  private handleClickOut(event: Event): void {
    if (
      this.topLevelMenuLayout !== "vertical" &&
      this.hasSubmenu &&
      this.open &&
      !event.composedPath().includes(this.el)
    ) {
      this.open = false;
    }
  }

  private handleFocusOut(event: FocusEvent): void {
    if (
      this.topLevelMenuLayout !== "vertical" &&
      !this.el.contains(event.relatedTarget as Element)
    ) {
      this.open = false;
    }
  }

  private blurHandler(): void {
    this.isFocused = false;
  }

  private clickHandler(event: MouseEvent): void {
    if (
      (this.href && event.target === this.dropdownActionRef.value) ||
      (!this.href && this.hasSubmenu)
    ) {
      this.open = !this.open;
    }
    this.selectMenuItem(event);
  }

  private focusHandler(event: FocusEvent): void {
    const target = event.target as MenuItem["el"];
    this.isFocused = true;
    if (target.open && !this.open) {
      target.open = false;
    }
  }

  private handleMenuItemSlotChange(event: Event): void {
    this.submenuItems = slotChangeGetAssignedElements<MenuItem["el"]>(event);
    this.submenuItems.forEach((item) => {
      if (!item.topLevelMenuLayout) {
        item.topLevelMenuLayout = this.topLevelMenuLayout;
      }
    });
    this.hasSubmenu = this.submenuItems.length > 0;
  }

  private async keyDownHandler(event: KeyboardEvent): Promise<void> {
    const { hasSubmenu, href, layout, open } = this;
    const key = event.key;
    const targetIsDropdown = event.target === this.dropdownActionRef.value;

    if (event.defaultPrevented) {
      return;
    }

    if (key === " " || key === "Enter") {
      if (hasSubmenu && (!href || (href && targetIsDropdown))) {
        this.open = !open;
      }
      if (!(href && targetIsDropdown) && key !== "Enter") {
        this.selectMenuItem(event);
      }
      if (key === " " || (href && targetIsDropdown)) {
        event.preventDefault();
      }
    } else if (key === "Escape") {
      if (open) {
        this.open = false;
        event.preventDefault();
        return;
      }
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      if ((targetIsDropdown || !href) && hasSubmenu && !open && layout === "horizontal") {
        this.open = true;
        event.preventDefault();
        return;
      }
    } else if (key === "ArrowRight") {
      if ((targetIsDropdown || !href) && hasSubmenu && !open && layout === "vertical") {
        this.open = true;
        event.preventDefault();
        return;
      }
    }
  }

  private selectMenuItem(event: MouseEvent | KeyboardEvent): void {
    if (event.target !== this.dropdownActionRef.value) {
      this.calciteMenuItemSelect.emit();
    }
  }

  //#endregion

  //#region Rendering

  private renderIconStart(): JsxNode {
    return (
      <calcite-icon
        class={`${CSS.icon} ${CSS.iconStart}`}
        flipRtl={this.iconFlipRtl === "start" || this.iconFlipRtl === "both"}
        icon={this.iconStart}
        key={CSS.iconStart}
        scale={getIconScale(this.scale)}
      />
    );
  }

  private renderIconEnd(): JsxNode {
    return (
      <calcite-icon
        class={`${CSS.icon} ${CSS.iconEnd}`}
        flipRtl={this.iconFlipRtl === "end" || this.iconFlipRtl === "both"}
        icon={this.iconEnd}
        key={CSS.iconEnd}
        scale={getIconScale(this.scale)}
      />
    );
  }

  private renderBreadcrumbIcon(dir: Direction): JsxNode {
    return (
      <calcite-icon
        class={`${CSS.icon} ${CSS.iconBreadcrumb}`}
        icon={dir === "rtl" ? ICONS.chevronLeft : ICONS.chevronRight}
        key={CSS.iconBreadcrumb}
        scale={getIconScale(this.scale)}
      />
    );
  }

  private renderDropdownIcon(dir: Direction): JsxNode {
    const dirChevron = dir === "rtl" ? "chevron-left" : "chevron-right";
    return (
      <calcite-icon
        class={`${CSS.icon} ${CSS.iconDropdown}`}
        icon={
          this.topLevelMenuLayout === "vertical" || this.isTopLevelItem
            ? this.open
              ? ICONS.chevronUp
              : ICONS.chevronDown
            : dirChevron
        }
        key={CSS.iconDropdown}
        scale={getIconScale(this.scale)}
      />
    );
  }

  private renderDropdownAction(dir: Direction): JsxNode {
    const dirChevron = dir === "rtl" ? "chevron-left" : "chevron-right";
    const open =
      this.messageOverrides?.open ??
      (this.internalMessages && this.internalMessageOverrides?.open) ??
      this.internalMessages?.open ??
      T9nStrings.open;
    return (
      <calcite-action
        aria={{ expanded: this.open }}
        class={CSS.dropdownAction}
        icon={
          this.topLevelMenuLayout === "vertical" || this.isTopLevelItem
            ? this.open
              ? ICONS.chevronUp
              : ICONS.chevronDown
            : dirChevron
        }
        key={CSS.dropdownAction}
        onClick={this.clickHandler}
        onKeyDown={this.keyDownHandler}
        ref={this.dropdownActionRef}
        scale={this.scale}
        text={open}
      />
    );
  }

  private renderSubmenuItems(dir: Direction): JsxNode {
    const submenu =
      this.messageOverrides?.submenu ??
      (this.internalMessages && this.internalMessageOverrides?.submenu) ??
      this.internalMessages?.submenu ??
      T9nStrings.submenu;
    return (
      <calcite-menu
        class={{
          [CSS.dropdownMenuItems]: true,
          [CSS.open]: this.open,
          [CSS.nested]: !this.isTopLevelItem,
          [CSS_UTILITY.rtl]: dir === "rtl",
          [CSS.dropdownVertical]: this.topLevelMenuLayout === "vertical",
        }}
        label={submenu}
        layout="vertical"
        messageOverrides={this.internalMessageOverrides}
        role="menu"
        scale={this.scale}
      >
        <slot name={SLOTS.submenuItem} onSlotChange={this.handleMenuItemSlotChange} />
      </calcite-menu>
    );
  }

  private renderHrefIcon(dir: Direction): JsxNode {
    return (
      <calcite-icon
        class={CSS.hoverHrefIcon}
        icon={dir === "rtl" ? ICONS.arrowLeft : ICONS.arrowRight}
        key={CSS.hoverHrefIcon}
        scale={getIconScale(this.scale)}
      />
    );
  }

  private renderItemContent(dir: Direction): JsxNode {
    const hasHref = this.href && (this.topLevelMenuLayout === "vertical" || !this.isTopLevelItem);
    const hasDropdownIcon = !this.href && this.hasSubmenu;
    return (
      <>
        {this.iconStart && this.renderIconStart()}
        <div class={CSS.textContainer}>
          <span>{this.text}</span>
        </div>
        {hasHref && this.renderHrefIcon(dir)}
        {this.iconEnd && this.renderIconEnd()}
        {this.breadcrumb ? this.renderBreadcrumbIcon(dir) : null}
        {hasDropdownIcon ? this.renderDropdownIcon(dir) : null}
      </>
    );
  }

  override render(): JsxNode {
    const dir = this.direction;
    return (
      <li
        class={{
          [CSS.container]: true,
          [CSS.isParentVertical]: this.topLevelMenuLayout === "vertical",
        }}
        role="none"
      >
        <div class={CSS.itemContent}>
          <a
            ariaCurrent={this.isFocused ? "page" : false}
            ariaExpanded={this.open}
            ariaHasPopup={this.hasSubmenu}
            ariaLabel={this.label}
            class={{
              [CSS.layoutVertical]: this.layout === "vertical",
              [CSS.content]: true,
            }}
            href={this.href}
            onClick={this.clickHandler}
            onKeyDown={this.keyDownHandler}
            ref={this.anchorRef}
            rel={this.rel}
            role="menuitem"
            tabIndex={this.isTopLevelItem ? 0 : -1}
            target={this.target}
          >
            {this.renderItemContent(dir)}
          </a>
          {this.href && this.hasSubmenu ? this.renderDropdownAction(dir) : null}
        </div>
        {this.renderSubmenuItems(dir)}
      </li>
    );
  }

  //#endregion
}
