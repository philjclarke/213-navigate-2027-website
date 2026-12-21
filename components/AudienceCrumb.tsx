"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { isAudience, type Audience } from "@/lib/site-nav";
import { CrumbLink } from "@/components/Breadcrumbs";

export type AudienceHub = { audience: Audience; name: string; hubHref: string };

/**
 * On a page shared between audiences, the hub the visitor came from, read
 * from ?audience= (as the header does). Reading the query needs a Suspense
 * boundary; without one, the trail simply has no audience.
 */
export function AudienceCrumb({ hubs }: { hubs: AudienceHub[] }) {
	return (
		<Suspense fallback={null}>
			<FromQuery hubs={hubs} />
		</Suspense>
	);
}

function FromQuery({ hubs }: { hubs: AudienceHub[] }) {
	const query = useSearchParams().get("audience");
	const hub = isAudience(query) ? hubs.find((h) => h.audience === query) : undefined;
	return hub ? <CrumbLink crumb={{ href: hub.hubHref, label: hub.name }} /> : null;
}
