import { test, expect } from "@playwright/test";

test.skip("placeholder e2e test", async ({ page }) => {
  await page.goto("/");
  expect(page).toBeTruthy();
});
