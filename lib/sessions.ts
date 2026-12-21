import { cacheLife } from "next/cache";
import { asText, isFilled } from "@prismicio/client";
import type { CourseDocument } from "@/prismicio-types";

export type Session = CourseDocument["data"]["sessions"][number];
export type UpcomingSession = { course: CourseDocument; session: Session & { start: string } };

/**
 * The time now, rounded to the hour and cached for an hour, so pages that
 * list sessions stay static but drop past sessions without a publish.
 */
async function currentHour() {
	"use cache";
	cacheLife("hours");
	const now = new Date();
	now.setUTCMinutes(0, 0, 0);
	return now.toISOString();
}

/** Sessions that haven't started, across the given courses, soonest first. */
export async function upcomingSessions(courses: CourseDocument[]): Promise<UpcomingSession[]> {
	const now = await currentHour();
	return courses
		.flatMap((course) =>
			course.data.sessions
				.flatMap((session) =>
					isFilled.timestamp(session.start) && session.start > now
						? [{ course, session: { ...session, start: session.start } }]
						: [],
				),
		)
		.sort((a, b) => a.session.start.localeCompare(b.session.start));
}

/** "Tuesday 12 January 2027, 10:00 GMT", in the session's own time zone. */
export function sessionTime(session: Session & { start: string }) {
	return new Intl.DateTimeFormat("en-GB", {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		timeZone: session.time_zone ?? "Europe/London",
		timeZoneName: "short",
	}).format(new Date(session.start));
}

/** "30 min", or "1 hr 30 min". */
export function duration(minutes: number | null) {
	if (!minutes) return null;
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;
	return [hours ? `${hours} hr` : "", rest ? `${rest} min` : ""].filter(Boolean).join(" ");
}

export const courseName = (course: CourseDocument) => asText(course.data.title);
