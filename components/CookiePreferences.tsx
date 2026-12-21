"use client";

import { useState, useSyncExternalStore } from "react";
import { buttonPrimary, buttonSecondary } from "@/components/styles";

/*
 * Cookie preferences, as the brief asks: they stay operable after
 * rejection, so either choice can be changed here at any time. The choice
 * is kept in a first-party cookie for a year.
 *
 * The site sets no optional cookies yet, so nothing reads this choice.
 * When analytics are chosen, they must check consent() first.
 */

const NAME = "nv_consent";

export function consent(): "accepted" | "rejected" | null {
	const match = document.cookie.match(/(?:^|; )nv_consent=(accepted|rejected)/);
	return (match?.[1] as "accepted" | "rejected" | undefined) ?? null;
}

const subscribe = () => () => {};

export function CookiePreferences() {
	const stored = useSyncExternalStore(subscribe, consent, () => null);
	const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
	const current = choice ?? stored;

	const save = (value: "accepted" | "rejected") => {
		document.cookie = `${NAME}=${value}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax; Secure`;
		setChoice(value);
	};

	return (
		<section aria-labelledby="preferences-title" className="mt-12 max-w-[65ch] rounded-lg border border-ink/15 p-6">
			<h2 id="preferences-title" className="text-2xl font-semibold">
				Your cookie choice
			</h2>
			<p className="mt-3" role="status">
				{current === "accepted"
					? "You’ve accepted analytics cookies."
					: current === "rejected"
						? "You’ve rejected analytics cookies."
						: "You haven’t made a choice. Analytics cookies stay off until you accept them."}
			</p>
			<div className="mt-6 flex flex-wrap gap-3">
				<button type="button" onClick={() => save("accepted")} aria-pressed={current === "accepted"} className={buttonPrimary}>
					Accept analytics cookies
				</button>
				<button type="button" onClick={() => save("rejected")} aria-pressed={current === "rejected"} className={buttonSecondary}>
					Reject analytics cookies
				</button>
			</div>
		</section>
	);
}
