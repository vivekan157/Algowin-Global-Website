import type { Metadata } from "next";
import { SectionHead } from "@/components/Blocks";
import { DemoForm } from "@/components/Forms";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { businesses, company, demoPhoto } from "@/content/site";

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
        photo={demoPhoto.file}
        alt={demoPhoto.alt}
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
                <SectionHead
                  label="Book a demo in three steps"
                  heading="From your request to a walk-through."
                  text="A few lines about your project are enough to start."
                />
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
                  inbox={company.inbox}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      <SiteEffects />
    </>
  );
}
