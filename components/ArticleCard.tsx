import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicText } from "@prismicio/react";
import type { ArticleDocument } from "@/prismicio-types";
import { readingTime } from "@/lib/articles";
import { ArrowMark } from "@/components/ArrowMark";
import { card, cardLink, cardTitle } from "@/components/styles";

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
		<article className={card}>
			{meta && <p className="text-sm leading-[1.3125rem] font-semibold text-accent">{meta}</p>}
			<Heading className={`mt-2 ${cardTitle}`}>
				<Link
					href={article.url ?? `/insights/${article.uid}`}
					className={cardLink}
				>
					<PrismicText field={data.title} />
				</Link>
			</Heading>
			{isFilled.richText(data.standfirst) && (
				<p className="mt-3 line-clamp-3 text-ink/80">
					<PrismicText field={data.standfirst} />
				</p>
			)}
			<p className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm leading-[1.3125rem] text-ink/70">
				{details.join(" · ")}
				<ArrowMark className="h-3.5! text-accent" />
			</p>
		</article>
	);
}
