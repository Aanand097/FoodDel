// Shared base ESLint config consumed by all apps/packages.
module.exports = {
  root: false,
  extends: ["eslint:recommended", "plugin:@typescript-eslint/recommended"],
  parser: "@typescript-eslint/parser",
  rules: {}
};
