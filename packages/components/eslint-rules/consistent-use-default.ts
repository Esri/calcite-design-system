import { ESLintUtils, type TSESTree } from "@typescript-eslint/utils";
import ts from "typescript";

type DefaultValue = "defined" | "undefined" | "null" | "unknown";

const createRule = ESLintUtils.RuleCreator((name) => name);

export default createRule({
  name: "consistent-use-default",
  defaultOptions: [],
  meta: {
    type: "problem",
    docs: {
      description: "Match useDefault metadata to component-owned construction-time defaults.",
    },
    schema: [],
    messages: {
      missing: "Add useDefault: true for this construction-time default.",
      unnecessary: "Omit useDefault: this property has no construction-time default.",
      unknown:
        "Cannot determine this property's construction-time default. Use an explicit field/backing-field initializer or review this case explicitly.",
      metadata: "Use statically analyzable property metadata with at most one literal useDefault option.",
    },
  },
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    const checker = services.program.getTypeChecker();
    const defaults = new Map<ts.Node, DefaultValue>();
    const resolving = new Set<ts.Node>();

    function luminaDecorator(node: ts.Node, name: string): ts.CallExpression | undefined {
      if (!ts.canHaveDecorators(node)) {
        return undefined;
      }
      for (const decorator of ts.getDecorators(node) ?? []) {
        if (!ts.isCallExpression(decorator.expression)) {
          continue;
        }

        const callee = decorator.expression.expression;
        const identifier = ts.isIdentifier(callee)
          ? callee
          : ts.isPropertyAccessExpression(callee) && callee.name.text === name
            ? callee.expression
            : undefined;
        if (!identifier) {
          continue;
        }

        for (const declaration of checker.getSymbolAtLocation(identifier)?.declarations ?? []) {
          if (
            ts.isImportSpecifier(declaration) &&
            (declaration.propertyName ?? declaration.name).text === name &&
            ts.isStringLiteral(declaration.parent.parent.parent.moduleSpecifier) &&
            declaration.parent.parent.parent.moduleSpecifier.text === "@arcgis/lumina"
          ) {
            return decorator.expression;
          }
          if (
            ts.isNamespaceImport(declaration) &&
            ts.isPropertyAccessExpression(callee) &&
            ts.isStringLiteral(declaration.parent.parent.moduleSpecifier) &&
            declaration.parent.parent.moduleSpecifier.text === "@arcgis/lumina"
          ) {
            return decorator.expression;
          }
        }
      }
      return undefined;
    }

    function propertyName(name: ts.PropertyName): string | undefined {
      return ts.isComputedPropertyName(name) ? undefined : name.text;
    }

    function typedValue(node: ts.Expression): DefaultValue {
      const type = checker.getTypeAtLocation(node);
      const types = type.isUnion() ? type.types : [type];
      if (types.every((part) => part.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Void))) {
        return "undefined";
      }
      if (types.every((part) => part.flags & ts.TypeFlags.Null)) {
        return "null";
      }
      const uncertain =
        ts.TypeFlags.Any |
        ts.TypeFlags.Unknown |
        ts.TypeFlags.Never |
        ts.TypeFlags.TypeParameter |
        ts.TypeFlags.Undefined |
        ts.TypeFlags.Void |
        ts.TypeFlags.Null;
      return types.some((part) => part.flags & uncertain) ? "unknown" : "defined";
    }

    function constructorAssigns(member: ts.PropertyDeclaration): boolean {
      const constructor = member.parent.members.find(ts.isConstructorDeclaration);
      if (!constructor?.body) {
        return false;
      }
      const name = propertyName(member.name);
      let assigned = false;
      function visit(node: ts.Node): void {
        if (
          ts.isBinaryExpression(node) &&
          node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
          node.operatorToken.kind <= ts.SyntaxKind.LastAssignment &&
          ts.isPropertyAccessExpression(node.left) &&
          node.left.expression.kind === ts.SyntaxKind.ThisKeyword &&
          propertyName(node.left.name) === name
        ) {
          assigned = true;
        }
        ts.forEachChild(node, visit);
      }
      visit(constructor.body);
      return assigned;
    }

    function declarationValue(node: ts.Declaration): DefaultValue {
      if (resolving.has(node)) {
        return "unknown";
      }
      const cached = defaults.get(node);
      if (cached) {
        return cached;
      }
      resolving.add(node);
      let value: DefaultValue = "unknown";
      if (ts.isPropertyDeclaration(node)) {
        value = constructorAssigns(node)
          ? "unknown"
          : node.initializer
            ? expressionValue(node.initializer)
            : "undefined";
        // Lumina normalizes null assignments on reactive fields, but not plain backing fields.
        if (value === "null" && (luminaDecorator(node, "property") || luminaDecorator(node, "state"))) {
          value = "undefined";
        }
      } else if (ts.isGetAccessorDeclaration(node)) {
        const statements = node.body?.statements;
        const returns = statements?.filter(ts.isReturnStatement);
        if (
          returns?.length === 1 &&
          statements?.every((statement) => ts.isReturnStatement(statement) || ts.isVariableStatement(statement))
        ) {
          value = returns[0].expression ? expressionValue(returns[0].expression) : "undefined";
        }
      } else if (ts.isVariableDeclaration(node)) {
        if (ts.isVariableDeclarationList(node.parent) && node.parent.flags & ts.NodeFlags.Const) {
          value = node.initializer
            ? expressionValue(node.initializer)
            : ts.isIdentifier(node.name)
              ? typedValue(node.name)
              : "unknown";
        }
      } else if (ts.isPropertyAssignment(node)) {
        value = expressionValue(node.initializer);
      }
      resolving.delete(node);
      defaults.set(node, value);
      return value;
    }

    function expressionValue(node: ts.Expression): DefaultValue {
      if (
        ts.isParenthesizedExpression(node) ||
        ts.isAsExpression(node) ||
        ts.isTypeAssertionExpression(node) ||
        ts.isNonNullExpression(node) ||
        ts.isSatisfiesExpression(node)
      ) {
        return expressionValue(node.expression);
      }
      if (node.kind === ts.SyntaxKind.NullKeyword) {
        return "null";
      }
      if (ts.isVoidExpression(node)) {
        return "undefined";
      }
      if (
        ts.isLiteralExpression(node) ||
        ts.isTemplateExpression(node) ||
        ts.isArrayLiteralExpression(node) ||
        ts.isObjectLiteralExpression(node) ||
        ts.isArrowFunction(node) ||
        ts.isFunctionExpression(node) ||
        ts.isNewExpression(node) ||
        ts.isPrefixUnaryExpression(node) ||
        ts.isTypeOfExpression(node) ||
        node.kind === ts.SyntaxKind.TrueKeyword ||
        node.kind === ts.SyntaxKind.FalseKeyword
      ) {
        return "defined";
      }
      if (ts.isConditionalExpression(node)) {
        const left = expressionValue(node.whenTrue);
        return left === expressionValue(node.whenFalse) ? left : "unknown";
      }
      if (ts.isBinaryExpression(node)) {
        if (node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken) {
          const left = expressionValue(node.left);
          const right = expressionValue(node.right);
          return left === "undefined" || left === "null"
            ? right
            : left === "defined" || right === "defined"
              ? "defined"
              : "unknown";
        }
        if (
          node.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken ||
          node.operatorToken.kind === ts.SyntaxKind.BarBarToken
        ) {
          return "unknown";
        }
        return typedValue(node);
      }
      if (ts.isIdentifier(node) || ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
        if ((ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) && node.questionDotToken) {
          const receiver = expressionValue(node.expression);
          if (receiver === "undefined" || receiver === "null") {
            return "undefined";
          }
        }
        if (
          ts.isPropertyAccessExpression(node) &&
          node.expression.kind === ts.SyntaxKind.ThisKeyword &&
          ts.findAncestor(node, ts.isPropertyDeclaration)
        ) {
          return "unknown";
        }
        // An index signature can hide a constant object's actual property initializer.
        if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) {
          let objectSymbol = checker.getSymbolAtLocation(node.expression);
          if (objectSymbol && objectSymbol.flags & ts.SymbolFlags.Alias) {
            objectSymbol = checker.getAliasedSymbol(objectSymbol);
          }
          const object = objectSymbol?.valueDeclaration;
          if (
            object &&
            ts.isVariableDeclaration(object) &&
            ts.isVariableDeclarationList(object.parent) &&
            object.parent.flags & ts.NodeFlags.Const &&
            object.initializer &&
            ts.isObjectLiteralExpression(object.initializer)
          ) {
            const property = object.initializer.properties.find(
              (property): property is ts.PropertyAssignment =>
                ts.isPropertyAssignment(property) && propertyName(property.name) === node.name.text,
            );
            return property ? expressionValue(property.initializer) : "unknown";
          }
        }
        let symbol = checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) {
          symbol = checker.getAliasedSymbol(symbol);
        }
        const declaration = symbol?.declarations?.find(
          (item) => ts.isGetAccessorDeclaration(item) || !ts.isSetAccessorDeclaration(item),
        );
        if (declaration) {
          return declarationValue(declaration);
        }
        return ts.isIdentifier(node) && node.text === "undefined" ? "undefined" : "unknown";
      }
      if (ts.isCallExpression(node)) {
        return typedValue(node);
      }
      return "unknown";
    }

    function inspect(node: TSESTree.Node): void {
      const declaration = services.esTreeNodeToTSNodeMap.get(node);
      if (
        !ts.isPropertyDeclaration(declaration) &&
        !ts.isGetAccessorDeclaration(declaration) &&
        !ts.isSetAccessorDeclaration(declaration)
      ) {
        return;
      }
      if (!ts.isClassDeclaration(declaration.parent) && !ts.isClassExpression(declaration.parent)) {
        return;
      }
      const decorator = luminaDecorator(declaration, "property");
      if (!decorator) {
        return;
      }
      const options = decorator.arguments[0];
      if (
        decorator.arguments.length > 1 ||
        (options &&
          (!ts.isObjectLiteralExpression(options) ||
            options.properties.some(
              (option) => ts.isSpreadAssignment(option) || (!!option.name && ts.isComputedPropertyName(option.name)),
            )))
      ) {
        context.report({ node, messageId: "metadata" });
        return;
      }
      const properties = options && ts.isObjectLiteralExpression(options) ? options.properties : [];
      const useDefault = properties.filter((option) => option.name && propertyName(option.name) === "useDefault");
      if (useDefault.length > 1) {
        context.report({ node, messageId: "metadata" });
        return;
      }
      let value: DefaultValue;
      if (ts.isSetAccessorDeclaration(declaration)) {
        const getter = declaration.parent.members.find(
          (member): member is ts.GetAccessorDeclaration =>
            ts.isGetAccessorDeclaration(member) && propertyName(member.name) === propertyName(declaration.name),
        );
        value = getter ? declarationValue(getter) : "unknown";
      } else {
        value = declarationValue(declaration);
      }
      if (
        properties.some(
          (option) => option.name && ["hasChanged", "noAccessor"].includes(propertyName(option.name) ?? ""),
        )
      ) {
        value = "unknown";
      }
      if (value === "unknown") {
        context.report({ node, messageId: "unknown" });
      } else if (value === "undefined") {
        if (useDefault.length) {
          context.report({ node, messageId: "unnecessary" });
        }
      } else if (
        !useDefault.length ||
        !ts.isPropertyAssignment(useDefault[0]) ||
        useDefault[0].initializer.kind !== ts.SyntaxKind.TrueKeyword
      ) {
        context.report({ node, messageId: "missing" });
      }
    }

    return {
      "PropertyDefinition, MethodDefinition, AccessorProperty": inspect,
    };
  },
});
