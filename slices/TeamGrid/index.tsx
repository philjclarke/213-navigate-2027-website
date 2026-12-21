import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { getPeople } from "@/lib/get-page";
import { PersonCard } from "@/components/PersonCard";
import { section } from "@/components/styles";

export type TeamGridProps = SliceComponentProps<Content.TeamGridSlice>;

/**
 * Chosen people in the editor's order, each with portrait, role and contact
 * link. Unpublished picks are skipped; nothing shows when none are left.
 */
const TeamGrid: FC<TeamGridProps> = async ({ slice }) => {
	const { heading, people } = slice.primary;
	const all = await getPeople(await getPreviewRef());
	const chosen = people.flatMap((item) =>
		isFilled.contentRelationship(item.person) ? all.filter((p) => p.id === (item.person as { id: string }).id) : [],
	);
	if (chosen.length === 0) return null;

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			{isFilled.richText(heading) && (
				<div className="prose-navigate mb-10">
					<PrismicRichText field={heading} />
				</div>
			)}
			<ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
				{chosen.map((person) => (
					<li key={person.id}>
						<PersonCard person={person} headingLevel={isFilled.richText(heading) ? "h3" : "h2"} />
					</li>
				))}
			</ul>
		</section>
	);
};

export default TeamGrid;
