import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { section } from "@/components/styles";

export type CallToActionProps = SliceComponentProps<Content.CallToActionSlice>;

/** The page's closing action, on ink. One primary action, an optional second. */
const CallToAction: FC<CallToActionProps> = ({ slice }) => {
	const { heading, text, primary_action, secondary_action } = slice.primary;

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			<div className="rounded-lg bg-ink px-6 py-12 text-white md:px-12 md:py-16">
				<div className="max-w-[24ch] text-4xl font-semibold tracking-tight text-balance md:text-5xl [&_h2]:font-display">
					<PrismicRichText field={heading} />
				</div>
				{isFilled.richText(text) && (
					<div className="mt-5 max-w-[65ch] space-y-4 text-white/80">
						<PrismicRichText field={text} />
					</div>
				)}
				<div className="mt-10 flex flex-wrap gap-4">
					{isFilled.link(primary_action) && (
						<PrismicNextLink
							field={primary_action}
							className="inline-flex items-center rounded-md bg-white px-6 py-3 font-semibold text-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
						/>
					)}
					{isFilled.link(secondary_action) && (
						<PrismicNextLink
							field={secondary_action}
							className="inline-flex items-center rounded-md border border-white/60 px-6 py-3 font-semibold text-white hover:border-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
						/>
					)}
				</div>
			</div>
		</section>
	);
};

export default CallToAction;
