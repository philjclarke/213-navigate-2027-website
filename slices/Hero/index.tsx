import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * Placeholder styling until the designer's hero is approved.
 * The brief allows only one H1 per page, so use one Hero per page.
 */
const Hero: FC<HeroProps> = ({ slice }) => {
	const { eyebrow, heading, text, primary_action, secondary_action } =
		slice.primary;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-28"
		>
			{isFilled.keyText(eyebrow) && (
				<p className="mb-6 text-sm leading-[1.3125rem] font-medium">{eyebrow}</p>
			)}
			<h1 className="max-w-[18ch] text-[2.75rem] leading-[1.05] font-semibold tracking-tight text-balance md:text-7xl lg:text-[5.25rem]">
				<PrismicText field={heading} />
			</h1>
			{isFilled.richText(text) && (
				<p className="mt-8 max-w-[65ch] text-ink/80">
					<PrismicText field={text} />
				</p>
			)}
			{(isFilled.link(primary_action) || isFilled.link(secondary_action)) && (
				<div className="mt-10 flex flex-wrap gap-4">
					{isFilled.link(primary_action) && (
						<PrismicNextLink
							field={primary_action}
							className="inline-flex items-center rounded-md bg-accent px-6 py-3 font-medium text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
						/>
					)}
					{isFilled.link(secondary_action) && (
						<PrismicNextLink
							field={secondary_action}
							className="inline-flex items-center rounded-md border border-ink px-6 py-3 font-medium focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
						/>
					)}
				</div>
			)}
		</section>
	);
};

export default Hero;
