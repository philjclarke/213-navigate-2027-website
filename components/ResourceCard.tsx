import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicText } from "@prismicio/react";
import type { ResourceDocument } from "@/prismicio-types";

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
		<article className="group relative flex h-full flex-col rounded-lg border border-ink/15 bg-white p-6 transition-colors duration-200 hover:border-ink">
			<p className="text-sm leading-[1.3125rem] font-semibold text-accent">{data.format}</p>
			<Heading className="mt-2 text-xl leading-7 font-semibold text-balance">
				<Link
					href={resource.url ?? `/resources/${resource.uid}`}
					className="after:absolute after:inset-0 after:rounded-lg group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
				>
					<PrismicText field={data.title} />
				</Link>
			</Heading>
			{isFilled.richText(data.summary) && (
				<p className="mt-3 line-clamp-3 text-ink/80">
					<PrismicText field={data.summary} />
				</p>
			)}
			{file && <p className="mt-auto pt-4 text-sm leading-[1.3125rem] text-ink/70">{file.label}</p>}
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
