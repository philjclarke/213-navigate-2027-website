import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asText, isFilled } from "@prismicio/client";
import { PrismicNextLink, getPreviewRef } from "@prismicio/next";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { getCourse } from "@/lib/get-page";
import { duration, upcomingSessions } from "@/lib/sessions";
import { SessionList } from "@/components/SessionList";
import { buttonSecondary, textLink } from "@/components/styles";

/*
 * An Academy course: what it covers, its upcoming sessions (or the brief's
 * empty state) and its recording, with captions and transcript noted when
 * the editor has them.
 */

export default async function CoursePage({ params }: PageProps<"/academy/[uid]">) {
	const { uid } = await params;
	const ref = await getPreviewRef();
	const course = await getCourse(uid, ref);
	if (!course) notFound();

	const { data } = course;
	const sessions = await upcomingSessions([course]);
	const details = [duration(data.duration), data.access_level === "Navigate customers" ? "For Navigate customers" : null].filter(Boolean);

	return (
		<article className="pb-20">
			<header className="mx-auto max-w-7xl px-5 pt-6 pb-10 md:px-6 md:pb-14">
				<nav aria-label="Breadcrumb">
					<ol className="text-sm leading-[1.3125rem] text-ink/70">
						<li>
							<Link
								href="/academy"
								className="underline decoration-1 underline-offset-4 hover:text-ink hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
							>
								Academy
							</Link>
						</li>
					</ol>
				</nav>
				{details.length > 0 && <p className="mt-10 text-sm leading-[1.3125rem] font-semibold md:mt-16">{details.join(" · ")}</p>}
				<h1 className="mt-3 max-w-[24ch] text-[2.5rem] leading-[1.1] font-bold tracking-tight text-balance md:text-6xl">
					<PrismicText field={data.title} />
				</h1>
				{isFilled.richText(data.summary) && (
					<div className="mt-6 max-w-[60ch] text-xl leading-8 text-ink/80">
						<PrismicRichText field={data.summary} />
					</div>
				)}
			</header>

			{isFilled.richText(data.description) && (
				<div className="prose-navigate mx-auto max-w-7xl space-y-5 px-5 pb-14 md:px-6 [&>*]:max-w-[65ch]">
					<PrismicRichText field={data.description} />
				</div>
			)}

			<section aria-labelledby="dates-title" className="mx-auto max-w-7xl px-5 md:px-6">
				<h2 id="dates-title" className="mb-8 text-3xl font-semibold tracking-tight md:text-4xl">
					Live dates
				</h2>
				<SessionList sessions={sessions} showCourse={false} />
			</section>

			{isFilled.link(data.recording) && (
				<section aria-labelledby="recording-title" className="mx-auto mt-16 max-w-7xl px-5 md:px-6">
					<h2 id="recording-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
						Recording
					</h2>
					<div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
						<PrismicNextLink field={data.recording} className={buttonSecondary}>
							Watch the recording
						</PrismicNextLink>
						{data.recording_captions && <p className="text-ink/80">Captions available</p>}
						{isFilled.link(data.transcript) && (
							<PrismicNextLink field={data.transcript} className={textLink}>
								Read the transcript
							</PrismicNextLink>
						)}
					</div>
				</section>
			)}
		</article>
	);
}

export async function generateMetadata({ params }: PageProps<"/academy/[uid]">): Promise<Metadata> {
	const { uid } = await params;
	const course = await getCourse(uid);
	if (!course) return {};

	const { data } = course;
	return {
		title: data.meta_title || `${asText(data.title)} | Navigate Academy`,
		description: data.meta_description || asText(data.summary) || undefined,
		alternates: { canonical: `/academy/${course.uid}` },
	};
}

export async function generateStaticParams() {
	const courses = await createClient()
		.getAllByType("course")
		.catch(() => []);

	// Cache Components needs at least one entry. Until a course is
	// published, this placeholder renders the not-found page.
	if (courses.length === 0) return [{ uid: "no-courses-yet" }];
	return courses.map((course) => ({ uid: course.uid }));
}
