import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { Photo } from "@/components/Photo";
import { ArrowMark } from "@/components/ArrowMark";
import { TriangleRule } from "@/components/TriangleRule";

export type AudienceChoiceProps = SliceComponentProps<Content.AudienceChoiceSlice>;
type Route = Content.AudienceChoiceSliceDefaultPrimaryRoutesItem;

/**
 * The three routes in, with equal prominence (brief, slice library item 2):
 * a band of three tall panels, each a portrait photograph, the audience's
 * name and one line, the whole panel one link. Each panel takes its
 * audience's colour for the rule and the arrow.
 *
 * The "intro" variation puts a heading, text and action beside the panels.
 * With a level-one heading it opens the page in place of a Hero.
 */
const AudienceChoice: FC<AudienceChoiceProps> = ({ slice }) => {
	const routes = slice.primary.routes as Route[];

	if (slice.variation === "intro") {
		const { heading, text, action } = slice.primary;
		return (
			<section
				data-slice-type={slice.slice_type}
				data-slice-variation={slice.variation}
				className="bg-mist"
			>
				<div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-6">
					<div className="flex flex-col justify-end lg:col-span-4 lg:pr-6 lg:pb-8">
						{/* Stroke widths are in the triangle's own units: 4px at each size, doubled for the clip. */}
						<TriangleRule className="mb-6 h-14 self-start [stroke-width:2.8] md:mb-8 md:h-20 md:[stroke-width:1.97] lg:mb-10 lg:h-28 lg:[stroke-width:1.41]" />
						<PrismicRichText
							field={heading}
							components={{
								heading1: ({ children }) => (
									<h1 className="max-w-[16ch] text-[2.5rem] leading-[1.08] font-medium tracking-tight text-balance md:text-5xl">
										{children}
									</h1>
								),
								heading2: ({ children }) => <h2 className="type-heading">{children}</h2>,
							}}
						/>
						{isFilled.richText(text) && (
							<div className="mt-6 max-w-[48ch] space-y-4 text-ink/85">
								<PrismicRichText field={text} />
							</div>
						)}
						{isFilled.link(action) && (
							<PrismicNextLink
								field={action}
								className="group mt-8 inline-flex items-center gap-2 self-start font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
							>
								{action.text}
								<ArrowMark />
							</PrismicNextLink>
						)}
					</div>
					<div className="lg:col-span-8">
						<Panels routes={routes} compact />
					</div>
				</div>
			</section>
		);
	}

	const { heading } = slice.primary;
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
				<Panels routes={routes} />
			</div>
		</section>
	);
};

/** The three panels. Compact when they share the row with an introduction. */
function Panels({ routes, compact = false }: { routes: Route[]; compact?: boolean }) {
	return (
		<ul className={`grid gap-5 md:grid-cols-3 ${compact ? "lg:gap-4" : "lg:gap-6"}`}>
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
							decorative
							sizes={compact ? "(min-width: 1280px) 260px, (min-width: 768px) 33vw, 100vw" : "(min-width: 1280px) 395px, (min-width: 768px) 33vw, 100vw"}
							className="rounded-none! border-0! border-b! border-ink/10"
						/>
						<span className={`flex flex-1 flex-col ${compact ? "p-5 lg:p-6" : "p-6 md:p-7 lg:p-8"}`}>
							<span aria-hidden className="block h-1 w-10 bg-accent" />
							<span
								className={`mt-5 font-display leading-tight font-semibold tracking-tight decoration-1 underline-offset-4 group-hover:underline ${
									compact ? "text-xl lg:text-[1.375rem]" : "text-2xl lg:text-[1.75rem]"
								}`}
							>
								{route.label}
							</span>
							{isFilled.keyText(route.description) && (
								<span className={`mt-3 block text-ink/80 ${compact ? "text-base leading-7" : ""}`}>
									{route.description}
								</span>
							)}
							<span className="mt-auto pt-8 text-accent">
								<ArrowMark className="h-4!" />
							</span>
						</span>
					</PrismicNextLink>
				</li>
			))}
		</ul>
	);
}

export default AudienceChoice;
