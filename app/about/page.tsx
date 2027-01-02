import type { Metadata } from "next";
import { DemoBand, FactBand, SectionHead } from "@/components/Blocks";
import DemoLink from "@/components/DemoLink";
import PageTop from "@/components/PageTop";
import Photo from "@/components/Photo";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";

const intro =
  "Algowin is a next-generation engineering and technology firm specializing in Telecom Engineering, Geospatial Information Systems (GIS), and AI-driven Applications.";

export const metadata: Metadata = { title: "About Us", description: intro };

const experience = [
  {
    name: "Telecom",
    detail:
      "In telecom, our leadership has delivered end-to-end wireline and wireless programs—including FTTx, HFC, and FTTC rollouts—for Tier-1 operators and primes such as Comcast, Charter, NBN, Telstra, Vodafone, Optus, Huawei, Nokia, CommScope, Downer, and Ventia across the U.S., Australia, and India.",
  },
  {
    name: "Software and AI",
    detail:
      "In IT application development and AI, our leaders bring over a decade of experience designing, building, and scaling full-stack web and mobile applications, backend services, APIs, and high-volume, HIPAA-compliant platforms for Fortune 500 companies, alongside enterprise implementations, complex data migrations, QA automation, and Bureau Veritas-certified quality management systems.",
  },
  {
    name: "Civil and structural engineering",
    detail:
      "Grounded in deep civil, highway, and structural engineering experience—including major urban corridor design and field execution—Algowin delivers more than just maps and code.",
  },
];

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
        photo="about/top"
        alt="Four engineers around a table with a utility map and a building model"
        heading="Engineering the future of connectivity, spatial intelligence, *and AI.*"
        lead={`${intro} Operating across the United States and India, we bridge physical-world infrastructure expertise with modern software architecture and intelligent automation.`}
      >
        <DemoLink />
        <ScrollButton>Why we exist</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <div className="biz sm inl">
              <div className="biz-col">
                <SectionHead
                  label="Why we exist"
                  heading="Every network is built twice."
                  text={[
                    "First on paper, then in the ground. We get the first build right, so the second one only happens once.",
                    "We build reliable, constructible, and intelligent systems that eliminate operational bottlenecks, ensure strict compliance, and accelerate infrastructure delivery worldwide.",
                  ]}
                />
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
                  <Photo
                    file="about/built-twice"
                    alt="An engineer holds the plan of a street while a crew lays cable in that same street"
                    on
                  />
                </div>
                <div className="biz-cap">
                  <div className="on">
                    The same street, on paper and in the ground
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <FactBand
          label="Our experience"
          heading="Over 40 years of combined experience."
          text={[
            "Our leadership team brings together over 40 years of combined global experience spanning telecom networks, mission-critical enterprise software, civil and transportation engineering, and scalable AI workflows.",
            "With academic roots across San José State University, UC Berkeley, San Francisco Bay University, JNTU, and Andhra University, our leaders unite engineering rigor with executive strategy.",
          ]}
          items={experience}
        />
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
