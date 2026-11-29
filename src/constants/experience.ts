type Experience = {
	company: string;
	role: string;
	year: string;
	note?: string;
};

const experience: Experience[] = [
	{
		company: "cloudsufi",
		role: "ai engineer",
		year: "sept 2026 — now",
		note: "current home — teaching machines to grade other machines",
	},
	{
		company: "eko india financial services",
		role: "senior software engineer",
		year: "july 2023 — sept 2026",
		note: "built things that move money",
	},
	{
		company: "aligntogether solutions",
		role: "software engineer",
		year: "july 2022 — july 2023",
		note: "shipped a lot, learned more",
	},
	{
		company: "amdocs",
		role: "associate software engineer",
		year: "july 2021 — july 2022",
		note: "first real job, very polite emails",
	},
];
export default experience;
