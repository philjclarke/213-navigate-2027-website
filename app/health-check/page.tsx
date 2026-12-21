import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asText } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { getAssessment } from "@/lib/get-page";
import { HealthCheck } from "@/components/HealthCheck";

/*
 * /health-check: the brief's ten-question self-assessment. The heading,
 * introduction, version and questions come from the "health-check"
 * assessment document in Prismic; the scoring rules are in
 * lib/health-check.ts. Answers stay in the browser: nothing is sent or
 * stored.
 */

export async function generateMetadata(): Promise<Metadata> {
	const assessment = await getAssessment("health-check");
	if (!assessment) return {};
	const { data } = assessment;
	return {
		title: data.meta_title || `${asText(data.title)} | Navigate`,
		description: data.meta_description || asText(data.intro) || undefined,
		alternates: { canonical: "/health-check" },
	};
}

export default async function HealthCheckPage() {
	const assessment = await getAssessment("health-check", await getPreviewRef());
	if (!assessment) notFound();
	const { data } = assessment;

	const questions = data.questions
		.filter((q) => q.question && q.action)
		.map((q) => ({
			setting: q.setting ?? "Every setting",
			question: q.question ?? "",
			action: q.action ?? "",
			elevate: Boolean(q.elevate),
		}));

	return (
		<div className="mx-auto max-w-7xl px-5 pt-16 pb-20 md:px-6 md:pt-24">
			<header className="print:hidden">
				<h1 className="max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-7xl">
					<PrismicText field={data.title} />
				</h1>
				<div className="mt-6 max-w-[65ch] text-ink/80">
					<PrismicRichText field={data.intro} />
				</div>
			</header>
			<div className="mt-12 max-w-3xl print:mt-0">
				<HealthCheck questions={questions} version={data.version ?? ""} title={asText(data.title)} />
			</div>
		</div>
	);
}
