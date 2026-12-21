import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { getResources } from "@/lib/get-page";
import { ResourceCard } from "@/components/ResourceCard";
import { section } from "@/components/styles";

export type ResourceCardsProps = SliceComponentProps<Content.ResourceCardsSlice>;

/**
 * Chosen resources as cards, in the editor's order: the brief's ResourceCard,
 * used for a campaign's "relevant guide". Unpublished picks are skipped, and
 * the slice shows nothing when none are left.
 */
const ResourceCards: FC<ResourceCardsProps> = async ({ slice }) => {
	const { heading, resources } = slice.primary;
	const all = await getResources(await getPreviewRef());
	const chosen = resources.flatMap((item) =>
		isFilled.contentRelationship(item.resource) ? all.filter((r) => r.id === (item.resource as { id: string }).id) : [],
	);
	if (chosen.length === 0) return null;

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			{isFilled.richText(heading) && (
				<div className="prose-navigate">
					<PrismicRichText field={heading} />
				</div>
			)}
			<ul className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${isFilled.richText(heading) ? "mt-8" : ""}`}>
				{chosen.map((resource) => (
					<li key={resource.id}>
						<ResourceCard resource={resource} headingLevel={isFilled.richText(heading) ? "h3" : "h2"} />
					</li>
				))}
			</ul>
		</section>
	);
};

export default ResourceCards;
