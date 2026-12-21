import { Field, Panel, StatusLabel } from "@/components/SamplePanels";

/* Student tour screens: one fictional learner preparing for an interview. */

export default function StudentScreen({ step }: { step: number }) {
	if (step >= 4) {
		return (
			<Panel title="Your CV · preview">
				<div className="space-y-4 px-5 py-4">
					<p className="font-semibold">Learner 31</p>
					<Field label="Interested in">Engineering apprenticeship, Example Rail</Field>
					<Field label="Teamwork">
						When a delivery arrived late, I reordered our build plan with the team so we still finished on the day.
					</Field>
					{step === 5 && (
						<dl className="grid gap-x-6 gap-y-2 border-t border-ink/10 pt-4 sm:grid-cols-2">
							<Field label="Personal email">
								<StatusLabel status="reviewed" label="learner31@example.com verified" />
							</Field>
							<Field label="Messages">Declined</Field>
							<Field label="After you leave">Your CV stays accessible</Field>
						</dl>
					)}
				</div>
			</Panel>
		);
	}

	return (
		<Panel title="Learner 31 · interview practice">
			<dl className="space-y-4 px-5 py-4">
				<Field label="Saved">Engineering apprenticeship, Example Rail</Field>
				{step >= 1 && <Field label="Teamwork example">Group build project: a late delivery</Field>}
				{step >= 2 && (
					<>
						<Field label="Question">What did you do when the plan changed?</Field>
						<Field label="Your answer">We waited for the parts and then finished the build.</Field>
					</>
				)}
				{step === 3 && (
					<div className="border-l-4 border-accent pl-4">
						<Field label="One improvement">
							Say what you did: “I reordered our build plan with the team so we still finished on the day.”
						</Field>
						<p className="mt-2 text-sm leading-[1.3125rem] text-ink/70">Accept or reject</p>
					</div>
				)}
			</dl>
		</Panel>
	);
}
