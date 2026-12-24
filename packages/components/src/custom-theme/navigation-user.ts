import "../components/navigation-user/navigation-user";
import { html } from "../tests/utils/formatting";
import { boolean } from "../../.storybook/utils";

export const navigationUserTokens = {
  calciteNavigationAccentColor: "",
  calciteNavigationUserBackgroundColor: "",
  calciteNavigationUserAvatarCornerRadius: "",
  calciteNavigationUserAvatarColor: "",
  calciteNavigationUserFullNameTextColor: "",
  calciteNavigationUserUserNameTextColor: "",
};

const navigationUser = (active = false): string => html`
  <calcite-navigation-user
    full-name="Wendell Berry"
    username="w_berry"
    ${boolean("active", active)}
  ></calcite-navigation-user>
`;

export const navigationUsers = html`${navigationUser(true)} ${navigationUser()}`;
