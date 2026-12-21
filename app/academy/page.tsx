import type { Metadata } from "next";
import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicText } from "@prismicio/react";
import { getCourses } from "@/lib/get-page";
import { duration, upcomingSessions } from "@/lib/sessions";
import { SessionList } from "@/components/SessionList";
import { buttonPrimary, buttonSecondary } from "@/components/styles";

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
			<header className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-6 md:pt-28 md:pb-14">
				<h1 className="max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-7xl">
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

			<section aria-labelledby="courses-title" className="mx-auto max-w-7xl px-5 pb-16 md:px-6">
				<h2 id="courses-title" className="sr-only">
					Courses
				</h2>
				{courses.length > 0 ? (
					<ul className="grid gap-x-6 gap-y-10 border-t border-ink/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
						{courses.map((course) => (
							<li key={course.id} className="group relative">
								<h3 className="text-xl leading-7 font-semibold">
									<Link
										href={course.url ?? `/academy/${course.uid}`}
										className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
									>
										<PrismicText field={course.data.title} />
									</Link>
								</h3>
								<p className="mt-1 text-sm leading-[1.3125rem] text-ink/70">
									{[duration(course.data.duration), course.data.access_level === "Navigate customers" ? "For Navigate customers" : null]
										.filter(Boolean)
										.join(" · ")}
								</p>
								<p className="mt-2 text-ink/80">
									<PrismicText field={course.data.summary} />
								</p>
							</li>
						))}
					</ul>
				) : null}
			</section>

			<section id="dates" aria-labelledby="dates-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 md:px-6">
				<h2 id="dates-title" className="mb-8 text-4xl font-semibold tracking-tight md:text-5xl">
					Live dates
				</h2>
				<SessionList sessions={sessions} />
			</section>
		</>
	);
}
