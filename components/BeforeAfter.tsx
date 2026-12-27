"use client";

import Photo from "./Photo";

// --cmp-x: position of the line, 0 to 100
export default function BeforeAfter({
  before,
  after,
}: {
  before: { file: string; alt: string };
  after: { file: string; alt: string };
}) {
  return (
    <div className="cmp rv">
      <Photo file={before.file} alt={before.alt} sizes="100vw" />
      <Photo file={after.file} alt={after.alt} sizes="100vw" />
      <span>Before</span>
      <span>After</span>
      <input
        type="range"
        min="0"
        max="100"
        defaultValue="50"
        aria-label="Compare before and after"
        onInput={(e) => {
          // set on the element, not through React: the scroll reveal's class must stay
          const box = e.currentTarget.parentElement!;
          box.classList.add("used");
          box.style.setProperty("--cmp-x", e.currentTarget.value);
        }}
      />
      <i />
    </div>
  );
}
