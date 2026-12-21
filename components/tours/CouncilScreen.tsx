import { Field, Panel, StatusLabel } from "@/components/SamplePanels";

/* Council tour screens: a fictional support message sent through schools. Sample counts are the brief's. */

const funnel = [
	["Intended recipients", 800],
	["Delivery confirmed", 720],
	["Asked for help", 48],
	["Referral acknowledged", 35],
	["Confirmed service contact", 12],
] as const;

/** Illustrative counts for one school; the smaller groups are hidden. */
const schoolCounts = [270, 244];

export default function CouncilScreen({ step }: { step: number }) {
	if (step <= 2) {
		return (
			<Panel title="Support message · draft">
				<dl className="space-y-4 px-5 py-4">
					<Field label="Schools">Example Academy, Riverside School, Hillview College</Field>
					{step >= 1 && <Field label="Message">Where to get help with travel to work and training</Field>}
					{step === 2 && (
						<div className="grid gap-3 sm:grid-cols-3">
							{["Tutor script", "Private link", "Printed alternative"].map((item) => (
								<p key={item} className="rounded-md border border-ink/15 px-3 py-2 text-[0.9375rem] leading-6">
									{item}
									<span className="block text-sm text-ink/70">Preview ready</span>
								</p>
							))}
						</div>
					)}
				</dl>
			</Panel>
		);
	}

	const filtered = step === 4;
	return (
		<Panel title={filtered ? "Results · Riverside School" : "Results · all three schools"}>
			<ol className="divide-y divide-ink/10 tabular-nums">
				{funnel.map(([label, count], index) => (
					<li key={label} className="flex justify-between gap-4 px-5 py-2.5" style={{ paddingLeft: `${1.25 + index * 0.75}rem` }}>
						<span>{label}</span>
						<span className="font-semibold">{filtered && index >= 2 ? <StatusLabel status="unknown" label="Hidden: small group" /> : filtered ? schoolCounts[index] : count}</span>
					</li>
				))}
			</ol>
			{!filtered && (
				<dl className="grid gap-x-6 gap-y-2 border-t border-ink/10 px-5 py-4 sm:grid-cols-2">
					<Field label="Awaiting acknowledgement">
						<StatusLabel status="review" label="13 requests" />
					</Field>
					<Field label="Payment">Not inferred from these counts</Field>
				</dl>
			)}
		</Panel>
	);
}
