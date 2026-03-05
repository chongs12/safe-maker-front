import { expect, test } from "@playwright/test";

test("F11 服务健康页黄金路径", async ({ page }) => {
  await page.goto("/console/health");
  await expect(page.getByTestId("f11-health")).toBeVisible();
  await expect(page.getByText("api-gateway")).toBeVisible();
});
