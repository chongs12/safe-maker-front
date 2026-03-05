import { expect, test } from "@playwright/test";

test("F10 监控总览黄金路径", async ({ page }) => {
  await page.goto("/console/monitor");
  await expect(page.getByTestId("f10-monitor")).toBeVisible();
  await expect(page.getByTestId("metric-chart")).toBeVisible();
});
