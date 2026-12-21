import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asText, isFilled, type LinkField } from "@prismicio/client";
import { PrismicNextLink, getPreviewRef } from "@prismicio/next";
import { PrismicText, SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import type { ArticleDocument, PersonDocument } from "@/prismicio-types";
import { getArticle } from "@/lib/get-page";
import type { SliceContext } from "@/lib/slice-context";
import { Photo } from "@/components/Photo";
import { components } from "@/slices";

/*
 * An Insights article. The brief asks articles to show jurisdiction, date,
 * byline, reading time, sources and review status. Each shows only when the
 * editor has filled it in; nothing is invented to fill a gap.
 */

const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: PageProps<"/insights/[uid]">) {
	const { uid } = await params;
	const ref = await getPreviewRef();
	const article = await getArticle(uid, ref);
	if (!article) notFound();

	const { data } = article;
	const author = isFilled.contentRelationship(data.author)
		? (data.author as unknown as { data?: Partial<PersonDocument["data"]> }).data
		: undefined;
	const sources = data.sources.filter((s) => isFilled.link(s.link));

	return (
		<article className="pb-8">
			<header className="mx-auto max-w-7xl px-5 pt-14 pb-10 md:px-6 md:pt-20">
				<p className="text-sm leading-[1.3125rem] text-ink/70">
					{[data.category, data.jurisdiction].filter(Boolean).join(" · ")}
				</p>
				<h1 className="mt-4 max-w-[22ch] text-[2.5rem] leading-[1.1] font-semibold tracking-tight text-balance md:text-6xl">
					<PrismicText field={data.title} />
				</h1>
				{isFilled.richText(data.standfirst) && (
					<p className="mt-6 max-w-[60ch] text-xl leading-8 text-ink/80">
						<PrismicText field={data.standfirst} />
					</p>
				)}
				<Byline article={data} author={author} />
				<ReviewNotice article={data} />
			</header>

			{(isFilled.image(data.image) || data.photo_brief) && (
				<div className="mx-auto max-w-7xl px-5 md:px-6">
					<Photo field={data.image} brief={data.photo_brief} priority sizes="(min-width: 1024px) 896px, 100vw" className="max-w-4xl" />
				</div>
			)}

			<div className="[&_[data-slice-type=text]]:py-6">
				<SliceZone slices={data.slices} components={components} context={{ preview: Boolean(ref) } satisfies SliceContext} />
			</div>

			{sources.length > 0 && (
				<section aria-labelledby="sources" className="mx-auto max-w-7xl px-5 py-10 md:px-6">
					<div className="max-w-[65ch] border-t border-ink/10 pt-8">
						<h2 id="sources" className="text-2xl font-semibold tracking-tight">
							Sources
						</h2>
						<ol className="mt-4 list-decimal space-y-3 pl-6 text-ink/80">
							{sources.map((source, index) => (
								<li key={index}>
									<PrismicNextLink
										field={source.link}
										className="break-words underline decoration-1 underline-offset-4 hover:decoration-2"
									>
										{source.link.text || hostname(source.link)}
									</PrismicNextLink>
								</li>
							))}
						</ol>
					</div>
				</section>
			)}
		</article>
	);
}

function Byline({ article, author }: { article: ArticleDocument["data"]; author?: Partial<PersonDocument["data"]> }) {
	const items = [
		isFilled.date(article.published) && `Published ${longDate.format(new Date(article.published))}`,
		isFilled.date(article.updated) && `Updated ${longDate.format(new Date(article.updated))}`,
		`${readingTime(article)} min read`,
	].filter(Boolean);

	return (
		<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-ink/10 pt-6">
			{author?.name && (
				<div className="flex items-center gap-3">
					{isFilled.image(author.portrait) && (
						<Photo field={author.portrait} ratio="portrait" sizes="48px" className="w-12 rounded-md" />
					)}
					<p className="text-[0.9375rem] leading-6">
						<span className="font-semibold">{author.name}</span>
						{author.role && <span className="block text-ink/70">{author.role}</span>}
					</p>
				</div>
			)}
			<p className="text-[0.9375rem] leading-6 text-ink/70">{items.join(" · ")}</p>
		</div>
	);
}

/** Review status: current articles say when they were last checked; others say so plainly. */
function ReviewNotice({ article }: { article: ArticleDocument["data"] }) {
	const reviewed = isFilled.date(article.reviewed) ? longDate.format(new Date(article.reviewed)) : null;

	if (article.review_status === "Historical") {
		return (
			<p className="mt-6 max-w-[65ch] rounded-md border border-ink/15 bg-white px-4 py-3 text-[0.9375rem] leading-6">
				<span className="font-semibold">Historical article. </span>
				{article.historical_note || "This reflects the position when it was written."}
			</p>
		);
	}
	if (article.review_status === "Under review") {
		return (
			<p className="mt-6 flex max-w-[65ch] items-center gap-2 text-[0.9375rem] leading-6">
				<span aria-hidden className="size-2.5 rounded-full bg-status-amber" />
				<span>
					<span className="font-semibold">Under review.</span> We’re checking this article against current guidance.
				</span>
			</p>
		);
	}
	return reviewed ? <p className="mt-4 text-[0.9375rem] leading-6 text-ink/70">Reviewed {reviewed}</p> : null;
}

/** About 200 words a minute, from the title, standfirst and text sections. */
function readingTime(article: ArticleDocument["data"]) {
	const text = [
		asText(article.title),
		asText(article.standfirst),
		...article.slices.map((slice) => (slice.slice_type === "text" ? asText(slice.primary.text) : "")),
	].join(" ");
	const words = text.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}

function hostname(link: LinkField) {
	try {
		return new URL("url" in link ? (link.url ?? "") : "").hostname.replace(/^www\./, "");
	} catch {
		return "Source";
	}
}

export async function generateMetadata({ params }: PageProps<"/insights/[uid]">): Promise<Metadata> {
	const { uid } = await params;
	const article = await getArticle(uid);
	if (!article) return {};

	return {
		title: article.data.meta_title || `${asText(article.data.title)} | Navigate`,
		description: article.data.meta_description || asText(article.data.standfirst) || undefined,
	};
}

export async function generateStaticParams() {
	const articles = await createClient().getAllByType("article");

	// Cache Components needs at least one entry. Until an article is
	// published, this placeholder renders the not-found page.
	if (articles.length === 0) return [{ uid: "no-articles-yet" }];
	return articles.map((article) => ({ uid: article.uid }));
}
