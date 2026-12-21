import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import type { SliceContext } from "@/lib/slice-context";

export type ProofStripProps = SliceComponentProps<Content.ProofStripSlice, SliceContext>;

const dateFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

/**
 * Approved figures only. A claim shows on the public site once it has a
 * source and a sign-off date (the brief's claims rule). Until then it shows
 * in previews only, labelled, so editors can see what's waiting. With no
 * approved claims, the public site shows nothing.
 */
const ProofStrip: FC<ProofStripProps> = ({ slice, context }) => {
	const { heading, items } = slice.primary;
	const approved = (item: (typeof items)[number]) => isFilled.link(item.source) && isFilled.date(item.as_of);
	const shown = context?.preview ? items : items.filter(approved);
	if (shown.length === 0) return null;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="border-y border-ink/10 bg-white"
		>
			<div className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-16">
				{isFilled.richText(heading) && (
					<div className="prose-navigate">
						<PrismicRichText field={heading} />
					</div>
				)}
				<dl className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
					{shown.map((item, index) => (
						<div key={index} className="flex flex-col">
							<dt className="order-2 mt-1 text-ink/80">
								{item.label}
								{item.period && <span className="block text-sm leading-[1.3125rem] text-ink/60">{item.period}</span>}
							</dt>
							<dd className="order-1 font-display text-4xl font-semibold tracking-tight md:text-5xl">{item.value}</dd>
							<dd className="order-3 mt-2 text-sm leading-[1.3125rem] text-ink/60">
								{approved(item) ? (
									<>
										<PrismicNextLink field={item.source} className="underline decoration-1 underline-offset-4 hover:decoration-2">
											Source
										</PrismicNextLink>
										, signed off {dateFormat.format(new Date(item.as_of as string))}
									</>
								) : (
									<span className="inline-flex items-center gap-2 font-medium text-ink">
										<span aria-hidden className="size-2.5 rounded-full bg-status-amber" />
										Awaiting sign-off: hidden on the public site
									</span>
								)}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
};

export default ProofStrip;
