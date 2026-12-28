import { expect, test } from "@playwright/test";
import { pagePaths } from "../lib/pages";
import { scrollThrough } from "./pages";

for (const path of pagePaths) {
  test(`${path} works`, async ({ page }) => {
    if (path === "/") test.slow(); // the home story is 12 screens tall
    const errors: string[] = [];
    page.on(
      "console",
      (message) => message.type() === "error" && errors.push(message.text()),
    );
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("#app h1")).toHaveCount(1);

    await scrollThrough(page);
    await page.waitForLoadState("networkidle");

    const broken = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLImageElement>("#app img")]
        .filter(
          (img) =>
            img.offsetParent !== null &&
            (!img.complete || img.naturalWidth === 0),
        )
        .map((img) => img.src),
    );
    expect(broken, "pictures that did not load").toEqual([]);

    // a page without <SiteEffects /> leaves these hidden
    await expect(
      page.locator(
        "#app .rv:not(.in):visible, #app [data-in]:not(.in):visible",
      ),
      "elements still waiting for the scroll reveal",
    ).toHaveCount(0);

    expect(errors, "errors in the browser console").toEqual([]);
  });
}

test("an unknown address shows the not found page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This page does not exist.");
});

// ?nogl: the point version, no graphics chip needed
test("the home story follows the word list", async ({ page }) => {
  await page.goto("/?nogl");
  const story = page.locator(".story");
  await expect(story).toHaveAttribute("data-step", "0");
  await page.locator(".story .words button", { hasText: "Telecom" }).click();
  await expect(story).toHaveAttribute("data-step", "2", { timeout: 15_000 });
  await expect(page.locator(".story .say > .on small")).toHaveText(
    "Telecom: pole loading",
  );
  await expect(
    page.locator(".story .words button", { hasText: "Telecom" }),
  ).toHaveAttribute("aria-current", "step");
});
