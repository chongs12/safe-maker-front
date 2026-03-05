import { expect, test } from "@playwright/test";

test("F6 审计日志页黄金路径", async ({ page }) => {
  await page.goto("/console/audits");
  await expect(page.getByTestId("f6-audits")).toBeVisible();
  await page.getByPlaceholder("user_id").fill("u_1");
});
