type Experience = {
	company: string;
	role: string;
	year: string;
	description: string;
};

const experience: Experience[] = [
	{
		company: "Eko India Financial Services",
		role: "Software Developer",
		year: "July 2023 - Present",
		description:
			"Architected a scalable, multi-tenant SaaS platform for 100+ micro-entrepreneurs and up to 500 active agents each. Boosted Lighthouse performance score from 38 to 85+ and implemented RBI-compliant payments interface processing over INR 700 Crore monthly. Reduced fraud by 60% and accelerated feature delivery by 50% through AI-led automation.",
	},
	{
		company: "AlignTogether Solutions",
		role: "Software Developer",
		year: "July 2022 - July 2023",
		description:
			"Enhanced AlignTogether.live with advanced SEO and accessibility, cutting load times and bounce rate by 30%. Designed RESTful APIs for user profiles and payments integration. Led a team of 5 to deliver a scalable SaaS platform with 25% uplift in conversion rates.",
	},
	{
		company: "Amdocs",
		role: "Associate Software Engineer",
		year: "July 2021 - July 2022",
		description:
			"Supported large-scale billing and customer management platform for a major Canadian telecom client. Enhanced automation workflows cutting support ticket volume by 40%. Authored optimized SQL scripts and procedures for data extraction and reporting.",
	},
];
export default experience;
