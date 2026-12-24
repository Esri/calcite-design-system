import "../components/block-section/block-section";
import { html } from "../tests/utils/formatting";

export const blockSectionTokens = {
  calciteBlockSectionBackgroundColor: "",
  calciteBlockSectionBorderColor: "",
  calciteBlockSectionContentSpace: "",
  calciteBlockSectionHeaderTextColor: "",
  calciteBlockSectionHeaderTextColorHover: "",
  calciteBlockSectionTextColor: "",
};

export const blockSection = html`
  <calcite-block-section text="Planes" expanded icon-end="pen" icon-start="pen" text="a block-section">
    <p>Block section content</p>
  </calcite-block-section>
`;
