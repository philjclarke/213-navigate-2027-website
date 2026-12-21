import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { Photo } from "@/components/Photo";

export type FigureProps = SliceComponentProps<Content.FigureSlice>;

/** One photo or screen in a set shape, with an optional caption. */
const Figure: FC<FigureProps> = ({ slice }) => {
	const { image, ratio, photo_brief, caption } = slice.primary;
	const shape = ratio ?? "landscape";
	const width = shape === "portrait" ? "max-w-md" : shape === "landscape" ? "max-w-4xl" : "";

	return (
		<figure data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className="mx-auto max-w-7xl px-5 py-8 md:px-6">
			<Photo field={image} ratio={shape} brief={photo_brief} className={width} sizes={shape === "portrait" ? "448px" : shape === "landscape" ? "(min-width: 1024px) 896px, 100vw" : undefined} />
			{caption && <figcaption className="mt-3 max-w-[65ch] text-sm leading-[1.3125rem] text-ink/70">{caption}</figcaption>}
		</figure>
	);
};

export default Figure;
