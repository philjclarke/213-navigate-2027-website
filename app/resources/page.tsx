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
		<div className="mx-auto max-w-7xl px-5 pt-6 pb-20 md:px-6">
			<Breadcrumbs current="Resources" contained={false} className="mb-12 md:mb-20" />
			<h1 className="type-display">Resources</h1>
			{resources.length > 0 ? (
				<ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{resources.map((resource) => (
						<li key={resource.id}>
							<ResourceCard resource={resource} />
						</li>
					))}
				</ul>
			) : (
				<p className="mt-8 text-ink/80">No resources are published yet.</p>
			)}
		</div>
	);
}
