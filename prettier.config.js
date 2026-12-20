/** @type {import("prettier").Config} */
const config = {
  printWidth: 100,
  trailingComma: "none",
  plugins: ["prettier-plugin-svelte"],
  overrides: [{ files: "*.svelte", options: { parser: "svelte" } }]
};

export default config;
