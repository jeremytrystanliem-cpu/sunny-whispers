import astro from "eslint-plugin-astro";
import parser from "@typescript-eslint/parser";
import js from "@eslint/js";
export default [
  js.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: { parser },
    rules: { "no-undef": "off", "no-unused-vars": "off" },
  },
  { files: ["**/*.astro"], languageOptions: { parserOptions: { parser } } },
  {
    files: ["**/*.mjs"],
    languageOptions: {
      globals: { URL: "readonly", console: "readonly", process: "readonly" },
    },
  },
];
