import { isFilled, type ImageFieldImage } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";

/*
 * The site's image shapes. Every photo or screen uses one of three, so pages
 * keep a steady rhythm and photographers know what to supply:
 *   landscape  3:2   photography in articles and page sections
 *   portrait   4:5   people, and photography on narrow screens
 *   interface  16:10 product screens
 * Until an image is added, a labelled placeholder holds its space, showing
 * the brief for the photo so the page can be reviewed and the shot commissioned.
 */

export type Ratio = "landscape" | "portrait" | "interface";

const aspect: Record<Ratio, string> = {
	landscape: "aspect-[3/2]",
	portrait: "aspect-[4/5]",
	interface: "aspect-[16/10]",
};

const imgixRatio: Record<Ratio, `${number}:${number}`> = {
	landscape: "3:2",
	portrait: "4:5",
	interface: "16:10",
};

const label: Record<Ratio, string> = {
	landscape: "Photo to come",
	portrait: "Portrait to come",
	interface: "Screen to come",
};

type Props = {
	field?: ImageFieldImage | null;
	ratio?: Ratio;
	/** Describes the photo needed. Shown in the placeholder until an image is added. */
	brief?: string | null;
	/** Load early: for the first image on a page. */
	priority?: boolean;
	/**
	 * The image adds nothing a screen reader needs, e.g. inside a link whose
	 * text already says where it goes. Renders alt="". Otherwise the field's
	 * alt text is used, and an image without any is treated as decorative
	 * rather than left with no alt attribute.
	 */
	decorative?: boolean;
	sizes?: string;
	className?: string;
};

export function Photo({ field, ratio = "landscape", brief, priority = false, decorative = false, sizes = "(min-width: 1280px) 1232px, 100vw", className = "" }: Props) {
	const frame = `relative overflow-hidden rounded-lg ${aspect[ratio]} ${className}`;

	if (field && isFilled.image(field)) {
		return (
			<div className={`${frame} bg-ink/5`}>
				<PrismicNextImage
					field={field}
					{...(decorative ? { alt: "" as const } : { fallbackAlt: "" as const })}
					imgixParams={{ ar: imgixRatio[ratio], fit: "crop" }}
					fill
					sizes={sizes}
					priority={priority}
					className="object-cover"
				/>
			</div>
		);
	}

	return (
		<div
			className={`${frame} flex flex-col justify-between border border-dashed border-ink/25 bg-[repeating-linear-gradient(135deg,transparent_0_11px,rgb(16_28_50/0.035)_11px_12px)] p-4 md:p-5`}
		>
			<div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm leading-[1.3125rem]">
				<p className="font-semibold text-ink/70">{label[ratio]}</p>
				<p aria-hidden className="text-ink/70 tabular-nums">{imgixRatio[ratio]}</p>
			</div>
			{brief && (
				<p className="max-w-[44ch] text-sm leading-[1.3125rem] text-ink/70">{brief}</p>
			)}
		</div>
	);
}
