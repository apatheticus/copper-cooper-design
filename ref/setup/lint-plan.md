# Linting Setup Plan

A comprehensive, AI-agent-executable task list for setting up production-grade linting in React + TypeScript + Vite projects.

## Overview

This setup uses a **dual-linting architecture**:

1. **Native ESLint** - Runs locally and in CI using modern flat config (`eslint.config.ts`)
2. **Super-Linter** - Handles non-JS/TS linting in CI (JSON, YAML, Markdown, CSS, EditorConfig, GitHub Actions)

This split is necessary because Super-Linter doesn't fully support ESLint's modern flat config format.

## Prerequisites

Before starting, ensure you have:

- [ ] Node.js 20+ installed
- [ ] npm or compatible package manager
- [ ] A React + TypeScript + Vite project initialized
- [ ] Git repository with GitHub remote
- [ ] `src/` directory with TypeScript source files

---

## Tasks

### Phase 1: Install Dependencies

- [ ] **1.1** Install ESLint core packages

  ```bash
  npm install -D eslint @eslint/js globals jiti
  ```

- [ ] **1.2** Install TypeScript ESLint packages

  ```bash
  npm install -D typescript-eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
  ```

- [ ] **1.3** Install React ESLint plugins

  ```bash
  npm install -D eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-react-refresh
  ```

- [ ] **1.4** Install accessibility plugin (jsx-a11y)

  ```bash
  npm install -D eslint-plugin-jsx-a11y
  ```

- [ ] **1.5** Install import ordering plugin

  ```bash
  npm install -D eslint-plugin-import-x eslint-import-resolver-typescript
  ```

- [ ] **1.6** Install Prettier and Tailwind plugin

  ```bash
  npm install -D prettier prettier-plugin-tailwindcss
  ```

### Phase 2: Create Configuration Files

- [ ] **2.1** Create `eslint.config.ts` (see Appendix A)

- [ ] **2.2** Create `.prettierrc` (see Appendix B)

- [ ] **2.3** Create `.editorconfig` (see Appendix C)

- [ ] **2.4** Verify `tsconfig.json` has strict settings (see Appendix D)

- [ ] **2.5** Update `.gitignore` to exclude JS files in src/

  ```gitignore
  # Prevent accidental JS files in TypeScript src
  src/**/*.js
  ```

### Phase 3: Setup GitHub Actions

- [ ] **3.1** Create `.github/workflows/` directory

  ```bash
  mkdir -p .github/workflows
  ```

- [ ] **3.2** Create `.github/workflows/super-linter.yml` (see Appendix E)

- [ ] **3.3** Create `.github/linters/` directory

  ```bash
  mkdir -p .github/linters
  ```

- [ ] **3.4** Create `.github/linters/.markdown-lint.yml` (see Appendix F)

- [ ] **3.5** Create `.github/linters/.stylelintrc.json` (see Appendix G)

- [ ] **3.6** Create `.github/linters/.yamllint.yml` (see Appendix H)

### Phase 4: Add npm Scripts

- [ ] **4.1** Add lint scripts to `package.json`

  ```json
  "lint": "eslint . --max-warnings 0",
  "lint:fix": "eslint . --fix",
  ```

- [ ] **4.2** Add format scripts to `package.json`

  ```json
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  ```

- [ ] **4.3** Add typecheck script to `package.json`

  ```json
  "typecheck": "tsc --noEmit"
  ```

### Phase 5: Verification

- [ ] **5.1** Run ESLint locally and fix any errors

  ```bash
  npm run lint
  ```

- [ ] **5.2** Run TypeScript check locally

  ```bash
  npm run typecheck
  ```

- [ ] **5.3** Run Prettier check locally

  ```bash
  npm run format:check
  ```

- [ ] **5.4** Commit all changes and push to GitHub

  ```bash
  git add .
  git commit -m "chore: add linting configuration"
  git push
  ```

