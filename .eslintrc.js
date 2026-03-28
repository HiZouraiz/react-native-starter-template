/** @type {import('eslint').Linter.Config} */
module.exports = {
  extends: [
    'expo',
    'plugin:@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    // Disallow any implicit `any`
    '@typescript-eslint/no-explicit-any': 'error',
    // Require explicit return types on functions (helps catch bugs early)
    '@typescript-eslint/explicit-function-return-type': 'off',
    // Enforce consistent import ordering
    'import/order': [
      'warn',
      {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        'newlines-between': 'always',
      },
    ],
    // Disallow console.log in production code (use a logger instead)
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    // React Native specific
    'react-native/no-unused-styles': 'warn',
    'react-native/no-inline-styles': 'warn',
  },
  ignorePatterns: [
    'node_modules/',
    '.expo/',
    'dist/',
    'coverage/',
  ],
};
