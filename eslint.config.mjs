import { FlatCompat } from '@eslint/eslintrc'

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
})

const eslintConfig = [
  {
    ignores: ['.next/**/*', 'node_modules/**/*'],
  },
  ...compat.config({
    parser: '@typescript-eslint/parser',
    plugins: ['prettier', '@typescript-eslint', 'unused-imports'],
    extends: ['plugin:prettier/recommended'],
    rules: {
      'prettier/prettier': ['off', { tabWidth: 2 }],
      '@typescript-eslint/no-explicit-any': 'warn',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],
    },
  }),
]

export default eslintConfig
