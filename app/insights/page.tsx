import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getPreviewRef } from "@prismicio/next";
import type { ArticleDocument } from "@/prismicio-types";
import { getArticles } from "@/lib/get-page";
import { CATEGORIES, NATIONS, filterArticles, fromSlug, toSlug, type Category, type Nation } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { buttonPrimary, buttonSecondary } from "@/components/styles";
import { Breadcrumbs } from "@/components/Breadcrumbs";

/*
 * The Insights listing. Copy is from the brief's /insights section. Filters
 * are plain links (?topic=…&nation=…), so they work without JavaScript and
 * each view has its own address. Filtered views point search engines to
 * /insights as the canonical page.
 *
 * The brief names ten collections (News, Compliance Centre, Policy and
 * funding…), but articles use the four categories below; the ten are an
 * open question for the content owner.
 */

export const metadata: Metadata = {
	title: "Insights | Navigate",
	description:
		"Read the latest news, check a funding update or take a practical guide into your next team meeting.",
	alternates: { canonical: "/insights" },
};

export default async function InsightsPage({ searchParams }: PageProps<"/insights">) {
	const ref = await getPreviewRef();
	const articles = await getArticles(ref);

	return (
		<>
			<Breadcrumbs current="Insights" />
			<header className="mx-auto max-w-7xl px-5 pt-12 pb-10 md:px-6 md:pt-20 md:pb-14">
				<h1 className="max-w-4xl type-display">
					What’s changing for young people?
				</h1>
				<p className="mt-6 max-w-[65ch] text-ink/80">
					Read the latest news, check a funding update or take a practical guide into your next team meeting.
					Choose your nation and setting to find relevant guidance. Older articles reflect the position when
					written.
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<Link href="/book?intent=policy-subscription" className={buttonPrimary}>
						Subscribe to policy updates
					</Link>
					<Link href="/resources" className={buttonSecondary}>
						Browse research
					</Link>
				</div>
			</header>

			{/* Reading the query needs a Suspense boundary; until it resolves, show everything. */}
			<Suspense fallback={<Results articles={articles} />}>
				<FilteredResults articles={articles} searchParams={searchParams} />
			</Suspense>
		</>
	);
}

async function FilteredResults({
	articles,
	searchParams,
}: {
	articles: ArticleDocument[];
	searchParams: PageProps<"/insights">["searchParams"];
}) {
	const query = await searchParams;
	const category = fromSlug(CATEGORIES, query.topic);
	const nation = fromSlug(NATIONS, query.nation);
	return <Results articles={filterArticles(articles, { category, nation })} category={category} nation={nation} />;
}

function Results({ articles, category, nation }: { articles: ArticleDocument[]; category?: Category; nation?: Nation }) {
	return (
		<section aria-labelledby="results-title" className="bg-mist">
			<div className="mx-auto max-w-7xl px-5 pt-8 pb-20 md:px-6 md:pt-10">
			<h2 id="results-title" className="sr-only">
				Articles
			</h2>

			<div className="grid gap-6 border-b border-ink/10 pb-8 md:grid-cols-2">
				<Filter label="Topic" param="topic" options={CATEGORIES} current={category} other={nation && { nation: toSlug(nation) }} />
				<Filter label="Nation" param="nation" options={NATIONS} current={nation} other={category && { topic: toSlug(category) }} />
			</div>

			<p className="mt-6 text-sm leading-[1.3125rem] text-ink/70" aria-live="polite">
				{articles.length === 1 ? "1 article" : `${articles.length} articles`}
				{nation && `, including those for the whole UK`}
			</p>

			{articles.length > 0 ? (
				<ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
					{articles.map((article) => (
						<li key={article.id}>
							<ArticleCard article={article} />
						</li>
					))}
				</ul>
			) : (
				<p className="mt-6 max-w-[65ch] text-ink/80">
					No articles match.{" "}
					<Link href="/insights" className="underline decoration-1 underline-offset-4 hover:decoration-2">
						Show all articles
					</Link>
					.
				</p>
			)}
			</div>
		</section>
	);
}

/** A row of links that set one filter and keep the other. */
function Filter<T extends string>({
	label,
	param,
	options,
	current,
	other,
}: {
	label: string;
	param: string;
	options: readonly T[];
	current?: T;
	other?: Record<string, string> | undefined;
}) {
	const href = (value?: T) => {
		const query = new URLSearchParams({ ...other, ...(value ? { [param]: toSlug(value) } : {}) }).toString();
		return query ? `/insights?${query}` : "/insights";
	};
	const item =
		"inline-flex min-h-10 items-center rounded-md border px-3 text-[0.9375rem] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
	const on = "border-ink bg-ink font-semibold text-white";
	const off = "border-ink/20 hover:border-ink";

	return (
		<nav aria-label={label}>
			<p className="mb-3 text-sm leading-[1.3125rem] font-semibold">{label}</p>
			<ul className="flex flex-wrap gap-2">
				<li>
					<Link href={href()} aria-current={!current ? "page" : undefined} className={`${item} ${!current ? on : off}`}>
						All
					</Link>
				</li>
				{options.map((option) => (
					<li key={option}>
						<Link
							href={href(option)}
							aria-current={current === option ? "page" : undefined}
							className={`${item} ${current === option ? on : off}`}
						>
							{option}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
