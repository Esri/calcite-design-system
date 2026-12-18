import { iconNames } from "../../../.storybook/helpers";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { Notice } from "./notice";
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../link/link"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "./notice"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { appearance, scale, kind } = ATTRIBUTES;
const widthOptions: Notice["width"][] = ["auto", "full"];

interface NoticeStoryArgs extends Pick<Notice, "appearance" | "closable" | "icon" | "kind" | "open" | "width"> {
  showIcon: boolean;
  noticeScale: string;
  actionScale: string;
}

export default {
  title: "Components/Notice",
  args: {
    showIcon: true,
    open: true,
    closable: true,
    appearance: "outline-fill",
    noticeScale: scale.defaultValue,
    width: widthOptions[0],
    kind: kind.defaultValue,
    icon: iconNames[0],
    actionScale: scale.defaultValue,
  },
  argTypes: {
    noticeScale: {
      options: scale.values,
      control: { type: "select" },
    },
    width: {
      options: widthOptions,
      control: { type: "select" },
    },
    kind: {
      options: kind.values.filter((option) => option !== "inverse" && option !== "neutral"),
      control: { type: "select" },
    },
    appearance: {
      options: appearance.values.filter((option) => option === "outline-fill" || option === "transparent"),
      control: { type: "select" },
    },
    icon: {
      options: iconNames,
      control: { type: "select" },
    },
    actionScale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
};

export const simple = (args: NoticeStoryArgs): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice
      ${boolean("icon", args.showIcon)}
      ${boolean("open", args.open)}
      ${boolean("closable", args.closable)}
      scale="${args.noticeScale}"
      width="${args.width}"
      kind="${args.kind}"
      appearance="${args.appearance}"
      ${optionalAttribute("icon", args.icon)}
    >
      <div slot="title">Your settings area has changed</div>
      <div slot="message">Look around and let us know what you think</div>
      <calcite-link slot="link" title="my action" href="http://google.com">Learn more</calcite-link>
      <calcite-action label="Retry" icon="reset" scale="${args.actionScale}" slot="actions-end"></calcite-action>
    </calcite-notice>
  </div>
`;

export const linkNoHref = (args: NoticeStoryArgs): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice
      ${boolean("icon", args.showIcon)}
      ${boolean("open", args.open)}
      ${boolean("closable", args.closable)}
      scale="${args.noticeScale}"
      width="${args.width}"
      kind="${args.kind}"
      ${optionalAttribute("icon", args.icon)}
    >
      <div slot="title">Your settings area has changed</div>
      <div slot="message">Look around and let us know what you think</div>
      <calcite-link slot="link" title="my action">Learn more</calcite-link>
      <calcite-action label="Retry" icon="reset" scale="${args.actionScale}" slot="actions-end"></calcite-action>
    </calcite-notice>
  </div>
`;

export const longLinkText = (args: NoticeStoryArgs): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice
      ${boolean("icon", args.showIcon)}
      ${boolean("open", args.open)}
      ${boolean("closable", args.closable)}
      scale="${args.noticeScale}"
      width="${args.width}"
      kind="${args.kind}"
      ${optionalAttribute("icon", args.icon)}
    >
      <div slot="title">Your settings area has changed</div>
      <div slot="message">Look around and let us know what you think</div>
      <calcite-link slot="link" title="my action" href="http://google.com"
        >Lorem ipsum odor amet, consectetur adipiscing elit. Egestas magnis porta tristique</calcite-link
      >
      <calcite-action label="Retry" icon="reset" scale="${args.actionScale}" slot="actions-end"></calcite-action>
    </calcite-notice>
  </div>
`;

export const longLinkTextNoHref = (args: NoticeStoryArgs): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice
      ${boolean("icon", args.showIcon)}
      ${boolean("open", args.open)}
      ${boolean("closable", args.closable)}
      scale="${args.noticeScale}"
      width="${args.width}"
      kind="${args.kind}"
      ${optionalAttribute("icon", args.icon)}
    >
      <div slot="title">Your settings area has changed</div>
      <div slot="message">Look around and let us know what you think</div>
      <calcite-link slot="link" title="my action"
        >Lorem ipsum odor amet, consectetur adipiscing elit. Egestas magnis porta tristique</calcite-link
      >
      <calcite-action label="Retry" icon="reset" scale="${args.actionScale}" slot="actions-end"></calcite-action>
    </calcite-notice>
  </div>
`;

export const customIcon = (args: NoticeStoryArgs): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice ${optionalAttribute("icon", args.icon)} open closable scale="m" width="auto" kind="brand">
      <div slot="title">Your settings area has changed</div>
      <div slot="message">Look around and let us know what you think</div>
      <calcite-link slot="link" title="my action">Learn more</calcite-link>
    </calcite-notice>
  </div>
`;

export const withAction = (): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice icon open scale="m" width="auto" kind="danger">
      <div slot="title">Notice with action</div>
      <div slot="message">This shows a notice with a custom action</div>
      <calcite-action label="Retry" icon="reset" scale="m" slot="actions-end"></calcite-action>
    </calcite-notice>
  </div>
`;

export const darkModeRTL = (): string => html`
  <div style="width:600px;max-width:100%;text-align:center;">
    <calcite-notice dir="rtl" class="calcite-mode-dark" icon open scale="m" width="auto" kind="danger">
      <div slot="title">This is a destructive action</div>
      <div slot="message">Be sure you know what you are doing, folks.</div>
    </calcite-notice>
  </div>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

const appearances: Notice["appearance"][] = ["outline-fill", "transparent"];
const kinds: Notice["kind"][] = ["brand", "neutral", "danger", "info", "success", "warning"];

const allKindsAndAppearancesHTML = (kind: Notice["kind"], appearance: Notice["appearance"]): string => `
  <div class="story-container"> 
  <calcite-notice open kind="${kind}" appearance="${appearance}" icon closable>
        <div slot="title">Try this trick next time</div>
        <div slot="message">Level up your skills - Select and take action on multiple layers at once.</div>
        <calcite-link slot="link" title="my action"> Read more </calcite-link>
      </calcite-notice>
      </div>`;

export const allKindsAndAppearances = (): string => {
  let storyHTML = "";
  for (const appearance of appearances) {
    storyHTML += `<div class="appearance-container">`;
    storyHTML += html`<strong>appearance = ${appearance} </strong>`;
    for (const kind of kinds) {
      storyHTML += html`<p>kind = ${kind}</p>`;
      storyHTML += allKindsAndAppearancesHTML(kind, appearance);
    }
    storyHTML += `</div>`;
  }

  return html`<style>
      .stories-container {
        display: flex;
        flex-direction: row;
        justify-content: space-around;
      }
      .appearance-container {
        display: flex;
        flex-direction: column;
        margin: 20px;
      }
      .story-container {
        margin: 10px;
      }
    </style>
    <div class="stories-container">${storyHTML}</div> `;
};
