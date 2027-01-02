"use client";

import { useSyncExternalStore } from "react";
import { versions } from "@/content/themes";

// For comparing colour versions. Remove it from app/page.tsx once one is chosen.

const root = () => document.documentElement;
const listen = (changed: () => void) => {
  addEventListener("resize", changed);
  return () => removeEventListener("resize", changed);
};

export default function ThemeSwitch() {
  const current = useSyncExternalStore(
    listen,
    () => root().dataset.theme,
    () => versions[0].theme,
  );

  function choose(theme: string) {
    root().dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme); // read in app/layout.tsx
    } catch {
      // storage blocked: the choice lasts until the page is reloaded
    }
    dispatchEvent(new Event("resize")); // the 3D story reads its colours again on resize
  }

  return (
    <div className="versions" role="group" aria-label="Colour version">
      {versions.map(({ theme, label }) => (
        <button
          key={theme}
          aria-pressed={theme === current}
          onClick={() => choose(theme)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
