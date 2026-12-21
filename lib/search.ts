import { cacheLife, cacheTag } from "next/cache";
import { asText, filter, type PrismicDocument, type RichTextField } from "@prismicio/client";
import { createClient, PRISMIC_CACHE_TAG } from "@/prismicio";
import { campaignState } from "@/lib/campaign-dates";

/*
 * Site search, using Prismic's full-text search over published documents
 * with a public address. Campaigns appear only while they're live, and
 * internal types (assessment questions, people, settings) are left out.
 */

const TYPES = ["page", "hub", "article", "resource", "course", "campaign", "policy"] as const;
const LABELS: Record<(typeof TYPES)[number], string> = {
	page: "Page",
	hub: "Audience",
	article: "Insight",
	resource: "Resource",
	course: "Academy course",
	campaign: "Campaign",
	policy: "Policy",
};

export type SearchResult = { id: string; url: string; label: string; title: string; summary: string };

const text = (field: unknown) => (Array.isArray(field) ? asText(field as RichTextField) : typeof field === "string" ? field : "");
const trim = (value: string, length = 220) => (value.length > length ? `${value.slice(0, length).replace(/\s+\S*$/, "")}…` : value);

function describe(doc: PrismicDocument): SearchResult | null {
	if (!doc.url) return null;
	const data = doc.data as Record<string, unknown>;
	const hero = (data.slices as { slice_type: string; primary: Record<string, unknown> }[] | undefined)?.find(
		(slice) => slice.slice_type === "hero",
	)?.primary;

	const title =
		text(data.title) ||
		text(hero?.heading) ||
		(typeof data.meta_title === "string" ? data.meta_title.replace(/\s*\|\s*Navigate$/, "") : "") ||
		text(data.audience_name) ||
		text(data.nav_label);
	const summary =
		text(data.meta_description) || text(data.standfirst) || text(data.summary) || text(data.problem) || text(hero?.text);

	return {
		id: doc.id,
		url: doc.url,
		label: LABELS[doc.type as (typeof TYPES)[number]] ?? "Page",
		title: title || doc.uid || "Untitled",
		summary: trim(summary),
	};
}

export async function search(query: string): Promise<SearchResult[]> {
	"use cache";
	cacheLife("hours");
	cacheTag(PRISMIC_CACHE_TAG);

	const response = await createClient().get({
		filters: [filter.fulltext("document", query), filter.any("document.type", [...TYPES])],
		pageSize: 30,
	});

	const results: SearchResult[] = [];
	for (const doc of response.results) {
		if (doc.type === "campaign") {
			const data = doc.data as { launch?: string | null; expiry?: string | null };
			if ((await campaignState(data.launch ?? null, data.expiry ?? null)) !== "live") continue;
		}
		const result = describe(doc);
		if (result) results.push(result);
	}
	return results.slice(0, 20);
}
