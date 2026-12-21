import type { Metadata } from "next";
import { Suspense } from "react";
import { getAdapter } from "@/lib/enquiry/adapter";
import { INTENTS, SECTORS, sectorFromAudience } from "@/lib/enquiry/options";
import { EnquiryForm } from "@/components/EnquiryForm";

/*
 * /book: the one enquiry form for demonstrations, tours, pilots, guides
 * and the brief's other intents. Links can preselect the setting
 * (?audience=colleges or ?sector=…), the intent (?intent=pilot) and record
 * a campaign (?campaign=…). /booking redirects here (next.config.ts).
 */

export const metadata: Metadata = {
	title: "Book a demo | Navigate",
	description: "Choose your setting and a time that suits you.",
	alternates: { canonical: "/book" },
};

export default function BookPage({ searchParams }: PageProps<"/book">) {
	const sandbox = getAdapter().sandbox;
	return (
		<div className="mx-auto max-w-7xl px-5 pt-16 pb-20 md:px-6 md:pt-24">
			<h1 className="max-w-3xl text-[2.5rem] leading-[1.1] font-bold tracking-tight text-balance md:text-6xl">
				Choose your setting and a time that suits you.
			</h1>
			<div className="mt-12 max-w-2xl">
				{/* Reading the query needs a Suspense boundary; until then, the form has nothing preselected. */}
				<Suspense fallback={<EnquiryForm sandbox={sandbox} />}>
					<PrefilledForm searchParams={searchParams} sandbox={sandbox} />
				</Suspense>
			</div>
		</div>
	);
}

async function PrefilledForm({ searchParams, sandbox }: { searchParams: PageProps<"/book">["searchParams"]; sandbox: boolean }) {
	const query = await searchParams;
	const one = (value: string | string[] | undefined) => (typeof value === "string" ? value : undefined);

	const sectorParam = one(query.sector) ?? sectorFromAudience[one(query.audience) ?? ""];
	const sector = SECTORS.find((s) => s.value === sectorParam)?.value;
	const intent = INTENTS.find((i) => i.value === one(query.intent))?.value;
	const campaign = one(query.campaign)?.replace(/[^a-z0-9-]/gi, "").slice(0, 80);

	return <EnquiryForm sandbox={sandbox} sector={sector} intent={intent} campaign={campaign} />;
}
