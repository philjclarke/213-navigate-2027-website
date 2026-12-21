import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/*
 * Every slice example in the gallery (/brand/slices), so slices are checked
 * even before a page uses them in a particular way. The list comes from the
 * gallery's index, which reads published content.
 */
test("each slice example lays out and passes WCAG 2.1 AA", async ({ page }) => {
	test.setTimeout(120_000);
	await page.goto("/brand/slices");
	const examples = await page
		.locator("main a[href^='/brand/slices/']")
		.evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? ""));
	expect(examples.length, "examples in the gallery").toBeGreaterThan(0);

	const problems: string[] = [];
	for (const width of [320, 1440]) {
		await page.setViewportSize({ width, height: 900 });
		for (const href of examples) {
			await page.goto(href);
			const { scrollWidth, clientWidth } = await page.evaluate(() => ({
				scrollWidth: document.documentElement.scrollWidth,
				clientWidth: document.documentElement.clientWidth,
			}));
			if (scrollWidth > clientWidth) problems.push(`${href} at ${width}px: ${scrollWidth}px wide`);
			if ((await page.locator("h1").count()) !== 1) problems.push(`${href}: not exactly one H1`);

			const { violations } = await new AxeBuilder({ page })
				.include("[data-slice-example]")
				.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
				.analyze();
			for (const v of violations) problems.push(`${href} at ${width}px: ${v.id} (${v.nodes.length})`);
		}
	}
	expect(problems).toEqual([]);
});
