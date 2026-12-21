import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { isFilled } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { getPage } from "@/lib/get-page";
import { components } from "@/slices";
import type { SliceContext } from "@/lib/slice-context";

/*
 * A `page` document, at the top level (/compliance) or under a parent hub or
 * page (/colleges/industry-placements, /compliance/dashboard). Its address
 * comes from the route resolver in prismic.config.json, so a page reached at
 * the wrong path redirects to its own. A hub parent sets the accent colour;
 * any parent gets a breadcrumb, so a shared page always shows the way back.
 */
export async function ContentPage({ path }: { path: string[] }) {
	const uid = path[path.length - 1];
	const ref = await getPreviewRef();
	const page = await getPage(uid, ref);
	if (!page) notFound();

	if (page.url && page.url !== `/${path.join("/")}`) permanentRedirect(page.url);

	const parent = parentOf(page);

	return (
		<div data-audience={parent?.audience}>
			{parent && (
				<nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 md:px-6">
					<ol className="flex flex-wrap gap-x-2 text-sm leading-[1.3125rem] text-ink/70">
						<li>
							<Link
								href={parent.href}
								className="underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
							>
								{parent.label}
							</Link>
							<span aria-hidden="true" className="ml-2">
								/
							</span>
						</li>
						{page.data.nav_label && <li aria-current="page">{page.data.nav_label}</li>}
					</ol>
				</nav>
			)}
			<SliceZone
				slices={page.data.slices}
				components={components}
				context={{ preview: Boolean(ref) } satisfies SliceContext}
			/>
		</div>
	);
}

type PageDocument = NonNullable<Awaited<ReturnType<typeof getPage>>>;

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
