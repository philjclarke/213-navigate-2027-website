import { expect, test } from "@playwright/test";

test.describe("keyboard and navigation", () => {
	test("the skip link moves focus to the main content", async ({ page }) => {
		await page.goto("/colleges");
		await page.keyboard.press("Tab");
		const skip = page.getByRole("link", { name: /skip to/i });
		await expect(skip).toBeFocused();
		await page.keyboard.press("Enter");
		await expect(page.locator("main#main")).toBeFocused();
	});

	test("the mobile menu opens, and Escape closes it and returns focus", async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto("/");
		const button = page.getByRole("button", { name: "Menu" });
		await button.click();
		await expect(button).toHaveAttribute("aria-expanded", "true");
		await page.keyboard.press("Escape");
		await expect(button).toHaveAttribute("aria-expanded", "false");
		await expect(button).toBeFocused();
	});

	test("an audience menu opens its sections, marks the hub, and closes with Escape", async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto("/schools");
		const button = page.getByRole("button", { name: "Schools", exact: true });
		await button.click();
		await expect(button).toHaveAttribute("aria-expanded", "true");
		const menu = page.locator(`#${await button.getAttribute("aria-controls")}`);
		await expect(menu.getByRole("link", { name: "Schools overview" })).toHaveAttribute("aria-current", "page");
		await expect(menu.getByRole("list", { name: "Schools sections" }).getByRole("link").first()).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(button).toHaveAttribute("aria-expanded", "false");
		await expect(button).toBeFocused();
	});

	test("tabbing out of an audience menu closes it", async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto("/");
		const button = page.getByRole("button", { name: "Colleges", exact: true });
		await button.focus();
		await page.keyboard.press("Enter");
		await expect(button).toHaveAttribute("aria-expanded", "true");
		const links = await page.locator(`#${await button.getAttribute("aria-controls")} a`).count();
		for (let i = 0; i <= links; i++) await page.keyboard.press("Tab");
		await expect(button).toHaveAttribute("aria-expanded", "false");
	});
});
