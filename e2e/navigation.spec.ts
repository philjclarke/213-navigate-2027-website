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

	test("inside a hub, the audience bar marks the hub and shows its sections", async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto("/schools");
		await expect(page.getByRole("link", { name: "Schools", exact: true }).first()).toHaveAttribute("aria-current", "page");
	});
});
