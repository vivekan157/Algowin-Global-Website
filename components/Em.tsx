import { Fragment } from "react";

// A headline. In the headline at the top of a page, *words* between two stars start on a new line.
// Every word gets its own box, so the words can rise one after another (.w in SiteEffects.css).
export default function Em({ text }: { text: string }) {
  const parts = text.split("*").map((part) => part.split(/(\s+)/));
  return parts.map((words, i) => {
    const before = parts.slice(0, i).flat().length;
    const boxes = words.map((word, k) =>
      word.trim() ? (
        <span key={k} className="w">
          <span
            style={
              { "--w": Math.ceil((before + k) / 2) } as React.CSSProperties
            }
          >
            {word}
          </span>
        </span>
      ) : (
        word
      ),
    );
    return i % 2 ? (
      <em key={i}>{boxes}</em>
    ) : (
      <Fragment key={i}>{boxes}</Fragment>
    );
  });
}
