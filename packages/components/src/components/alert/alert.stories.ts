import { iconNames } from "../../../.storybook/helpers";
import { boolean, modesDarkDefault, optionalAttribute } from "../../../.storybook/utils";
import { html } from "../../tests/utils/formatting";
import { ATTRIBUTES } from "../../../.storybook/resources";
import { Alert } from "./alert";
import "./alert"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../link/link"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature
import "../action/action"; // Force Vite to statically trace the file for Chromatic's TurboSnap feature

const { scale, duration, kind, menuPlacement, numberingSystem, queue } = ATTRIBUTES;

type AlertStoryArgs = Pick<
  Alert,
  | "autoClose"
  | "autoCloseDuration"
  | "icon"
  | "iconFlipRtl"
  | "kind"
  | "label"
  | "numberingSystem"
  | "open"
  | "placement"
  | "scale"
  | "queue"
>;

export default {
  title: "Components/Alert",
  args: {
    autoClose: false,
    autoCloseDuration: duration.defaultValue,
    icon: "lightbulb",
    iconFlipRtl: false,
    kind: kind.defaultValue,
    label: "Alert",
    numberingSystem: numberingSystem.defaultValue,
    open: true,
    placement: menuPlacement.values[4],
    scale: scale.defaultValue,
    queue: queue.defaultValue,
  },
  argTypes: {
    autoCloseDuration: {
      options: duration.values,
      control: { type: "select" },
    },
    icon: {
      options: iconNames,
      control: { type: "select" },
    },
    kind: {
      options: kind.values.filter((option) => option !== "inverse" && option !== "neutral"),
      control: { type: "select" },
    },
    numberingSystem: {
      options: numberingSystem.values,
      control: { type: "select" },
    },
    placement: {
      options: menuPlacement.values,
      control: { type: "select" },
    },
    queue: {
      options: queue.values,
      control: { type: "select" },
    },
    scale: {
      options: scale.values,
      control: { type: "select" },
    },
  },
  parameters: {
    chromatic: {
      delay: 500,
    },
  },
};

/** Adds explicit height/width for components using position:fixed per Chromatic doc <https://www.chromatic.com/docs/snapshots/#why-isn%E2%80%99t-my-modal-or-dialog-captured>. */
const wrapperStyles = html`
  <style>
    .wrapper {
      width: 640px;
      height: 800px;
      padding: 64px;
      max-width: 100%;
    }
  </style>
`;

export const simple = (args: AlertStoryArgs): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      ${boolean("auto-close", args.autoClose)}
      ${boolean("open", args.open)}
      ${boolean("icon-flip-rtl", args.iconFlipRtl)}
      queue="${args.queue}"
      auto-close-duration="${args.autoCloseDuration}"
      scale="${args.scale}"
      kind="${args.kind}"
      ${optionalAttribute("icon", args.icon)}
      label="${args.label}"
      numbering-system="${args.numberingSystem}"
      placement="${args.placement}"
    >
      <div slot="title">Here's a general bit of information</div>
      <div slot="message">Some kind of contextually relevant content</div>
      <calcite-link slot="link" title="my action">Take action</calcite-link>
    </calcite-alert>
  </div>
`;

export const titleMessageLink = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="brand"
      style="--calcite-alert-width:450px;"
    >
      <div slot="title">Here's a general bit of information</div>
      <div slot="message">Some kind of contextually relevant content</div>
      <calcite-link slot="link" title="my action">Take action</calcite-link>
    </calcite-alert>
  </div>
`;

titleMessageLink.storyName = "Title, message, link";

export const titleMessageLongLink = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="danger"
      style="--calcite-alert-width:350px;"
    >
      <div slot="title">Here's a general bit of information</div>
      <div slot="message">Some kind of contextually relevant content</div>
      <calcite-link slot="link" title="my action" href="http://google.com"
        >Take action with this link made up of a very long text string</calcite-link
      >
    </calcite-alert>
  </div>
`;

export const titleMessageLongLinkNaturalWidth = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert icon auto-close-duration="medium" placement="bottom" open scale="m" kind="danger">
      <div slot="title">Here's a general bit of information</div>
      <div slot="message">Some kind of contextually relevant content</div>
      <calcite-link slot="link" title="my action" href="http://google.com"
        >Take action with this link made up of a very long text string</calcite-link
      >
    </calcite-alert>
  </div>
`;

