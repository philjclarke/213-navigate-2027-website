import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicText } from "@prismicio/react";
import type { ResourceDocument } from "@/prismicio-types";
import { ArrowMark } from "@/components/ArrowMark";
import { card, cardLink, cardTitle } from "@/components/styles";

/**
 * One resource in a list: format, title, summary, and the download's file
 * type and size when there is a file. The whole card links to the page,
 * which carries the accessible version and the download.
 */
export function ResourceCard({ resource, headingLevel = "h2" }: { resource: ResourceDocument; headingLevel?: "h2" | "h3" }) {
	const { data } = resource;
	const Heading = headingLevel;
	const file = fileDetails(resource);

	return (
		<article className={card}>
			<p className="text-sm leading-[1.3125rem] font-semibold text-accent">{data.format}</p>
			<Heading className={`mt-2 ${cardTitle}`}>
				<Link
					href={resource.url ?? `/resources/${resource.uid}`}
					className={cardLink}
				>
					<PrismicText field={data.title} />
				</Link>
			</Heading>
			{isFilled.richText(data.summary) && (
				<p className="mt-3 line-clamp-3 text-ink/80">
					<PrismicText field={data.summary} />
				</p>
			)}
			<p className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm leading-[1.3125rem] text-ink/70">
				{file?.label}
				<ArrowMark className="h-3.5! text-accent" />
			</p>
		</article>
	);
}

/** "PDF, 120 KB" for a resource's download, or null when there's no file. */
export function fileDetails(resource: ResourceDocument) {
	const { download } = resource.data;
	if (!isFilled.linkToMedia(download) || !download.url) return null;

	const type = (download.name?.split(".").pop() ?? "file").toUpperCase();
	const bytes = Number(download.size) || 0;
	const size = bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`;
	return { url: download.url, type, size, label: `${type}, ${size}` };
}
