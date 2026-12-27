import type { Metadata } from "next";
import Link from "next/link";
import { DemoBand, Glance } from "@/components/Blocks";
import PageTop from "@/components/PageTop";
import SiteEffects from "@/components/SiteEffects";
import { facts, products } from "@/content/site";

const lead = "Our technology for mapping routes, assets and permits.";

export const metadata: Metadata = { title: "ALGO GIS", description: lead };

// TODO: placeholder, the product text is still to come from the client
export default function AlgoGisPage() {
  return (
    <>
      <PageTop
        photo="tech-2"
        alt={products[1].photo}
        crumb={
          <>
            <Link href="/technology">Our Technology</Link> › ALGO GIS
          </>
        }
        heading="ALGO GIS. *Every asset* on the map."
        lead={lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <Link className="btn btn-g" href="/gis">
          GIS services
        </Link>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <div className="biz-head" data-in>
              <p className="tp-k rise">ALGO GIS</p>
              <h2 className="rise">Product details coming soon.</h2>
            </div>
            <div className="ph rv">
              Placeholder. The product description and features of ALGO GIS are
              still to come from the client.
            </div>
          </div>
        </section>
        {/* municipalities and US states */}
        <Glance name="ALGO GIS" items={facts.slice(1, 3)} />
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
