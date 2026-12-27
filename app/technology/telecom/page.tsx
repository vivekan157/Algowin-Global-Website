import type { Metadata } from "next";
import Link from "next/link";
import BizList from "@/components/BizList";
import { DemoBand, Glance } from "@/components/Blocks";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { products } from "@/content/site";
import { menuServices } from "@/content/telecom";
import { telecomRow } from "@/lib/rows";

const lead =
  "Our technology for wireless and wireline design work: routes, poles, permits and drawings handled together.";

export const metadata: Metadata = { title: "ALGO Telecom", description: lead };

// TODO: placeholder, the product text is still to come from the client
export default function AlgoTelecomPage() {
  return (
    <>
      <PageTop
        photo="tech-1"
        alt={products[0].photo}
        crumb={
          <>
            <Link href="/technology">Our Technology</Link> › ALGO Telecom
          </>
        }
        heading="ALGO Telecom. *One place* for every telecom design."
        lead={lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <ScrollButton>See what it covers</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <BizList
              rows={menuServices.map((s, i) => ({
                ...telecomRow(s),
                number: `0${i + 1}`,
              }))}
              variant="sm long"
            >
              <div className="biz-head" data-in>
                <p className="tp-k rise">What it covers</p>
                <h2 className="rise">
                  The eight telecom services, on one platform.
                </h2>
              </div>
            </BizList>
            <div className="ph rv" style={{ marginTop: 50 }}>
              Placeholder. The product description and features of ALGO Telecom
              are still to come from the client.
            </div>
          </div>
        </section>
        <Glance
          name="ALGO Telecom"
          items={[
            { value: "8", label: "Telecom services" },
            { value: "20M+ ft", label: "Designed" },
          ]}
        />
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
