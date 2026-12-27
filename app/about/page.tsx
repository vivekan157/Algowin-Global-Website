import type { Metadata } from "next";
import Link from "next/link";
import { DemoBand, ProofBand } from "@/components/Blocks";
import PageTop from "@/components/PageTop";
import Photo from "@/components/Photo";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";

const lead =
  "One engineering team for telecom, GIS, BIM and AI solutions, from first survey to as-built.";

export const metadata: Metadata = { title: "About Us", description: lead };

const promises = [
  {
    name: "Precision",
    text: "Drawings that are right the first time, so crews do not go back.",
  },
  {
    name: "Speed",
    text: "Permit-ready packages that keep rollouts on schedule.",
  },
  { name: "Accountability", text: "One team from first survey to as-built." },
];

export default function AboutPage() {
  return (
    <>
      <PageTop
        photo="about-top"
        alt="Wide photo: the team, the office, or a city the company works in"
        heading="We engineer the networks that *connect communities.*"
        lead={lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <ScrollButton>Our approach</ScrollButton>
      </PageTop>
      <div className="hb">
        <ProofBand />
        <section>
          <div className="wrap">
            <div className="biz sm inl">
              <div className="biz-col">
                <div className="biz-head" data-in>
                  <p className="tp-k rise">What we hold ourselves to</p>
                  <h2 className="rise">Three promises on every project.</h2>
                </div>
                <ol className="biz-list">
                  {promises.map((promise, i) => (
                    <li key={promise.name} data-in>
                      <div className="biz-row">
                        <span className="n rise">0{i + 1}</span>
                        <b className="rise">{promise.name}</b>
                        <p className="rise">{promise.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="biz-stage" data-in>
                <div className="sv-pic wipe">
                  <Photo file="about-1" alt="The team at work" on />
                </div>
                <div className="biz-cap">
                  <div className="on">Telecom, GIS, BIM and AI Solutions</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
