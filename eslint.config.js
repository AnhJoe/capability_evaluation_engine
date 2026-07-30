// Flat config (ESLint 9+ default format), replacing the old .eslintrc.
// Same rule set as before - react-hooks/rules-of-hooks - now actually applied
// to both the backend (src/) and the frontend (static/cee/src/) where the
// React hooks this rule checks are actually used.
const reactHooks = require('eslint-plugin-react-hooks');

module.exports = [
  {
    files: ['src/**/*.js', 'static/cee/src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true }
      }
    },
    plugins: {
      'react-hooks': reactHooks
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error'
    }
  }
];
