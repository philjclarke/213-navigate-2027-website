import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { samplePanels } from "@/components/SamplePanels";
import { ArrowMark } from "@/components/ArrowMark";

export type SampleTaskProps = SliceComponentProps<Content.SampleTaskSlice>;

/**
 * Text beside an illustrative product panel. The panel is chosen by the
 * editor and drawn in code (components/SamplePanels.tsx), so its data stays
 * fictional and labelled. Text comes first on mobile. It sits on the mist
 * band, so the white panel reads as the product.
 */
const SampleTask: FC<SampleTaskProps> = ({ slice }) => {
	const { heading, text, panel, action } = slice.primary;
	const Panel = panel ? samplePanels[panel] : null;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="bg-mist"
		>
			<div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-6 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-6">
				<div className="prose-navigate space-y-5 lg:col-span-5">
					<PrismicRichText field={heading} />
					<div className="max-w-[65ch] space-y-5 text-ink/85">
						<PrismicRichText field={text} />
					</div>
					{isFilled.link(action) && (
						<PrismicNextLink
							field={action}
							className="group inline-flex items-center gap-2 font-semibold text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
						>
							{action.text}
							<ArrowMark />
						</PrismicNextLink>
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
