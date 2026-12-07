import { RuleTester } from "@typescript-eslint/rule-tester";
import { afterAll, describe, it } from "vitest";
import rule from "./consistent-use-default";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      tsconfigRootDir: import.meta.dirname,
      projectService: {
        defaultProject: "../tsconfig.json",
        allowDefaultProject: ["example.tsx"],
      },
    },
  },
});

const component = (members: string, before = "") => ({
  filename: "example.tsx",
  code: `import { property, state } from "@arcgis/lumina"; ${before} class Example { ${members} }`,
});

ruleTester.run("consistent-use-default", rule, {
  valid: [
    ...["false", "0", '""', "[]", "{}", "new Date()"].map((value) =>
      component(`@property({ useDefault: true }) value = ${value};`),
    ),
    component("@property() value?: string;"),
    component("/** @required */ @property() value!: string;"),
    component("@property() value = undefined as string | undefined;"),
    component("@property() value = void 0;"),
    component("@property() value: string | null = null;"),
    component("@property() value = createValue();", "declare function createValue(): undefined;"),
    component("@property({ useDefault: true }) value = fallback;", 'const fallback = "";'),
    component(
      "@property({ useDefault: true }) value = icons.plus;",
      'const icons: Record<string, string> = { plus: "plus" };',
    ),
    component("@property({ useDefault: true }) value = createValue();", 'const createValue = (): string => "";'),
    component('private _value = ""; @property({ useDefault: true }) get value() { return this._value; }'),
    component("private _value?: string; @property() get value() { return this._value; }"),
    component("private child?: { value: string }; @property() get value() { return this.child?.value; }"),
    component(
      "@property({ useDefault: true }) expanded = false; @property({ useDefault: true }) get open() { return this.expanded; }",
    ),
    component(
      "@property() heading!: string; private _value?: string; @property() get value() { return this._value ?? this.heading; }",
    ),
    component(
      "private _value = false; @property({ useDefault: true }) set value(value: boolean) { this._value = value; } get value() { return this._value; }",
    ),
    component("@state() value = false;"),
    component(
      "private items: string[] = []; @property({ useDefault: true }) get filteredItems() { return this.items.filter(Boolean); }",
    ),
    component("private child?: object; @property({ useDefault: true }) get hasChild() { return !!this.child; }"),
    component(
      "private disabled = false; @property({ useDefault: true }) get value() { return this.disabled ? this.disabled : true; }",
    ),
    component(
      'private mode = "collapse"; @property({ useDefault: true }) get disabled() { return this.mode === "none"; }',
    ),
    {
      filename: "example.tsx",
      code: 'import { property as prop } from "@arcgis/lumina"; class Example { @prop({ useDefault: true }) value = false; }',
    },
    {
      filename: "example.tsx",
      code: 'import * as lumina from "@arcgis/lumina"; class Example { @lumina.property({ useDefault: true }) value = false; }',
    },
    {
      filename: "example.tsx",
      code: "declare function property(): PropertyDecorator; class Example { @property() value = false; }",
    },
  ],
  invalid: [
    ...["false", "0", '""', "[]"].map((value) => ({
      ...component(`@property() value = ${value};`),
      errors: [{ messageId: "missing" as const }],
    })),
    {
      ...component("@property({ useDefault: false }) value = false;"),
      errors: [{ messageId: "missing" }],
    },
    {
      ...component("@property({ useDefault: false }) value?: string;"),
      errors: [{ messageId: "unnecessary" }],
    },
    ...["value?: string", "value = undefined", "value = null"].map((declaration) => ({
      ...component(`@property({ useDefault: true }) ${declaration};`),
      errors: [{ messageId: "unnecessary" as const }],
    })),
    {
      ...component('private _value = ""; @property() get value() { return this._value; }'),
      errors: [{ messageId: "missing" }],
    },
    {
      ...component(
        'private _value?: string; @property({ useDefault: true }) get value() { return this._value; } load() { this._value = ""; }',
      ),
      errors: [{ messageId: "unnecessary" }],
    },
    {
      ...component('@property({ useDefault: true }) value?: string; constructor() { this.value = ""; }'),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component("@property() value = createValue();", "declare function createValue(): string | undefined;"),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component("@property() value = icons.missing;", 'const icons: Record<string, string> = { plus: "plus" };'),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component('@property() value = this.later; private later = "";'),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component("@property({ hasChanged: () => false }) value = false;"),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component("@property({ noAccessor: true }) value = false;"),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component("@other() @property() value = false;", "declare function other(): PropertyDecorator;"),
      errors: [{ messageId: "missing" }],
    },
    {
      ...component("@property() get value(): string { return this.value; }"),
      errors: [{ messageId: "unknown" }],
    },
    {
      ...component("@property({ ...options }) value = false;", "const options = {};"),
      errors: [{ messageId: "metadata" }],
    },
    {
      ...component("@property({ useDefault: true, useDefault: false }) value = false;"),
      errors: [{ messageId: "metadata" }],
    },
  ],
});
