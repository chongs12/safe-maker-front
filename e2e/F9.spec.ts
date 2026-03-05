import { expect, test } from "@playwright/test";

test("F9 AI 规则助手黄金路径", async ({ page }) => {
  await page.goto("/console/ai-rules");
  await expect(page.getByTestId("f9-ai-rules")).toBeVisible();
  await page.getByRole("button", { name: "生成候选规则" }).click();
});
