import type { Metadata } from "next";
import Link from "next/link";
import BizList from "@/components/BizList";
import { DemoBand, Numbers } from "@/components/Blocks";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { menuServices, telecomGroups } from "@/content/telecom";
import { telecomRow } from "@/lib/rows";

const lead =
  "Eight services in two divisions: wireless networks from RF plan to as-built, and wireline networks from the equipment room to the pole.";

export const metadata: Metadata = { title: "Telecom", description: lead };

export default function TelecomPage() {
  return (
    <>
      <PageTop
        photo="telecom-top"
        alt="Wide photo: a tower site, or a street with poles and cables"
        heading="Wireless and wireline, *engineered end to end.*"
        lead={lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <ScrollButton>See the eight services</ScrollButton>
      </PageTop>
      <div className="hb">
        {telecomGroups.map((group, k) => (
          <section key={group.name} className={k ? "lite" : undefined}>
            <div className="wrap">
              <BizList
                rows={menuServices
                  .filter((s) => s.group === group.name)
                  .map(telecomRow)}
                variant={k ? "sm flip" : "sm"}
              >
                <div className="biz-head" data-in>
                  <p className="tp-k rise">
                    Four {group.name.toLowerCase()} services
                  </p>
                  <h2 className="rise">{group.heading}</h2>
                  <p className="sub rise">{group.text}</p>
                </div>
              </BizList>
            </div>
          </section>
        ))}
        <section>
          <div className="wrap">
            <div className="how-head" data-in>
              <div>
                <p className="tp-k rise">Proven at scale</p>
                <h2 className="rise">Numbers from the field.</h2>
              </div>
              <Link className="btn btn-g rise" href="/how">
                See how a project runs
              </Link>
            </div>
            <Numbers />
          </div>
        </section>
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
