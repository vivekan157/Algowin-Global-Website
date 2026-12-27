import { menuServices } from "./telecom";
import { services, type Service } from "./services";

export type NavLink = { label: string; href: string };
export type MenuItem = {
  key: string;
  label: string;
  columns?: { heading: string; links: NavLink[] }[];
};

const telecomLinks = (group: "Wireless" | "Wireline"): NavLink[] =>
  menuServices
    .filter((s) => s.group === group)
    .map((s) => ({ label: s.name, href: `/telecom/${s.key}` }));

const topicLinks = (key: Service["key"]): NavLink[] =>
  services[key].topics.map((t) => ({
    label: t.name,
    href: `/${key}#${t.key}`,
  }));

// order set by the client
export const menu: MenuItem[] = [
  {
    key: "telecom",
    label: "Telecom",
    columns: [
      { heading: "Wireless", links: telecomLinks("Wireless") },
      { heading: "Wireline", links: telecomLinks("Wireline") },
    ],
  },
  {
    key: "gis",
    label: "GIS",
    columns: [{ heading: "Services", links: topicLinks("gis") }],
  },
  {
    key: "bim",
    label: "BIM",
    columns: [{ heading: "Services", links: topicLinks("bim") }],
  },
  {
    key: "ai",
    label: "AI Solutions",
    columns: [{ heading: "From idea to live", links: topicLinks("ai") }],
  },
  { key: "careers", label: "Careers" },
  {
    key: "technology",
    label: "Our Technology",
    columns: [
      {
        heading: "Products",
        links: [
          { label: "ALGO Telecom", href: "/technology/telecom" },
          { label: "ALGO GIS", href: "/technology/gis" },
        ],
      },
    ],
  },
  { key: "about", label: "About Us" },
];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  { heading: "Wireless", links: telecomLinks("Wireless") },
  { heading: "Wireline", links: telecomLinks("Wireline") },
  {
    heading: "Services",
    links: [
      { label: "Telecom", href: "/telecom" },
      { label: "GIS", href: "/gis" },
      { label: "BIM", href: "/bim" },
      { label: "AI Solutions", href: "/ai" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Technology", href: "/technology" },
      { label: "How it works", href: "/how" },
      { label: "Careers", href: "/careers" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
];
