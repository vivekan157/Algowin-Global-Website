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
  stages,
} from "@/content/site";

// data for search engines (schema.org); placeholder social links are left out
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  description: company.line,
  url: siteUrl,
  logo: new URL("/logo/algowin-symbol.svg", siteUrl).href,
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
                number: `0${i + 1}`,
                name: b.name,
                line: b.line,
                photo: { file: `home-${i + 1}`, alt: b.photo },
                caption: b.caption,
              }))}
            />
          </div>
        </section>
        <ProofBand />
        <section>
          <div className="wrap">
            <div className="how-head" data-in>
              <div>
                <p className="tp-k rise">How it works</p>
                <h2 className="rise">
                  Six stages, from site search to live network.
                </h2>
              </div>
              <Link className="btn btn-g rise" href="/how">
                See the full workflow
              </Link>
            </div>
            <ol className="stages" data-in>
              {stages.map((stage, i) => (
                <li
                  key={stage.name}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <small>0{i + 1}</small>
                  <b>{stage.name}</b>
                  <span>
                    {stage.chips.map((chip, n) => (
                      <Fragment key={chip}>
                        {n > 0 && <br />}
                        {chip}
                      </Fragment>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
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
