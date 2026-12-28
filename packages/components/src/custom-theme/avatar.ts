import "../components/avatar/avatar";
import { html } from "../tests/utils/formatting";

export const avatarTokens = {
  calciteAvatarCornerRadius: "",
  calciteAvatarColor: "",
  calciteAvatarBackgroundColor: "",
};

export const avatarInitials = html`<calcite-avatar full-name="Urbano Monti"></calcite-avatar>`;
export const avatarIcon = html`<calcite-avatar user-id="umonti"></calcite-avatar>`;
export const avatarThumbnail = html`<calcite-avatar
  thumbnail="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAIAQMAAAD+wSzIAAAABlBMVEX///+/v7+jQ3Y5AAAADklEQVQI12P4AIX8EAgALgAD/aNpbtEAAAAASUVORK5CYII"
></calcite-avatar>`;
