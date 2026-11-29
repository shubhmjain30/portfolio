type AboutItem = {
	text: string;
	className?: string;
	// Optional: turn a substring of `text` into a clickable trigger.
	// `match` must be present somewhere in `text`; `action` decides what happens.
	link?: {
		match: string;
		action: "open-photos";
	};
};

const about: AboutItem[] = [
	{
		text: "hi, i'm shubham — i make software things",
		className: "font-medium primary",
	},
	{
		text: "currently an ai engineer, building the systems that check whether ai agents are actually right — llm judges, evaluation pipelines, and statistics that catch quality drifting before users do. i started out on little college projects, slid into saas, then financial services, and still build across the full stack — react, typescript, node — when a product needs it.",
	},
	{
		text: "every day is a new ai day around here. a few years ago i'd spend twenty minutes googling why a div wouldn't center — now i just ask an llm and spend the saved time arguing with it about whether its answer is actually right. turns out that argument is now my actual job — half engineering, half statistics, the rest is taste.",
	},
	{
		text: "i love the tiny details no one notices — easing curves, the exact gray of a border, the satisfying click of a good interaction. mildly obsessed with how things feel.",
	},
	{
		text: "when i'm not coding, i'm probably driving somewhere new, taking scenic photos i'll never properly sort, or rewatching a movie. i also read system design blogs and watch random system design videos — makes me feel like i know things, even though i'll only remember them vaguely. pun intended.",
		link: { match: "scenic photos", action: "open-photos" },
	},
	{
		text: "in my actual me-time, i wonder how software is going to evolve now that ai is in the room. half of what i do didn't exist when i started, so the other half probably hasn't been invented yet.",
	},
];

export default about;
