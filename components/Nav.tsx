"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { MenuItem } from "@/content/nav";
import DemoLink from "./DemoLink";
import Logo from "./Logo";
import TopicLink from "./TopicLink";

// menu is a prop, so the content files are not sent to the browser
export default function Nav({ menu }: { menu: MenuItem[] }) {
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
                  <div key={column.links[0].href}>
                    {column.heading && <h6>{column.heading}</h6>}
                    {column.links.map((link) => (
                      <TopicLink key={link.href} href={link.href}>
                        {link.label}
                      </TopicLink>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      <DemoLink />
    </nav>
  );
}
