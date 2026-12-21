import { expect, test } from "@playwright/test";

/* Breadcrumbs: on every page below home except forms, ending in the current page. */
test("a hub's trail is Home then the hub", async ({ page }) => {
	await page.goto("/colleges");
	const trail = page.getByRole("navigation", { name: "Breadcrumb" });
	await expect(trail.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
	await expect(trail.locator("[aria-current=page]")).toHaveText("FE colleges");
});

test("a shared page keeps the visitor's audience in its trail", async ({ page }) => {
	await page.goto("/placements?audience=schools");
	const trail = page.getByRole("navigation", { name: "Breadcrumb" });
	await expect(trail.getByRole("link", { name: "Schools" })).toHaveAttribute("href", "/schools");
	await page.goto("/placements");
	await expect(trail.getByRole("link")).toHaveCount(1);
});

test("an article's trail goes through Insights", async ({ page }) => {
	await page.goto("/insights");
	await page.locator("main a[href^='/insights/']").first().click();
	const trail = page.getByRole("navigation", { name: "Breadcrumb" });
	await expect(trail.getByRole("link", { name: "Insights" })).toHaveAttribute("href", "/insights");
});

for (const path of ["/", "/contact", "/health-check"]) {
	test(`${path} has no breadcrumb`, async ({ page }) => {
		await page.goto(path);
		await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toHaveCount(0);
	});
}

test("a shared page takes the visitor's audience colour for its actions", async ({ page }) => {
	await page.goto("/placements?audience=colleges");
	await expect(page.locator("main [data-audience=colleges]").first()).toBeAttached();
	await page.goto("/placements");
	await expect(page.locator("main [data-audience]")).toHaveCount(0);
});
