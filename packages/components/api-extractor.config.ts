import type { ApiExtractorConfig } from "@arcgis/api-extractor/extractor/config";
import type { ApiClassMethod } from "@arcgis/api-extractor/apiJson";

/**
 * Sets descriptions for method parameters in the API extractor config.
 */
function setMethodParameterDescriptions(
  apiMethod: ApiClassMethod,
  parameterDescriptions: { name: string; description: string }[],
): void {
  const { parameters } = apiMethod;

  // Check for params, as Lumina's minimal extraction used in CI tests omits method parameters.
  if (parameters === undefined) {
    return;
  }

  parameterDescriptions.forEach(({ name, description }) => {
    const parameter = parameters.find((param) => param.name === name);
    if (!parameter) {
      throw Error(`Expected parameter named '${name}'`);
    }
    parameter.description = description;
  });
}

export const config: ApiExtractorConfig = {
  strict: true,
  documentation: {
    basePath: "/calcite-design-system/api/",
    copyDocDefinitions: {
      properties: {
        autocomplete: {
          description:
            "Specifies the type of content to autocomplete, for use in forms. Read the native attribute's documentation on MDN for more info.",
          docsTags: [
            {
              name: "see",
              text: "[MDN - autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete)",
            },
          ],
        },
        beforeClose: {
          description: "Specifies a function to run before the component closes.",
        },
        calendars: {
          description: "When `range` is `true`, specifies the number of calendars displayed.",
        },
        checked: {
          description: "When `true`, the component is checked.",
        },
        closed: {
          description: "When `true`, hides the component.",
        },
        closable(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            FlowItem: "When `true`, displays a close button in the trailing side of the component's header.",
            Panel: "When `true`, displays a close button in the trailing side of the component's header.",
          };

          return {
            description:
              descriptionOverrides[apiClass.name] ?? "When `true`, displays a close button in the component.",
          };
        },
        collapsed: {
          description: "When `true`, hides the component's content area.",
        },
        collapsible: {
          description: "When `true`, the component's content area is collapsible.",
        },
        description(_apiProperty, apiClass) {
          const descriptionWithPlacement = (placement: string): string =>
            `Specifies a description for the component. Displays ${placement}.`;

          const descriptionOverrides: Record<string, string> = {
            AutocompleteItem: descriptionWithPlacement("below the `label`"),
            Block: descriptionWithPlacement("below the `heading`"),
            ComboboxItem: descriptionWithPlacement("below the `heading`"),
            ListItem: descriptionWithPlacement("below the `label`"),
            NavigationLogo: descriptionWithPlacement("below the `heading`"),
            StepperItem: descriptionWithPlacement("below the `heading`"),
            TableHeader: descriptionWithPlacement("below the `heading`"),
            Tile: descriptionWithPlacement("below the `heading`"),
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? "Specifies a description for the component.",
          };
        },
        disabled(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            Stack: "When `true`, content interaction is prevented and displayed with lower opacity.",
          };

          return {
            description:
              descriptionOverrides[apiClass.name] ??
              "When true, prevents interaction and decreases the component's opacity.",
            docsTags: [
              {
                name: "see",
                text: "[MDN - disabled](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled)",
              },
            ],
          };
        },
        download: {
          description:
            "Prompts the user to save the linked URL instead of navigating to it. Can be used with or without a value:\nWithout a value, the browser will suggest a filename/extension.",
          docsTags: [
            {
              name: "see",
              text: "[MDN - Global download attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).",
            },
          ],
        },
        flipPlacements(_apiProperty, apiClass) {
          const description =
            "Specifies the component's fallback `placement` for slotted {{content}} when its initial or specified `placement` has insufficient space available.";
          const descriptionWithContent = (content: string): string => description.replace("{{content}}", content);

          const descriptionOverrides: Record<string, string> = {
            Dropdown: descriptionWithContent("`calcite-dropdown-item`s"),
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? descriptionWithContent("content"),
          };
        },
        focusTrapOptions: {
          description: `Specifies custom focus trap configuration on the component.

- \`"allowOutsideClick"\` allows outside clicks.
- \`"initialFocus"\` enables initial focus.
- \`"returnFocusOnDeactivate"\` returns focus when not active.
- \`"extraContainers"\` specifies additional focusable elements external to the trap, such as 3rd-party components appending elements to the document body.
- \`"setReturnFocus"\` customizes the element to which focus is returned when the trap is deactivated. Return \`false\` to prevent focus return, or \`undefined\` to use the default behavior (returning focus to the element focused before activation).`,
        },
        form: {
          description:
            "Specifies the `id` of the component's associated form. When not set, the component is associated with its ancestor form element, if one exists.",
        },
        heading(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            ListItemGroup: "Specifies the heading text for the nested `calcite-list-item` rows.",
            Tile: "Specifies the component's heading text that displays between the `icon` and `description`.",
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? "Specifies the component's heading text.",
          };
        },
        headingLevel: {
          description:
            "Specifies the heading level number of the component's `heading` for proper document structure, without affecting visual styling.",
        },
        height: {
          description: "Specifies the component's height.",
        },
        icon(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            Alert:
              "When `true`, displays a default icon based on `kind`.\n\nAlternatively, pass a Calcite UI Icon name to display a specific icon.",
            Autocomplete:
              "When `true` or not set, shows a default recommended icon.\n\nAlternatively, pass a Calcite UI Icon name to display a specific icon.\n\nTo hide the default icon, set the property to `false` using JavaScript.",
            Input:
              'When `true`, displays a default icon for `"date"`, `"email"`, `"password"`, `"search"`, `"tel"`, and `"time"` `type`s. Other `type`s have no default icon.\n\nAlternatively, pass a Calcite UI Icon name to display a specific icon.',
            InputMessage:
              "When `true`, displays a default icon based on `status`.\n\nAlternatively, pass a Calcite UI Icon name to display a specific icon.",
            Notice:
              'When `true`, displays a default icon based on `kind`. `kind="neutral"` has no default icon.\n\nAlternatively, pass a Calcite UI Icon name to display a specific icon.',
            Stepper: "When `true`, displays a status icon in the `calcite-stepper-item` heading.",
            StepperItem:
              "When `true`, displays a status icon in the `calcite-stepper-item` heading inherited from parent `calcite-stepper`.",
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? "Specifies an icon to display.",
          };
        },
        iconEnd: {
          description: "Specifies an icon to display at the end of the component.",
        },
        iconFlipRtl(apiProperty, apiClass) {
          const iconFlipScope = apiClass.name === "TreeItem" ? "`iconStart`" : "`iconStart` and/or `iconEnd`";

          return {
            description:
              apiProperty.type.text === "boolean"
                ? 'When `true`, the icon will be flipped when the element direction is right-to-left (`"rtl"`)'
                : `Displays the ${iconFlipScope} as flipped when the element direction is right-to-left (\`"rtl"\`).`,
          };
        },
        iconStart: {
          description: "Specifies an icon to display at the start of the component.",
        },
        inlineEdit: {
          description: `Enables inline editing. When not editing, the component displays without a border.
When \`true\`, edits must be saved or cancelled via controls.
When \`"controls-disabled"\` is specified, edits are saved on blur.`,
        },
        inlineEditing: {
          description: "When `true` and `inlineEdit` is defined, the component is editable.",
        },
        inlineEditingBeforeConfirm: {
          description: "When `inlineEdit` is `true`, specifies a callback to be run when changes are saved.",
        },
        label(_apiProperty, apiClass) {
          const baseDescription = "Specifies an accessible label for the component.";
          const dragDescription = (component: string): string =>
            `When \`dragEnabled\` is \`true\` and multiple ${component} sorting is enabled with \`group\`, specifies the component's name for dragging between ${component}s.`;

          const descriptionOverrides: Record<string, string> = {
            Avatar: `Specifies alternative text when \`thumbnail\` is defined, otherwise ${baseDescription.toLowerCase()}`,
            BlockGroup: `${baseDescription}\n\n${dragDescription("group")}`,
            List: `${baseDescription}\n\n${dragDescription("list")}`,
            ListItem: `${baseDescription.slice(0, baseDescription.length - 1)}, displays above the \`description\`.`,
            Navigation: "When `navigationAction` is `true`, specifies an accessible label for the `calcite-action`.",
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? baseDescription,
          };
        },
        labelText: {
          description: "Specifies the component's label text.",
        },
        layout(_apiProperty, apiClass) {
          const baseDescription = "Specifies the component's layout.";
          const descriptionOverrides: Record<string, string> = {
            ActionBar: "Specifies the layout direction of the actions.",
            Label: `${baseDescription} The layout is in relation to the slotted component. Use \`"inline"\` positions to wrap the label and slotted component on the same line.`,
            Tabs: `${baseDescription} The layout controls the \`calcite-tab-nav\`, justifying the \`calcite-tab-title\`s to the start (\`"inline"\`), or across and centered (\`"center"\`).`,
            TileGroup: `${baseDescription}\n\nUse \`"horizontal"\` for rows, and \`"vertical"\` for a single column.`,
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? baseDescription,
          };
        },
        loading(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            SplitButton: "When `true`, a busy indicator is displayed on the primary button.",
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? "When `true`, a busy indicator is displayed.",
          };
        },
        menuFlipPlacements: {
          description:
            "Specifies the component's fallback `menuPlacement` when its initial or specified `menuPlacement` has insufficient space available.",
        },
        menuOpen(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            ActionGroup: "When `true`, the `calcite-action-menu` is open.",
          };

          return {
            description:
              descriptionOverrides[apiClass.name] ??
              "When `true`, the action menu items in the `header-menu-actions` slot are open.",
          };
        },
        menuPlacement: {
          description: "Specifies the position of the action menu.",
        },
        messageOverrides: {
          description: `Replace localized message strings with your own strings.\n\n_**Note**: Individual message keys may change between releases._`,
        },
        minLength: {
          description:
            "When the component resides in a form, specifies the minimum string length of the component's `value`.",
          docsTags: [
            {
              name: "see",
              text: `[MDN - minlength](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/minlength)`,
            },
          ],
        },
        monthStyle: {
          description: "Specifies the component's month style.",
        },
        name: {
          description:
            "Specifies the name of the component.\n\nRequired to pass the component's `value` on form submission.",
        },
        numberingSystem(_apiProperty, apiClass) {
          const description = "Specifies the Unicode numeral system used by the component for localization.";

          return {
            description:
              apiClass.name === "DatePicker" || apiClass.name === "InputDatePicker"
                ? `${description} This property cannot be dynamically changed.`
                : description,
          };
        },
        offsetDistance: {
          description: "Specifies the distance to position the component away from the `referenceElement`.",
        },
        offsetSkidding: {
          description: "Specifies the distance to position the component along the `referenceElement`.",
        },
        overlayPositioning: {
          description:
            'Specifies the type of positioning to use for overlaid content.\n\n- `"absolute"` works for most cases - positioning the component inside of overflowing parent containers, which affects the container\'s layout.\n\n- `"fixed"` is used to escape an overflowing parent container, or when the reference element\'s `position` CSS property is `"fixed"`.',
        },
        pattern: {
          description:
            "When the component resides in a form, specifies a regular expression (regex) pattern the component's `value` must match for validation.\n\nRead the native attribute's documentation on MDN for more info.",
          docsTags: [
            {
              name: "see",
              text: "[MDN - pattern](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/pattern)",
            },
          ],
        },
        prefixText: {
          description: "Specifies text to display at the start of the component.",
        },
        range: {
          description: "When `true`, enables selecting a start and end date.",
        },
        referenceElement(_apiProperty, apiClass) {
          const interactivityOverrides: Record<string, string> = {
            Dropdown:
              "When a DOM element is specified, clicking or pressing the `referenceElement` toggles the component's `open` state.",
            Popover:
              "When a DOM element is specified and `triggerDisabled` is not specified, clicking or pressing the `referenceElement` toggles the component's `open` state.",
            Tooltip:
              "When a DOM element is specified, hovering or focusing the `referenceElement` toggles the component's `open` state.",
          };

          return {
            description: `The \`referenceElement\` is used to position the component according to its \`placement\` value. ${interactivityOverrides[apiClass.name] ?? ""}

Setting the value to an \`HTMLElement\` is preferred so the component does not need to query the DOM. However, a string \`id\` of the reference element can also be used.

The component should not be placed within its own \`referenceElement\` to avoid unintended behavior.`,
          };
        },
        scale(_apiProperty, apiClass) {
          const baseDescription = "Specifies the component's size.";
          const cardOverrideDescription = (componentName: string): string =>
            componentName === "Card" ? " The value can be overridden on the component if needed." : "";
          const descriptionOverrides: Record<string, string> = {
            ActionBar: "Specifies the size of the expand `calcite-action`.",
            ActionGroup: "Specifies the size of the `calcite-action-menu`.",
            ActionMenu: "Specifies the size of the component's trigger `calcite-action`.",
          };
          const childComponents: Record<string, string> = {
            CardGroup: "calcite-card",
            ChipGroup: "calcite-chip",
            SwatchGroup: "calcite-swatch",
          };
          const parentOverrides: Record<string, string> = {
            Card: "calcite-card-group",
            Chip: "calcite-chip-group",
            RadioButton: "calcite-radio-button-group",
            Swatch: "calcite-swatch-group",
          };
          const inheritedComponents = new Set([
            "AutocompleteItem",
            "AutocompleteItemGroup",
            "ComboboxItem",
            "ComboboxItemGroup",
            "DropdownGroup",
            "DropdownItem",
            "NavigationLogo",
            "NavigationUser",
            "SegmentedControlItem",
            "StepperItem",
            "Tab",
            "TabNav",
            "TabTitle",
          ]);

          const descriptionOverride = descriptionOverrides[apiClass.name];
          if (descriptionOverride) {
            return { description: descriptionOverride };
          }

          const child = childComponents[apiClass.name];
          if (child) {
            return {
              description: `${baseDescription} Child \`${child}\`s inherit the component's \`scale\` value.`,
            };
          }

          const inheritsScale = inheritedComponents.has(apiClass.name);
          const parent =
            parentOverrides[apiClass.name] ??
            (inheritsScale ? apiClass.docsTags?.find((tag) => tag.name === "parent")?.text : undefined);

          if (inheritsScale && !parent) {
            throw new Error(`Expected @parent for ${apiClass.name} scale inheritance documentation.`);
          }

          return {
            description: parent
              ? `${baseDescription} When contained in a parent \`${parent}\`, the component inherits the parent's \`scale\` value.${cardOverrideDescription(apiClass.name)}`
              : baseDescription,
          };
        },
        selected(_apiProperty, apiClass) {
          const descriptionOverrides: Record<string, string> = {
            AutocompleteItem:
              "When `true`, the component is selected. The parent `calcite-autocomplete` synchronizes this property with its non-empty `value`; declarative selection is preserved when no initial value is provided, but is cleared when a controlled value is explicitly reset.",
            Card: "When `true`, the component is selected.\n\nUse a `calcite-card-group` to manage the selection of multiple `calcite-card`s easily without custom logic.",
            FlowItem: "When `true`, the component is displayed within a parent `calcite-flow`.",
            ListItem:
              'When `true` and the parent `calcite-list`\'s `selectionMode` is `"single"`, `"single-persist"`, or `"multiple"`, the component is selected.',
            Tab: "When `true`, the component is selected.\n\nOnly one tab can be selected within the `calcite-tabs` parent.",
            TabTitle:
              "When `true`, the component and its respective `calcite-tab` contents are selected.\n\nOnly one tab can be selected within the `calcite-tabs` parent.",
            Tile: 'When `true` and the parent\'s `selectionMode` is `"single"`, `"single-persist"`, or `"multiple"`, the component is selected.',
          };

          return {
            description: descriptionOverrides[apiClass.name] ?? "When `true`, the component is selected.",
          };
        },
        selectedItem: {
          description: "Specifies the component's selected item.",
        },
        status: {
          description: "Specifies the form control's status, which determines message and icons.",
        },
        suffixText: {
          description: "Specifies text to display at the end of the component.",
        },
        topLayerDisabled: {
          description:
            "When `true` and the component is `open`, disables top layer placement. Only set this if you need complex z-index control or if top layer placement causes conflicts with third-party components.",
        },
        validity: {
          description: "The component's current validation state.",
        },
      },
      methods: {
        reposition(apiMethod) {
          setMethodParameterDescriptions(apiMethod, [
            {
              name: "delayed",
              description:
                "When `true`, delays repositioning using a debounce. This is useful when multiple property changes trigger repositioning. Defaults to `false`.",
            },
          ]);

          return {
            description: "Updates the component's position.",
          };
        },
        scrollContentTo(apiMethod) {
          setMethodParameterDescriptions(apiMethod, [
            {
              name: "options",
              description: "When specified, an optional object customizes the component's scrolling process.",
            },
          ]);

          return {
            description: "Scrolls the component's content to a specified set of coordinates.",
            docsTags: [
              {
                name: "see",
                text: "[MDN - scrollTo(options)](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollTo#options)",
              },
              {
                name: "example",
                text: `\`\`\`ts
myCalciteFlowItem.scrollContentTo({
  left: 0,
  top: 0,
  behavior: "auto"
});
\`\`\``,
              },
            ],
          };
        },
        selectText: {
          description: "Selects the text of the component's `value`.",
        },
        updateFocusTrapElements(apiMethod) {
          setMethodParameterDescriptions(apiMethod, [
            {
              name: "extraContainers",
              description:
                "Additional elements to include in the focus trap. This is useful for including elements that may have related parts rendered outside the main focus-trapping element.",
            },
          ]);

          return {
            description: "Updates the element(s) that are included in the component’s focus-trap.",
          };
        },
        updateSize: {
          description:
            "Updates the component's size by setting its inline and/or block dimensions.\n\nUse this method to programmatically override the component's width (inline) and/or height (block).\nPass `null` to clear the override and revert to the default or CSS variable size.",
        },
      },
    },
  },
};
