import { Field, Panel, StatusLabel } from "@/components/SamplePanels";

/* Multi-academy trust tour screens: fictional participation in two schools. Sample counts are the brief's. */

export default function MatScreen({ step }: { step: number }) {
	if (step === 2) {
		return (
			<Panel title="Follow-up · Riverside School">
				<dl className="grid gap-x-6 gap-y-3 px-5 py-4 sm:grid-cols-2">
					<Field label="Assigned to">School careers lead</Field>
					<Field label="Pupils">Listed for the school only</Field>
					<Field label="Trust sees">Counts and status, not names</Field>
					<Field label="Status">
						<StatusLabel status="review" label="Open" />
					</Field>
				</dl>
			</Panel>
		);
	}

	const rows = [
		["Example Academy", 80, 100],
		["Riverside School", 120, 200],
	] as const;
	return (
		<Panel title={step === 0 ? "Unique pupils taking part · autumn term" : "Unique pupils taking part · spring term"}>
			<table className="w-full text-left tabular-nums">
				<thead className="text-sm leading-[1.3125rem] text-ink/70">
					<tr>
						<th scope="col" className="px-5 py-2 font-normal">
							School
						</th>
						<th scope="col" className="px-5 py-2 text-right font-normal">
							Taking part
						</th>
						<th scope="col" className="px-5 py-2 text-right font-normal">
							Rate
						</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-ink/10 border-t border-ink/10">
					{rows.map(([school, part, total]) => (
						<tr key={school}>
							<th scope="row" className="px-5 py-3 font-medium">
								{school}
							</th>
							<td className="px-5 py-3 text-right">{step === 0 ? `${part} of ${total}` : <StatusLabel status="unknown" label="Registers incomplete" />}</td>
							<td className="px-5 py-3 text-right">{step === 0 ? `${Math.round((100 * part) / total)}%` : "–"}</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="border-t border-ink/10 px-5 py-3 text-sm leading-[1.3125rem]">
				{step === 0 ? "Each rate shows its denominator." : "Ranking off: the schools define participation differently."}
			</p>
		</Panel>
	);
}
