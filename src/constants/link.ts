type Link = {
	name: string;
	url: string;
	description: string;
	color?: "primary" | "secondary" | "highlight";
};

const link: Link[] = [
	{
		name: "GitHub",
		url: "https://github.com/shubhmjain30",
		description:
			"View Shubham Jain's code repositories and open source projects on GitHub",
	},
	{
		name: "LinkedIn",
		url: "https://www.linkedin.com/in/shubhmjain",
		description:
			"Connect with Shubham Jain on LinkedIn for professional networking",
	},
	{
		name: "Say hello",
		url: "mailto:shubhmj.dev@gmail.com",
		description: "Send an email to Shubham Jain at shubhmj.dev@gmail.com",
		color: "highlight",
	},
];
export default link;
