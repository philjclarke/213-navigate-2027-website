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
	"/compliance",
	"/compliance/dashboard",
	"/colleges/industry-placements",
	"/schools/licences",
	"/councils/programmes",
	"/progression",
	"/compare",
	"/trust",
	"/about",
	"/brand",
	"/brand/slices",
	"/insights",
	"/resources",
	"/academy",
	"/book",
	"/book?audience=schools&intent=tour",
	"/contact",
	"/business-case",
	"/search",
	"/search?q=placement",
	"/tour/principal",
	"/tour/school",
	"/tour/student",
	"/tour/council",
	"/tour/mat",
	"/campaigns/t-level",
	"/insights?topic=local-authorities&nation=scotland",
	"/insights/the-last-shift-is-a-poor-time-to-discover-a-missing-objective",
];

/** The brief asks to prototype at 360, 768 and 1440 and test down to 320. */
export const widths = [320, 375, 768, 1440];
