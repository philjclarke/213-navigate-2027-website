import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isFilled } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef, PrismicNextLink } from "@prismicio/next";
import { getHub } from "@/lib/get-page";
import { components } from "@/slices";

/**
 * One audience hub. The wrapper's data-audience sets the accent colour that
 * slices use for actions and pathways (see app/globals.css).
 */
export async function HubPage({ uid }: { uid: string }) {
	const hub = await getHub(uid, await getPreviewRef());
	if (!hub) notFound();

	const { audience, audience_name, local_menu, primary_action } = hub.data;
	const label = audience_name || "This audience";

	return (
		<div data-audience={audience ?? undefined}>
			<nav
				aria-label={label}
				className="border-b border-ink/10 bg-white"
			>
				<div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 md:px-6">
					<p className="font-semibold text-accent">{label}</p>
					{local_menu.length > 0 && (
						<ul className="order-last -mx-2 flex basis-full flex-wrap gap-1 text-[0.9375rem] xl:order-none xl:basis-0 xl:flex-1">
							{local_menu.map(
								(item, index) =>
									isFilled.link(item.link) && (
										<li key={index} className="shrink-0">
											<PrismicNextLink
												field={item.link}
												className="block rounded-sm px-2 py-1 hover:underline focus-visible:outline-2 focus-visible:outline-ink"
											/>
										</li>
									),
							)}
						</ul>
					)}
					{isFilled.link(primary_action) && (
						<PrismicNextLink
							field={primary_action}
							className="ml-auto rounded-md bg-accent px-4 py-2 text-[0.9375rem] font-medium text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink"
						/>
					)}
				</div>
			</nav>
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
