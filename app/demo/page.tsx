import type { Metadata } from "next";
import { Numbers } from "@/components/Blocks";
import { DemoForm } from "@/components/Forms";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { businesses, company } from "@/content/site";

const lead =
  "Tell us what you are building and we will walk you through the services that fit.";

export const metadata: Metadata = { title: "Book a demo", description: lead };

const steps = [
  {
    name: "Send the request",
    text: "Tell us who you are and what you are building.",
  },
  {
    name: "We agree a time",
    text: "We reply by email and find a time that suits you.",
  },
  {
    name: "See it on your project",
    text: "We walk you through the services that fit, and answer your questions.",
  },
];

export default function DemoPage() {
  return (
    <>
      <PageTop
        photo="demo-top"
        alt="A presenter shows Algowin on a wall screen to seven people at a meeting table"
        heading="See your own project *in a demo.*"
        lead={lead}
      >
        <ScrollButton className="btn btn-p">Request a demo</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <div className="ask">
              <div className="biz-col">
                <div className="biz-head" data-in>
                  <p className="tp-k rise">Book a demo in three steps</p>
                  <h2 className="rise">From your request to a walk-through.</h2>
                  <p className="sub rise">
                    A few lines about your project are enough to start.
                  </p>
                </div>
                <ol data-in>
                  {steps.map((step, i) => (
                    <li key={step.name} className="rise">
                      <small>0{i + 1}</small>
                      <b>{step.name}</b>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div data-in>
                <DemoForm
                  services={businesses.map((b) => b.name)}
                  inbox={company.salesEmail}
                />
              </div>
            </div>
          </div>
        </section>
        <section className="proof">
          <div className="wrap">
            <div data-in>
              <p className="tp-k rise">Proven at scale</p>
              <h2 className="rise">Numbers from the field.</h2>
            </div>
            <Numbers />
          </div>
        </section>
      </div>
      <SiteEffects />
    </>
  );
}
