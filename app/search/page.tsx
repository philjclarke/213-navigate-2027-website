import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { search } from "@/lib/search";
import { buttonPrimary, textLink } from "@/components/styles";
import { Breadcrumbs } from "@/components/Breadcrumbs";

/*
 * /search?q=…: a plain GET form, so it works without JavaScript and the
 * address can be shared. Results aren't indexed by search engines.
 */

export const metadata: Metadata = {
	title: "Search | Navigate",
	robots: { index: false, follow: true },
	alternates: { canonical: "/search" },
};

export default function SearchPage({ searchParams }: PageProps<"/search">) {
	return (
		<div className="mx-auto max-w-7xl px-5 pt-6 pb-20 md:px-6">
			<Breadcrumbs current="Search" contained={false} className="mb-12 md:mb-16" />
			<h1 className="type-display">Search</h1>
			<Suspense fallback={<SearchForm />}>
				<Results searchParams={searchParams} />
			</Suspense>
		</div>
	);
}

function SearchForm({ query = "" }: { query?: string }) {
	return (
		<form action="/search" role="search" className="mt-8 flex max-w-2xl flex-wrap gap-3">
			<label htmlFor="q" className="sr-only">
				Search the site
			</label>
			<input
				id="q"
				name="q"
				type="search"
				defaultValue={query}
				maxLength={100}
				className="min-w-0 flex-1 basis-64 rounded-md border border-ink/40 bg-white px-4 py-3 text-base leading-6 focus-visible:border-ink focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ink"
			/>
			<button type="submit" className={buttonPrimary}>
				Search
			</button>
		</form>
	);
}

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
	const raw = (await searchParams).q;
	const query = (typeof raw === "string" ? raw : "").trim().slice(0, 100);
	if (!query) return <SearchForm />;

	const results = await search(query);
	return (
		<>
			<SearchForm query={query} />
			<section aria-labelledby="results-title" className="mt-12 max-w-3xl">
				<h2 id="results-title" className="text-xl font-semibold" aria-live="polite">
					{results.length === 0
						? `No results for “${query}”`
						: `${results.length}${results.length === 20 ? " or more" : ""} ${results.length === 1 ? "result" : "results"} for “${query}”`}
				</h2>
				{results.length === 0 ? (
					<p className="mt-4">
						Try a different word, or{" "}
						<Link href="/contact" className={textLink}>
							ask us
						</Link>
						.
					</p>
				) : (
					<ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
						{results.map((result) => (
							<li key={result.id} className="py-5">
								<p className="text-sm leading-[1.3125rem] text-ink/70">{result.label}</p>
								<Link href={result.url} className={`${textLink} mt-1 inline-block text-lg font-semibold`}>
									{result.title}
								</Link>
								{result.summary && <p className="mt-2 text-ink/80">{result.summary}</p>}
							</li>
						))}
					</ol>
				)}
			</section>
		</>
	);
}
