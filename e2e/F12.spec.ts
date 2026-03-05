import { expect, test } from "@playwright/test";

test("F12 链路追踪页黄金路径", async ({ page }) => {
  await page.goto("/console/tracing");
  await expect(page.getByTestId("f12-tracing")).toBeVisible();
  await page.getByPlaceholder("request_id").fill("trace_1");
});
