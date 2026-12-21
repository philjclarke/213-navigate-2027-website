"use client";

import Link from "next/link";
import { useState } from "react";
import { calculate, parseRange, type Inputs, type Range } from "@/lib/business-case";
import { buttonPrimary, buttonSecondary } from "@/components/styles";

/*
 * The business case calculator and the printable case it produces. The
 * rules and fixed wording are the brief's (/business-case); field labels
 * follow its list of fields. Everything stays in this component's state:
 * nothing is sent, stored or logged.
 */

const SETTINGS = [
	{ value: "college", label: "FE college", focus: "time to reconcile records" },
	{ value: "school", label: "School", focus: "access and preparation" },
	{ value: "trust", label: "Multi-academy trust", focus: "common definitions and rollout" },
	{ value: "council", label: "Council or local authority", focus: "reach and confirmed referrals" },
] as const;

const NUMBER_FIELDS = [
	{ name: "cases", label: "Cases a year", hint: "How many times the process runs in a year.", required: true },
	{ name: "currentMinutes", label: "Minutes per case now", required: true },
	{ name: "futureMinutes", label: "Minutes per case in future", hint: "This can be more than now.", required: true },
	{ name: "hourlyCost", label: "Loaded hourly cost (£)", hint: "Salary plus on-costs, per hour.", required: true },
	{ name: "setupHours", label: "One-off setup hours", required: true },
	{ name: "userCost", label: "Your annual cost (£)", hint: "Optional and private.", required: false },
	{ name: "learners", label: "Learners", hint: "Optional. Used for cost per learner.", required: false },
] as const;
type NumberField = (typeof NUMBER_FIELDS)[number]["name"];

const TEXT_FIELDS = [
	{ name: "process", label: "Process", hint: "For example, reconciling placement hours." },
	{ name: "purpose", label: "Purpose", hint: "What the change is for." },
	{ name: "gaps", label: "Evidence gaps", hint: "What you don’t know yet, and how you’ll find out." },
	{ name: "risks", label: "Risks", hint: "Describe them in words; they aren’t scored." },
	{ name: "owner", label: "Owner" },
] as const;
type TextField = (typeof TEXT_FIELDS)[number]["name"] | "setting" | "decision";

const PILOT = "Approve a one-term pilot with an agreed baseline and review date.";
const STAFF_TIME = "This is staff time, not a promised cash saving.";

const hours = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 1 });
const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const pence = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

function show(range: Range, format: Intl.NumberFormat) {
	const low = format.format(range.low).replace("-", "−");
	const high = format.format(range.high).replace("-", "−");
	return range.low === range.high ? low : `${low} to ${high}`;
}

const field =
	"mt-2 block w-full rounded-md border border-ink/40 bg-white px-4 py-3 text-base leading-6 focus-visible:border-ink focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ink aria-invalid:border-status-red";
const hintClass = "mt-1 block text-[0.9375rem] leading-6 text-ink/70";

