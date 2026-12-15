import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [{
  files: ['src/**/*.js'],
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
    globals: globals.browser,
  },
  plugins: { react, 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
  settings: { react: { version: 'detect' } },
  rules: {
    ...js.configs.recommended.rules,
    ...Object.fromEntries(Object.keys(jsxA11y.configs.recommended.rules).map(rule => [rule, 'warn'])),
    'no-unused-vars': 'warn',
    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
}, {
  files: ['src/**/*.test.js', 'src/setupTests.js'],
  languageOptions: { globals: globals.jest },
}];
