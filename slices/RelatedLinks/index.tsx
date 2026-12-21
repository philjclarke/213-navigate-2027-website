import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type RelatedLinksProps = SliceComponentProps<Content.RelatedLinksSlice>;

/** Related modules and next actions, each a plain text link. */
const RelatedLinks: FC<RelatedLinksProps> = ({ slice }) => {
	const { heading, links } = slice.primary;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="mx-auto max-w-7xl px-5 py-12 md:px-6"
		>
			<div className="prose-navigate">
				<PrismicRichText field={heading} />
			</div>
			<ul className={`mt-6 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 ${columns(links.filter((item) => isFilled.link(item.link)).length)}`}>
				{links.map(
					(item, index) =>
						isFilled.link(item.link) && (
							<li key={index} className="bg-white">
								<PrismicNextLink
									field={item.link}
									className="group flex h-full flex-col gap-2 p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
								>
									<span className="font-medium text-accent underline decoration-1 underline-offset-4 group-hover:decoration-2">
										{item.link.text}
									</span>
									{isFilled.keyText(item.description) && (
										<span className="text-[0.9375rem] leading-6 text-ink/80">
											{item.description}
										</span>
									)}
								</PrismicNextLink>
							</li>
						),
				)}
			</ul>
		</section>
	);
};

/** Fill every row: three links sit in three columns, four in four. */
function columns(count: number) {
	if (count <= 1) return "";
	if (count === 2) return "sm:grid-cols-2";
	if (count === 4) return "sm:grid-cols-2 lg:grid-cols-4";
	if (count % 3 === 0) return "sm:grid-cols-3";
	return "sm:grid-cols-2 lg:grid-cols-4";
}

export default RelatedLinks;