- [ ] **5.5** Verify GitHub Actions workflow passes (check Actions tab)

---

## Appendix: Complete File Contents

### Appendix A: `eslint.config.ts`

```typescript
import js from '@eslint/js'
import ts from 'typescript-eslint'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import importX from 'eslint-plugin-import-x'
import globals from 'globals'

export default ts.config(
  // Global ignores
  {
    ignores: [
      'ref/**',
      '.specify/**',
      '.claude/**',
      'dist/**',
      'node_modules/**',
      '*.config.js',
      '*.config.ts',
    ],
  },

  // Base configs
  js.configs.recommended,
  ...ts.configs.recommended,

  // Main TypeScript/React configuration
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
      'import-x': importX,
    },
    settings: {
      react: { version: 'detect' },
      'import-x/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      // React rules
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/prop-types': 'off',

      // React Hooks
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // React Refresh (for Vite HMR)
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Accessibility - warn level for WCAG 2.1 AA compliance
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/anchor-has-content': 'warn',
      'jsx-a11y/anchor-is-valid': 'warn',
      'jsx-a11y/aria-activedescendant-has-tabindex': 'warn',
      'jsx-a11y/aria-props': 'warn',
      'jsx-a11y/aria-proptypes': 'warn',
      'jsx-a11y/aria-role': 'warn',
      'jsx-a11y/aria-unsupported-elements': 'warn',
      'jsx-a11y/click-events-have-key-events': 'warn',
      'jsx-a11y/heading-has-content': 'warn',
      'jsx-a11y/html-has-lang': 'warn',
      'jsx-a11y/img-redundant-alt': 'warn',
      'jsx-a11y/interactive-supports-focus': 'warn',
      'jsx-a11y/label-has-associated-control': 'warn',
      'jsx-a11y/media-has-caption': 'warn',
      'jsx-a11y/mouse-events-have-key-events': 'warn',
      'jsx-a11y/no-access-key': 'warn',
      'jsx-a11y/no-autofocus': 'warn',
      'jsx-a11y/no-distracting-elements': 'warn',
      'jsx-a11y/no-interactive-element-to-noninteractive-role': 'warn',
      'jsx-a11y/no-noninteractive-element-interactions': 'warn',
      'jsx-a11y/no-noninteractive-element-to-interactive-role': 'warn',
      'jsx-a11y/no-noninteractive-tabindex': 'warn',
      'jsx-a11y/no-redundant-roles': 'warn',
      'jsx-a11y/no-static-element-interactions': 'warn',
      'jsx-a11y/role-has-required-aria-props': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
      'jsx-a11y/scope': 'warn',
      'jsx-a11y/tabindex-no-positive': 'warn',

      // Import ordering
      'import-x/order': [
        'warn',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'type',
          ],
          pathGroups: [
            {
              pattern: '@/**',
              group: 'internal',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['type'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'import-x/no-duplicates': 'warn',

      // TypeScript
      '@typescript-eslint/explicit-function-return-type': [
        'warn',
        {
          allowExpressions: true,
          allowTypedFunctionExpressions: true,
          allowHigherOrderFunctions: true,
          allowDirectConstAssertionInArrowFunctions: true,
          allowConciseArrowFunctionExpressionsStartingWithVoid: true,
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
    },
  }
)
```

### Appendix B: `.prettierrc`

```json
{
  "semi": false,
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindFunctions": ["cn", "clsx"]
}
```

### Appendix C: `.editorconfig`

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false

[*.{yml,yaml}]
indent_size = 2
```

### Appendix D: `tsconfig.json` (relevant strict settings)

Ensure your `tsconfig.json` includes these strict settings:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"]
}
```

### Appendix E: `.github/workflows/super-linter.yml`

