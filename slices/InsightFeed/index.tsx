import { FC } from "react";
import Link from "next/link";
import { Content, isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { getArticles } from "@/lib/get-page";
import { filterArticles, toSlug, type Category } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { section, textLink } from "@/components/styles";

export type InsightFeedProps = SliceComponentProps<Content.InsightFeedSlice>;

/**
 * Recent Insights articles: pinned articles first, then the newest in the
 * chosen topic, without duplicates, up to the limit (3 by default). Shows
 * nothing when there are no articles to list.
 */
const InsightFeed: FC<InsightFeedProps> = async ({ slice }) => {
	const { heading, category, limit, pins } = slice.primary;
	const articles = await getArticles(await getPreviewRef());

	const pinnedIds = pins.map((pin) => (isFilled.contentRelationship(pin.article) ? pin.article.id : null));
	const pinned = pinnedIds.flatMap((id) => articles.filter((article) => article.id === id));
	const rest = filterArticles(articles, { category: (category ?? undefined) as Category | undefined }).filter(
		(article) => !pinnedIds.includes(article.id),
	);
	const shown = [...pinned, ...rest].slice(0, limit && limit > 0 ? limit : 3);
	if (shown.length === 0) return null;

	const more = category ? `/insights?topic=${toSlug(category)}` : "/insights";

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
				{isFilled.richText(heading) && (
					<div className="prose-navigate">
						<PrismicRichText field={heading} />
					</div>
				)}
				<Link href={more} className={`font-semibold ${textLink}`}>
					{category ? `More on ${category.toLowerCase()}` : "All Insights"}
				</Link>
			</div>
			<ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
				{shown.map((article) => (
					<li key={article.id}>
						<ArticleCard article={article} headingLevel={isFilled.richText(heading) ? "h3" : "h2"} />
					</li>
				))}
			</ul>
		</section>
	);
};

export default InsightFeed;
