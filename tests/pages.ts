import type { Page } from "@playwright/test";
import { pagePaths } from "../lib/pages";

// mock: the same page in the design file (compare.spec.ts)
export const pages = pagePaths.map((path) => ({
  path,
  mock: path === "/privacy" ? null : `#${path}`,
}));

// Scroll the whole page so lazy pictures load. Repeated up to three times: a busy machine can miss an element.
export async function scrollThrough(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(async () => {
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    const waiting = () =>
      [
        ...document.querySelectorAll<HTMLElement>(
          ".rv:not(.in), [data-in]:not(.in)",
        ),
      ].some((el) => el.offsetParent !== null);
    for (let pass = 0; pass < 3 && (pass === 0 || waiting()); pass++)
      for (
        let y = 0;
        y < document.documentElement.scrollHeight;
        y += innerHeight / 2
      ) {
        scrollTo(0, y);
        await wait(80);
      }
    // wait up to 15 s for the pictures
    const pictures = [...document.images]
      .filter((img) => img.offsetParent !== null) // hidden pictures are never fetched
      .map(
        (img) =>
          img.complete ||
          new Promise((done) => (img.onload = img.onerror = done)),
      );
    await Promise.race([Promise.all(pictures), wait(15000)]);
  });
}
