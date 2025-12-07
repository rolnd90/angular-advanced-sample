import { test, expect } from '@playwright/test';


test('Page has title', async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/angular-advanced-sample/);
});

test('Working menu', async ({ page }) => {
  await page.goto("/");

  await page.getByText("Click here to load navigator panel!").click();
  await expect(page.getByText("Facade Sample")).toBeVisible();
});
