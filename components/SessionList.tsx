import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import { courseName, sessionTime, type UpcomingSession } from "@/lib/sessions";
import { textLink } from "@/components/styles";

/**
 * Upcoming sessions as a list: time, course (when listing several), places
 * and a booking link. A full session keeps its row but loses the link.
 * With no sessions it shows the brief's empty state.
 */
export function SessionList({ sessions, showCourse = true }: { sessions: UpcomingSession[]; showCourse?: boolean }) {
	if (sessions.length === 0) {
		return (
			<p className="text-ink/80">
				No dates are available yet.{" "}
				<Link href="/book?intent=webinar" className={textLink}>
					Ask us about the next session.
				</Link>
			</p>
		);
	}

	return (
		<ul className="divide-y divide-ink/10 border-y border-ink/10">
			{sessions.map(({ course, session }) => {
				const full = session.capacity === "Full";
				return (
					<li key={`${course.id}-${session.start}`} className="grid gap-x-6 gap-y-2 py-5 md:grid-cols-12 md:items-center">
						<p className="font-semibold md:col-span-4">{sessionTime(session)}</p>
						{showCourse && (
							<p className="md:col-span-4">
								<Link href={course.url ?? `/academy/${course.uid}`} className={textLink}>
									{courseName(course)}
								</Link>
							</p>
						)}
						<p className={`text-[0.9375rem] leading-6 text-ink/70 ${showCourse ? "md:col-span-2" : "md:col-span-4"}`}>
							{session.capacity ?? "Places available"}
						</p>
						<p className={showCourse ? "md:col-span-2 md:text-right" : "md:col-span-4 md:text-right"}>
							{!full && isFilled.link(session.booking) && (
								<PrismicNextLink field={session.booking} className={`font-semibold ${textLink}`}>
									Book<span className="sr-only"> {courseName(course)}, {sessionTime(session)}</span>
								</PrismicNextLink>
							)}
						</p>
					</li>
				);
			})}
		</ul>
	);
}
