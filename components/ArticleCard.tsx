import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicText } from "@prismicio/react";
import type { ArticleDocument } from "@/prismicio-types";
import { readingTime } from "@/lib/articles";

const shortDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

/**
 * One article in a list: category and nation, title, standfirst, then date
 * and reading time. The whole card is one link, named by its title.
 */
export function ArticleCard({ article, headingLevel = "h2" }: { article: ArticleDocument; headingLevel?: "h2" | "h3" }) {
	const { data } = article;
	const Heading = headingLevel;
	const meta = [data.category, data.jurisdiction].filter(Boolean).join(" · ");
	const details = [
		isFilled.date(data.published) ? shortDate.format(new Date(data.published)) : null,
		`${readingTime(data)} min read`,
		data.review_status === "Historical" ? "Historical" : null,
	].filter(Boolean);

	return (
		<article className="group relative flex h-full flex-col border-t-2 border-ink/10 pt-5 transition-colors duration-200 hover:border-accent">
			{meta && <p className="text-sm leading-[1.3125rem] font-semibold text-accent">{meta}</p>}
			<Heading className="mt-2 text-xl leading-7 font-semibold text-balance">
				<Link
					href={article.url ?? `/insights/${article.uid}`}
					className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
				>
					<PrismicText field={data.title} />
				</Link>
			</Heading>
			{isFilled.richText(data.standfirst) && (
				<p className="mt-3 line-clamp-3 text-ink/80">
					<PrismicText field={data.standfirst} />
				</p>
			)}
			<p className="mt-auto pt-4 text-sm leading-[1.3125rem] text-ink/70">{details.join(" · ")}</p>
		</article>
	);
}
