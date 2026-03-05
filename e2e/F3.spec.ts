import { expect, test } from "@playwright/test";

test("F3 图片审核页黄金路径", async ({ page }) => {
  await page.goto("/console/image");
  await expect(page.getByTestId("f3-image")).toBeVisible();
  await page.getByPlaceholder("输入图片 URL").fill("https://example.com/1.png");
  await page.getByRole("button", { name: "开始图片审核" }).click();
});
