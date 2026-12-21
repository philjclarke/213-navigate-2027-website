import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { ArrowMark } from "@/components/ArrowMark";

export type RelatedLinksProps = SliceComponentProps<Content.RelatedLinksSlice>;

/** Related modules and next actions: a row of panels, each one link. */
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
			<ul className={`mt-8 grid gap-4 lg:gap-6 ${columns(links.filter((item) => isFilled.link(item.link)).length)}`}>
				{links.map(
					(item, index) =>
						isFilled.link(item.link) && (
							<li key={index}>
								<PrismicNextLink
									field={item.link}
									className="group flex h-full flex-col rounded-lg border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-ink/30 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none"
								>
									<span className="font-display text-xl leading-snug font-semibold tracking-tight decoration-1 underline-offset-4 group-hover:underline">
										{item.link.text}
									</span>
									{isFilled.keyText(item.description) && (
										<span className="mt-2 text-[0.9375rem] leading-6 text-ink/80">
											{item.description}
										</span>
									)}
									<span className="mt-auto pt-6 text-accent">
										<ArrowMark className="h-3.5!" />
									</span>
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
