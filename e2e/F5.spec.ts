import { expect, test } from "@playwright/test";

test("F5 案例回放 30 帧播放", async ({ page }) => {
  await page.goto("/replay/demo-case");
  await expect(page.getByTestId("f5-replay-page")).toBeVisible();
  await page.getByTestId("replay-controls").getByRole("button").first().click();
  await expect.poll(async () => Number((await page.getByTestId("replay-frame").innerText()).replace(/\D/g, ""))).toBeGreaterThanOrEqual(30);
});
