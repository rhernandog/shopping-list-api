// See roadmap/docs/project-setup.md#eslint-eslintconfigjs
import eslint from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: ["dist/"],
  },

  // Correctness: JS recommended + type-aware TypeScript rules.
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Coding standards: `import type` for type-only imports.
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { fixStyle: "inline-type-imports" },
      ],
      // A parameter starting with `_` is unused on purpose. Express error handlers need all 4 parameters,
      // even when `next` isn't used. See roadmap/docs/error-handling.md#the-parameters
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],
      // Coding standards: exported functions have explicit return types.
      "@typescript-eslint/explicit-module-boundary-types": "error",
      // Numbers in template strings (`port ${port}`) are safe and common; other types still need converting.
      // Options replace the strict preset's options, and the rule's own defaults allow almost everything,
      // so every other `allow*` must be turned off explicitly.
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        {
          allowNumber: true,
          allowAny: false,
          allowBoolean: false,
          allowNullish: false,
          allowRegExp: false,
          allowNever: false,
        },
      ],
    },
  },

  // JS files (like this config) aren't part of tsconfig, so type-aware rules can't run on them.
  {
    files: ["**/*.js"],
    extends: [tseslint.configs.disableTypeChecked],
  },

  // Formatting: enforces every style rule in coding-standards.md.
  stylistic.configs.customize({
    indent: 2,
    quotes: "double",
    semi: true,
    commaDangle: "always-multiline",
    braceStyle: "1tbs",
    arrowParens: true,
    jsx: false,
  }),
  {
    rules: {
      // Array and object literals: one item may stay on one line; two or more go one per line.
      // Other lists (function params, imports, destructuring) only need to be consistent.
      "@stylistic/list-style": [
        "error",
        {
          overrides: {
            "{}": { singleLine: { spacing: "always" } },
            "ArrayExpression": { singleLine: { maxItems: 1 } },
            "ObjectExpression": {
              singleLine: {
                spacing: "always",
                maxItems: 1,
              },
            },
          },
        },
      ],
    },
  },
);
