module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  extends: ['eslint:recommended', 'plugin:react/recommended'],
  settings: { react: { version: 'detect' } },
  env: { browser: true, es2022: true, node: true },
  rules: { 'react/react-in-jsx-scope': 'off' }
}
