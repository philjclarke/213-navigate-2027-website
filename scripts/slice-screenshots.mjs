/*
 * Captures each slice variation from the slice gallery (/brand/slices) for
 * Prismic's slice picker. Run it against the local dev server, so figures
 * awaiting sign-off show (as they do in a Prismic preview):
 *
 *   node scripts/slice-screenshots.mjs [baseURL]
 *
 * Images go to .slice-screenshots/<slice_id>--<variation>.png (git-ignored).
 * Upload each with:
 *   npx prismic slice edit-variation <variation> --from-slice <slice_id> --screenshot <file>
 */
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3003";
const out = ".slice-screenshots";

// Sample Task has one variation and four panels: show the first panel.
const preferred = { "sample_task/default": "sample-task-college-exceptions" };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await mkdir(out, { recursive: true });

await page.goto(`${base}/brand/slices`);
const hrefs = await page
	.locator("main a[href^='/brand/slices/']")
	.evaluateAll((links) => links.map((a) => a.getAttribute("href")));

const done = new Set();
for (const href of hrefs) {
	await page.goto(base + href);
	const section = page.locator("[data-slice-example] [data-slice-type]").first();
	const type = await section.getAttribute("data-slice-type");
	const variation = await section.getAttribute("data-slice-variation");
	const key = `${type}/${variation}`;
	if (done.has(key) || (preferred[key] && !href.endsWith(preferred[key]))) continue;

	// Wait for fonts and photos, and hide the Next.js dev indicator.
	await page.evaluate(() => document.fonts.ready);
	await page.waitForFunction(() =>
		[...document.querySelectorAll("[data-slice-example] img")].every((img) => {
			img.loading = "eager";
			return img.complete && img.naturalWidth > 0;
		}),
	);
	await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
	const file = `${out}/${type}--${variation}.png`;
	await page.locator("[data-slice-example]").screenshot({ path: file, animations: "disabled" });
	done.add(key);
	console.log(file);
}

await browser.close();
