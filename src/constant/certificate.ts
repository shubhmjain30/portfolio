type Certificate = {
	name: string;
	issuer: string;
	year: string;
	description: string;
};

const certificate: Certificate[] = [
	{
		name: "Top Performer (2x)",
		issuer: "Eko India Financial Services",
		year: "2024",
		description:
			"Achieved highest sprint points for Oct-Nov 2024, recognized for exceptional performance and delivery.",
	},
	{
		name: "Microsoft Azure AI Hackathon",
		issuer: "Microsoft",
		year: "2024",
		description:
			"Built AI-powered prototypes and collaborated with Microsoft mentors during the hackathon event.",
	},
	{
		name: "Generative AI Foundations",
		issuer: "upGrad in collaboration with Microsoft",
		year: "2024",
		description:
			"Completed comprehensive certification course on Generative AI fundamentals and applications.",
	},
	{
		name: "Namaste React (React.js)",
		issuer: "Akshay Saini",
		year: "2023",
		description:
			"Advanced React.js course covering modern React concepts, hooks, performance optimization, and best practices.",
	},
	{
		name: "Inter-Team Chess Winner",
		issuer: "Amdocs",
		year: "2022",
		description:
			"Won the inter-team chess championship at Amdocs, demonstrating strategic thinking and competitive excellence.",
	},
];

export default certificate;
