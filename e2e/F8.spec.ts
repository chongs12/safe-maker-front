import { expect, test } from "@playwright/test";

test("F8 Prompt 策略中心黄金路径", async ({ page }) => {
  await page.goto("/console/prompts");
  await expect(page.getByTestId("f8-prompts")).toBeVisible();
  await page.getByPlaceholder("scene").fill("ugc");
});
