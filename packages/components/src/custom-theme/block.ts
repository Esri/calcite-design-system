import "../components/block/block";
import "../components/icon/icon";
import { html } from "../tests/utils/formatting";

export const blockTokens = {
  calciteBlockBorderColor: "",
  calciteBlockContentSpace: "",
  calciteBlockBackgroundColor: "",
  calciteBlockHeaderBackgroundColor: "",
  calciteBlockHeaderBackgroundColorHover: "",
  calciteBlockHeadingTextColor: "",
  calciteBlockDescriptionTextColor: "",
  calciteBlockIconColor: "",
  calciteBlockIconColorHover: "",
  calciteBlockIconStartColor: "",
  calciteBlockIconEndColor: "",
  calciteBlockCollapsibleIconColor: "",
  calciteBlockCollapsibleIconColorHover: "",
};

export const block = html` <calcite-block
  heading="heading"
  description="description"
  expanded
  expandable
  icon-end="pen"
  icon-start="pen"
>
  <calcite-icon icon="compass" slot="content-start"></calcite-icon>
  <div>content</div>
</calcite-block>`;
