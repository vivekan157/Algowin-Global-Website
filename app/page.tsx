import Link from "next/link";
import { Fragment } from "react";
import BizList from "@/components/BizList";
import { DemoBand, ProofBand } from "@/components/Blocks";
import SiteEffects from "@/components/SiteEffects";
import Story from "@/components/Story";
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
  const tools = pipeline.flatMap((step) => step.tools);
  return (
    <>
      <Story />
      <div className="hb">
        <section>
          <div className="wrap">
            <p className="tp-k rise" data-in>
              What we do
            </p>
            <BizList
              rows={businesses.map((b, i) => ({
                key: b.key,
                href: `/${b.key}`,
                name: b.name,
                line: b.line,
                photo: { file: `home-${i + 1}`, alt: b.photo },
                caption: b.caption,
              }))}
            />
          </div>
        </section>
        <ProofBand />
        <div className="wrap">
          <div className="toolline" data-in>
            <h3 className="rise">Built on the tools your teams already use.</h3>
            <p className="rise">
              {tools.map((tool, i) => (
                <Fragment key={tool.name}>
                  <span>{tool.name}</span>
                  {i < tools.length - 1 && ", "}
                </Fragment>
              ))}{" "}
              <Link href="/technology">See our technology →</Link>
            </p>
          </div>
        </div>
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