export const titleMessageLongLinkNoHref = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="danger"
      style="--calcite-alert-width:350px;"
    >
      <div slot="title">Here's a general bit of information</div>
      <div slot="message">Some kind of contextually relevant content</div>
      <calcite-link slot="link" title="my action"
        >Take action with this link made up of a very long text string</calcite-link
      >
    </calcite-alert>
  </div>
`;

titleMessageLongLinkNoHref.storyName = "Title, message, long link no href";

export const titleMessageLongLinkNoHrefNaturalWidth = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert icon auto-close-duration="medium" placement="bottom" open scale="m" kind="danger">
      <div slot="title">Here's a general bit of information</div>
      <div slot="message">Some kind of contextually relevant content</div>
      <calcite-link slot="link" title="my action"
        >Take action with this link made up of a very long text string</calcite-link
      >
    </calcite-alert>
  </div>
`;

titleMessageLongLinkNoHrefNaturalWidth.storyName = "Title, message, long link no href natural width";

export const titleMessage = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="danger"
      style="--calcite-alert-width:450px;"
    >
      <div slot="title">Something failed</div>
      <div slot="message">That thing you wanted to do didn't work as expected</div>
    </calcite-alert>
  </div>
`;

titleMessage.storyName = "Title, message";

export const messageLink = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="success"
      style="--calcite-alert-width:450px;"
    >
      <div slot="message">Successfully duplicated <strong>2019 Sales Demographics by County</strong> layer</div>
      <calcite-link slot="link" title="my action">View layer</calcite-link>
    </calcite-alert>
  </div>
`;

messageLink.storyName = "Message, link";

export const message = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="warning"
      style="--calcite-alert-width:450px;"
    >
      <div slot="message">Network connection interruption detected</div>
    </calcite-alert>
  </div>
`;

export const customIcon = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon="${iconNames[0]}"
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="success"
      style="--calcite-alert-width:450px;"
    >
      <div slot="message">Successfully duplicated <strong>2019 Sales Demographics by County</strong> layer</div>
      <calcite-link slot="link" title="my action">View layer</calcite-link>
    </calcite-alert>
  </div>
`;

export const darkModeRTL = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      class="calcite-mode-dark"
      icon
      auto-close-duration="medium"
      placement="bottom"
      open
      scale="m"
      kind="danger"
      style="--calcite-alert-width:450px;"
    >
      <div slot="title">Something failed</div>
      <div slot="message">That thing you wanted to do didn't work as expected</div>
      <calcite-link slot="link" title="my action">My action</calcite-link>
    </calcite-alert>
  </div>
`;

darkModeRTL.parameters = { themes: modesDarkDefault };

export const actionsEndNoQueue = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      label="this is a default danger with icon and link"
      scale="l"
      kind="danger"
      icon
      open
      style="--calcite-alert-width:450px;"
    >
      <div slot="title">Hello there!</div>
      <div slot="message">Do you really want to proceed?</div>
      <calcite-action scale="l" slot="actions-end" title="Tips" icon="lightbulb"></calcite-action>
      <calcite-action scale="l" slot="actions-end" title="Get info" icon="attachment"></calcite-action>
    </calcite-alert>
  </div>
`;

export const actionsEndQueued = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert id="one" label="One" scale="l" kind="danger" icon open style="--calcite-alert-width:450px;">
      <div slot="title">Hello there, alert one!</div>
      <div slot="message">Do you really want to proceed?</div>
      <calcite-action scale="l" slot="actions-end" title="Tips" icon="lightbulb"></calcite-action>
      <calcite-action scale="l" slot="actions-end" title="Get info" icon="attachment"></calcite-action>
    </calcite-alert>
    <calcite-alert id="two" label="Two" scale="l" kind="danger" icon style="--calcite-alert-width:450px;">
      <div slot="title">Hello there, alert two!</div>
      <div slot="message">Do you really want to proceed?</div>
      <calcite-action scale="l" slot="actions-end" title="Tips" icon="lightbulb"></calcite-action>
      <calcite-action scale="l" slot="actions-end" title="Get info" icon="attachment"></calcite-action>
    </calcite-alert>
    <script>
      setTimeout(() => {
        document.querySelector("#two").open = true;
      }, 250);
    </script>
  </div>
`;

export const textAlignDoesNotAffectComponentAlignment = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert
      icon="rangefinder"
      kind="brand"
      open
      scale="s"
      label="A report alert"
      style="--calcite-alert-width:450px;"
    >
      <div slot="title">Trail Camera Report</div>
      <div slot="message">We thought you might want to take a look</div>
      <calcite-link slot="link">Take action</calcite-link>
    </calcite-alert>
  </div>
`;

