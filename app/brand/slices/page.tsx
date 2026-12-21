import type { Metadata } from "next";
import Link from "next/link";
import { exampleLabel, getSliceExamples, sliceInfo } from "@/lib/slice-gallery";
import { textLink } from "@/components/styles";

export const metadata: Metadata = {
	title: "Slices | Brand | Navigate",
	description: "Every page section the site is built from, shown with published content.",
	robots: { index: false, follow: false },
};

/**
 * The slice gallery: every slice and variation, each on its own page so it
 * can be checked and screenshotted alone. Content comes from published pages.
 */
export default async function SliceGalleryPage() {
	const examples = await getSliceExamples();
	const unused = Object.keys(sliceInfo).filter((type) => !examples.some((e) => e.sliceType === type));

	return (
		<div className="mx-auto max-w-7xl px-5 pb-20 md:px-6">
			<header className="py-14 md:py-20">
				<p className="font-semibold">
					<Link href="/brand" className={textLink}>
						Brand reference
					</Link>
				</p>
				<h1 className="mt-3 max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-6xl">
					Slices
				</h1>
				<p className="mt-6 max-w-[65ch] text-ink/80">
					The sections pages are built from in Prismic. Each example uses the first published instance of
					that slice, so the copy is the site’s own and changes when the content does.
				</p>
			</header>

			<ul className="divide-y divide-ink/10 border-y border-ink/10">
				{examples.map((example) => (
					<li key={example.id} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
						<p className="md:col-span-4">
							<Link href={`/brand/slices/${example.id}`} className={`font-semibold ${textLink}`}>
								{exampleLabel(example)}
							</Link>
						</p>
						<p className="text-ink/80 md:col-span-5">{sliceInfo[example.sliceType]?.purpose}</p>
						<p className="text-sm leading-[1.3125rem] text-ink/70 md:col-span-3 md:pt-1">
							Used on {example.usedOn.join(", ")}
						</p>
					</li>
				))}
			</ul>

			{unused.length > 0 && (
				<p className="mt-8 max-w-[65ch] text-ink/80">
					Not on any published page yet: {unused.map((type) => sliceInfo[type].name).join(", ")}.
				</p>
			)}
		</div>
	);
}
