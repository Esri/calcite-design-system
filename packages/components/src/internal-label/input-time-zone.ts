import { html } from "../tests/utils/formatting";
import "../components/icon/icon";
import "../components/input-time-zone/input-time-zone";

export const inputTimeZone = html`<calcite-input-time-zone scale="m" label-text="Label text" required
  ><calcite-icon slot="label-content" icon="banana" scale="m"></calcite-icon
></calcite-input-time-zone>`;
