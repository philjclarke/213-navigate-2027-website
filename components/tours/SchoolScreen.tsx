import { Field, Panel, StatusLabel } from "@/components/SamplePanels";

/* School tour screens: one fictional pupil's first placement. */

export default function SchoolScreen({ step }: { step: number }) {
	if (step === 0) {
		const pupils = [
			["Pupil 07", "No placement yet", true],
			["Pupil 12", "Placement booked", false],
			["Pupil 19", "No placement yet", false],
		] as const;
		return (
			<Panel title="Year 10 · looking for a first placement">
				<ul className="divide-y divide-ink/10">
					{pupils.map(([pupil, state, selected]) => (
						<li key={pupil} className={`flex justify-between gap-4 px-5 py-3 ${selected ? "border-l-4 border-accent bg-ink/[0.03]" : ""}`}>
							<span className="font-medium">
								{pupil}
								{selected && <span className="sr-only"> (selected)</span>}
							</span>
							<span className="text-ink/70">{state}</span>
						</li>
					))}
				</ul>
			</Panel>
		);
	}

	const cancelled = step === 6;
	return (
		<Panel title="Pupil 07 · first placement">
			<dl className="grid gap-x-6 gap-y-3 px-5 py-4 sm:grid-cols-2">
				<Field label="Workshop">Engineering workshop, Example Manufacturing</Field>
				<Field label="Supervisor">{step >= 2 ? "Workshop supervisor" : "Not chosen"}</Field>
				<Field label="Site review">
					{step < 2 ? "Not checked" : step === 2 ? <StatusLabel status="overdue" label="Missing" /> : <StatusLabel status="reviewed" label="Cleared by the named reviewer" />}
				</Field>
				<Field label="Placement">
					{cancelled ? (
						<StatusLabel status="unknown" label="Cancelled: offer kept" />
					) : step === 2 ? (
						<StatusLabel status="overdue" label="Can’t confirm yet" />
					) : step >= 3 ? (
						<StatusLabel status="reviewed" label="Confirmed" />
					) : (
						"Not confirmed"
					)}
				</Field>
				{step >= 4 && <Field label="Briefing">Recorded · contact for concerns: Careers lead</Field>}
				{step >= 5 && <Field label="Attendance">{cancelled ? "Removed: not assumed" : "Attended"}</Field>}
				{step === 5 && <Field label="Follow-up question">What surprised you about the job?</Field>}
			</dl>
		</Panel>
	);
}
