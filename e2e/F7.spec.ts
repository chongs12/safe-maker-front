import { expect, test } from "@playwright/test";

test("F7 版本中心黄金路径", async ({ page }) => {
  await page.goto("/console/versions");
  await expect(page.getByTestId("f7-versions")).toBeVisible();
  await page.getByRole("button", { name: "导出版本" }).click();
});
