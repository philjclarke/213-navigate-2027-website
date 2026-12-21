"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
	ANSWERS,
	SETTINGS,
	questionsFor,
	scoreHealthCheck,
	type Answer,
	type AnswerValue,
	type Question,
	type Setting,
} from "@/lib/health-check";
import { buttonPrimary, buttonSecondary, textLink } from "@/components/styles";

/*
 * The health check, one screen at a time: pick a setting, answer ten
 * questions (with progress, Back and Start again), check the answers,
 * then see the results. Answers live only in this component's state:
 * nothing is sent, stored or logged, and a reload starts again.
 *
 * Results follow the brief: no pass mark, actions for weak answers, and a
 * printable record with the date, version, answers and limitations.
 */

type Step = { kind: "setting" } | { kind: "question"; index: number } | { kind: "review" } | { kind: "results" };
type Props = { questions: Question[]; version: string; title: string };

const LIMITATION = "This is a self-assessment and cannot certify compliance.";
const answerLabel = (value: AnswerValue) => ANSWERS.find((a) => a.value === value)?.label ?? value;

export function HealthCheck({ questions: all, version, title }: Props) {
	const [step, setStep] = useState<Step>({ kind: "setting" });
	const [setting, setSetting] = useState<Setting | null>(null);
	const [answers, setAnswers] = useState<(Answer | undefined)[]>([]);
	const [fromReview, setFromReview] = useState(false);
	const [error, setError] = useState("");
	const heading = useRef<HTMLHeadingElement>(null);
	const moved = useRef(false);

	const questions = setting ? questionsFor(all, setting) : [];

	// Move focus to each new screen's heading, but not on first load.
	useEffect(() => {
		if (moved.current) heading.current?.focus();
		moved.current = true;
	}, [step]);

	const go = (next: Step) => {
		setError("");
		setStep(next);
	};

	const restart = () => {
		setSetting(null);
		setAnswers([]);
		setFromReview(false);
		go({ kind: "setting" });
	};

	const headingClass = "text-2xl leading-8 font-semibold focus:outline-none md:text-3xl md:leading-10";
	const restartButton = (
		<button type="button" onClick={restart} className={textLink}>
			Start again
		</button>
	);

	if (all.length === 0) {
		return <p className="text-ink/80">The questions aren’t published yet.</p>;
	}

	if (step.kind === "setting") {
		return (
			<form
				onSubmit={(event) => {
					event.preventDefault();
					const value = new FormData(event.currentTarget).get("setting") as Setting | null;
					if (!value) return setError("Choose your setting.");
					if (value !== setting) setAnswers([]);
					setSetting(value);
					go({ kind: "question", index: 0 });
				}}
				noValidate
			>
				<fieldset aria-describedby={error ? "step-error" : undefined}>
					<legend>
						<h2 ref={heading} tabIndex={-1} className={headingClass}>
							Pick your setting
						</h2>
					</legend>
					{error && <ErrorText>{error}</ErrorText>}
					<div className="mt-6 space-y-3">
						{SETTINGS.map((s) => (
							<Choice key={s.value} name="setting" value={s.value} defaultChecked={setting === s.value}>
								{s.label}
							</Choice>
						))}
					</div>
				</fieldset>
				<button type="submit" className={`${buttonPrimary} mt-8`}>
					Start
				</button>
			</form>
		);
	}

	if (step.kind === "question") {
		const { index } = step;
		const question = questions[index];
		const current = answers[index];
		const last = index === questions.length - 1;

		return (
			<form
				key={index}
				onSubmit={(event) => {
					event.preventDefault();
					const form = new FormData(event.currentTarget);
					const value = form.get("answer") as AnswerValue | null;
					const reason = String(form.get("reason") ?? "").trim();
					if (!value) return setError("Choose an answer.");
					if (value === "na" && !reason) return setError("Say why this doesn’t apply.");
					const next = [...answers];
					next[index] = value === "na" ? { value, reason } : { value };
					setAnswers(next);
					if (fromReview || last) {
						setFromReview(false);
						go({ kind: "review" });
					} else go({ kind: "question", index: index + 1 });
				}}
				noValidate
			>
				<p className="font-semibold text-ink/70 tabular-nums">
					Question {index + 1} of {questions.length}
				</p>
				<div aria-hidden="true" className="mt-2 h-1 rounded-full bg-ink/10">
					<div className="h-1 rounded-full bg-accent" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
				</div>
				<fieldset className="mt-8" aria-describedby={error ? "step-error" : undefined}>
					<legend>
						<h2 ref={heading} tabIndex={-1} className={headingClass}>
							{question.question}
						</h2>
					</legend>
					{error && <ErrorText>{error}</ErrorText>}
					<QuestionChoices current={current} />
				</fieldset>
				<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
					<button type="submit" className={buttonPrimary}>
						{fromReview || last ? "Check your answers" : "Continue"}
					</button>
					<button
						type="button"
						onClick={() => go(index === 0 ? { kind: "setting" } : { kind: "question", index: index - 1 })}
						className={buttonSecondary}
					>
						Back
					</button>
					{restartButton}
				</div>
			</form>
		);
	}

	if (step.kind === "review") {
		return (
			<div>
				<h2 ref={heading} tabIndex={-1} className={headingClass}>
					Check your answers
				</h2>
				<p className="mt-2 text-ink/80">
					Setting: {SETTINGS.find((s) => s.value === setting)?.label}.{" "}
					<button type="button" onClick={() => go({ kind: "setting" })} className={textLink}>
						Change<span className="sr-only"> setting</span>
					</button>
				</p>
				<AnswerList
					questions={questions}
					answers={answers}
					onChange={(index) => {
						setFromReview(true);
						go({ kind: "question", index });
					}}
				/>
				<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
					<button type="button" onClick={() => go({ kind: "results" })} className={buttonPrimary}>
						See your results
					</button>
					{restartButton}
				</div>
			</div>
		);
	}

	const result = scoreHealthCheck(questions, answers);
	const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

	return (
		<div>
			<div className="hidden print:block">
				<p className="text-2xl font-semibold">{title}</p>
				<p className="mt-2">
					Completed {today}
					{version && <> · Version {version}</>} · {SETTINGS.find((s) => s.value === setting)?.label}
				</p>
			</div>

			<h2 ref={heading} tabIndex={-1} className={`${headingClass} print:mt-6`}>
				{result.enoughAnswers
					? `Evidence available for ${result.withEvidence} of ${result.applicable} checks`
					: "More information needed"}
			</h2>
			{result.enoughAnswers && (
				<p className="mt-3 text-lg tabular-nums">
					Self-assessment score: <strong>{result.score}%</strong>
				</p>
			)}
			<p className="mt-3 text-ink/80">{LIMITATION}</p>

			<section aria-labelledby="actions-title" className="mt-10">
				<h3 id="actions-title" className="text-xl font-semibold">
					Actions
				</h3>
				{result.actions.length > 0 ? (
					<ol className="mt-4 space-y-4">
						{result.actions.map((item) => (
							<li key={item.question} className="border-l-4 border-accent pl-4">
								<p className="font-semibold">{item.action}</p>
								<p className="mt-1 text-[0.9375rem] leading-6 text-ink/70">
									{item.question} You answered: {answerLabel(item.answer)}.
								</p>
							</li>
						))}
					</ol>
				) : (
					<p className="mt-4">Every check that applies has evidence.</p>
				)}
			</section>

			<div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 print:hidden">
				<Link href="/book?intent=health-review" className={buttonPrimary}>
					Ask for a free specialist review
				</Link>
				<button type="button" onClick={() => window.print()} className={buttonSecondary}>
					Download or print
				</button>
				<button type="button" onClick={() => go({ kind: "review" })} className={textLink}>
					Change your answers
				</button>
				{restartButton}
			</div>

			<section aria-label="Your answers" className="hidden print:mt-10 print:block">
				<h3 className="text-xl font-semibold">Your answers</h3>
				<AnswerList questions={questions} answers={answers} />
				<p className="mt-6">Take the health check again: {location.origin}/health-check</p>
			</section>
		</div>
	);
}

