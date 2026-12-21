import type { ReactNode } from "react";
import Link from "next/link";
import { siteUrl } from "@/lib/site-url";

export type Crumb = { href: string; label: string };

const separator = (
	<svg aria-hidden viewBox="0 0 17.074 19.715" className="h-[0.5rem] w-auto shrink-0 fill-current text-ink/40">
		<path d="M17.074 9.858 0 0v19.715z" />
	</svg>
);

/**
 * Where a page sits in the site, on every page except the home page and
 * forms: Home, then each level up, then the current page as plain text
 * (so a hub reads "Home › FE colleges" rather than a lone link). The
 * separator is the logo's triangle. The trail is also given to search
 * engines as a schema.org BreadcrumbList.
 *
 * `extra` goes between Home and the trail: a shared page uses it for the
 * audience the visitor came from (see AudienceCrumb).
 */
export function Breadcrumbs({
	trail = [],
	current,
	extra,
	contained = true,
	className = "",
}: {
	trail?: Crumb[];
	current: string;
	extra?: ReactNode;
	/** False when the page's own container already sets the width and margins. */
	contained?: boolean;
	className?: string;
}) {
	const links: Crumb[] = [{ href: "/", label: "Home" }, ...trail.filter((c) => c.label)];
	const structured = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [...links, { href: null, label: current }].map((crumb, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: crumb.label,
			...(crumb.href ? { item: new URL(crumb.href, siteUrl).href } : {}),
		})),
	};

	return (
		<nav
			aria-label="Breadcrumb"
			className={`${contained ? "mx-auto max-w-7xl px-5 pt-6 md:px-6" : ""} print:hidden ${className}`}
		>
			<ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm leading-[1.3125rem] text-ink/70">
				<CrumbLink crumb={links[0]} />
				{extra}
				{links.slice(1).map((crumb) => (
					<CrumbLink key={crumb.href} crumb={crumb} />
				))}
				<li aria-current="page" className="max-w-full truncate text-ink">
					{current}
				</li>
			</ol>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }}
			/>
		</nav>
	);
}

/** One link in the trail, followed by the separator. */
export function CrumbLink({ crumb }: { crumb: Crumb }) {
	return (
		<li className="flex items-center gap-2.5">
			<Link
				href={crumb.href}
				className="underline decoration-ink/30 decoration-1 underline-offset-4 hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
			>
				{crumb.label}
			</Link>
			{separator}
		</li>
	);
}
