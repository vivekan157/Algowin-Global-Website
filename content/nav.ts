import { services, type ServiceKey } from "./services";
import { businesses, products } from "./site";

type Column = { heading?: string; links: { label: string; href: string }[] };
export type MenuItem = { key: string; label: string; columns?: Column[] };

// one column for each block of a service page
const columns = (key: ServiceKey): Column[] =>
  services[key].blocks.map((block) => ({
    heading: block.menu,
    links: block.topics.map((t) => ({
      label: t.name,
      href: `/${key}#${t.key}`,
    })),
  }));
const service = (key: ServiceKey): MenuItem => ({
  key,
  label: services[key].name,
  columns: columns(key),
});

// order set by the client
export const menu: MenuItem[] = [
  service("telecom"),
  service("gis"),
  service("bim"),
  service("ai"),
  { key: "careers", label: "Careers" },
  {
    key: "technology",
    label: "Our Technology",
    columns: [
      {
        heading: "Coming soon",
        links: products.map((p) => ({
          label: p.name,
          href: `/technology#${p.key}`,
        })),
      },
    ],
  },
  { key: "about", label: "About Us" },
];

export const footerColumns: Column[] = [
  ...columns("telecom"),
  {
    heading: "Services",
    links: businesses.map((b) => ({ label: b.name, href: `/${b.key}` })),
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Technology", href: "/technology" },
      { label: "Careers", href: "/careers" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
];
