"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType } from "react";
import type { Tour } from "@/lib/tours";
import { buttonPrimary, buttonSecondary, textLink } from "@/components/styles";

/*
 * Plays one of the brief's interactive stories. Each screen has a
 * plain-text caption and one action that moves the story on; every
 * control is a button, and the arrow keys step back and forward. The
 * guided tour (20–30 seconds) only starts when someone presses Play, and
 * can be paused. Replay and Start again reset the fictional records.
 *
 * Each story's screens load on demand, so a page only downloads its own.
 */

type ScreenProps = { step: number };
const loading = () => <div className="min-h-96 rounded-lg border border-ink/15 bg-white" />;
const SCREENS: Record<Tour["slug"], ComponentType<ScreenProps>> = {
	principal: dynamic(() => import("./PrincipalScreen"), { loading }),
	school: dynamic(() => import("./SchoolScreen"), { loading }),
	student: dynamic(() => import("./StudentScreen"), { loading }),
	council: dynamic(() => import("./CouncilScreen"), { loading }),
	mat: dynamic(() => import("./MatScreen"), { loading }),
};

/** Seconds per screen when guided, so a whole story takes about 25 seconds. */
const guidedDelay = (steps: number) => Math.min(6, Math.max(3.5, 25 / steps)) * 1000;

export function TourPlayer({ tour }: { tour: Tour }) {
	const [step, setStep] = useState(0);
	const [playing, setPlaying] = useState(false);
	const caption = useRef<HTMLParagraphElement>(null);
	const last = tour.steps.length - 1;
	const Screen = SCREENS[tour.slug];
	const current = tour.steps[step];

	useEffect(() => {
		if (!playing) return;
		const timer = setTimeout(() => {
			if (step >= last) setPlaying(false);
			else setStep(step + 1);
		}, guidedDelay(tour.steps.length));
		return () => clearTimeout(timer);
	}, [playing, step, last, tour.steps.length]);

	const goTo = (next: number) => {
		setPlaying(false);
		setStep(Math.min(last, Math.max(0, next)));
	};

	return (
		<div
			role="region"
			aria-label={`${tour.name} tour`}
			onKeyDown={(event) => {
				if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select")) return;
				if (event.key === "ArrowRight") goTo(step + 1);
				if (event.key === "ArrowLeft") goTo(step - 1);
			}}
		>
			<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
				<p className="font-semibold text-ink/70 tabular-nums">
					Step {step + 1} of {tour.steps.length}
				</p>
				<div className="flex flex-wrap items-center gap-x-5 gap-y-2">
					<button
						type="button"
						onClick={() => {
							if (step >= last) setStep(0);
							setPlaying(!playing);
						}}
						aria-pressed={playing}
						className={textLink}
					>
						{playing ? "Pause" : "Play guided tour"}
					</button>
					<button
						type="button"
						onClick={() => {
							setStep(0);
							setPlaying(true);
						}}
						className={textLink}
					>
						Replay
					</button>
					<button type="button" onClick={() => goTo(last)} disabled={step === last} className={`${textLink} disabled:opacity-50`}>
						Skip to the end
					</button>
				</div>
			</div>
			<div aria-hidden="true" className="mt-2 h-1 rounded-full bg-ink/10">
				<div
					className="h-1 rounded-full bg-accent motion-safe:transition-[width] motion-safe:duration-200"
					style={{ width: `${((step + 1) / tour.steps.length) * 100}%` }}
				/>
			</div>

			<div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
				<div className="lg:col-span-5">
					<p ref={caption} aria-live="polite" className="text-xl leading-8 font-semibold text-balance">
						{current.caption}
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						{current.action ? (
							<button type="button" onClick={() => goTo(step + 1)} className={buttonPrimary}>
								{current.action}
							</button>
						) : (
							<button type="button" onClick={() => goTo(0)} className={buttonPrimary}>
								Start again
							</button>
						)}
						<button type="button" onClick={() => goTo(step - 1)} disabled={step === 0} className={`${buttonSecondary} disabled:opacity-50`}>
							Previous
						</button>
					</div>
					<p className="mt-6">
						<Link href={`/book?intent=tour&audience=${tour.audience}`} className={textLink}>
							Discuss this workflow
						</Link>
					</p>
				</div>
				<div className="lg:col-span-7">
					<Screen step={step} />
				</div>
			</div>

			<details className="mt-12 max-w-[65ch] border-t border-ink/10 pt-6">
				<summary className="cursor-pointer font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
					Read the whole tour as text
				</summary>
				<ol className="mt-4 list-decimal space-y-2 pl-6">
					{tour.steps.map((s) => (
						<li key={s.caption}>{s.caption}</li>
					))}
				</ol>
			</details>
		</div>
	);
}
