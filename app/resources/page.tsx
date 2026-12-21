import type { Metadata } from "next";
import { getPreviewRef } from "@prismicio/next";
import { getResources } from "@/lib/get-page";
import { ResourceCard } from "@/components/ResourceCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

/*
 * The resources library. The brief lists the guides but gives this page no
 * copy, so it has a plain heading and no introduction until the owner
 * supplies one.
 */

export const metadata: Metadata = {
	title: "Resources | Navigate",
	alternates: { canonical: "/resources" },
};

export default async function ResourcesPage() {
	const ref = await getPreviewRef();
	const resources = await getResources(ref);

	return (
		<>
			<Breadcrumbs current="Resources" />
			<header className="mx-auto max-w-7xl px-5 pt-12 pb-12 md:px-6 md:pt-20 md:pb-16">
				<h1 className="type-display">Resources</h1>
			</header>
			{/* Results sit on the mist band, so the white cards read as a set. */}
			<section aria-label="All resources" className="bg-mist">
				<div className="mx-auto max-w-7xl px-5 pt-10 pb-20 md:px-6 md:pt-14">
					{resources.length > 0 ? (
						<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
							{resources.map((resource) => (
								<li key={resource.id}>
									<ResourceCard resource={resource} />
								</li>
							))}
						</ul>
					) : (
						<p className="text-ink/80">No resources are published yet.</p>
					)}
				</div>
			</section>
		</>
	);
}
