import { expect, test } from "@playwright/test";

test("F4 规则管理页黄金路径", async ({ page }) => {
  await page.goto("/console/rules");
  await expect(page.getByTestId("f4-rules")).toBeVisible();
  await page.getByPlaceholder("Pattern").fill("兼职");
  await page.getByPlaceholder("Action").fill("block");
  await page.getByRole("button", { name: "新增规则" }).click();
});
