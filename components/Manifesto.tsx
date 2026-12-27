"use client";

import { Fragment, useEffect, useRef, useState } from "react";

export default function Manifesto({ text }: { text: string }) {
  const words = text.split(" ");
  const box = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!box.current) return;
      // starts when the sentence is 85% down the screen, runs over half a screen
      const part =
        (innerHeight * 0.85 - box.current.getBoundingClientRect().top) /
        (innerHeight * 0.5);
      setLit(Math.round(words.length * Math.max(0, Math.min(1, part))));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [words.length]);

  return (
    <p className="mani" ref={box}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className={i < lit ? "on" : undefined}>{word}</span>{" "}
        </Fragment>
      ))}
    </p>
  );
}