```yaml
name: Lint

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions: {}

jobs:
  # Run our own ESLint with modern flat config (Super-Linter doesn't support it well)
  eslint:
    name: ESLint
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - name: Checkout code
        uses: actions/checkout@v5

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run ESLint
        run: npm run lint

      - name: Run TypeScript check
        run: npm run typecheck

  # Super-Linter for non-JS/TS linting (JSON, YAML, Markdown, CSS, etc.)
  super-linter:
    name: Super-Linter
    runs-on: ubuntu-latest

    permissions:
      contents: read
      packages: read
      statuses: write

    steps:
      - name: Checkout code
        uses: actions/checkout@v5
        with:
          fetch-depth: 0
          persist-credentials: false

      - name: Super-linter
        uses: super-linter/super-linter@v8.3.0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

          # Exclude non-source directories (adjust as needed)
          FILTER_REGEX_EXCLUDE: '(^\.specify/|^\.claude/|^ref/|^spec/)'

          # Default branch for comparison
          DEFAULT_BRANCH: main
          LOG_LEVEL: NOTICE

          # Use configs from .github/linters/
          LINTER_RULES_PATH: '.github/linters/'

          # Only enable non-JS/TS linters (ESLint runs in separate job)
          VALIDATE_JSON: true
          VALIDATE_YAML: true
          VALIDATE_MARKDOWN: true
          VALIDATE_CSS: true
          VALIDATE_EDITORCONFIG: true
          VALIDATE_GITHUB_ACTIONS: true
```

### Appendix F: `.github/linters/.markdown-lint.yml`

```yaml
# Markdown linting rules for documentation
default: true

# Allow longer lines in tables and code blocks
MD013:
  line_length: 120
  tables: false
  code_blocks: false

# Allow multiple headers with same content
MD024:
  siblings_only: true

# Allow inline HTML (needed for some documentation)
MD033: false

# Allow bare URLs (common in reference docs)
MD034: false
```

### Appendix G: `.github/linters/.stylelintrc.json`

```json
{
  "extends": "stylelint-config-standard",
  "rules": {
    "at-rule-no-unknown": [
      true,
      {
        "ignoreAtRules": [
          "tailwind",
          "apply",
          "layer",
          "config",
          "variants",
          "responsive",
          "screen"
        ]
      }
    ],
    "selector-class-pattern": null,
    "custom-property-pattern": null,
    "declaration-block-no-redundant-longhand-properties": null
  }
}
```

### Appendix H: `.github/linters/.yamllint.yml`

```yaml
extends: default

rules:
  line-length:
    max: 120
    level: warning
  document-start: disable
  truthy:
    allowed-values: ['true', 'false', 'on', 'off']
```

---

## Package.json devDependencies Reference

For quick copy-paste, here are all linting-related devDependencies:

```json
{
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@typescript-eslint/eslint-plugin": "^8.49.0",
    "@typescript-eslint/parser": "^8.49.0",
    "eslint": "^9.39.1",
    "eslint-import-resolver-typescript": "^4.4.4",
    "eslint-plugin-import-x": "^4.16.1",
    "eslint-plugin-jsx-a11y": "^6.10.2",
    "eslint-plugin-react": "^7.37.5",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "jiti": "^2.6.1",
    "prettier": "^3.7.4",
    "prettier-plugin-tailwindcss": "^0.7.2",
    "typescript-eslint": "^8.46.4"
  }
}
```

---

## Troubleshooting

### Common Issues

1. **ESLint can't find config**: Ensure `jiti` is installed for TypeScript config support
2. **Super-Linter ESLint errors**: If you see "document is not defined", check for stray `.js` files in `src/`
3. **Import resolver errors**: Ensure `eslint-import-resolver-typescript` is installed
4. **Prettier conflicts**: Run `npm run format` before committing to auto-fix formatting

### Verifying Success

All tasks are complete when:

- [ ] `npm run lint` exits with code 0
- [ ] `npm run typecheck` exits with code 0
- [ ] `npm run format:check` exits with code 0
- [ ] GitHub Actions "Lint" workflow shows green checkmarks for both jobs
