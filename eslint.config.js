import js from "@eslint/js";
import typescript from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";
import solid from "eslint-plugin-solid";

export default [
	{
		ignores: ["node_modules/**", "dist/**"],
	},
	// Node globals for config files
	{
		files: [
			"*.config.js",
			"*.config.cjs",
			"*.config.mjs",
			"*.rc.js",
			"*.rc.cjs",
			"*.rc.mjs",
		],
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			globals: {
				module: "writable",
				require: "readonly",
				__dirname: "readonly",
				process: "readonly",
			},
		},
	},
	js.configs.recommended,
	// Browser globals for source files
	{
		files: ["src/**/*.{js,jsx,ts,tsx}"],
		plugins: {
			solid: solid,
			"@typescript-eslint": typescript,
		},
		languageOptions: {
			parser: typescriptParser,
			ecmaVersion: "latest",
			sourceType: "module",
			globals: {
				document: "readonly",
				window: "readonly",
			},
		},
		rules: {
			"no-unused-vars": "warn",
			"no-console": "warn",
			"solid/jsx-no-undef": "error",
			"solid/reactivity": "warn",
			"solid/no-destructure": "warn",
			"solid/jsx-no-script-url": "error",
		},
	},
	prettier,
];
