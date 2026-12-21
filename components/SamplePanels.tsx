import type { ReactNode } from "react";

/*
 * "Live-looking" sample tasks for the audience hubs. These are concept
 * screens with fictional data, not screenshots of the product: the brief
 * requires "Illustrative data" on every demo and a "concept" label on any
 * redesigned screen, and says never to infer availability from a visual.
 */

type Status = "overdue" | "review" | "reviewed" | "unknown";

const statusStyle: Record<Status, { label: string; className: string }> = {
	overdue: { label: "Overdue", className: "bg-status-red" },
	review: { label: "Needs review", className: "bg-status-amber" },
	reviewed: { label: "Reviewed", className: "bg-status-green" },
	unknown: { label: "Unknown", className: "bg-status-grey" },
};

function StatusLabel({ status, label }: { status: Status; label?: string }) {
	const style = statusStyle[status];
	return (
		<span className="inline-flex items-center gap-2 text-sm font-medium">
			<span aria-hidden className={`size-2.5 rounded-full ${style.className}`} />
			{label ?? style.label}
		</span>
	);
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
	return (
		<figure className="overflow-hidden rounded-lg border border-ink/15 bg-white shadow-sm">
			<div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 px-5 py-3">
				<figcaption className="font-semibold">{title}</figcaption>
				<p className="text-sm leading-[1.3125rem] text-ink/70">
					Concept · Illustrative data
				</p>
			</div>
			{children}
		</figure>
	);
}

/** A labelled field, so rows stay readable as stacked rows on mobile. */
function Field({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div>
			<dt className="text-sm leading-[1.3125rem] text-ink/70">{label}</dt>
			<dd className="text-[0.9375rem] leading-6">{children}</dd>
		</div>
	);
}

const exceptions: {
	status: Status;
	issue: string;
	scope: string;
	evidence: string;
	owner: string;
	lastAction: string;
}[] = [
	{
		status: "overdue",
		issue: "Employer check outstanding before Monday’s start",
		scope: "Level 3 Engineering placement",
		evidence: "Site review not yet confirmed",
		owner: "Placement coordinator",
		lastAction: "Reminder sent to employer, 2 days ago",
	},
	{
		status: "review",
		issue: "Hours changed without a reason",
		scope: "Health and social care, week 6",
		evidence: "Learner reports 60 min, supervisor 45 min",
		owner: "Programme lead",
		lastAction: "Marked as disputed",
	},
	{
		status: "unknown",
		issue: "No confirmed activity this term",
		scope: "Business studies learner",
		evidence: "None recorded",
		owner: "Not yet assigned",
		lastAction: "None",
	},
	{
		status: "reviewed",
		issue: "Attendance confirmed after correction",
		scope: "Digital T Level placement",
		evidence: "Supervisor confirmation, original entry kept",
		owner: "Tutor",
		lastAction: "Reviewed yesterday",
	},
];

function CollegeExceptions() {
	return (
		<Panel title="Exceptions this week">
			<ul className="divide-y divide-ink/10">
				{exceptions.map((row) => (
					<li key={row.issue} className="px-5 py-4">
						<StatusLabel status={row.status} />
						<p className="mt-1 font-medium">{row.issue}</p>
						<dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
							<Field label="Scope">{row.scope}</Field>
							<Field label="Evidence">{row.evidence}</Field>
							<Field label="Owner">{row.owner}</Field>
							<Field label="Last action">{row.lastAction}</Field>
						</dl>
					</li>
				))}
			</ul>
		</Panel>
	);
}

const pupils: {
	pupil: string;
	stage: string;
	status: Status;
	statusLabel: string;
	next: string;
	owner: string;
}[] = [
	{
		pupil: "Pupil 07",
		stage: "Before",
		status: "review",
		statusLabel: "Needs an introduction",
		next: "Suggest two employers that match their interest",
		owner: "Careers lead",
	},
	{
		pupil: "Pupil 12",
		stage: "Before",
		status: "review",
		statusLabel: "Help with travel",
		next: "Agree travel support (details held privately)",
		owner: "Pastoral lead",
	},
	{
		pupil: "Pupil 19",
		stage: "Before",
		status: "unknown",
		statusLabel: "A different way to take part",
		next: "Offer a workshop before a full placement",
		owner: "Careers lead",
	},
	{
		pupil: "Pupil 23",
		stage: "During",
		status: "reviewed",
		statusLabel: "Attendance captured",
		next: "Ask what surprised them at the next tutorial",
		owner: "Form tutor",
	},
];

function SchoolFirstPlacements() {
	return (
		<Panel title="Year 10 first placements">
			<ul className="divide-y divide-ink/10">
				{pupils.map((row) => (
					<li key={row.pupil} className="px-5 py-4">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<p className="font-medium">{row.pupil}</p>
							<StatusLabel status={row.status} label={row.statusLabel} />
						</div>
						<dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-3">
							<Field label="Stage">{row.stage}</Field>
							<Field label="Next step">{row.next}</Field>
							<Field label="Owner">{row.owner}</Field>
						</dl>
					</li>
				))}
			</ul>
		</Panel>
	);
}

// Nested sample counts from the brief's council tour (06-Build).
const reach = [
	{ label: "Intended recipients", value: 800 },
	{ label: "Delivery confirmed", value: 720 },
	{ label: "Asked for help", value: 48 },
	{ label: "Referral acknowledged", value: 35 },
	{ label: "Confirmed service contact", value: 12 },
];

function CouncilOfferReach() {
	const total = reach[0].value;
	return (
		<Panel title="Support message · three participating schools">
			<ol className="space-y-4 px-5 py-5">
				{reach.map((stage) => (
					<li key={stage.label}>
						<div className="flex items-baseline justify-between gap-4">
							<span className="text-[0.9375rem]">{stage.label}</span>
							<span className="font-semibold tabular-nums">{stage.value}</span>
						</div>
						<div aria-hidden className="mt-1.5 h-2 rounded-full bg-ink/5">
							<div
								className="h-2 rounded-full bg-accent"
								style={{ width: `${Math.max((stage.value / total) * 100, 1)}%` }}
							/>
						</div>
					</li>
				))}
			</ol>
			<div className="space-y-2 border-t border-ink/10 px-5 py-4">
				<StatusLabel status="review" label="13 requests awaiting acknowledgement" />
				<p className="text-sm leading-[1.3125rem] text-ink/70">
					Each count is a subset of the one above. No payment is inferred from
					these counts.
				</p>
			</div>
		</Panel>
	);
}

export const samplePanels = {
	college_exceptions: CollegeExceptions,
	school_first_placements: SchoolFirstPlacements,
	council_offer_reach: CouncilOfferReach,
} as const;
