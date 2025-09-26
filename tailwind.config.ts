/** @type {import('tailwindcss').Config} */
export default {
	content: ["./src/**/*.{astro,html,js,ts,jsx,tsx}"],
	darkMode: ["selector", '[data-theme="dark"]'],
	theme: {
		extend: {
			colors: {
				// Uses Tailwind v4 theme variable system
				background: "rgb(var(--theme-background) / <alpha-value>)",
				foreground: "rgb(var(--theme-foreground) / <alpha-value>)",
				primary: "rgb(var(--theme-primary) / <alpha-value>)",
				secondary: "rgb(var(--theme-secondary) / <alpha-value>)",
			},
		},
	},
	plugins: [],
};
