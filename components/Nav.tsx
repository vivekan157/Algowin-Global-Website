"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { menu } from "@/content/nav";
import Logo from "./Logo";
import TopicLink from "./TopicLink";

export default function Nav() {
  const pathname = usePathname();
  const section = pathname.split("/")[1];
  const [capsule, setCapsule] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCapsule(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={capsule ? "cap" : undefined}>
      <Link className="logo" href="/">
        <Logo wordId="wm" />
      </Link>
      <button
        className="burger"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
      {/* any link click closes the phone menu */}
      <ul
        className={open ? "menu open" : "menu"}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {menu.map((item) => (
          <li key={item.key}>
            <Link
              href={`/${item.key}`}
              className={section === item.key ? "on" : undefined}
              aria-haspopup={item.columns ? "true" : undefined}
            >
              {item.label}
              {item.columns && " ▾"}
            </Link>
            {item.columns && (
              <div className="dd">
                {item.columns.map((column) => (
                  <div key={column.heading}>
                    <h6>{column.heading}</h6>
                    {column.links.map((link) =>
                      link.href.includes("#") ? (
                        <TopicLink key={link.href} href={link.href}>
                          {link.label}
                        </TopicLink>
                      ) : (
                        <Link key={link.href} href={link.href}>
                          {link.label}
                        </Link>
                      ),
                    )}
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      <Link className="btn btn-p" href="/demo">
        Book a demo
      </Link>
    </nav>
  );
}
