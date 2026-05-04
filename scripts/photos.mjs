// Convert .HEIC photos in public/photos/ to web-friendly JPGs and write a manifest.
//
// Pipeline:
//   1. For every <name>.HEIC in public/photos/, decode + resize into a thumb
//      and a large JPG (idempotent — skipped when outputs are already fresh).
//      Once both JPG outputs exist on disk, the original HEIC is removed —
//      it has done its job and only bloats the repo otherwise.
//   2. Build the manifest from whatever JPGs actually exist in
//      public/photos/converted/. The script is robust to the HEICs being
//      gone: as long as the converted JPGs survive, the manifest is built
//      correctly with no HEICs present.
//
// All photo metadata (captions, locations, years) is hand-managed via
// src/constants/photos.ts overrides. The auto manifest only knows about
// filenames + paths.

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import heicConvert from "heic-convert";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const PHOTOS_DIR = path.join(ROOT, "public", "photos");
const OUT_DIR = path.join(PHOTOS_DIR, "converted");
const MANIFEST = path.join(ROOT, "src", "constants", "photos-auto.ts");

const THUMB_MAX = 720; // long-edge px for polaroid thumbnails
const LARGE_MAX = 1600; // long-edge px for full view

/**
 * @param {string} src
 * @param {string} out
 */
async function isStale(src, out) {
	try {
		const [s, o] = await Promise.all([fs.stat(src), fs.stat(out)]);
		return s.mtimeMs > o.mtimeMs;
	} catch {
		return true;
	}
}

async function ensureDir(p) {
	await fs.mkdir(p, { recursive: true });
}

async function exists(p) {
	try {
		await fs.access(p);
		return true;
	} catch {
		return false;
	}
}

async function main() {
	const photosExist = await exists(PHOTOS_DIR);
	if (!photosExist) {
		console.log("[photos] no public/photos/ folder, nothing to do.");
		await writeManifest([]);
		return;
	}

	await ensureDir(OUT_DIR);

	// --- Phase 1: convert any HEICs that don't already have fresh JPG outputs ---
	const entries = await fs.readdir(PHOTOS_DIR);
	const heics = entries
		.filter((f) => /\.heic$/i.test(f))
		.sort((a, b) => a.localeCompare(b));

	for (const heic of heics) {
		const base = heic.replace(/\.heic$/i, "");
		const src = path.join(PHOTOS_DIR, heic);
		const thumbOut = path.join(OUT_DIR, `${base}-thumb.jpg`);
		const largeOut = path.join(OUT_DIR, `${base}-large.jpg`);

		const needsThumb = await isStale(src, thumbOut);
		const needsLarge = await isStale(src, largeOut);

		if (needsThumb || needsLarge) {
			console.log(`[photos] converting ${heic}…`);
			const buf = await fs.readFile(src);
			const jpegBuf = await heicConvert({
				buffer: buf,
				format: "JPEG",
				quality: 0.85,
			});

			const tasks = [];
			if (needsThumb) {
				tasks.push(
					sharp(Buffer.from(jpegBuf))
						.rotate() // honor EXIF orientation
						.resize({
							width: THUMB_MAX,
							height: THUMB_MAX,
							fit: "inside",
							withoutEnlargement: true,
						})
						.jpeg({ quality: 78, mozjpeg: true })
						.toFile(thumbOut)
				);
			}
			if (needsLarge) {
				tasks.push(
					sharp(Buffer.from(jpegBuf))
						.rotate()
						.resize({
							width: LARGE_MAX,
							height: LARGE_MAX,
							fit: "inside",
							withoutEnlargement: true,
						})
						.jpeg({ quality: 84, mozjpeg: true })
						.toFile(largeOut)
				);
			}
			await Promise.all(tasks);
		}

		// Both JPGs are now confirmed on disk — the HEIC original isn't
		// needed anymore. Remove it so the repo doesn't carry redundant
		// 3-5MB source files long-term.
		const thumbReady = await exists(thumbOut);
		const largeReady = await exists(largeOut);
		if (thumbReady && largeReady) {
			try {
				await fs.unlink(src);
				console.log(`[photos] removed source ${heic}.`);
			} catch (err) {
				console.warn(
					`[photos] could not remove ${heic}: ${err.message}`
				);
			}
		}
	}

	// --- Phase 2: build manifest from whatever JPGs are in converted/ ---
	const convertedExists = await exists(OUT_DIR);
	const convertedFiles = convertedExists ? await fs.readdir(OUT_DIR) : [];
	const bases = [
		...new Set(
			convertedFiles
				.filter((f) => f.endsWith("-thumb.jpg"))
				.map((f) => f.replace(/-thumb\.jpg$/, ""))
		),
	].sort((a, b) => a.localeCompare(b));

	const manifest = [];
	for (const base of bases) {
		const thumbPath = path.join(OUT_DIR, `${base}-thumb.jpg`);
		const largePath = path.join(OUT_DIR, `${base}-large.jpg`);
		if (!(await exists(thumbPath)) || !(await exists(largePath))) continue;
		manifest.push({
			filename: base,
			thumb: `/photos/converted/${base}-thumb.jpg`,
			large: `/photos/converted/${base}-large.jpg`,
		});
	}

	await writeManifest(manifest);
	console.log(
		`[photos] manifest written: ${manifest.length} entries → ${path.relative(ROOT, MANIFEST)}`
	);
}

async function writeManifest(items) {
	const header = `// AUTO-GENERATED by scripts/photos.mjs — do not edit by hand.
// Add captions/locations/years in src/constants/photos.ts (overrides).

export type AutoPhoto = {
	filename: string;
	thumb: string;
	large: string;
};

const photosAuto: AutoPhoto[] = ${JSON.stringify(items, null, "\t")};

export default photosAuto;
`;
	await ensureDir(path.dirname(MANIFEST));
	await fs.writeFile(MANIFEST, header, "utf8");
}

main().catch((err) => {
	console.error("[photos] failed:", err);
	process.exit(1);
});
