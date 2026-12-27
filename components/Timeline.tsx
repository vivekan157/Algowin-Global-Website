"use client";

import { useEffect, useRef } from "react";

// --f: how much of the list has passed, 0 to 1
export default function Timeline({ children }: { children: React.ReactNode }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = list.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty(
        "--f",
        String(
          Math.max(0, Math.min(1, (innerHeight * 0.6 - box.top) / box.height)),
        ),
      );
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="tl" ref={list}>
      <i />
      {children}
    </div>
  );
}
