import type { RichTextField } from "@prismicio/client";

/* Navigation types, shared by the loader (lib/get-site-nav.ts) and the
   client-side header. Nothing here may import server-only code. */

export const AUDIENCES = ["colleges", "schools", "councils"] as const;
export type Audience = (typeof AUDIENCES)[number];

export function isAudience(value: unknown): value is Audience {
	return AUDIENCES.includes(value as Audience);
}

export type NavLink = { href: string; label: string };

export type AudienceNav = {
	audience: Audience;
	/** Short label for the global bar, e.g. "Colleges". */
	label: string;
	/** Full name for the audience bar, e.g. "FE colleges". */
	name: string;
	/** One line for the menu, from the hub's SEO description. */
	description: string | null;
	hubHref: string;
	sections: NavLink[];
};

export type SiteNav = {
	audiences: AudienceNav[];
	main: NavLink[];
	login: NavLink | null;
	demo: NavLink | null;
	footer: NavLink[];
	company: RichTextField;
};
