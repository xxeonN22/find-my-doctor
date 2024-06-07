const { resolve } = require("node:path");

const project = resolve(process.cwd(), "tsconfig.json");

module.exports = {
  extends: [
    "plugin:prettier/recommended", 
    "airbnb-base",
    "airbnb-typescript/base", 
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project,
  },
  globals: {
    JSX: true,
  },
  plugins: ["only-warn", "@typescript-eslint"],
  settings: {
    "import/resolver": {
      typescript: {
        project,
      },
    },
  },
  ignorePatterns: ["node_modules/", "dist/", ".eslintrc.js", "**/*.css"],
  rules: {
    "import/no-default-export": "off",
    'import/no-extraneous-dependencies': 'off',
    'max-classes-per-file': 'off',
    'import/prefer-default-export': 'off',
    "@typescript-eslint/quotes": ["warn", "double"]
  },
};