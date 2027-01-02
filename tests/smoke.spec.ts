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

test("the old address of a telecom service opens it on the Telecom page", async ({
  page,
}) => {
  await page.goto("/telecom/pla");
  await expect(page).toHaveURL(/\/telecom#pla$/);
  await expect(page.locator("#app .biz-row.on b").last()).toHaveText("PLA");
  await expect(page.locator("#app .biz-row.on").last()).toBeInViewport();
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

test("the colour version stays on other pages and after a reload", async ({
  page,
}) => {
  await page.goto("/?nogl");
  const button = page.getByRole("button", { name: "Version 2" });
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await page.goto("/gis");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "daylight");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(232, 240, 251)",
  );
  await page.goto("/?nogl");
  await expect(button).toHaveAttribute("aria-pressed", "true");
});

test("the mixed version is blue on top and light below", async ({ page }) => {
  await page.goto("/?nogl");
  await page.getByRole("button", { name: "Mixed" }).click();
  const blue = "rgb(8, 40, 107)";
  const light = "rgb(232, 240, 251)";
  await expect(page.locator(".stage")).toHaveCSS("background-color", blue);
  await expect(page.locator("body")).toHaveCSS("background-color", light);
  await page.goto("/gis");
  await expect(page.locator(".sv-top")).toHaveCSS("background-color", blue);
  await expect(page.locator("#app > .hb").first()).toHaveCSS(
    "background-color",
    light,
  );
});

// the whole window must fade as one (app/template.tsx, and the name on <html> in app/layout.tsx)
test("a page change fades the new page in over the old one", async ({
  page,
}) => {
  await page.goto("/gis");
  await page.evaluate(() => {
    const seen = new Set<string>();
    Object.assign(window, { seen });
    const look = () => {
      for (const animation of document.getAnimations())
        seen.add((animation as CSSAnimation).animationName);
      requestAnimationFrame(look);
    };
    look();
  });
  await page.locator('nav a[href="/bim"]').first().click();
  await expect(page).toHaveURL(/\/bim$/);
  await expect
    .poll(() =>
      page.evaluate(() => [
        ...(window as unknown as { seen: Set<string> }).seen,
      ]),
    )
    .toContain("page-fade");
});

test("every section stands on the same lines as the floating menu, and is visible when it reaches the top", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1536, height: 832 });
  for (const path of ["/telecom", "/about", "/technology", "/careers"]) {
    await page.goto(path);
    const sections = page.locator(".hb > section");
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(700); // the menu takes 0.5 s to become a capsule
    for (let i = 0; i < (await sections.count()); i++) {
      // offsetTop: the place on the page without the shifts that follow the scroll
      await sections.nth(i).evaluate((section: HTMLElement) => {
        const sheet = section.offsetParent as HTMLElement;
        scrollTo({
          top: section.offsetTop + (sheet?.offsetTop ?? 0),
          behavior: "instant",
        });
      });
      await page.waitForTimeout(100);
      const found = await sections.nth(i).evaluate((section) => {
        const left = (selector: string, from: ParentNode) => {
          const el = from.querySelector(selector);
          return el && Math.round(el.getBoundingClientRect().left);
        };
        const flipped = section.querySelector(".flip");
        return {
          opacity: getComputedStyle(section.querySelector(".wrap")!).opacity,
          first: left(flipped ? ".biz-stage" : ".biz-head, .cta2", section),
          second: left(
            flipped
              ? ".biz-col"
              : ".biz-stage, dl.rv, form, .cta2 .wipe, .job summary > :nth-child(2)",
            section,
          ),
          menu: left("nav", document),
        };
      });
      expect(found, `${path}, section ${i + 1}`).toEqual({
        opacity: "1",
        first: 77,
        second: 799,
        menu: 77,
      });
    }
  }
});

test("the list and its picture card start and end on the same lines, and the picture shows whole", async ({
  page,
}) => {
  // ?nogl: this test needs no 3D
  for (const path of ["/?nogl", "/telecom", "/gis", "/technology"]) {
    await page.goto(path);
    for (const width of [1100, 1536, 1920]) {
      await page.setViewportSize({ width, height: 832 });
      const sides = await page.locator(".biz").evaluateAll((lists) =>
        lists.map((list) => {
          // offsets: the place without the shifts that follow the scroll
          const [text, card] = [".biz-col", ".biz-stage"].map((side) =>
            list.querySelector<HTMLElement>(side)!,
          );
          const last = list.querySelector(".biz-list li:last-child")!;
          const frame = list.querySelector<HTMLElement>(".sv-pic")!;
          const shape = frame.offsetWidth / frame.offsetHeight;
          return [
            card.offsetTop - text.offsetTop,
            card.offsetHeight - text.offsetHeight,
            Math.round(
              last.getBoundingClientRect().bottom -
                text.getBoundingClientRect().bottom,
            ),
            shape > 1.24 && shape < 1.51, // the pictures are made for 5:4 to 3:2
          ];
        }),
      );
      expect(sides.length).toBeGreaterThan(0);
      for (const side of sides)
        expect(side, `${path} at ${width}`).toEqual([0, 0, 0, true]);
    }
  }
});
