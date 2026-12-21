/*
 * Health check scoring, from the brief's /health-check rules. Plain
 * functions with no server code, so the client component and tests can
 * both use them. The questions and their wording come from the Prismic
 * "assessment" document; only the arithmetic lives here.
 */

export const SETTINGS = [
	{ value: "College", label: "FE college" },
	{ value: "School", label: "School or trust" },
	{ value: "Council", label: "Council or local authority" },
] as const;
export type Setting = (typeof SETTINGS)[number]["value"];

export const ANSWERS = [
	{ value: "yes", label: "Yes, with evidence", points: 2 },
	{ value: "partly", label: "Partly", points: 1 },
	{ value: "no", label: "No", points: 0 },
	{ value: "unsure", label: "Unsure", points: 0 },
	{ value: "na", label: "Not applicable", points: null },
] as const;
export type AnswerValue = (typeof ANSWERS)[number]["value"];

export type Question = { question: string; action: string; elevate: boolean; setting: string };
export type Answer = { value: AnswerValue; reason?: string };

/** The five common questions, then the five for the chosen setting, in the editors' order. */
export function questionsFor(all: Question[], setting: Setting) {
	return [
		...all.filter((q) => q.setting === "Every setting"),
		...all.filter((q) => q.setting === setting),
	];
}

const points = (answer: Answer) => ANSWERS.find((a) => a.value === answer.value)?.points ?? null;

export type Result = {
	/** Fewer than five applicable answers: show actions only. */
	enoughAnswers: boolean;
	/** Checks answered "Yes, with evidence". */
	withEvidence: number;
	/** Checks that apply (Not applicable excluded). */
	applicable: number;
	/** round(100 × points / twice the applicable count). */
	score: number;
	/** Up to three actions: elevated first, then lowest score, then question order. */
	actions: { question: string; action: string; answer: AnswerValue }[];
};

export function scoreHealthCheck(questions: Question[], answers: (Answer | undefined)[]): Result {
	const rows = questions.map((q, index) => {
		const answer = answers[index];
		return { q, index, answer, points: answer ? points(answer) : null };
	});
	const counted = rows.filter((row) => row.points !== null);
	const total = counted.reduce((sum, row) => sum + (row.points ?? 0), 0);
	const applicable = counted.length;

	const actions = counted
		.filter((row) => (row.points ?? 0) < 2)
		.sort(
			(a, b) =>
				Number(b.q.elevate) - Number(a.q.elevate) || (a.points ?? 0) - (b.points ?? 0) || a.index - b.index,
		)
		.slice(0, 3)
		.map((row) => ({ question: row.q.question, action: row.q.action, answer: row.answer?.value ?? "unsure" }));

	return {
		enoughAnswers: applicable >= 5,
		withEvidence: counted.filter((row) => row.points === 2).length,
		applicable,
		score: applicable ? Math.round((100 * total) / (2 * applicable)) : 0,
		actions,
	};
}
