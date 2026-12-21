import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { section } from "@/components/styles";

export type StepsProps = SliceComponentProps<Content.StepsSlice>;

/**
 * Ordered stages joined by a single fine route line, as the brief's art
 * direction asks. The line is decoration; the list order carries the meaning.
 */
const Steps: FC<StepsProps> = ({ slice }) => {
	const { heading, intro, items } = slice.primary;

	const hasIntro = isFilled.richText(heading) || isFilled.richText(intro);
	const list = (
		<ol className={hasIntro ? "lg:col-span-7 lg:col-start-6" : "max-w-3xl"}>
			{items.map((item, index) => (
				<li key={index} className="relative pb-10 pl-10 last:pb-0">
					{index < items.length - 1 && (
						<span aria-hidden className="absolute top-4 bottom-0 left-[7px] w-px bg-ink/25" />
					)}
					<span aria-hidden className="absolute top-1.5 left-0 size-[15px] rounded-full border-2 border-accent bg-paper" />
					<p className="text-sm leading-[1.3125rem] text-ink/70">Step {index + 1}</p>
					<h3 className="mt-1 type-subheading">{item.title}</h3>
					<div className="mt-2 max-w-[65ch] space-y-4 text-ink/80">
						<PrismicRichText field={item.text} />
					</div>
				</li>
			))}
		</ol>
	);

	// Without a heading or intro there's no left-hand column: the steps line
	// up with the page heading instead of leaving that column empty.
	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			{hasIntro ? (
				<div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
					<div className="lg:col-span-4">
						<div className="prose-navigate">
							<PrismicRichText field={heading} />
						</div>
						{isFilled.richText(intro) && (
							<div className="mt-5 max-w-[65ch] space-y-4 text-ink/80">
								<PrismicRichText field={intro} />
							</div>
						)}
					</div>
					{list}
				</div>
			) : (
				list
			)}
		</section>
	);
};

export default Steps;
