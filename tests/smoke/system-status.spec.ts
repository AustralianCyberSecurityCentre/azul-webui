import { expect, test } from "@playwright/test";

test("System status polling detects a pause, recovers from errors and resumes", async ({
  page,
}) => {
  await page.clock.install();
  let state: "healthy" | "paused" | "unavailable" | "readonly" = "healthy";
  await page.route("**/api/v0/status*", async (route) => {
    if (state === "unavailable") {
      await route.fulfill({ status: 503, json: { message: "Unavailable" } });
      return;
    }
    await route.fulfill({
      json: {
        read_only: state !== "healthy",
        statuses:
          state === "paused"
            ? [{ type: "plugins_paused", reason: "restore" }]
            : [],
      },
    });
  });
  const initial = page.waitForResponse("**/api/v0/status*");
  await page.goto("/pages/binaries/upload");
  await initial;

  const restore = page.getByText("Plugin processing is temporarily paused.", {
    exact: false,
  });
  const unavailable = page.getByText("Unable to retrieve Azul system status.", {
    exact: false,
  });
  const readonly = page.getByText("Azul is in a read-only state.", {
    exact: false,
  });
  const upload = page.locator("#upload-button button");
  await expect(upload).toBeEnabled();
  await expect(restore).toHaveCount(0);

  state = "paused";
  await page.clock.fastForward(60_000);
  await expect(restore).toBeVisible();
  await expect(upload).toBeDisabled();
  await expect(readonly).toHaveCount(0);

  state = "unavailable";
  await page.clock.fastForward(60_000);
  await expect(unavailable).toBeVisible();
  await expect(restore).toBeVisible();

  state = "readonly";
  await page.clock.fastForward(60_000);
  await expect(readonly).toBeVisible();
  await expect(unavailable).toHaveCount(0);
  await expect(restore).toHaveCount(0);

  state = "healthy";
  await page.clock.fastForward(60_000);
  await expect(readonly).toHaveCount(0);
  await expect(restore).toHaveCount(0);
  await expect(upload).toBeEnabled();
});
