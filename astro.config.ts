// astro.config.ts
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
	site: "https://shubhm.in",
	compressHTML: true,
	build: {
		inlineStylesheets: "auto",
	},
	vite: {
		plugins: [tailwindcss()],
		resolve: {
			alias: {
				"@components": path.resolve(__dirname, "src/components"),
				"@constants": path.resolve(__dirname, "src/constants"),
				"@layouts": path.resolve(__dirname, "src/layouts"),
				"@page-components": path.resolve(
					__dirname,
					"src/page-components"
				),
			},
		},
		build: {
			minify: "esbuild",
			cssMinify: true,
			rollupOptions: {
				output: {
					manualChunks: undefined,
				},
			},
		},
	},
});
