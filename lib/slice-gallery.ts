import { cacheLife, cacheTag } from "next/cache";
import type { Content } from "@prismicio/client";
import { createClient, PRISMIC_CACHE_TAG } from "@/prismicio";

/*
 * The slice gallery (/brand/slices) shows each slice and variation using
 * the first published instance found in Prismic, so its copy is the
 * site's own and it stays current as content changes. Sample Task gets one
 * example per panel, since each panel looks different.
 */

type Slice =
	| Content.HubDocument["data"]["slices"][number]
	| Content.PageDocument["data"]["slices"][number]
	| Content.ArticleDocument["data"]["slices"][number];

export type SliceExample = {
	/** URL segment, e.g. "hero-interface" or "sample-task-placement-audit-trail". */
	id: string;
	sliceType: string;
	variation: string;
	slice: Slice;
	/** Accent for the example, from the hub it came from. */
	audience?: string;
	/** Where it's used: paths of published documents. */
	usedOn: string[];
};

/** Display order and a one-line description of what each slice is for. */
export const sliceInfo: Record<string, { name: string; purpose: string }> = {
	hero: { name: "Hero", purpose: "The page opening and its only H1. Use one per page." },
	audience_choice: { name: "Audience choice", purpose: "The three routes in, on the home page." },
	sample_task: { name: "Sample task", purpose: "A short product task beside an illustrative panel of fictional data." },
	outcomes: { name: "Outcomes", purpose: "What changes for the audience, in three short points." },
	steps: { name: "Steps", purpose: "An ordered process, shown as a route." },
	proof_strip: { name: "Proof strip", purpose: "Figures. Each shows publicly only with a source and a sign-off date." },
	text: { name: "Text", purpose: "Body copy: headings, paragraphs and lists." },
	figure: { name: "Figure", purpose: "One image in a set shape, with a caption." },
	insight_feed: { name: "Insight feed", purpose: "The latest Insights articles, optionally in one topic, with pinned articles first." },
	resource_cards: { name: "Resource cards", purpose: "Chosen guides and other resources, each with its format and download." },
	training_calendar: { name: "Training calendar", purpose: "Upcoming Academy sessions, for every course or one, with places and booking." },
	team_grid: { name: "Team grid", purpose: "Chosen people with portrait, role and contact link." },
	faq_list: { name: "FAQ list", purpose: "Questions and answers that open in place." },
	related_links: { name: "Related links", purpose: "Where to go next. The grid fits the number of links." },
	named_contact: { name: "Named contact", purpose: "A named person to talk to, with an action." },
	call_to_action: { name: "Call to action", purpose: "A closing panel with one or two actions." },
};

const order = Object.keys(sliceInfo);

const slug = (value: string) => value.replace(/_/g, "-").toLowerCase();

export async function getSliceExamples(): Promise<SliceExample[]> {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	const documents = await createClient().dangerouslyGetAll({
		fetchLinks: ["person.name", "person.role", "person.portrait"],
	});

	const examples = new Map<string, SliceExample>();
	for (const document of documents) {
		if (!("slices" in document.data) || !document.url) continue;
		const audience = "audience" in document.data ? (document.data.audience ?? undefined) : undefined;

		for (const slice of document.data.slices as Slice[]) {
			const panel = slice.slice_type === "sample_task" ? slice.primary.panel : null;
			const id = [slice.slice_type, slice.variation === "default" ? "" : slice.variation, panel ?? ""]
				.filter(Boolean)
				.map(slug)
				.join("-");

			const existing = examples.get(id);
			if (existing) {
				if (!existing.usedOn.includes(document.url)) existing.usedOn.push(document.url);
				continue;
			}
			examples.set(id, {
				id,
				sliceType: slice.slice_type,
				variation: slice.variation,
				slice,
				audience: audience ?? undefined,
				usedOn: [document.url],
			});
		}
	}

	return [...examples.values()].sort(
		(a, b) => order.indexOf(a.sliceType) - order.indexOf(b.sliceType) || a.id.localeCompare(b.id),
	);
}

/** A readable label: "Hero, Interface" or "Sample task, Placement audit trail". */
export function exampleLabel(example: SliceExample) {
	const name = sliceInfo[example.sliceType]?.name ?? example.sliceType;
	const extra =
		example.slice.slice_type === "sample_task" ? example.slice.primary.panel : example.variation !== "default" ? example.variation : null;
	if (!extra) return name;
	const readable = extra.replace(/_/g, " ");
	return `${name}, ${readable.charAt(0).toUpperCase()}${readable.slice(1)}`;
}
