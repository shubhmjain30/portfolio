// @ts-check

import { defineConfig } from "astro/config";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://astro.build/config
export default defineConfig({
	integrations: [],
	vite: {
		resolve: {
			alias: {
				"@components": path.resolve(__dirname, "src/components"),
				"@constant": path.resolve(__dirname, "src/constant"),
				"@layouts": path.resolve(__dirname, "src/layouts"),
			},
		},
	},
});
