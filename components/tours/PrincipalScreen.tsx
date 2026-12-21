import { Field, Panel, StatusLabel } from "@/components/SamplePanels";

/* Principal tour screens: fictional placement hours for one learner. */

export default function PrincipalScreen({ step }: { step: number }) {
	const confirmed = step >= 5 ? "22h 45m" : "22h 00m";
	const waiting = step >= 5 ? 1 : 2;

	if (step === 6) {
		const log = [
			["2 March 2027, 16:05", "Learner 14", "Self-report: 60 minutes for session 23"],
			["3 March 2027, 09:12", "Supervisor", "Record: 45 minutes for session 23"],
			["3 March 2027, 10:30", "Placement coordinator", "Marked as disputed; both accounts kept"],
			["3 March 2027, 10:31", "Placement coordinator", "Assigned to placement reviewer"],
			["4 March 2027, 14:02", "Placement reviewer", "Confirmed 45 minutes. Reason: matches the supervisor’s record"],
		];
		return (
			<Panel title="Change log · Learner 14 · exported 4 March 2027">
				<ol className="divide-y divide-ink/10">
					{log.map(([when, who, what]) => (
						<li key={when} className="px-5 py-3">
							<p className="text-sm leading-[1.3125rem] text-ink/70 tabular-nums">
								{when} · {who}
							</p>
							<p className="mt-0.5">{what}</p>
						</li>
					))}
				</ol>
				<p className="border-t border-ink/10 px-5 py-3 text-sm leading-[1.3125rem]">
					Confirmed total {confirmed} of 30 hours booked. Each minute counted once.
				</p>
			</Panel>
		);
	}

	return (
		<Panel title="Placement hours · Learner 14">
			<dl className="grid grid-cols-2 gap-x-6 gap-y-4 px-5 py-4 tabular-nums sm:grid-cols-4">
				<Field label="Booked">30 hours</Field>
				<Field label="Confirmed by staff">
					<strong>{confirmed}</strong>
				</Field>
				<Field label="Waiting for review">{waiting} {waiting === 1 ? "self-report" : "self-reports"}</Field>
				<Field label="Unknown">4 hours</Field>
			</dl>
			<ul className="divide-y divide-ink/10 border-t border-ink/10 text-[0.9375rem] leading-6 tabular-nums">
				<li className="flex justify-between gap-4 px-5 py-2.5">
					<StatusLabel status="reviewed" label="Confirmed" />
					<span>20 full hours</span>
				</li>
				<li className="flex justify-between gap-4 px-5 py-2.5">
					<StatusLabel status="reviewed" label="Confirmed" />
					<span>4 half hours</span>
				</li>
				<li className="flex justify-between gap-4 px-5 py-2.5">
					<StatusLabel status="review" label="Waiting for review" />
					<span>{waiting} {waiting === 1 ? "self-report" : "self-reports"}</span>
				</li>
				<li className="flex justify-between gap-4 px-5 py-2.5">
					<StatusLabel status="unknown" />
					<span>4 hours</span>
				</li>
			</ul>
			{step >= 1 && (
				<div className="border-t-4 border-accent bg-ink/[0.03] px-5 py-4">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<p className="font-semibold">Session 23 · self-report</p>
						{step <= 2 && <StatusLabel status="review" label="Waiting for review" />}
						{(step === 3 || step === 4) && <StatusLabel status="review" label="Disputed" />}
						{step === 5 && <StatusLabel status="reviewed" label="Confirmed: 45 minutes" />}
					</div>
					<dl className="mt-3 grid gap-x-6 gap-y-2 tabular-nums sm:grid-cols-2">
						<Field label="Learner reports">60 minutes</Field>
						<Field label="Supervisor record">{step >= 2 ? "45 minutes" : "Not opened"}</Field>
						{step >= 4 && <Field label="Reviewer">Placement reviewer</Field>}
						{step === 5 && <Field label="Reason">Matches the supervisor’s record</Field>}
					</dl>
				</div>
			)}
		</Panel>
	);
}
