import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { isFilled } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { getPage } from "@/lib/get-page";
import { getSiteNav } from "@/lib/get-site-nav";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { AudienceCrumb } from "@/components/AudienceCrumb";
import { AudienceAccent } from "@/components/AudienceAccent";
import { components } from "@/slices";
import type { SliceContext } from "@/lib/slice-context";

/*
 * A `page` document, at the top level (/compliance) or under a parent hub or
 * page (/colleges/industry-placements, /compliance/dashboard). Its address
 * comes from the route resolver in prismic.config.json, so a page reached at
 * the wrong path redirects to its own. A hub parent sets the accent colour;
 * every page gets a breadcrumb trail (components/Breadcrumbs.tsx).
 */
export async function ContentPage({ path }: { path: string[] }) {
	const uid = path[path.length - 1];
	const ref = await getPreviewRef();
	const page = await getPage(uid, ref);
	if (!page) notFound();

	if (page.url && page.url !== `/${path.join("/")}`) permanentRedirect(page.url);

	const parent = parentOf(page);
	// A page with no hub or parent is shared between audiences: its trail
	// shows the audience the visitor came from, if any.
	const shared = !isFilled.contentRelationship(page.data.hub) && !isFilled.contentRelationship(page.data.parent);
	const nav = await getSiteNav(ref);

	return (
		<div data-audience={parent?.audience}>
			{shared && <AudienceAccent />}
			<Breadcrumbs
				trail={trailOf(page)}
				current={labelOf(page)}
				extra={shared && <AudienceCrumb hubs={nav.audiences.map(({ audience, name, hubHref }) => ({ audience, name, hubHref }))} />}
			/>
			<SliceZone
				slices={page.data.slices}
				components={components}
				context={{ preview: Boolean(ref) } satisfies SliceContext}
			/>
		</div>
	);
}

type PageDocument = NonNullable<Awaited<ReturnType<typeof getPage>>>;

/** The page's name in a trail: its menu label, else its SEO title without the site name. */
function labelOf(page: PageDocument) {
	const title = page.data.meta_title?.replace(/\s*[|–-]\s*Navigate\s*$/, "");
	return page.data.nav_label || title || page.uid;
}

/** The levels above a page: its audience hub, then its parent page. */
function trailOf(page: PageDocument): Crumb[] {
	const { hub, parent } = page.data;
	const trail: Crumb[] = [];
	if (isFilled.contentRelationship(hub) && hub.url) {
		trail.push({ href: hub.url, label: hub.data?.audience_name || hub.uid || "" });
	}
	if (isFilled.contentRelationship(parent) && parent.url) {
		trail.push({ href: parent.url, label: parent.data?.nav_label || parent.uid || "" });
	}
	return trail;
}

/** The page one level up: a parent page if set, otherwise the audience hub. */
function parentOf(page: PageDocument) {
	const { hub, parent } = page.data;
	const audience = isFilled.contentRelationship(hub) ? (hub.data?.audience ?? undefined) : undefined;

	if (isFilled.contentRelationship(parent) && parent.url) {
		return { href: parent.url, label: parent.data?.nav_label || parent.uid || "", audience };
	}
	if (isFilled.contentRelationship(hub) && hub.url) {
		return { href: hub.url, label: hub.data?.audience_name || hub.uid || "", audience };
	}
	return null;
}

/** Title and description from the page's SEO tab, from its published version. */
export async function contentMetadata(uid: string): Promise<Metadata> {
	const page = await getPage(uid);
	if (!page) return {};
	return {
		title: page.data.meta_title || undefined,
		description: page.data.meta_description || undefined,
	};
}

/**
 * Addresses of published pages with `depth` segments under `prefix`, as
 * segment lists: contentPaths(2, "/colleges/") → [["colleges", "industry-placements"]].
 */
export async function contentPaths(depth: number, prefix = "/"): Promise<string[][]> {
	const pages = await createClient().getAllByType("page");
	return pages
		.map((page) => page.url ?? "")
		.filter((url) => url !== "/" && url.startsWith(prefix))
		.map((url) => url.split("/").slice(1))
		.filter((segments) => segments.length === depth);
}