function QuestionChoices({ current }: { current?: Answer }) {
	const [value, setValue] = useState<AnswerValue | undefined>(current?.value);
	return (
		<div className="mt-6 space-y-3">
			{ANSWERS.map((answer) => (
				<Choice
					key={answer.value}
					name="answer"
					value={answer.value}
					defaultChecked={current?.value === answer.value}
					onChange={() => setValue(answer.value)}
				>
					{answer.label}
				</Choice>
			))}
			{value === "na" && (
				<div className="pt-2 pl-9">
					<label htmlFor="reason" className="block font-semibold">
						Why doesn’t this apply?
					</label>
					<textarea
						id="reason"
						name="reason"
						rows={3}
						maxLength={500}
						defaultValue={current?.reason}
						className="mt-2 block w-full rounded-md border border-ink/40 bg-white px-4 py-3 focus-visible:border-ink focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ink"
					/>
				</div>
			)}
		</div>
	);
}

function Choice({
	name,
	value,
	defaultChecked,
	onChange,
	children,
}: {
	name: string;
	value: string;
	defaultChecked?: boolean;
	onChange?: () => void;
	children: React.ReactNode;
}) {
	return (
		<label className="flex cursor-pointer items-center gap-3 rounded-md border border-ink/20 px-4 py-3 has-checked:border-ink has-checked:bg-ink/5 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
			<input type="radio" name={name} value={value} defaultChecked={defaultChecked} onChange={onChange} className="size-5 shrink-0 accent-ink focus:outline-none" />
			{children}
		</label>
	);
}

function AnswerList({
	questions,
	answers,
	onChange,
}: {
	questions: Question[];
	answers: (Answer | undefined)[];
	onChange?: (index: number) => void;
}) {
	return (
		<dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
			{questions.map((question, index) => {
				const answer = answers[index];
				return (
					<div key={question.question} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[1fr_12rem_auto]">
						<dt>{question.question}</dt>
						<dd className="font-semibold">
							{answer ? answerLabel(answer.value) : "Not answered"}
							{answer?.reason && <span className="block font-normal text-ink/70">{answer.reason}</span>}
						</dd>
						{onChange && (
							<dd>
								<button type="button" onClick={() => onChange(index)} className={textLink}>
									Change<span className="sr-only">: {question.question}</span>
								</button>
							</dd>
						)}
					</div>
				);
			})}
		</dl>
	);
}

function ErrorText({ children }: { children: React.ReactNode }) {
	return (
		<p id="step-error" role="alert" className="mt-3 font-semibold text-status-red">
			<span className="sr-only">Error: </span>
			{children}
		</p>
	);
}
