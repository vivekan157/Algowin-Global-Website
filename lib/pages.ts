import { telecomServices } from "../content/telecom";

// add every new page here (the sitemap and the tests use it)
export const pagePaths = [
  "/",
  "/telecom",
  ...telecomServices.map((s) => `/telecom/${s.key}`),
  "/gis",
  "/bim",
  "/ai",
  "/technology",
  "/technology/telecom",
  "/technology/gis",
  "/about",
  "/careers",
  "/how",
  "/demo",
  "/privacy",
];
