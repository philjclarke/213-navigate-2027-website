import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

export type AudienceChoiceProps = SliceComponentProps<Content.AudienceChoiceSlice>;

// Audience accents from the brief: teal for colleges, cobalt for schools, plum for councils.
const accent = {
	colleges: "border-colleges text-colleges",
	schools: "border-schools text-schools",
	councils: "border-councils text-councils",
} as const;

/**
 * Three route links with equal prominence (brief, slice library item 2).
 * Placeholder styling until the designer's version is approved.
 */
const AudienceChoice: FC<AudienceChoiceProps> = ({ slice }) => {
	const { heading, routes } = slice.primary;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			aria-labelledby={`${slice.id}-heading`}
			className="mx-auto max-w-7xl px-5 pb-16 md:px-6"
		>
			<h2 id={`${slice.id}-heading`} className="sr-only">
				{isFilled.keyText(heading) ? heading : "Choose your route"}
			</h2>
			<ul className="grid gap-6 md:grid-cols-3">
				{routes.map((route, index) => (
					<li
						key={index}
						className={`border-t-2 pt-5 ${route.audience ? accent[route.audience] : "border-ink"}`}
					>
						<PrismicNextLink
							field={route.link}
							className="group block rounded-sm focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink"
						>
							<span className="block text-2xl font-semibold tracking-tight underline decoration-1 underline-offset-6 group-hover:decoration-2">
								{route.label}
							</span>
							{isFilled.keyText(route.description) && (
								<span className="mt-3 block text-ink/80">{route.description}</span>
							)}
						</PrismicNextLink>
					</li>
				))}
			</ul>
		</section>
	);
};

export default AudienceChoice;
