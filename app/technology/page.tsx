import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import BizList from "@/components/BizList";
import { DemoBand } from "@/components/Blocks";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { pipeline, products } from "@/content/site";

const lead =
  "Two ALGO products, built on the platforms carriers, utilities and municipalities already accept.";

export const metadata: Metadata = {
  title: "Our Technology",
  description: lead,
};

export default function TechnologyPage() {
  return (
    <>
      <PageTop
        photo="tech-top"
        alt="Wide photo: the team at work, design screens visible"
        heading="Our own products, *and the tools behind them.*"
        lead={lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <ScrollButton>See the two products</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <p className="tp-k rise" data-in>
              Our products
            </p>
            <BizList
              rows={products.map((p, i) => ({
                key: p.key,
                href: `/technology/${p.key}`,
                number: `0${i + 1}`,
                name: p.name,
                line: p.line,
                photo: { file: `tech-${i + 1}`, alt: p.photo },
                caption: p.caption,
              }))}
            />
          </div>
        </section>
        <section className="lite">
          <div className="wrap">
            <div className="biz-head" data-in>
              <p className="tp-k rise">The pipeline</p>
              <h2 className="rise">From the field to the final sheet.</h2>
              <p className="sub rise">
                Data moves one way: captured on site, mapped, checked, then
                drafted.
              </p>
            </div>
            <ol className="stages pipe4" data-in>
              {pipeline.map((step, i) => (
                <li key={step.name} style={{ "--i": i } as React.CSSProperties}>
                  <small>
                    Step {i + 1}: {step.verb}
                  </small>
                  <b>{step.name}</b>
                  <span>{step.line}</span>
                  <dl>
                    {step.tools.map((tool) => (
                      <Fragment key={tool.name}>
                        <dt>{tool.name}</dt>
                        <dd>{tool.use}</dd>
                      </Fragment>
                    ))}
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
