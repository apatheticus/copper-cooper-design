import jsonc from 'eslint-plugin-jsonc'
import jsoncParser from 'jsonc-eslint-parser'

export default [
  {
    ignores: ['**/node_modules/**'],
  },
  {
    files: ['**/*.json'],
    ignores: ['**/tsconfig*.json'],
    languageOptions: {
      parser: jsoncParser,
      parserOptions: {
        jsonSyntax: 'JSON',
      },
    },
    plugins: {
      jsonc,
    },
    rules: {
      ...jsonc.configs['recommended-with-json'].rules,
    },
  },
  {
    files: ['**/tsconfig*.json', '**/*.jsonc'],
    languageOptions: {
      parser: jsoncParser,
      parserOptions: {
        jsonSyntax: 'JSONC',
      },
    },
    plugins: {
      jsonc,
    },
    rules: {
      ...jsonc.configs['recommended-with-jsonc'].rules,
    },
  },
  {
    files: ['**/*.json5'],
    languageOptions: {
      parser: jsoncParser,
      parserOptions: {
        jsonSyntax: 'JSON5',
      },
    },
    plugins: {
      jsonc,
    },
    rules: {
      ...jsonc.configs['recommended-with-json5'].rules,
    },
  },
]
