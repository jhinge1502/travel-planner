import { test, expect } from "@playwright/test";

test("create a trip via form and verify it appears on dashboard", async ({
  page,
}) => {
  // Start on the dashboard — seed data shows at least one trip
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Your Trips");

  // Navigate to the new trip form
  await page.click('a[href="/new-trip"]');
  await expect(page.locator("h1")).toContainText("New Trip");

  // Fill in the trip form
  const tripName = "Weekend in Paris";
  await page.fill('input[placeholder="e.g., Summer in Barcelona"]', tripName);
  await page.fill('input[placeholder="e.g., Barcelona, Spain"]', "Paris, France");

  // Fill date fields by label
  const dateInputs = page.locator('input[type="date"]');
  await dateInputs.nth(0).fill("2026-06-01");
  await dateInputs.nth(1).fill("2026-06-05");

  await page.fill('input[placeholder="e.g., 2000"]', "2000");

  // Submit the form
  await page.click('button[type="submit"]');

  // Should redirect to the new trip's overview page
  await expect(page).toHaveURL(/\/trip\/.+/, { timeout: 10000 });
  await expect(page.locator("h1")).toContainText(tripName);

  // Go back to the dashboard and verify the trip card is there
  await page.click('a[href="/"]');
  await expect(page.getByText(tripName)).toBeVisible();
  await expect(page.getByText("Paris, France")).toBeVisible();
});
