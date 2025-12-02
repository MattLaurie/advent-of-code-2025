/** @typedef {import("prettier").Config} PrettierConfig */

/** @type { PrettierConfig } */
const config = {
	plugins: [],
	importOrder: [
		"<TYPES>",
		"<THIRD_PARTY_MODULES>",
		"",
		"<TYPES>^@blaaah",
		"^@blaaah/(.*)$",
		"",
		"<TYPES>^[.|..|~]",
		"^~/",
		"^[../]",
		"^[./]",
	],
	importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"],
	importOrderTypeScriptVersion: "5.0.0",
	overrides: [],
	tabWidth: 2,
	singleQuote: true,
	trailingComma: 'es5',
	arrowParens: 'always',
	printWidth: 100,
	endOfLine: 'lf',
	htmlWhitespaceSensitivity: 'ignore',
};

export default config;