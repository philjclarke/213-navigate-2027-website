import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asText, isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { getArticles, getResource } from "@/lib/get-page";
import { ArticleCard } from "@/components/ArticleCard";
import { fileDetails } from "@/components/ResourceCard";
import { buttonPrimary } from "@/components/styles";

/*
 * A resource: the accessible HTML version on the page, with the download
 * beside it when there is a file (the brief says to hide unavailable
 * downloads), then related Insights. Prints without the site header and
 * footer, so the page itself can be worked through on paper.
 */

const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function ResourcePage({ params }: PageProps<"/resources/[uid]">) {
	const { uid } = await params;
	const ref = await getPreviewRef();
	const resource = await getResource(uid, ref);
	if (!resource) notFound();

	const { data } = resource;
	const hub = isFilled.contentRelationship(data.hub) ? data.hub : null;
	const jurisdiction = data.jurisdiction && data.jurisdiction !== "UK-wide" ? data.jurisdiction : null;
	const file = fileDetails(resource);
	const details = [
		data.version ? `Version ${data.version}` : null,
		isFilled.date(data.updated) ? `Updated ${longDate.format(new Date(data.updated))}` : null,
	].filter(Boolean);

	const relatedIds = data.related_insights.flatMap((item) =>
		isFilled.contentRelationship(item.article) ? [(item.article as { id: string }).id] : [],
	);
	const related = relatedIds.length
		? (await getArticles(ref)).filter((article) => relatedIds.includes(article.id))
		: [];

	return (
		<article data-audience={hub?.data?.audience ?? undefined} className="pb-16">
			<header className="mx-auto max-w-7xl px-5 pt-6 pb-10 md:px-6 md:pb-14">
				<nav aria-label="Breadcrumb" className="print:hidden">
					<ol className="text-sm leading-[1.3125rem] text-ink/70">
						<li>
							<Link
								href="/resources"
								className="underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
							>
								Resources
							</Link>
						</li>
					</ol>
				</nav>
				<p className="mt-10 text-sm leading-[1.3125rem] font-semibold text-accent md:mt-16">
					{[data.format, jurisdiction].filter(Boolean).join(" · ")}
				</p>
				<h1 className="mt-3 max-w-[24ch] text-[2.5rem] leading-[1.1] font-bold tracking-tight text-balance md:text-6xl">
					<PrismicText field={data.title} />
				</h1>
				{isFilled.richText(data.summary) && (
					<div className="mt-6 max-w-[60ch] text-xl leading-8 text-ink/80">
						<PrismicRichText field={data.summary} />
					</div>
				)}
				{details.length > 0 && <p className="mt-4 text-[0.9375rem] leading-6 text-ink/70">{details.join(" · ")}</p>}
			</header>

			<div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-12 md:gap-6 md:px-6">
				<div className="prose-navigate prose-checklist max-w-[65ch] space-y-5 md:col-span-8 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:md:text-4xl [&_h3]:mt-8">
					<PrismicRichText field={data.body} />
				</div>
				{file && (
					<aside aria-label="Download" className="md:col-span-4 md:justify-self-end print:hidden">
						<a href={file.url} download className={buttonPrimary}>
							Download {file.type}
							<span className="ml-2 font-normal opacity-80">{file.size}</span>
						</a>
					</aside>
				)}
			</div>

			{related.length > 0 && (
				<section aria-labelledby="related-title" className="mx-auto mt-20 max-w-7xl px-5 md:px-6 print:hidden">
					<h2 id="related-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
						Related insights
					</h2>
					<ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
						{related.map((article) => (
							<li key={article.id}>
								<ArticleCard article={article} headingLevel="h3" />
							</li>
						))}
					</ul>
				</section>
			)}
		</article>
	);
}

export async function generateMetadata({ params }: PageProps<"/resources/[uid]">): Promise<Metadata> {
	const { uid } = await params;
	const resource = await getResource(uid);
	if (!resource) return {};

	const { data } = resource;
	return {
		title: data.meta_title || `${asText(data.title)} | Navigate`,
		description: data.meta_description || asText(data.summary) || undefined,
		alternates: { canonical: `/resources/${resource.uid}` },
	};
}

export async function generateStaticParams() {
	const resources = await createClient()
		.getAllByType("resource")
		.catch(() => []);

	// Cache Components needs at least one entry. Until a resource is
	// published, this placeholder renders the not-found page.
	if (resources.length === 0) return [{ uid: "no-resources-yet" }];
	return resources.map((resource) => ({ uid: resource.uid }));
}
