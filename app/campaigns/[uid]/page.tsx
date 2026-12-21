import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { asText, isFilled } from "@prismicio/client";
import { PrismicNextLink, getPreviewRef } from "@prismicio/next";
import { PrismicRichText, PrismicText, SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import type { CampaignDocument } from "@/prismicio-types";
import { getCampaign } from "@/lib/get-page";
import { campaignState, type CampaignState } from "@/lib/campaign-dates";
import type { SliceContext } from "@/lib/slice-context";
import { buttonPrimary } from "@/components/styles";
import { components } from "@/slices";

/*
 * A campaign landing page, /campaigns/{slug}. The brief's order: a slim
 * header (the proposition and the problem), a worked example and a short
 * action, then evidence, a guide, FAQs and a final action as slices.
 *
 * Before its launch date a campaign is not found; from its expiry date it
 * redirects to its fallback (or its hub, or the home page). Editors
 * previewing see the page either way, with a note saying what visitors get.
 */

const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function CampaignPage({ params }: PageProps<"/campaigns/[uid]">) {
	const { uid } = await params;
	const ref = await getPreviewRef();
	const campaign = await getCampaign(uid, ref);
	if (!campaign) notFound();

	const { data } = campaign;
	const state = data.launch || data.expiry ? await campaignState(data.launch, data.expiry) : "live";
	if (!ref && state === "scheduled") notFound();
	if (!ref && state === "expired") redirect(fallbackOf(campaign));

	const hub = isFilled.contentRelationship(data.hub) ? data.hub : null;
	const jurisdiction = data.jurisdiction && data.jurisdiction !== "UK-wide" ? data.jurisdiction : null;

	return (
		<div data-audience={hub?.data?.audience ?? undefined} data-campaign={data.campaign_key || campaign.uid}>
			{ref && state !== "live" && <ScheduleNote campaign={campaign} state={state} />}

			<header className="mx-auto max-w-7xl px-5 pt-6 pb-12 md:px-6 md:pb-16">
				{hub?.url && (
					<nav aria-label="Breadcrumb">
						<ol className="text-sm leading-[1.3125rem] text-ink/70">
							<li>
								<Link
									href={hub.url}
									className="underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
								>
									{hub.data?.audience_name || hub.uid}
								</Link>
							</li>
						</ol>
					</nav>
				)}
				<div className="pt-10 md:pt-20">
					{jurisdiction && (
						<p className="text-sm leading-[1.3125rem] font-semibold text-accent">
							<span className="sr-only">Applies in </span>
							{jurisdiction}
						</p>
					)}
					<h1 className="mt-3 max-w-4xl text-[2.5rem] leading-[1.08] font-bold tracking-tight text-balance md:text-6xl">
						<PrismicText field={data.title} />
					</h1>
					{isFilled.richText(data.problem) && (
						<div className="mt-6 max-w-[60ch] text-xl leading-8 text-ink/80 md:text-[1.375rem] md:leading-9">
							<PrismicRichText field={data.problem} />
						</div>
					)}
				</div>
			</header>

			{(isFilled.richText(data.worked_example) || data.action.text) && (
				<section aria-label="Worked example" className="mx-auto max-w-7xl px-5 pb-12 md:px-6 md:pb-20">
					<div className="grid gap-8 border-t-2 border-accent pt-8 md:grid-cols-12 md:gap-6">
						<div className="max-w-[65ch] space-y-4 md:col-span-8 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
							<PrismicRichText field={data.worked_example} />
						</div>
						<div className="md:col-span-4 md:justify-self-end">
							<Action campaign={campaign} preview={Boolean(ref)} />
						</div>
					</div>
				</section>
			)}

			<SliceZone slices={data.slices} components={components} context={{ preview: Boolean(ref) } satisfies SliceContext} />
		</div>
	);
}

/**
 * The primary action. Editors may know the button text before the
 * destination exists; until it does, visitors see no button and editors see
 * a note in its place.
 */
function Action({ campaign, preview }: { campaign: CampaignDocument; preview: boolean }) {
	const { action } = campaign.data;
	if (isFilled.link(action)) return <PrismicNextLink field={action} className={buttonPrimary} />;
	if (!preview || !action.text) return null;
	return (
		<p className="max-w-[32ch] rounded-md border-2 border-dashed border-ink/30 px-4 py-3 text-[0.9375rem] leading-6">
			<strong className="font-semibold">{action.text}</strong>: this button needs a destination. Visitors won’t see
			it until it has one.
		</p>
	);
}

/** Shown to editors when the campaign isn't live, saying what visitors get instead. */
function ScheduleNote({ campaign, state }: { campaign: CampaignDocument; state: Exclude<CampaignState, "live"> }) {
	const { launch, expiry } = campaign.data;
	const text =
		state === "scheduled"
			? `Launches on ${longDate.format(new Date(launch!))}. Until then, visitors get “page not found”.`
			: `Expired on ${longDate.format(new Date(expiry!))}. Visitors are sent to ${fallbackOf(campaign)}.`;
	return (
		<p role="status" className="border-b border-ink/10 bg-status-amber/10 px-5 py-3 text-center text-[0.9375rem] leading-6 md:px-6">
			{text}
		</p>
	);
}

/** Where an expired campaign sends visitors: its fallback, else its hub, else home. */
function fallbackOf(campaign: CampaignDocument) {
	const { fallback, hub } = campaign.data;
	if (isFilled.link(fallback) && fallback.url) return fallback.url;
	if (isFilled.contentRelationship(hub) && hub.url) return hub.url;
	return "/";
}

export async function generateMetadata({ params }: PageProps<"/campaigns/[uid]">): Promise<Metadata> {
	const { uid } = await params;
	const campaign = await getCampaign(uid);
	if (!campaign) return {};

	const { data } = campaign;
	return {
		title: data.meta_title || `${asText(data.title)} | Navigate`,
		description: data.meta_description || asText(data.problem) || undefined,
		alternates: { canonical: `/campaigns/${campaign.uid}` },
	};
}

export async function generateStaticParams() {
	const campaigns = await createClient().getAllByType("campaign");

	// Cache Components needs at least one entry. Until a campaign is
	// published, this placeholder renders the not-found page.
	if (campaigns.length === 0) return [{ uid: "no-campaigns-yet" }];
	return campaigns.map((campaign) => ({ uid: campaign.uid }));
}
