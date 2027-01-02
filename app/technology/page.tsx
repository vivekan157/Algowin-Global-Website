import type { Metadata } from "next";
import BizList from "@/components/BizList";
import { DemoBand, SectionHead } from "@/components/Blocks";
import DemoLink from "@/components/DemoLink";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { products } from "@/content/site";

const lead =
  "Two ALGO products are on the way, built on the platforms carriers, utilities and municipalities already accept.";

export const metadata: Metadata = {
  title: "Our Technology",
  description: lead,
};

export default function TechnologyPage() {
  return (
    <>
      <PageTop
        photo="technology/top"
        alt="Two engineers at a desk, one screen with a network map and one with utility poles"
        heading="Our own products, *coming soon.*"
        lead={lead}
      >
        <DemoLink />
        <ScrollButton>See the two products</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <BizList
              rows={products.map((p) => ({
                key: p.key,
                href: `/technology#${p.key}`,
                name: p.name,
                soon: "Coming soon",
                line: p.line,
                photo: { file: `technology/${p.key}`, alt: p.photo },
                caption: p.caption,
              }))}
            >
              <SectionHead
                label="Our products"
                heading="ALGO Telecom and ALGO GIS."
                text="One for telecom design work, one for routes, assets and permits."
              />
            </BizList>
          </div>
        </section>
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
