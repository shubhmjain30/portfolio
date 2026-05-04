type Experience = {
	company: string;
	role: string;
	year: string;
	note?: string;
};

const experience: Experience[] = [
	{
		company: "eko india financial services",
		role: "software developer",
		year: "july 2023 — now",
		note: "current home — building things that move money",
	},
	{
		company: "aligntogether solutions",
		role: "software developer",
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
