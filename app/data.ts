// ✏️ EDIT THIS FILE ONLY. Everything on the site reads from here.

export const profile = {
	name: "SIBUSISO GABELA",
	eyebrow: "Junior full-stack developer // Open to work across South Africa",
	pitch:
		"Former heavy-truck mechanic turned full-stack developer. I build React and Express apps with PostgreSQL, and I debug like someone whose last job was keeping trucks on the road.",
	location: "Durban, South Africa",
	email: "blaque.c69@gmail.com",
	github: "https://github.com/BlaqueC88",
	linkedin:
		"https://www.linkedin.com/in/sibusiso-g-84b31868?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

export type Project = {
	id: string;
	title: string;
	status: "Complete" | "In progress" | "Planned";
	summary: string;
	stack: string[];
	live?: string;
	code?: string;
};

export const projects: Project[] = [
	{
		id: "01",
		title: "Invoicing App",
		status: "Complete",
		summary:
			"Full backend-focused invoicing system with authentication, validation and dashboard charts.",
		stack: ["Express.js", "PostgreSQL", "EJS", "TailwindCSS", "Chart.js"],
		live: "https://blue-mali.vercel.app",
		code: "https://github.com/BlaqueC88/Blue-Mali",
	},
	{
		id: "02",
		title: "Wosa",
		status: "Complete",
		summary:
			"E-commerce style restaurant ordering app with cart, wishlist and dish pages. Built entirely on a phone.",
		stack: [
			"React Router 8",
			"TypeScript",
			"shadcn/ui",
			"Zustand",
			"Express.js",
			"PostgreSQL",
			"Joi",
			"Helmet",
		],
		live: "https://wosa-theta.vercel.app",
		code: "https://github.com/BlaqueC88/Wosa",
	},
	{
		id: "03",
		title: "Help Desk App",
		status: "In progress",
		summary:
			"Multi-tenant help desk where each company gets an isolated workspace, enforced by database row-level security. Suggests help articles while people write a ticket, with SLA reports and editable AI reply drafts.",
		stack: [
			"React Router 8",
			"TypeScript",
			"PostgreSQL",
			"Row-level security",
			"Tailwind CSS",
		],
		live: "https://helpdesk-nu-neon.vercel.app",
		code: "https://github.com/BlaqueC88/helpdesk",
	},
];

export const toolbox: { group: string; items: string[] }[] = [
	{
		group: "Frontend",
		items: [
			"React",
			"TypeScript",
			"React Router",
			"Tailwind CSS",
			"shadcn/ui",
			"Zustand",
		],
	},
	{
		group: "Backend",
		items: ["Node.js", "Express.js", "Joi", "Helmet", "Express-Session"],
	},
	{ group: "Database", items: ["PostgreSQL", "MongoDB", "NeDB"] },
	{ group: "Tools", items: ["Git & GitHub", "Termux", "Acode", "Vercel"] },
];

export const about = [
	"I spent about three years as an apprentice mechanic on heavy trucks and buses: Freightliner Argosy, Fuso FV, Blue Bird and Mercedes Actros. Mechanical, hydraulic, pneumatic and electronic systems.",
	"That work taught me to find the root cause instead of swapping parts until it runs. It's the same approach I take to debugging code.",
	"I taught myself web development and build everything on my phone, which is why I write my own authentication, validation and sanitisation instead of leaning on heavy tooling.",
];
