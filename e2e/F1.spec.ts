import { expect, test } from "@playwright/test";

test("F1 三栏工作台首屏与实时响应", async ({ page }) => {
  await page.goto("/console/workbench");
  const start = Date.now();
  await page.reload();
  await expect(page.getByTestId("f1-workbench")).toBeVisible();
  expect(Date.now() - start).toBeLessThan(2000);

  await page.getByTestId("agent-cmd-input").fill("生成规则");
  const sseStart = Date.now();
  await page.getByTestId("agent-run-btn").click();
  await expect(page.getByTestId("agent-timeline").locator("div").first()).toBeVisible();
  expect(Date.now() - sseStart).toBeLessThanOrEqual(500);
});
