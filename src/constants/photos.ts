// Photo overrides — add captions, locations, and years here as you go.
// The auto-generated manifest (filename + paths) lives in photos-auto.ts and
// is regenerated whenever scripts/photos.mjs runs. This file merges manual
// metadata on top of it.

import photosAuto, { type AutoPhoto } from "./photos-auto";

type PhotoOverride = {
	filename: string; // matches AutoPhoto.filename (no extension)
	caption?: string;
	location?: string;
	year?: string;
};

// Add entries as you go. Match by filename (no extension).
// Example:
//   { filename: "IMG_3538", caption: "rooftop, golden hour", location: "Pondicherry", year: "2024" },
const overrides: PhotoOverride[] = [];

export type Photo = AutoPhoto & {
	caption?: string;
	location?: string;
	year?: string;
};

const overrideMap = new Map(overrides.map((o) => [o.filename, o]));

const photos: Photo[] = photosAuto.map((p) => ({
	...p,
	...(overrideMap.get(p.filename) || {}),
}));

export default photos;
