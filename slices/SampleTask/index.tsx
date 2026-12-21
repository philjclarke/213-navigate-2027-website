import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { samplePanels } from "@/components/SamplePanels";

export type SampleTaskProps = SliceComponentProps<Content.SampleTaskSlice>;

/**
 * Text beside an illustrative product panel. The panel is chosen by the
 * editor and drawn in code (components/SamplePanels.tsx), so its data stays
 * fictional and labelled. Text comes first on mobile.
 */
const SampleTask: FC<SampleTaskProps> = ({ slice }) => {
	const { heading, text, panel, action } = slice.primary;
	const Panel = panel ? samplePanels[panel] : null;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20"
		>
			<div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
				<div className="prose-navigate space-y-5 lg:col-span-5">
					<PrismicRichText field={heading} />
					<div className="max-w-[65ch] space-y-5 text-ink/80">
						<PrismicRichText field={text} />
					</div>
					{isFilled.link(action) && (
						<PrismicNextLink
							field={action}
							className="inline-block font-medium text-accent underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
						/>
					)}
				</div>
				{Panel && (
					<div className="lg:col-span-7">
						<Panel />
					</div>
				)}
			</div>
		</section>
	);
};

export default SampleTask;
