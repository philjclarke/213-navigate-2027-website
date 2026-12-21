import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { getHub } from "@/lib/get-page";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { components } from "@/slices";
import type { SliceContext } from "@/lib/slice-context";

/**
 * One audience hub. Its section menu is drawn by the site header's
 * audience menu (components/SiteHeader.tsx). The wrapper's data-audience
 * sets the accent colour that slices use for actions and pathways.
 */
export async function HubPage({ uid }: { uid: string }) {
	const ref = await getPreviewRef();
	const hub = await getHub(uid, ref);
	if (!hub) notFound();

	return (
		<div data-audience={hub.data.audience ?? undefined}>
			<Breadcrumbs current={hub.data.audience_name || hub.uid} />
			<SliceZone slices={hub.data.slices} components={components} context={{ preview: Boolean(ref) } satisfies SliceContext} />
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
