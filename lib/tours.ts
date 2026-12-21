/*
 * The brief's five interactive stories (06-Build, "Five interactive
 * stories"). The facts and figures in each are the brief's; the step
 * captions and action labels restate them and need sign-off. Every
 * record is fictional, and each story resets when it restarts.
 *
 * Plain data, shared by the route (a Server Component) and the player.
 */

export type TourStep = {
	/** The plain-text summary of this screen. */
	caption: string;
	/** The control that moves to the next screen. Empty on the last. */
	action: string;
};

export type Tour = {
	slug: "principal" | "school" | "student" | "council" | "mat";
	name: string;
	audience: "colleges" | "schools" | "councils";
	summary: string;
	steps: TourStep[];
};

export const TOURS: Tour[] = [
	{
		slug: "principal",
		name: "Principal",
		audience: "colleges",
		summary: "Check a reported total of placement hours and correct one record, without counting anything twice.",
		steps: [
			{
				caption:
					"30 learner-hours were booked. 20 full hours and 4 half hours are confirmed by staff, so the confirmed total is 22 hours. 2 self-reports are waiting for review and 4 hours are unknown.",
				action: "Open a self-report",
			},
			{ caption: "The learner reports 60 minutes for one session.", action: "View the supervisor record" },
			{ caption: "The supervisor recorded 45 minutes for the same session. Both accounts are kept.", action: "Mark as disputed" },
			{ caption: "The session is marked as disputed. It isn’t counted until someone reviews it.", action: "Assign to a reviewer" },
			{ caption: "A reviewer is assigned and can see both accounts.", action: "Confirm 45 minutes" },
			{
				caption:
					"The reviewer confirms 45 minutes and records a reason. The confirmed total becomes 22h 45m, with one self-report still waiting and four hours unknown.",
				action: "Export the change log",
			},
			{ caption: "The dated change log shows every step, and each minute is counted once.", action: "" },
		],
	},
	{
		slug: "school",
		name: "School",
		audience: "schools",
		summary: "Plan a pupil’s first placement, from choosing a workshop to the follow-up question.",
		steps: [
			{ caption: "Select a pupil who is looking for a first placement.", action: "Choose a workshop" },
			{ caption: "Choose a workshop for the pupil.", action: "Choose a supervisor" },
			{
				caption: "Choose a supervisor. In this example the site review is missing, so the placement can’t be confirmed yet.",
				action: "Ask the named reviewer",
			},
			{ caption: "The named reviewer clears the site review, and the placement can be confirmed.", action: "Brief the pupil" },
			{ caption: "The pupil’s briefing is recorded, including who to contact with a concern.", action: "Record attendance" },
			{ caption: "Attendance is recorded and a follow-up question is set for the pupil.", action: "See a cancellation" },
			{
				caption: "If the placement is cancelled, the offer stays on the pupil’s record and assumed attendance is removed.",
				action: "",
			},
		],
	},
	{
		slug: "student",
		name: "Student",
		audience: "schools",
		summary: "Prepare for an apprenticeship interview with your own example, then build a CV you keep.",
		steps: [
			{ caption: "Save an apprenticeship you’re interested in.", action: "Choose a teamwork example" },
			{ caption: "Select a teamwork example from your saved work.", action: "Practise a question" },
			{ caption: "Practise the question “What did you do when the plan changed?”", action: "Get a suggestion" },
			{ caption: "You’re offered one specific improvement. You can accept or reject it.", action: "Accept the suggestion" },
			{ caption: "Preview your CV with the improved example.", action: "Verify a personal email" },
			{
				caption: "Verify a personal email and decline messages. Your CV stays accessible after you leave.",
				action: "",
			},
		],
	},
	{
		slug: "council",
		name: "Council",
		audience: "councils",
		summary: "Send a support message through three schools and see who it reached, without inferring payment.",
		steps: [
			{ caption: "Select three participating schools.", action: "Choose a support message" },
			{ caption: "Choose a general support message.", action: "Preview the materials" },
			{ caption: "Preview the tutor script, the private link and the printed alternative.", action: "See what happened" },
			{
				caption:
					"Of 800 intended recipients, 720 deliveries were confirmed. 48 people asked for help, 35 referrals were acknowledged and 12 led to a confirmed service contact. 13 requests are still awaiting acknowledgement. No payment is inferred.",
				action: "Filter by school",
			},
			{ caption: "Filtered results for small groups are hidden, so no one can be identified.", action: "" },
		],
	},
	{
		slug: "mat",
		name: "Multi-academy trust",
		audience: "schools",
		summary: "Compare participation across schools fairly, and follow up without moving pupils’ names.",
		steps: [
			{
				caption:
					"Compare two schools: 80 of 100 unique pupils took part in one, 120 of 200 in the other. Each percentage shows its denominator.",
				action: "Change the term",
			},
			{
				caption:
					"In another term, some registers are incomplete and the schools define participation differently, so ranking is turned off.",
				action: "Assign a follow-up",
			},
			{
				caption: "A follow-up is assigned to a school lead. Pupils’ names stay with the school, not the trust.",
				action: "",
			},
		],
	},
];

export const tourBySlug = (slug: string) => TOURS.find((tour) => tour.slug === slug);
