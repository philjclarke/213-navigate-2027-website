/*
 * Enquiry options, shared by the form (a Client Component) and the server
 * action. The brief asks for distinct intents and for leads to be routed
 * by setting to named queues; the queue names are placeholders until sales
 * configures them.
 */

export const SECTORS = [
	{ value: "school", label: "School", queue: "schools" },
	{ value: "trust", label: "Multi-academy trust", queue: "trusts" },
	{ value: "fe-college", label: "FE college", queue: "colleges" },
	{ value: "local-authority", label: "Local authority", queue: "authorities" },
	{ value: "international", label: "International school or organisation", queue: "international" },
] as const;

export const INTENTS = [
	{ value: "demonstration", label: "A demonstration" },
	{ value: "tour", label: "A product tour" },
	{ value: "health-review", label: "A health review" },
	{ value: "pilot", label: "A pilot" },
	{ value: "guide", label: "A guide" },
	{ value: "research", label: "Research" },
	{ value: "webinar", label: "A webinar or training session" },
	{ value: "sponsorship", label: "Sponsorship" },
	{ value: "business-case", label: "A business case" },
	{ value: "policy-subscription", label: "Policy updates" },
	{ value: "specialist", label: "A conversation with a specialist" },
] as const;

export const TIMES = ["Morning", "Afternoon", "Any time"] as const;

export type Sector = (typeof SECTORS)[number]["value"];
export type Intent = (typeof INTENTS)[number]["value"];

/** ?audience=colleges on links from a hub preselects the matching setting. */
export const sectorFromAudience: Record<string, Sector> = {
	colleges: "fe-college",
	schools: "school",
	councils: "local-authority",
};

/** The wording a visitor agrees to when they tick the subscription box, versioned for the consent record. */
export const SUBSCRIBE_WORDING = {
	version: "2026-12-21",
	text: "Send me policy updates and relevant guides by email. I can unsubscribe at any time.",
};

export type EnquiryState =
	| { status: "idle" }
	| { status: "invalid"; errors: Partial<Record<string, string>>; values: Record<string, string> }
	| { status: "sent"; mode: "sandbox" | "internal" }
	| { status: "failed" };
