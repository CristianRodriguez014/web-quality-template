
import { test, expect } from "@playwright/test";

test("homepage displays the main title", async ({ page }) => {
    await page.goto("/");

    await expect(
        page.getByRole("heading", {
            name: "Web Quality Template",
            level: 1,
        })
    ).toBeVisible();
});

test("button displays the interaction message", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", {
        name: "Test interaction",
    }).click();

    await expect(page.locator("#result")).toHaveText(
        "The interaction works correctly!"
    );
});
