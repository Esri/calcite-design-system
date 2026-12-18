import "../components/accordion-item/accordion-item";
import { placeholderImage } from "../../.storybook/placeholder-image";
import { html } from "../tests/utils/formatting";

export const accordionItemTokens = {
  calciteAccordionItemContentSpace: "",
  calciteAccordionItemExpandIconColor: "",
  calciteAccordionItemHeaderBackgroundColor: "",
  calciteAccordionItemHeadingTextColor: "",
  calciteAccordionItemEndIconColor: "",
  calciteAccordionItemStartIconColor: "",
};

export const accordionItem = (idx: number): string =>
  html`<calcite-accordion-item
    icon-end="car"
    icon-start="layers"
    heading="${idx === 0 ? "Accordion Item" : `Accordion Item ${idx + 1}`}"
    ><img src="${placeholderImage({ width: 100, height: 50 })}" />
  </calcite-accordion-item>`;
