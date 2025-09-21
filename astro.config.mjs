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
				"@constants": path.resolve(__dirname, "src/constants"),
				"@layouts": path.resolve(__dirname, "src/layouts"),
			},
		},
	},
});
