import { html } from "../tests/utils/formatting";
import "../components/icon/icon";
import "../components/input-text/input-text";

export const inputText = html`<calcite-input-text placeholder="Placeholder" scale="m" label-text="Label text" required>
  <calcite-icon slot="label-content" icon="banana" scale="m"></calcite-icon>
</calcite-input-text>`;
