import Link from "next/link";
import { footerColumns } from "@/content/nav";
import { company, socials } from "@/content/site";
import Logo from "./Logo";
import ScrollButton from "./ScrollButton";
import TopicLink from "./TopicLink";

const ICONS: Record<(typeof socials)[number]["name"], React.ReactNode> = {
  LinkedIn: <path d="M7 10v7M7 7v.01M11 10v7M11 13a2.5 2.5 0 0 1 5 0v4" />,
  X: <path d="M6 6l12 12M18 6L6 18" />,
  YouTube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="M10.5 9.5v5l4-2.5z" />
    </>
  ),
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M16.6 7.4v.01" />
    </>
  ),
  Facebook: <path d="M14 20v-9.5A2.5 2.5 0 0 1 16.5 8H17M10.5 13H16" />,
};

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft-top">
          <div>
            <Link className="logo" href="/">
              <Logo />
            </Link>
            <p style={{ marginTop: 14, maxWidth: 300, lineHeight: 1.6 }}>
              {company.line}
            </p>
          </div>
          <div className="ft-cols">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h6>{column.heading}</h6>
                {column.links.map((link) => (
                  <TopicLink key={link.href} href={link.href}>
                    {link.label}
                  </TopicLink>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="ft-bar">
          <p>
            <span>{company.copyright}</span>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms and conditions</Link>
          </p>
          <div className="soc">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener"
                aria-label={s.name}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[s.name]}
                </svg>
              </a>
            ))}
          </div>
          <ScrollButton top>Back to top ↑</ScrollButton>
        </div>
        {/* reuses the logo word from the header by its id "wm" */}
        <svg className="ft-mark" viewBox="0 0 1352 200" aria-hidden="true">
          <use href="#wm" />
        </svg>
      </div>
    </footer>
  );
}
