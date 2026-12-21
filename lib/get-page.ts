import { cacheLife, cacheTag } from "next/cache";
import { NotFoundError, ParsingError, asText } from "@prismicio/client";
import { cacheTagPrismicPages } from "@prismicio/next";
import { createClient, PRISMIC_CACHE_TAG } from "@/prismicio";

/**
 * Fetches a page by UID, or returns null when it doesn't exist (or isn't
 * published). The result is cached until the publish webhook expires
 * PRISMIC_CACHE_TAG. "Not found" is cached as null, not thrown, so that entry
 * carries the tag too. Other errors aren't caught, so an API outage isn't
 * cached as a missing page.
 */
export async function getPage(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const page = await createClient().getByUID("page", uid, { ref });
		cacheTagPrismicPages([page]);
		return page;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** As getPage, for the audience hubs (/colleges, /schools, /councils). */
export async function getHub(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const hub = await createClient().getByUID("hub", uid, { ref });
		cacheTagPrismicPages([hub]);
		return hub;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** As getPage, for campaigns. The audience hub's fields come with it. */
export async function getCampaign(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const campaign = await createClient().getByUID("campaign", uid, { ref });
		cacheTagPrismicPages([campaign]);
		return campaign;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** As getPage, for resources (field guides and reports). */
export async function getResource(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const resource = await createClient().getByUID("resource", uid, { ref });
		cacheTagPrismicPages([resource]);
		return resource;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** Every published resource, in title order. */
export async function getResources(ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		return await createClient().getAllByType("resource", {
			ref,
			orderings: [{ field: "my.resource.title" }],
		});
	} catch (error) {
		// No resource published yet reads as "unexpected field".
		if (isMissing(error)) return [];
		throw error;
	}
}

/** As getPage, for Academy courses. */
export async function getCourse(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const course = await createClient().getByUID("course", uid, { ref });
		cacheTagPrismicPages([course]);
		return course;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** A policy by UID: privacy-policy, accessibility-statement or cookies. */
export async function getPolicy(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const policy = await createClient().getByUID("policy", uid, { ref });
		cacheTagPrismicPages([policy]);
		return policy;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** An assessment by UID, such as the health check's questions. */
export async function getAssessment(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const assessment = await createClient().getByUID("assessment", uid, { ref });
		cacheTagPrismicPages([assessment]);
		return assessment;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/** Every published course, in the editors' order, then by name. */
export async function getCourses(ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const courses = await createClient().getAllByType("course", { ref });
		return courses.sort(
			(a, b) =>
				(a.data.position ?? Infinity) - (b.data.position ?? Infinity) ||
				asText(a.data.title).localeCompare(asText(b.data.title)),
		);
	} catch (error) {
		if (isMissing(error)) return [];
		throw error;
	}
}

/** Every published person, for team grids. */
export async function getPeople(ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		return await createClient().getAllByType("person", { ref });
	} catch (error) {
		if (isMissing(error)) return [];
		throw error;
	}
}

/** As getPage, for Insights articles, with the author's name, role and portrait. */
export async function getArticle(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	try {
		const article = await createClient().getByUID("article", uid, {
			ref,
			fetchLinks: ["person.name", "person.role", "person.portrait"],
		});
		cacheTagPrismicPages([article]);
		return article;
	} catch (error) {
		if (isMissing(error)) return null;
		throw error;
	}
}

/**
 * True when the document doesn't exist. That includes a type with no
 * published documents yet: Prismic's API doesn't know its fields until then,
 * and rejects a UID query with "unexpected field". Any other parsing error is
 * a real fault and still throws.
 */
export function isMissing(error: unknown): boolean {
	if (error instanceof NotFoundError) return true;
	return error instanceof ParsingError && error.message.includes("unexpected field");
}

/**
 * Every published article, newest first: by the editor's published date,
 * then by when Prismic first published it. Cached like the lookups above.
 */
export async function getArticles(ref?: string) {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	const articles = await createClient().getAllByType("article", { ref });
	const time = (a: (typeof articles)[number]) =>
		Date.parse(a.data.published ?? "") || Date.parse(a.first_publication_date) || 0;
	return articles.sort((a, b) => time(b) - time(a));
}
