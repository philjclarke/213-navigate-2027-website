"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";
import { submitEnquiry } from "@/app/book/actions";
import { INTENTS, SECTORS, SUBSCRIBE_WORDING, TIMES, type EnquiryState } from "@/lib/enquiry/options";
import { buttonPrimary, textLink } from "@/components/styles";

/*
 * The enquiry form for /book. Required: name, work email, organisation,
 * setting and what you'd like. Optional: role, phone (for a callback),
 * preferred time, a question and a private follow-up about access needs.
 * The subscription box starts unticked and is separate from the request.
 *
 * Errors show in a summary that takes focus, linked to each field, and
 * beside the field itself. Copy for the email error, success and failure
 * is the brief's.
 */

type Mode = "sandbox" | "internal";
type Props = { sector?: string; intent?: string; campaign?: string; mode: Mode };

/** What test mode means, before and after sending, until providers are confirmed. */
const TEST_NOTES: Record<Mode, { before: string; after: string }> = {
	sandbox: {
		before: "Test mode: this form doesn’t send anything yet.",
		after: "This form is in test mode: nothing was sent and no email will arrive.",
	},
	internal: {
		before: "Test mode: your request goes to the Navigate team, but you won’t get an email yet.",
		after: "This form is in test mode: the Navigate team has your request, but no email will come to you yet.",
	},
};

const field =
	"mt-2 block w-full rounded-md border border-ink/40 bg-white px-4 py-3 text-base leading-6 focus-visible:border-ink focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ink aria-invalid:border-status-red";
const label = "block font-semibold";
const hint = "mt-1 block text-[0.9375rem] leading-6 text-ink/70";
const order = ["sector", "intent", "name", "email", "organisation"];

const subscribeNever = () => () => {};

/** The page that linked here: a path on this site, or another site's host name. */
function referrer() {
	try {
		const url = new URL(document.referrer);
		return url.origin === location.origin ? url.pathname + url.search : url.hostname;
	} catch {
		return "";
	}
}

