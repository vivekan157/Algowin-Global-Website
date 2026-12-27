"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Photo from "./Photo";
import TopicLink from "./TopicLink";

export type BizRow = {
  key: string; // also the #hash of a link to this row
  href: string;
  number?: string; // default: the place in the list
  name: string;
  line: string;
  photo: { file: string; alt: string };
  caption: React.ReactNode;
  more?: React.ReactNode; // extra text in the row, phones only
};

const onHashChange = (heard: () => void) => {
  addEventListener("hashchange", heard);
  return () => removeEventListener("hashchange", heard);
};
const readHash = () => location.hash.slice(1);

export default function BizList({
  rows,
  variant = "",
  children,
}: {
  rows: BizRow[];
  variant?: string; // extra classes: "sm", "sm flip", "sm svl", "sm long"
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
    const box = link.getBoundingClientRect();
    if (box.top >= 80 && box.bottom <= innerHeight) return;
    const blockTop =
      link.closest("section")?.getBoundingClientRect().top ?? box.top;
    scrollTo({
      top: Math.max(blockTop, box.bottom + 24 - innerHeight) + scrollY,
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
              <li key={r.key} data-in onPointerEnter={show} onFocus={show}>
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
                      // phones only: 104px wide in the "sm" lists
                      sizes={
                        variant.includes("sm")
                          ? "104px"
                          : "(max-width: 900px) 100vw, 1px"
                      }
                    />
                  </div>
                  <span className="n rise">{r.number ?? `0${i + 1}`}</span>
                  <b className="rise">{r.name}</b>
                  <span className="go" aria-hidden="true">
                    →
                  </span>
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
