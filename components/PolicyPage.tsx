import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asText, isFilled } from "@prismicio/client";
import { getPreviewRef, PrismicNextLink } from "@prismicio/next";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { getPolicy } from "@/lib/get-page";
import { dateHasPassed } from "@/lib/campaign-dates";
import { textLink } from "@/components/styles";
import { Breadcrumbs } from "@/components/Breadcrumbs";

/*
 * A policy page (privacy, accessibility, cookies): the brief's policy
 * model, with jurisdiction, owner, effective period, approved text,
 * authoritative source and previous version. A version whose end date has
 * passed says so. Each policy has a fixed route at its legacy URL; this is
 * the shared body.
 */

const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const formatDate = (date: string) => longDate.format(new Date(date));

export async function policyMetadata(uid: string): Promise<Metadata> {
	const policy = await getPolicy(uid);
	if (!policy) return {};
	return {
		title: policy.data.meta_title || `${asText(policy.data.title)} | Navigate`,
		description: policy.data.meta_description || undefined,
		alternates: { canonical: `/${uid}` },
	};
}

export async function PolicyPage({ uid, children }: { uid: string; children?: ReactNode }) {
	const policy = await getPolicy(uid, await getPreviewRef());
	if (!policy) notFound();

	const { data } = policy;
	const ended = await dateHasPassed(data.effective_to);
	const details = [
		data.effective_from && `In effect from ${formatDate(data.effective_from)}`,
		data.effective_to && `${ended ? "Ended" : "Until"} ${formatDate(data.effective_to)}`,
		data.jurisdiction,
		data.owner && `Owner: ${data.owner}`,
	].filter(Boolean);

	return (
		<article className="mx-auto max-w-7xl px-5 pt-6 pb-20 md:px-6">
			<Breadcrumbs current={asText(data.title)} contained={false} className="mb-10 md:mb-16" />
			<h1 className="max-w-4xl type-title">
				<PrismicText field={data.title} />
			</h1>
			{details.length > 0 && <p className="mt-4 text-ink/70">{details.join(" · ")}</p>}

			{ended && (
				<p role="note" className="mt-8 max-w-[65ch] rounded-lg border-2 border-status-amber p-5 font-semibold">
					This version no longer applies. It ended on {formatDate(data.effective_to!)}.
				</p>
			)}
			{data.notice && (
				<p role="note" className="mt-8 max-w-[65ch] rounded-lg bg-ink/5 p-5">
					{data.notice}
				</p>
			)}

			<div className="prose-navigate mt-10 max-w-[65ch] space-y-4">
				<PrismicRichText field={data.body} />
			</div>

			{children}

			{(isFilled.link(data.source) || isFilled.contentRelationship(data.previous_version)) && (
				<dl className="mt-12 max-w-[65ch] space-y-3 border-t border-ink/10 pt-8">
					{isFilled.link(data.source) && (
						<div>
							<dt className="font-semibold">Authoritative source</dt>
							<dd>
								<PrismicNextLink field={data.source} className={textLink} />
							</dd>
						</div>
					)}
					{isFilled.contentRelationship(data.previous_version) && (
						<div>
							<dt className="font-semibold">Previous version</dt>
							<dd>
								<Link href={data.previous_version.url ?? `/${data.previous_version.uid}`} className={textLink}>
									Read the previous version
								</Link>
							</dd>
						</div>
					)}
				</dl>
			)}
		</article>
	);
}