export function BusinessCase() {
	const [numbers, setNumbers] = useState<Record<NumberField, string>>({
		cases: "",
		currentMinutes: "",
		futureMinutes: "",
		hourlyCost: "",
		setupHours: "",
		userCost: "",
		learners: "",
	});
	const [text, setText] = useState<Record<TextField, string>>({
		setting: "",
		process: "",
		purpose: "",
		gaps: "",
		risks: "",
		owner: "",
		decision: "",
	});

	const parsed = Object.fromEntries(
		NUMBER_FIELDS.map((f) => [f.name, numbers[f.name].trim() ? parseRange(numbers[f.name]) : undefined]),
	) as Record<NumberField, Range | null | undefined>;
	const invalid = (name: NumberField) => parsed[name] === null;
	const complete = NUMBER_FIELDS.every((f) => (f.required ? parsed[f.name] : parsed[f.name] !== null));

	const inputs: Inputs | null = complete
		? {
				cases: parsed.cases!,
				currentMinutes: parsed.currentMinutes!,
				futureMinutes: parsed.futureMinutes!,
				hourlyCost: parsed.hourlyCost!,
				setupHours: parsed.setupHours!,
				userCost: parsed.userCost ?? undefined,
				learners: parsed.learners ?? undefined,
			}
		: null;
	const out = inputs ? calculate(inputs) : null;
	const setting = SETTINGS.find((s) => s.value === text.setting);
	const r = (name: NumberField) => (parsed[name] ? show(parsed[name]!, hours) : "");

	return (
		<>
			<form onSubmit={(event) => event.preventDefault()} className="grid gap-x-12 gap-y-8 md:grid-cols-2 print:hidden">
				<fieldset className="space-y-6">
					<legend className="text-2xl font-semibold">Your estimates</legend>
					<p className={hintClass}>Enter a number, or a range such as 8–12. Your figures stay in this browser.</p>
					{NUMBER_FIELDS.map((f) => (
						<div key={f.name}>
							<label htmlFor={f.name} className="block font-semibold">
								{f.label}
							</label>
							{"hint" in f && (
								<span id={`${f.name}-hint`} className={hintClass}>
									{f.hint}
								</span>
							)}
							{invalid(f.name) && (
								<span id={`${f.name}-error`} className="mt-1 block font-semibold text-status-red">
									<span className="sr-only">Error: </span>Enter a number of 0 or more, or a range such as 8–12.
								</span>
							)}
							<input
								id={f.name}
								name={f.name}
								inputMode="decimal"
								autoComplete="off"
								value={numbers[f.name]}
								onChange={(e) => setNumbers({ ...numbers, [f.name]: e.target.value })}
								aria-invalid={invalid(f.name)}
								aria-describedby={[invalid(f.name) ? `${f.name}-error` : "", "hint" in f ? `${f.name}-hint` : ""].filter(Boolean).join(" ") || undefined}
								className={`${field} tabular-nums`}
							/>
						</div>
					))}
				</fieldset>

				<fieldset className="space-y-6">
					<legend className="text-2xl font-semibold">About the case</legend>
					<div>
						<label htmlFor="setting" className="block font-semibold">
							Setting
						</label>
						<select id="setting" value={text.setting} onChange={(e) => setText({ ...text, setting: e.target.value })} className={field}>
							<option value="">Choose one</option>
							{SETTINGS.map((s) => (
								<option key={s.value} value={s.value}>
									{s.label}
								</option>
							))}
						</select>
					</div>
					{TEXT_FIELDS.map((f) => (
						<div key={f.name}>
							<label htmlFor={f.name} className="block font-semibold">
								{f.label}
							</label>
							{"hint" in f && (
								<span id={`${f.name}-hint`} className={hintClass}>
									{f.hint}
								</span>
							)}
							{f.name === "process" || f.name === "owner" ? (
								<input id={f.name} value={text[f.name]} onChange={(e) => setText({ ...text, [f.name]: e.target.value })} aria-describedby={"hint" in f ? `${f.name}-hint` : undefined} className={field} />
							) : (
								<textarea id={f.name} rows={3} value={text[f.name]} onChange={(e) => setText({ ...text, [f.name]: e.target.value })} aria-describedby={`${f.name}-hint`} className={field} />
							)}
						</div>
					))}
					<div>
						<label htmlFor="decision" className="block font-semibold">
							Decision date
						</label>
						<input id="decision" type="date" value={text.decision} onChange={(e) => setText({ ...text, decision: e.target.value })} className={field} />
					</div>
				</fieldset>
			</form>

			<aside aria-labelledby="example-title" className="mt-12 max-w-[65ch] rounded-lg bg-ink/5 p-6 print:hidden">
				<h2 id="example-title" className="font-semibold">
					Example
				</h2>
				<p className="mt-2">
					600 cases × 10 minutes saved = 100 hours. Less 20 setup hours leaves 80. At £25/hour the potential
					capacity is £2,000. {STAFF_TIME}
				</p>
			</aside>

			<section aria-labelledby="case-title" className="mt-16 border-t border-ink/10 pt-12 print:mt-0 print:border-0 print:pt-0">
				<h2 id="case-title" className="text-3xl leading-10 font-semibold text-balance">
					Business case{text.process ? `: ${text.process}` : ""}
				</h2>
				{!out ? (
					<p className="mt-4 text-ink/80 print:hidden">Fill in the five required estimates to see the working.</p>
				) : (
					<div className="mt-8 max-w-[65ch] space-y-8">
						<CaseBlock title="Purpose">{text.purpose || "Not given."}</CaseBlock>
						{setting && <CaseBlock title="Focus">{`${setting.label}: ${setting.focus}.`}</CaseBlock>}
						<CaseBlock title="Assumptions">
							<ul className="list-disc space-y-1 pl-5 tabular-nums">
								<li>{r("cases")} cases a year</li>
								<li>
									{r("currentMinutes")} minutes per case now; {r("futureMinutes")} in future
								</li>
								<li>{show(parsed.hourlyCost!, pence)} loaded hourly cost</li>
								<li>{r("setupHours")} one-off setup hours</li>
								{parsed.userCost && <li>{show(parsed.userCost, pounds)} annual cost</li>}
								{parsed.learners && <li>{r("learners")} learners</li>}
							</ul>
						</CaseBlock>
						<CaseBlock title="Calculation">
							<dl className="space-y-3 tabular-nums">
								<Line term="Gross hours" working={`${r("cases")} × (${r("currentMinutes")} − ${r("futureMinutes")}) ÷ 60`} result={show(out.grossHours, hours)} />
								<Line term="First-year net hours" working={`gross hours − ${r("setupHours")} setup hours`} result={show(out.netHours, hours)} />
								<Line term="Capacity value" working={`net hours × ${show(parsed.hourlyCost!, pence)}`} result={show(out.capacityValue, pounds)} />
								{out.balance && <Line term="First-year balance" working="capacity value − annual cost" result={show(out.balance, pounds)} />}
								{out.costPerLearner && <Line term="Cost per learner" working="annual cost ÷ learners" result={show(out.costPerLearner, pence)} />}
							</dl>
							<p className="mt-4">{STAFF_TIME}</p>
						</CaseBlock>
						<CaseBlock title="Evidence gaps">{text.gaps || "Not given."}</CaseBlock>
						<CaseBlock title="Risks">{text.risks || "Not given."}</CaseBlock>
						<CaseBlock title="Pilot">
							<p className="font-semibold">{PILOT}</p>
						</CaseBlock>
						<CaseBlock title="Owner and decision">
							{text.owner || "Owner not given"} ·{" "}
							{text.decision
								? `decision by ${new Date(text.decision).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`
								: "decision date not given"}
						</CaseBlock>
					</div>
				)}
				<div className="mt-10 flex flex-wrap gap-3 print:hidden">
					<a href="#cases" className={buttonSecondary}>
						Edit
					</a>
					<button type="button" onClick={() => window.print()} disabled={!out} className={`${buttonSecondary} disabled:opacity-50`}>
						Download or print
					</button>
					<Link href="/book?intent=business-case" className={buttonPrimary}>
						Discuss
					</Link>
				</div>
			</section>
		</>
	);
}

function CaseBlock({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<div className="break-inside-avoid">
			<h3 className="text-xl font-semibold">{title}</h3>
			<div className="mt-2 whitespace-pre-line">{children}</div>
		</div>
	);
}

function Line({ term, working, result }: { term: string; working: string; result: string }) {
	return (
		<div className="grid gap-x-6 sm:grid-cols-[1fr_auto]">
			<dt>
				<span className="font-semibold">{term}</span>
				<span className="block text-[0.9375rem] leading-6 text-ink/70">{working}</span>
			</dt>
			<dd className="text-lg font-semibold sm:text-right">{result}</dd>
		</div>
	);
}