export const withQueue = (): string => html`
  ${wrapperStyles}
  <div class="wrapper">
    <calcite-alert id="one" kind="brand" open>
      <div slot="title">Open by default</div>
      <div slot="message">We thought you might want to take a look</div>
    </calcite-alert>
    <calcite-alert id="two" queue="immediate" kind="danger">
      <div slot="title">Immediate Alert</div>
      <div slot="message">We thought you might want to take a look</div>
    </calcite-alert>
    <calcite-alert id="three" kind="success">
      <div slot="title">Third Alert</div>
      <div slot="message">We thought you might want to take a look</div>
    </calcite-alert>
    <script>
      setTimeout(() => {
        document.querySelector("#two").open = true;
      }, 100);
      setTimeout(() => {
        document.querySelector("#three").open = true;
      }, 250);
    </script>
  </div>
`;

export const slottedTextComponent = (): string => html`
  <calcite-alert icon="rangefinder" kind="brand" open label="A report alert" slot="alerts">
    <calcite-text slot="title" truncate-position="end">
      In_theloveliest_town_of_all_where_the_houses_were_white_and_high_and_the_elms_trees_were_green_and_higher_than_the_houses,_where_the_front_yards_were_wide_and_pleasant_and_the_back_yards_were_bushy_and_worth_finding_out_about,_where_the_streets_sloped_down_to_the_stream_and_the_stream_flowed_quietly_under_the_bridge,_where_the_lawns_ended_in_orchards_and_the_orchards_ended_in_fields_and_the_fields_ended_in_pastures_and_the_pastures_climbed_the_hill_and_disappeared_over_the_top_toward_the_wonderful_wide_sky,_in_this_loveliest_of_all_towns_Stuart_stopped_to_get_a_drink_of_sarsaparilla.
    </calcite-text>
    <calcite-text slot="message" truncate-position="middle">
      In_theloveliest_town_of_all_where_the_houses_were_white_and_high_and_the_elms_trees_were_green_and_higher_than_the_houses,_where_the_front_yards_were_wide_and_pleasant_and_the_back_yards_were_bushy_and_worth_finding_out_about,_where_the_streets_sloped_down_to_the_stream_and_the_stream_flowed_quietly_under_the_bridge,_where_the_lawns_ended_in_orchards_and_the_orchards_ended_in_fields_and_the_fields_ended_in_pastures_and_the_pastures_climbed_the_hill_and_disappeared_over_the_top_toward_the_wonderful_wide_sky,_in_this_loveliest_of_all_towns_Stuart_stopped_to_get_a_drink_of_sarsaparilla.
    </calcite-text>
    <calcite-link slot="link">Take action</calcite-link>
  </calcite-alert>
`;

export const slottedTextComponentWithMaxLines = (): string => html`
  <calcite-alert icon="rangefinder" kind="brand" open label="A report alert" slot="alerts">
    <calcite-text slot="title" max-lines="2">
      In_theloveliest_town_of_all_where_the_houses_were_white_and_high_and_the_elms_trees_were_green_and_higher_than_the_houses,_where_the_front_yards_were_wide_and_pleasant_and_the_back_yards_were_bushy_and_worth_finding_out_about,_where_the_streets_sloped_down_to_the_stream_and_the_stream_flowed_quietly_under_the_bridge,_where_the_lawns_ended_in_orchards_and_the_orchards_ended_in_fields_and_the_fields_ended_in_pastures_and_the_pastures_climbed_the_hill_and_disappeared_over_the_top_toward_the_wonderful_wide_sky,_in_this_loveliest_of_all_towns_Stuart_stopped_to_get_a_drink_of_sarsaparilla.
    </calcite-text>
    <calcite-text slot="message" max-lines="3">
      In_theloveliest_town_of_all_where_the_houses_were_white_and_high_and_the_elms_trees_were_green_and_higher_than_the_houses,_where_the_front_yards_were_wide_and_pleasant_and_the_back_yards_were_bushy_and_worth_finding_out_about,_where_the_streets_sloped_down_to_the_stream_and_the_stream_flowed_quietly_under_the_bridge,_where_the_lawns_ended_in_orchards_and_the_orchards_ended_in_fields_and_the_fields_ended_in_pastures_and_the_pastures_climbed_the_hill_and_disappeared_over_the_top_toward_the_wonderful_wide_sky,_in_this_loveliest_of_all_towns_Stuart_stopped_to_get_a_drink_of_sarsaparilla.
    </calcite-text>
    <calcite-link slot="link">Take action</calcite-link>
  </calcite-alert>
`;
