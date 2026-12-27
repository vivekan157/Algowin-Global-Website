"use client";

import { useEffect } from "react";

// true after the first page: later mounts are page changes
let hasLoaded = false;

// Every page must end with <SiteEffects />, or its content stays hidden.
// Not in the layout: there it runs before the page has hydrated, and React reports a hydration error.
// Reveals .rv and data-in elements on scroll, and moves focus to the page after a page change.
export default function SiteEffects() {
  useEffect(() => {
    const app = document.getElementById("app");
    if (!app) return;
    if (hasLoaded) app.focus({ preventScroll: true });
    hasLoaded = true;

    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("in"),
        ),
      { threshold: 0.12 },
    );
    const watch = () =>
      app
        .querySelectorAll<HTMLElement>(".rv:not(.in),[data-in]:not(.in)")
        .forEach((el) => {
          el.querySelectorAll<HTMLElement>(".rise").forEach((part, i) =>
            part.style.setProperty("--i", String(i)),
          );
          seen.observe(el);
        });
    watch();
    // also watch content that arrives later (the home story has nothing to reveal)
    const added = new MutationObserver((changes) => {
      if (changes.some((c) => !(c.target as Element).closest?.(".story")))
        watch();
    });
    added.observe(app, { childList: true, subtree: true });
    return () => {
      seen.disconnect();
      added.disconnect();
    };
  }, []);

  return null;
}
