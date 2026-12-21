import { asText } from "@prismicio/client";
import type { ArticleDocument } from "@/prismicio-types";

/*
 * Shared Insights helpers: the filters on /insights and the Insight feed
 * slice. The option lists mirror the article type's select fields.
 */

export const CATEGORIES = ["Compliance", "Schools", "Local authorities", "Progression"] as const;
export const NATIONS = ["England", "Scotland", "Wales", "Northern Ireland"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Nation = (typeof NATIONS)[number];

export const toSlug = (value: string) => value.toLowerCase().replace(/\s+/g, "-");
export const fromSlug = <T extends string>(options: readonly T[], slug?: string | string[]) =>
	typeof slug === "string" ? options.find((option) => toSlug(option) === slug) : undefined;

/**
 * Articles in a category and nation. A nation keeps articles for that nation,
 * articles for the whole UK and articles that don't name one.
 */
export function filterArticles(articles: ArticleDocument[], { category, nation }: { category?: Category; nation?: Nation }) {
	return articles.filter(
		({ data }) =>
			(!category || data.category === category) &&
			(!nation || !data.jurisdiction || data.jurisdiction === "UK-wide" || data.jurisdiction === nation),
	);
}

/** About 200 words a minute, from the title, standfirst and text sections. */
export function readingTime(article: ArticleDocument["data"]) {
	const text = [
		asText(article.title),
		asText(article.standfirst),
		...article.slices.map((slice) => (slice.slice_type === "text" ? asText(slice.primary.text) : "")),
	].join(" ");
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}
