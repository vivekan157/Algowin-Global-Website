"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Photo from "./Photo";
import TopicLink from "./TopicLink";

export type BizRow = {
  key: string; // also the #hash of a link to this row
  href: string;
  number?: string; // default: the place in the list
  name: string;
  soon?: string; // "Coming soon", in place of the arrow
  line: string;
  photo: { file: string; alt: string };
  caption: React.ReactNode; // text under the picture
  more?: React.ReactNode; // extra text in the row, phones only
};

const onHashChange = (heard: () => void) => {
  addEventListener("hashchange", heard);
  return () => removeEventListener("hashchange", heard);
};
const readHash = () => location.hash.slice(1);

// place on the page without the shifts that follow the scroll (SiteEffects.css), which getBoundingClientRect would add
function topOf(el: HTMLElement) {
  let top = 0;
  for (
    let at: Element | null = el;
    at instanceof HTMLElement;
    at = at.offsetParent
  )
    top += at.offsetTop;
  return top;
}

export default function BizList({
  rows,
  variant = "",
  children,
}: {
  rows: BizRow[];
  variant?: string; // extra classes: "sm svl", "sm svl flip"
  children?: React.ReactNode;
}) {
  const [showing, setShowing] = useState({ row: 0, hash: "" });
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const arrived = useRef(true);

  // a link such as /gis#analysis selects that row
  const hash = useSyncExternalStore(onHashChange, readHash, () => "");
  const asked = rows.findIndex((r) => r.key === hash);
  if (hash !== showing.hash)
    setShowing({ row: asked < 0 ? showing.row : asked, hash });

  // and scrolls it into view
  useEffect(() => {
    const smooth =
      !arrived.current &&
      !matchMedia("(prefers-reduced-motion:reduce)").matches;
    arrived.current = false;
    const link = links.current[asked];
    if (!link) return;
    const top = topOf(link);
    const bottom = top + link.offsetHeight;
    if (top - scrollY >= 80 && bottom - scrollY <= innerHeight) return;
    const section = link.closest("section");
    scrollTo({
      top: Math.max(section ? topOf(section) : top, bottom + 24 - innerHeight),
      behavior: smooth ? "smooth" : "auto",
    });
  }, [asked, hash]);

  return (
    <div className={`biz ${variant}`}>
      <div className="biz-col">
        {children}
        <ul className="biz-list">
          {rows.map((r, i) => {
            const show = () => setShowing({ row: i, hash });
            return (
              <li
                key={r.key}
                data-in
                // not onPointerEnter: that also fires when the page scrolls a row under a resting mouse
                onPointerMove={i === showing.row ? undefined : show}
                onFocus={show}
              >
                <TopicLink
                  href={r.href}
                  className={i === showing.row ? "biz-row on" : "biz-row"}
                  ref={(el) => {
                    links.current[i] = el;
                  }}
                >
                  <div className="biz-thumb wipe">
                    <Photo
                      file={r.photo.file}
                      alt={r.photo.alt}
                      // shown on touch screens only
                      sizes="(min-width: 901px) and (hover: hover) 1px, (min-width: 700px) 50vw, 100vw"
                    />
                  </div>
                  <span className="n rise">{r.number ?? `0${i + 1}`}</span>
                  <b className="rise">{r.name}</b>
                  {r.soon ? (
                    <span className="soon">{r.soon}</span>
                  ) : (
                    <span className="go" aria-hidden="true">
                      →
                    </span>
                  )}
                  <p className="rise">{r.line}</p>
                  {r.more}
                </TopicLink>
              </li>
            );
          })}
        </ul>
      </div>
      {/* pictures are stacked: all up to the current row stay open */}
      <div className="biz-stage" data-in aria-hidden="true">
        <div className="sv-pic wipe">
          {rows.map((r, i) => (
            <Photo
              key={r.key}
              file={r.photo.file}
              alt={r.photo.alt}
              on={i <= showing.row}
            />
          ))}
        </div>
        <div className="biz-cap">
          {rows.map((r, i) => (
            <div key={r.key} className={i === showing.row ? "on" : undefined}>
              {r.caption}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