export function EnquiryForm({ sector, intent, campaign, mode }: Props) {
	const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
	// One key for this visit to the form, so a resend or double click is the same request.
	const key = useRef<string | null>(null);
	const zone = useSyncExternalStore(
		subscribeNever,
		() => Intl.DateTimeFormat().resolvedOptions().timeZone,
		() => "",
	);
	const summary = useRef<HTMLDivElement>(null);
	const done = useRef<HTMLDivElement>(null);

	/** Adds where the visitor came from as the form is sent. */
	const send = (formData: FormData) => {
		key.current ??= crypto.randomUUID();
		formData.set("idempotency_key", key.current);
		formData.set("landing_route", location.pathname + location.search);
		formData.set("source", referrer());
		formData.set("time_zone", zone);
		action(formData);
	};

	useEffect(() => {
		if (state.status === "invalid" || state.status === "failed") summary.current?.focus();
		if (state.status === "sent") done.current?.focus();
	}, [state]);

	if (state.status === "sent") {
		return (
			<div ref={done} tabIndex={-1} role="status" className="rounded-lg border-2 border-status-green p-6 focus:outline-none md:p-8">
				<p className="text-xl leading-8 font-semibold">We’ve received your request. Check your inbox for the next step.</p>
				<p className="mt-4 text-ink/80">{TEST_NOTES[state.mode].after}</p>
			</div>
		);
	}

	const errors = state.status === "invalid" ? state.errors : {};
	const values: Record<string, string> = state.status === "invalid" ? state.values : {};
	const errorFor = (name: string) =>
		errors[name] ? (
			<span id={`${name}-error`} className="mt-1 block font-semibold text-status-red">
				<span className="sr-only">Error: </span>
				{errors[name]}
			</span>
		) : null;
	const describedBy = (name: string, extra?: string) => [errors[name] ? `${name}-error` : null, extra].filter(Boolean).join(" ") || undefined;

	return (
		<form action={send} noValidate className="space-y-7">
			{state.status === "failed" && (
				<div ref={summary} tabIndex={-1} role="alert" className="rounded-lg border-2 border-status-red p-5 focus:outline-none">
					<p className="font-semibold">
						Your request hasn’t been sent. Please try again or use{" "}
						<Link href="/contact" className={textLink}>
							Contact
						</Link>
						.
					</p>
				</div>
			)}
			{state.status === "invalid" && (
				<div ref={summary} tabIndex={-1} role="alert" aria-labelledby="error-summary-title" className="rounded-lg border-2 border-status-red p-5 focus:outline-none">
					<h2 id="error-summary-title" className="text-xl font-semibold">
						There is a problem
					</h2>
					<ul className="mt-3 space-y-1">
						{order
							.filter((name) => errors[name])
							.map((name) => (
								<li key={name}>
									<a href={`#${name}`} className={`${textLink} text-status-red`}>
										{errors[name]}
									</a>
								</li>
							))}
					</ul>
				</div>
			)}

			<input type="hidden" name="campaign" value={campaign ?? ""} />
			<div aria-hidden="true" className="hidden">
				<label>
					Leave this empty
					<input type="text" name="website" tabIndex={-1} autoComplete="off" />
				</label>
			</div>

			<div>
				<label htmlFor="sector" className={label}>
					Your setting
				</label>
				{errorFor("sector")}
				<select id="sector" name="sector" required defaultValue={values.sector ?? sector ?? ""} aria-invalid={Boolean(errors.sector)} aria-describedby={describedBy("sector")} className={field}>
					<option value="" disabled>
						Choose one
					</option>
					{SECTORS.map((s) => (
						<option key={s.value} value={s.value}>
							{s.label}
						</option>
					))}
				</select>
			</div>

			<div>
				<label htmlFor="intent" className={label}>
					What would you like?
				</label>
				{errorFor("intent")}
				<select id="intent" name="intent" required defaultValue={values.intent ?? intent ?? ""} aria-invalid={Boolean(errors.intent)} aria-describedby={describedBy("intent")} className={field}>
					<option value="" disabled>
						Choose one
					</option>
					{INTENTS.map((i) => (
						<option key={i.value} value={i.value}>
							{i.label}
						</option>
					))}
				</select>
			</div>

			<div>
				<label htmlFor="name" className={label}>
					Your name
				</label>
				{errorFor("name")}
				<input id="name" name="name" type="text" required autoComplete="name" defaultValue={values.name} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} className={field} />
			</div>

			<div>
				<label htmlFor="email" className={label}>
					Work email
				</label>
				{errorFor("email")}
				<input id="email" name="email" type="email" required autoComplete="email" spellCheck={false} defaultValue={values.email} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} className={field} />
			</div>

			<div>
				<label htmlFor="organisation" className={label}>
					Organisation
				</label>
				{errorFor("organisation")}
				<input id="organisation" name="organisation" type="text" required autoComplete="organization" defaultValue={values.organisation} aria-invalid={Boolean(errors.organisation)} aria-describedby={describedBy("organisation")} className={field} />
			</div>

			<div>
				<label htmlFor="role" className={label}>
					Your role <span className="font-normal text-ink/70">(optional)</span>
				</label>
				<input id="role" name="role" type="text" autoComplete="organization-title" defaultValue={values.role} className={field} />
			</div>

			<fieldset>
				<legend className={label}>
					Preferred time <span className="font-normal text-ink/70">(optional)</span>
				</legend>
				<span className={hint}>We’ll suggest times in your time zone{zone ? ` (${zone})` : ""}.</span>
				<div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
					{TIMES.map((time) => (
						<label key={time} className="flex items-center gap-3">
							<input type="radio" name="preferred_time" value={time} defaultChecked={values.preferred_time === time} className="size-5 accent-ink" />
							{time}
						</label>
					))}
				</div>
			</fieldset>

			<div>
				<label htmlFor="phone" className={label}>
					Phone <span className="font-normal text-ink/70">(optional)</span>
				</label>
				<span id="phone-hint" className={hint}>
					If you’d rather we called you back.
				</span>
				<input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={values.phone} aria-describedby="phone-hint" className={field} />
			</div>

			<div>
				<label htmlFor="question" className={label}>
					Your question <span className="font-normal text-ink/70">(optional)</span>
				</label>
				<span id="question-hint" className={hint}>
					Please leave out student names and personal circumstances.
				</span>
				<textarea id="question" name="question" rows={5} defaultValue={values.question} aria-describedby="question-hint" className={field} />
			</div>

			<div className="space-y-4 border-t border-ink/10 pt-7">
				<label className="flex gap-3">
					<input type="checkbox" name="accessibility" value="yes" className="mt-0.5 size-5 shrink-0 accent-ink" />
					<span>
						I’d like to discuss access needs privately.
						<span className={hint}>We’ll contact you separately; you don’t need to give details here.</span>
					</span>
				</label>
				<label className="flex gap-3">
					<input type="checkbox" name="subscribe" value="yes" className="mt-0.5 size-5 shrink-0 accent-ink" />
					<span>{SUBSCRIBE_WORDING.text}</span>
				</label>
			</div>

			<p className="rounded-md bg-ink/5 px-4 py-3 text-[0.9375rem] leading-6">{TEST_NOTES[mode].before}</p>

			<button type="submit" disabled={pending} className={`${buttonPrimary} disabled:opacity-60`}>
				{pending ? "Sending…" : "Send request"}
			</button>
		</form>
	);
}
