import { chromium, expect, test } from "@playwright/test";

const fixtureUrl = "https://qase-cdp.test/";
const fixtureHtml = `<!doctype html>
<meta charset="utf-8">
<title>Remote Chromium fixture</title>
<button type="button">Save draft</button>
<p role="status">Draft ready</p>
<script>
  document.querySelector("button").addEventListener("click", () => {
    document.querySelector('[role="status"]').textContent = "Draft saved";
  });
</script>`;

test("records evidence from a remote Chromium page", async ({}, testInfo) => {
  const endpoint = process.env.BROWSER_CDP_URL;
  if (!endpoint) {
    throw new Error(
      "Set BROWSER_CDP_URL to a browser-level CDP WebSocket URL.",
    );
  }

  const browser = await test.step("Attach to remote Chromium", async () => {
    try {
      return await chromium.connectOverCDP(endpoint, { timeout: 15_000 });
    } catch {
      throw new Error("Could not attach to the remote Chromium endpoint.");
    }
  });

  try {
    const context = await browser.newContext();
    try {
      await context.route(fixtureUrl, (route) =>
        route.fulfill({ contentType: "text/html", body: fixtureHtml }),
      );
      const page = await context.newPage();

      await test.step("Verify the synthetic draft action", async () => {
        await page.goto(fixtureUrl);
        await page.getByRole("button", { name: "Save draft" }).click();
        await expect(page.getByRole("status")).toHaveText("Draft saved");
      });

      await test.step("Attach screenshot evidence", async () => {
        await testInfo.attach("draft-saved", {
          body: await page.screenshot(),
          contentType: "image/png",
        });
      });
    } finally {
      await context.close();
    }
  } finally {
    await browser.close();
  }
});
