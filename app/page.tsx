import Link from "next/link";
import BizList from "@/components/BizList";
import { DemoBand, FactBand, SectionHead } from "@/components/Blocks";
import SiteEffects from "@/components/SiteEffects";
import Story from "@/components/Story";
import ThemeSwitch from "@/components/ThemeSwitch";
import {
  businesses,
  company,
  pipeline,
  siteUrl,
  socials,
} from "@/content/site";

// data for search engines (schema.org); placeholder social links are left out
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  description: company.line,
  url: siteUrl,
  logo: new URL("/icon.svg", siteUrl).href, // app/icon.svg
  sameAs: socials
    .map((s) => s.href)
    .filter((href) => new URL(href).pathname.length > 1),
};

export default function HomePage() {
  return (
    <>
      <Story />
      <ThemeSwitch />
      <div className="hb">
        <section>
          <div className="wrap">
            <BizList
              rows={businesses.map((b) => ({
                key: b.key,
                href: `/${b.key}`,
                name: b.name,
                line: b.line,
                photo: { file: `home/${b.key}`, alt: b.photo },
                caption: b.caption,
              }))}
            >
              <SectionHead
                label="What we do"
                heading="Four services, one engineering team."
                text="Telecom, GIS, BIM and AI, from the first survey to the as-built."
              />
            </BizList>
          </div>
        </section>
        <FactBand
          label="How we work"
          heading="Built on the tools your teams already use."
          text="Data moves one way: captured on site, mapped, checked, then drafted."
          items={pipeline.map((step) => ({
            name: step.name,
            detail: step.tools.join(", "),
          }))}
        >
          <Link className="btn btn-g" href="/technology">
            See our technology
          </Link>
        </FactBand>
        <DemoBand />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <SiteEffects />
    </>
  );
}
