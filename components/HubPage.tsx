import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { getHub } from "@/lib/get-page";
import { components } from "@/slices";

/**
 * One audience hub. Its section menu is drawn by the site header's
 * audience bar (components/SiteHeader.tsx). The wrapper's data-audience
 * sets the accent colour that slices use for actions and pathways.
 */
export async function HubPage({ uid }: { uid: string }) {
	const hub = await getHub(uid, await getPreviewRef());
	if (!hub) notFound();

	return (
		<div data-audience={hub.data.audience ?? undefined}>
			<SliceZone slices={hub.data.slices} components={components} />
		</div>
	);
}

/** Title and description from the hub's SEO tab, from its published version. */
export async function hubMetadata(uid: string): Promise<Metadata> {
	const hub = await getHub(uid);
	if (!hub) return {};

	return {
		title: hub.data.meta_title || undefined,
		description: hub.data.meta_description || undefined,
	};
}
