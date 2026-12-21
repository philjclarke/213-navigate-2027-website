import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOURS, tourBySlug } from "@/lib/tours";
import { TourPlayer } from "@/components/tours/TourPlayer";

/*
 * /tour/{story}: the brief's five interactive stories, with fictional
 * records. The stories live in lib/tours.ts and components/tours/.
 */

export function generateStaticParams() {
	return TOURS.map((tour) => ({ story: tour.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tour/[story]">): Promise<Metadata> {
	const tour = tourBySlug((await params).story);
	if (!tour) return {};
	return {
		title: `${tour.name} tour | Navigate`,
		description: tour.summary,
		alternates: { canonical: `/tour/${tour.slug}` },
	};
}

export default async function TourPage({ params }: PageProps<"/tour/[story]">) {
	const tour = tourBySlug((await params).story);
	if (!tour) notFound();

	return (
		<div data-audience={tour.audience} className="mx-auto max-w-7xl px-5 pt-16 pb-20 md:px-6 md:pt-24">
			<p className="font-semibold text-accent">Concept · Illustrative data</p>
			<h1 className="mt-3 max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-6xl">
				{tour.name} tour
			</h1>
			<p className="mt-6 max-w-[65ch] text-ink/80">{tour.summary}</p>
			<div className="mt-12">
				<TourPlayer tour={tour} />
			</div>
		</div>
	);
}
