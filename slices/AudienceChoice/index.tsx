import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { Photo } from "@/components/Photo";
import { ArrowMark } from "@/components/ArrowMark";

export type AudienceChoiceProps = SliceComponentProps<Content.AudienceChoiceSlice>;

/**
 * The three routes in, with equal prominence (brief, slice library item 2):
 * a band of three tall panels, each a portrait photograph, the audience's
 * name and one line, the whole panel one link. Each panel takes its
 * audience's colour for the rule and the arrow.
 */
const AudienceChoice: FC<AudienceChoiceProps> = ({ slice }) => {
	const { heading, routes } = slice.primary;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			aria-labelledby={`${slice.id}-heading`}
			className="bg-mist"
		>
			<div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20">
				<h2 id={`${slice.id}-heading`} className="sr-only">
					{isFilled.keyText(heading) ? heading : "Choose your route"}
				</h2>
				<ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
					{routes.map((route, index) => (
						<li key={index} data-audience={route.audience ?? undefined}>
							<PrismicNextLink
								field={route.link}
								className="group flex h-full flex-col overflow-hidden rounded-lg bg-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink"
							>
								<Photo
									field={route.image}
									ratio="portrait"
									brief={route.photo_brief}
									sizes="(min-width: 1280px) 395px, (min-width: 768px) 33vw, 100vw"
									className="rounded-none! border-0! border-b! border-ink/10"
								/>
								<span className="flex flex-1 flex-col p-6 md:p-7 lg:p-8">
									<span aria-hidden className="block h-1 w-10 bg-accent" />
									<span className="mt-5 font-display text-2xl leading-tight font-semibold tracking-tight decoration-1 underline-offset-4 group-hover:underline lg:text-[1.75rem]">
										{route.label}
									</span>
									{isFilled.keyText(route.description) && (
										<span className="mt-3 block text-ink/80">{route.description}</span>
									)}
									<span className="mt-auto pt-8 text-accent">
										<ArrowMark className="h-4!" />
									</span>
								</span>
							</PrismicNextLink>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

export default AudienceChoice;
