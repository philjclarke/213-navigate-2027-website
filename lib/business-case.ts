/*
 * Business case arithmetic, from the brief's /business-case rules. Runs
 * only in the browser: figures are never sent, stored or logged.
 *
 * Every estimate can be a single number or a range ("8-12"). Results are
 * worked out at every combination of range ends, so each shows the
 * lowest and highest it could be. Negative results are shown, not hidden.
 */

export type Range = { low: number; high: number };
export type Inputs = {
	cases: Range;
	currentMinutes: Range;
	futureMinutes: Range;
	hourlyCost: Range;
	setupHours: Range;
	/** Optional, private: what the visitor would pay a year. */
	userCost?: Range;
	/** Optional: learners the cost covers. */
	learners?: Range;
};

/** "600", "8-12", "8–12" or "8 to 12" → a range; null if it isn't a number of 0 or more. */
export function parseRange(raw: string): Range | null {
	const text = raw.replace(/[£,\s]/g, "").replace(/to|–|—/gi, "-");
	const match = text.match(/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))?$/);
	if (!match) return null;
	const a = Number(match[1]);
	const b = match[2] === undefined ? a : Number(match[2]);
	return { low: Math.min(a, b), high: Math.max(a, b) };
}

type Values = { [K in keyof Inputs]-?: number };

/** The lowest and highest value of f over every combination of range ends. */
function across(inputs: Inputs, f: (v: Values) => number): Range {
	const keys = (Object.keys(inputs) as (keyof Inputs)[]).filter((k) => inputs[k]);
	let low = Infinity;
	let high = -Infinity;
	for (let mask = 0; mask < 1 << keys.length; mask++) {
		const v = {} as Values;
		keys.forEach((key, i) => {
			const range = inputs[key]!;
			v[key] = mask & (1 << i) ? range.high : range.low;
		});
		const result = f(v);
		low = Math.min(low, result);
		high = Math.max(high, result);
	}
	return { low, high };
}

export type Outputs = {
	grossHours: Range;
	netHours: Range;
	capacityValue: Range;
	balance?: Range;
	costPerLearner?: Range;
};

export function calculate(inputs: Inputs): Outputs {
	const gross = (v: Values) => (v.cases * (v.currentMinutes - v.futureMinutes)) / 60;
	const net = (v: Values) => gross(v) - v.setupHours;
	const value = (v: Values) => net(v) * v.hourlyCost;
	const hasLearners = inputs.learners && inputs.learners.low > 0;

	return {
		grossHours: across(inputs, gross),
		netHours: across(inputs, net),
		capacityValue: across(inputs, value),
		balance: inputs.userCost ? across(inputs, (v) => value(v) - v.userCost) : undefined,
		costPerLearner: inputs.userCost && hasLearners ? across(inputs, (v) => v.userCost / v.learners) : undefined,
	};
}
