import { html } from "../../../support/formatting";

export default {
  title: "Components/ListItem",
};

export const noContent = (): string => html`<calcite-list-item></calcite-list-item>`;

export const slottedContentWithLabelAndDescription = (): string => html`
  <calcite-list-item description="test" label="test">
    <div slot="content">My custom content</div>
  </calcite-list-item>
  <calcite-list-item label="test">
    <div slot="content">My custom content</div>
    <div slot="description">description</div>
  </calcite-list-item>
`;
