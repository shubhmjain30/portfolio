/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./index.html",
		"./src/**/*.{js,ts,jsx,tsx}",
		"./blogs/**/*.{md,mdx}",
	],
	theme: {
		extend: {},
	},
	darkMode: "class",
	plugins: [require("@tailwindcss/typography")],
};
