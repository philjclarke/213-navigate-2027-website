import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "./routes";

/* WCAG 2.1 AA, checked by axe at a phone and a desktop width. */
for (const width of [375, 1440]) {
	test.describe(`at ${width}px`, () => {
		test.use({ viewport: { width, height: 900 } });

		for (const route of routes) {
			test(`${route} has no WCAG 2.1 AA violations`, async ({ page }) => {
				await page.goto(route);
				const results = await new AxeBuilder({ page })
					.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
					.analyze();
				const summary = results.violations.map(
					(v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`,
				);
				expect(summary).toEqual([]);
			});
		}
	});
}
