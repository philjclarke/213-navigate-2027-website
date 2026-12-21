import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOURS, tourBySlug } from "@/lib/tours";
import { TourPlayer } from "@/components/tours/TourPlayer";
import { getSiteNav } from "@/lib/get-site-nav";
import { Breadcrumbs } from "@/components/Breadcrumbs";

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
	const hub = (await getSiteNav()).audiences.find((a) => a.audience === tour.audience);

	return (
		<div data-audience={tour.audience} className="mx-auto max-w-7xl px-5 pt-6 pb-20 md:px-6">
			<Breadcrumbs
				trail={hub ? [{ href: hub.hubHref, label: hub.name }] : []}
				current={`${tour.name} tour`}
				contained={false}
				className="mb-10 md:mb-16"
			/>
			<p className="font-semibold text-accent">Concept · Illustrative data</p>
			<h1 className="mt-3 max-w-4xl type-title">
				{tour.name} tour
			</h1>
			<p className="mt-6 max-w-[65ch] text-ink/80">{tour.summary}</p>
			<div className="mt-12">
				<TourPlayer tour={tour} />
			</div>
		</div>
	);
}
