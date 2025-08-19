module.exports = {
  root: true,
  extends: ["universe/native", "plugin:import/recommended"],
  plugins: ["react-hooks"],
  rules: {
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    "import/order": ["warn", { "newlines-between": "always", "alphabetize": { "order": "asc" } }]
  }
};
