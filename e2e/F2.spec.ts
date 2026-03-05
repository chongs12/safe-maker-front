import { expect, test } from "@playwright/test";

test("F2 批量审核页黄金路径", async ({ page }) => {
  await page.goto("/console/batch");
  await expect(page.getByTestId("f2-batch")).toBeVisible();
  await page.getByPlaceholder("粘贴多条内容，换行分隔").fill("a\nb\nc");
  await page.getByRole("button", { name: "提交批量审核" }).click();
});
