import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { getPreviewRef } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { getCourses } from "@/lib/get-page";
import { upcomingSessions } from "@/lib/sessions";
import { SessionList } from "@/components/SessionList";
import { section } from "@/components/styles";

export type TrainingCalendarProps = SliceComponentProps<Content.TrainingCalendarSlice>;

/**
 * Upcoming Academy sessions, for every course or the one chosen, soonest
 * first (6 by default). Past sessions drop off within the hour.
 */
const TrainingCalendar: FC<TrainingCalendarProps> = async ({ slice }) => {
	const { heading, course, limit } = slice.primary;
	const courses = await getCourses(await getPreviewRef());
	const chosen = isFilled.contentRelationship(course) ? courses.filter((c) => c.id === course.id) : courses;
	const sessions = (await upcomingSessions(chosen)).slice(0, limit && limit > 0 ? limit : 6);

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			{isFilled.richText(heading) && (
				<div className="prose-navigate mb-8">
					<PrismicRichText field={heading} />
				</div>
			)}
			<SessionList sessions={sessions} showCourse={!isFilled.contentRelationship(course)} />
		</section>
	);
};

export default TrainingCalendar;
