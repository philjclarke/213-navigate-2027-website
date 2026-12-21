import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { section } from "@/components/styles";

export type OutcomesProps = SliceComponentProps<Content.OutcomesSlice>;

/**
 * What changes for the reader, in up to three short statements. Each sits
 * under a fine accent rule rather than an icon: the brief asks to avoid
 * grids of identical icons.
 */
const Outcomes: FC<OutcomesProps> = ({ slice }) => {
	const { heading, items } = slice.primary;

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			{isFilled.richText(heading) && (
				<div className="prose-navigate max-w-[24ch]">
					<PrismicRichText field={heading} />
				</div>
			)}
			<ul className={`grid gap-10 md:grid-cols-3 md:gap-6 ${isFilled.richText(heading) ? "mt-10" : ""}`}>
				{items.map((item, index) => (
					<li key={index} className="border-t-2 border-accent pt-5">
						<h3 className="text-2xl font-semibold tracking-tight text-balance">{item.title}</h3>
						<div className="mt-3 max-w-[65ch] space-y-4 text-ink/80">
							<PrismicRichText field={item.text} />
						</div>
					</li>
				))}
			</ul>
		</section>
	);
};

export default Outcomes;
