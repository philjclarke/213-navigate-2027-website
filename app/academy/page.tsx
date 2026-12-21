import type { Metadata } from "next";
import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicText } from "@prismicio/react";
import { getCourses } from "@/lib/get-page";
import { duration, upcomingSessions } from "@/lib/sessions";
import { SessionList } from "@/components/SessionList";
import { buttonPrimary, buttonSecondary, card, cardLink, cardTitle } from "@/components/styles";
import { ArrowMark } from "@/components/ArrowMark";
import { Breadcrumbs } from "@/components/Breadcrumbs";

/*
 * The Academy. Copy is from the brief's /academy section; the courses and
 * their sessions come from Prismic. "Watch a recording" only shows when a
 * course has one, and the calendar shows the brief's empty state when no
 * dates are set.
 */

export const metadata: Metadata = {
	title: "Academy | Navigate",
	description:
		"New to Navigate? Start with a task you’ll do this week. Choose a live session or catch up with a recording.",
	alternates: { canonical: "/academy" },
};

export default async function AcademyPage() {
	const ref = await getPreviewRef();
	const courses = await getCourses(ref);
	const sessions = await upcomingSessions(courses);
	const recorded = courses.find((course) => isFilled.link(course.data.recording));

	return (
		<>
			<Breadcrumbs current="Academy" />
			<header className="mx-auto max-w-7xl px-5 pt-12 pb-10 md:px-6 md:pt-20 md:pb-14">
				<h1 className="max-w-4xl type-display">
					What do you need to do today?
				</h1>
				<p className="mt-6 max-w-[65ch] text-ink/80">
					New to Navigate? Start with a task you’ll do this week. Choose a live session or catch up with a
					recording. Bring a question, leave with a process you can repeat.
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<Link href="#dates" className={buttonPrimary}>
						See live dates
					</Link>
					{recorded && (
						<Link href={recorded.url ?? `/academy/${recorded.uid}`} className={buttonSecondary}>
							Watch a recording
						</Link>
					)}
					<Link href="/book?intent=webinar" className={buttonSecondary}>
						Ask about staff certification
					</Link>
				</div>
			</header>

			<section aria-labelledby="courses-title" className="bg-mist">
				<div className="mx-auto max-w-7xl px-5 pt-10 pb-16 md:px-6 md:pt-14 md:pb-20">
					<h2 id="courses-title" className="sr-only">
						Courses
					</h2>
					{courses.length > 0 ? (
						<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
							{courses.map((course) => (
								<li key={course.id}>
									<article className={card}>
										<h3 className={cardTitle}>
											<Link href={course.url ?? `/academy/${course.uid}`} className={cardLink}>
												<PrismicText field={course.data.title} />
											</Link>
										</h3>
										<p className="mt-3 text-ink/80">
											<PrismicText field={course.data.summary} />
										</p>
										<p className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm leading-[1.3125rem] text-ink/70">
											{[duration(course.data.duration), course.data.access_level === "Navigate customers" ? "For Navigate customers" : null]
												.filter(Boolean)
												.join(" · ")}
											<ArrowMark className="h-3.5! text-accent" />
										</p>
									</article>
								</li>
							))}
						</ul>
					) : null}
				</div>
			</section>

			<section id="dates" aria-labelledby="dates-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-6 md:py-20">
				<h2 id="dates-title" className="mb-8 type-heading">
					Live dates
				</h2>
				<SessionList sessions={sessions} />
			</section>
		</>
	);
}
