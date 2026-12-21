import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import { exampleLabel, getSliceExamples, sliceInfo } from "@/lib/slice-gallery";
import type { SliceContext } from "@/lib/slice-context";
import { textLink } from "@/components/styles";

/*
 * One slice example on its own page. The Hero renders the page's H1, so for
 * a Hero the gallery label is a paragraph; for every other slice it is the H1.
 *
 * Figures awaiting sign-off show only on the local dev server (as they do in
 * a Prismic preview), never on a deployed site.
 */
const showUnapproved = process.env.NODE_ENV === "development";

export async function generateStaticParams() {
	const examples = await getSliceExamples();
	return examples.length ? examples.map(({ id }) => ({ example: id })) : [{ example: "none-yet" }];
}

export async function generateMetadata({ params }: PageProps<"/brand/slices/[example]">): Promise<Metadata> {
	const { example: id } = await params;
	const example = (await getSliceExamples()).find((e) => e.id === id);
	return {
		title: example ? `${exampleLabel(example)} | Slices | Navigate` : "Slices | Navigate",
		robots: { index: false, follow: false },
	};
}

export default async function SliceExamplePage({ params }: PageProps<"/brand/slices/[example]">) {
	const { example: id } = await params;
	const example = (await getSliceExamples()).find((e) => e.id === id);
	if (!example) notFound();

	const label = exampleLabel(example);
	// A slice that opens a page brings its own H1: the Hero, and the
	// audience row's intro variation when its heading is level one.
	const opensPage =
		example.slice.slice_type === "hero" ||
		(example.slice.slice_type === "audience_choice" &&
			example.slice.variation === "intro" &&
			example.slice.primary.heading[0]?.type === "heading1");
	const Label = opensPage ? "p" : "h1";
	const hiddenProof =
		example.slice.slice_type === "proof_strip" &&
		!showUnapproved &&
		!example.slice.primary.items.some((item) => item.source && "url" in item.source && item.as_of);

	return (
		<>
			<div className="border-b border-ink/10 bg-white">
				<div className="mx-auto flex max-w-7xl flex-wrap items-baseline gap-x-6 gap-y-1 px-5 py-4 md:px-6">
					<Link href="/brand/slices" className={`text-sm ${textLink}`}>
						All slices
					</Link>
					<Label className="font-sans text-base font-semibold">{label}</Label>
					<p className="text-sm leading-[1.3125rem] text-ink/70">
						{sliceInfo[example.sliceType]?.purpose} From {example.usedOn[0]}.
					</p>
				</div>
			</div>

			<div data-slice-example={example.id} data-audience={example.audience}>
				{hiddenProof ? (
					<p className="mx-auto max-w-7xl px-5 py-16 text-ink/80 md:px-6">
						None of these figures has a source and a sign-off date yet, so the public site hides them. They
						show in Prismic previews and on the local dev server.
					</p>
				) : (
					<SliceZone
						slices={[example.slice]}
						components={components}
						context={{ preview: showUnapproved } satisfies SliceContext}
					/>
				)}
			</div>
		</>
	);
}
