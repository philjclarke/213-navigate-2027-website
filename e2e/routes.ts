/**
 * Published pages the checks visit. They depend on live Prismic content: if
 * a document is renamed or unpublished, update this list.
 */
export const routes = [
	"/",
	"/colleges",
	"/schools",
	"/councils",
	"/placements",
	"/trust",
	"/about",
	"/brand",
	"/brand/slices",
	"/insights/the-last-shift-is-a-poor-time-to-discover-a-missing-objective",
];

/** The brief asks to prototype at 360, 768 and 1440 and test down to 320. */
export const widths = [320, 375, 768, 1440];
