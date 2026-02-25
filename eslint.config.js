import antfu from '@antfu/eslint-config'
import eslintConfigPrettier from 'eslint-config-prettier'
import fsdPlugin from 'eslint-plugin-fsd-lint'

export default antfu(
  {
    react: true,
    typescript: true,
    type: 'lib',
  },

  fsdPlugin.configs.recommended,
  {
    ignores: ['dist', 'node_modules', 'coverage', '.vscode'],
  },
  eslintConfigPrettier,
)
