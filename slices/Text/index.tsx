import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";

export type TextProps = SliceComponentProps<Content.TextSlice>;

const Text: FC<TextProps> = ({ slice }) => {
	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="prose-navigate mx-auto max-w-7xl px-5 py-12 md:px-6"
		>
			{/* 65 characters per line, per the brief. */}
			<div className="max-w-[65ch] space-y-5">
				<PrismicRichText field={slice.primary.text} />
			</div>
		</section>
	);
};

export default Text;
