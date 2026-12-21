import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { Photo } from "@/components/Photo";

export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * The page opening. The brief allows only one H1 per page, so use one Hero
 * per page. Variations:
 * - default: heading, text and actions.
 * - interface: for product pages, the problem then one large interface
 *   crop (16:10).
 * - photo: for audience hubs, the heading beside a large photograph (3:2).
 */
const Hero: FC<HeroProps> = ({ slice }) => {
	const { eyebrow, heading, text, primary_action, secondary_action } =
		slice.primary;
	const photo = slice.variation === "photo";
	// A heading on its own (a text page) sits closer to the text that follows.
	const headingOnly =
		slice.variation === "default" &&
		!isFilled.richText(text) &&
		!isFilled.link(primary_action) &&
		!isFilled.link(secondary_action);

	const opening = (
		<>
			{/* The audience's colour, as a short rule, on pages that belong to one. */}
			<span aria-hidden className="mb-6 hidden h-1 w-10 bg-accent in-[[data-audience]]:block" />
			{isFilled.keyText(eyebrow) && (
				<p className="mb-6 text-sm leading-[1.3125rem] font-medium">{eyebrow}</p>
			)}
			<h1
				className={`max-w-[18ch] ${photo ? "type-title xl:text-[4.25rem]" : "type-display"}`}
			>
				<PrismicText field={heading} />
			</h1>
			{isFilled.richText(text) && (
				<p className={`max-w-[65ch] text-ink/85 ${photo ? "mt-6" : "mt-8"}`}>
					<PrismicText field={text} />
				</p>
			)}
			{(isFilled.link(primary_action) || isFilled.link(secondary_action)) && (
				<div className={`flex flex-wrap gap-4 ${photo ? "mt-8" : "mt-10"}`}>
					{isFilled.link(primary_action) && (
						<PrismicNextLink
							field={primary_action}
							className="inline-flex items-center rounded-md bg-ink px-6 py-3 font-medium text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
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
		</>
	);

	if (slice.variation === "photo") {
		return (
			<section
				data-slice-type={slice.slice_type}
				data-slice-variation={slice.variation}
				className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24 lg:grid-cols-12 lg:items-center lg:gap-6"
			>
				<div className="lg:col-span-5 lg:pr-4">{opening}</div>
				<Photo
					field={slice.primary.image}
					ratio="landscape"
					brief={slice.primary.photo_brief}
					priority
					sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
					className="lg:col-span-7"
				/>
			</section>
		);
	}

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className={`mx-auto max-w-7xl px-5 pt-12 md:px-6 md:pt-20 ${
				headingOnly ? "pb-4 md:pb-8" : "pb-12 md:pb-16"
			}`}
		>
			{opening}
			{slice.variation === "interface" && (
				<Photo
					field={slice.primary.image}
					ratio="interface"
					brief={slice.primary.photo_brief}
					priority
					className="mt-14 border border-ink/10 bg-white md:mt-20"
				/>
			)}
		</section>
	);
};

export default Hero;
