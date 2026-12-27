import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { pagePaths } from "../lib/pages";
import { scrollThrough } from "./pages";

// Compares every page with the approved design at three widths. Runs only with MOCK_URL set:
//   in the folder above web:  python -m http.server 8765
//   in web:  $env:MOCK_URL="http://localhost:8765/final-mock.html"; npx playwright test compare
// A page fails when more than 1% differs.
const MOCK = process.env.MOCK_URL;
// MOCK_COLOUR: the colour version (1 to 5) switched on in app/styles/colours.css
const COLOUR = Number(process.env.MOCK_COLOUR ?? 1);
const WIDTHS = [
  { name: "wide", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "phone", width: 375, height: 812 },
];

// drawn fresh each time, can never match
const MOVING = ".story, .scene";
// only in the design file, or only in the site
const HIDE = ".pal, nextjs-portal, form .note { display: none !important }";

async function settle(page: Page) {
  await page.addStyleTag({ content: HIDE });
  await scrollThrough(page);
  await page.evaluate(async () => {
    await document.fonts.ready;
    scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
}

test.skip(
  !MOCK,
  "set MOCK_URL to the address of final-mock.html to compare with the design",
);

for (const size of WIDTHS) {
  for (const address of pagePaths) {
    if (address === "/privacy") continue; // not in the design file
    test(`${address} at ${size.name} width looks like the design`, async ({
      browser,
    }, testInfo) => {
      if (address === "/") test.setTimeout(240_000); // the home story is 35 screens tall
      const context = await browser.newContext({
        viewport: size,
        reducedMotion: "reduce",
      });
      const name = `${address === "/" ? "home" : address.slice(1).replaceAll("/", "-")}-${size.name}.png`;

      const design = await context.newPage();
      // design file: pick Inter (its sixth font) and the colour version
      await design.addInitScript(
        (colour) => {
          localStorage.algowinFont = "5";
          localStorage.algowinPal = colour;
        },
        String(COLOUR - 1),
      );
      await design.goto(`${MOCK}#${address}`);
      await settle(design);
      const expected = testInfo.snapshotPath(name);
      fs.mkdirSync(path.dirname(expected), { recursive: true });
      await design.screenshot({
        path: expected,
        fullPage: true,
        mask: [design.locator(MOVING)],
      });
      await design.close();

      const site = await context.newPage();
      await site.goto(address);
      await settle(site);
      const actual = await site.screenshot({
        fullPage: true,
        mask: [site.locator(MOVING)],
      });
      await context.close();

      expect(actual).toMatchSnapshot(name, { maxDiffPixelRatio: 0.01 });
    });
  }
}
