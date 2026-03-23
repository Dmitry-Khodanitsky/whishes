import antfu from '@antfu/eslint-config'
import eslintConfigPrettier from 'eslint-config-prettier'
import fsdPlugin from 'eslint-plugin-fsd-lint'

export default antfu(
  {
    react: true,
    typescript: {
      tsconfigPath: 'tsconfig.json',
    },
    type: 'lib',
  },
  fsdPlugin.configs.recommended,
  {
    ignores: ['dist', 'node_modules', 'coverage', '.vscode'],
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      'react-dom/no-unknown-property': ['error', { ignore: ['css'] }],
      // правила нейминга
      'ts/naming-convention': [
        'error',
        // переменные и функции (включая React-компоненты)
        {
          selector: ['variable', 'function'],
          format: ['camelCase', 'PascalCase'],
          leadingUnderscore: 'allow',
        },
        // параметры и методы - строго camelCase
        {
          selector: ['parameter', 'method'],
          format: ['camelCase'],
          leadingUnderscore: 'allow',
        },
        // классы, энамы и их элементы -  PascalCase
        { selector: ['class', 'enum', 'enumMember'], format: ['PascalCase'] },

        // интерфейсы (I) и Типы (T)
        {
          selector: 'interface',
          format: ['PascalCase'],
          custom: { regex: '^I[A-Z]', match: true },
        },
        {
          selector: 'typeAlias',
          format: ['PascalCase'],
          custom: { regex: '^T[A-Z]', match: true },
        },
        {
          selector: 'variable',
          types: ['boolean'],
          format: ['PascalCase'],
          prefix: ['is', 'has', 'should', 'can', 'did', 'will'],
        },
        // игнорируем свойства в кавычках
        { selector: 'property', format: null, modifiers: ['requiresQuotes'] },
      ],
    },
  },
  eslintConfigPrettier,
)
