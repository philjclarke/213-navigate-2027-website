import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";

export type FaqListProps = SliceComponentProps<Content.FaqListSlice>;

/**
 * Questions and answers with native disclosure controls (brief, slice
 * library item 10), so they work by keyboard and without JavaScript.
 */
const FaqList: FC<FaqListProps> = ({ slice }) => {
	const { heading, items } = slice.primary;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20"
		>
			<div className="prose-navigate">
				<PrismicRichText field={heading} />
			</div>
			<div className="mt-6 max-w-3xl divide-y divide-ink/15 border-y border-ink/15">
				{items.map(
					(item, index) =>
						isFilled.keyText(item.question) && (
							<details key={index} className="group">
								<summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
									{item.question}
									<span
										aria-hidden
										className="mt-1 text-accent transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
									>
										+
									</span>
								</summary>
								<div className="prose-navigate max-w-[65ch] space-y-4 pb-6 text-ink/80">
									<PrismicRichText field={item.answer} />
								</div>
							</details>
						),
				)}
			</div>
		</section>
	);
};

export default FaqList;
