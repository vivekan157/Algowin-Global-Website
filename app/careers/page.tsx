import type { Metadata } from "next";
import { FactBand, SectionHead } from "@/components/Blocks";
import { ApplyForm } from "@/components/Forms";
import PageTop from "@/components/PageTop";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { jobs } from "@/content/jobs";
import { company } from "@/content/site";

const lead =
  "Join a team working in telecom, GIS, BIM and AI across the United States.";

export const metadata: Metadata = { title: "Careers", description: lead };

const reasons = [
  {
    name: "Real projects",
    detail: "Work on live fiber and wireless builds, not exercises.",
  },
  {
    name: "Modern tools",
    detail: "ArcGIS, AutoCAD, O-Calc Pro and our own ALGO technology.",
  },
  {
    name: "Room to grow",
    detail: "Move across telecom, GIS, BIM and AI as you learn.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageTop
        photo="careers/top"
        alt="Four colleagues, two in hard hats and safety vests, talk and smile on a rooftop terrace above a bay"
        heading="Build the networks *people rely on.*"
        lead={lead}
      >
        <ScrollButton className="btn btn-p">See open roles</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <SectionHead
              label="Open roles"
              heading="Find your place in the team."
              text={
                jobs.length
                  ? "Choose a role to read more and apply."
                  : "There are no open roles right now."
              }
            />
            <div className="jobs">
              {jobs.map((job) => (
                <details key={job.title} className="job rv">
                  <summary>
                    <h3 className="t-h3">
                      {job.title}
                      {job.example && <small>Example</small>}
                    </h3>
                    <span>{job.team}</span>
                    <span>{job.place}</span>
                    <span>{job.type}</span>
                  </summary>
                  <div className="job-in">
                    <p>{job.about}</p>
                    <div>
                      <h4>What you will do</h4>
                      <ul>
                        {job.does.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>What you bring</h4>
                      <ul>
                        {job.needs.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <ApplyForm role={job.title} inbox={company.inbox} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <FactBand
          label="Why work here"
          heading="Real work, and room to grow."
          items={reasons}
        />
        <section>
          <div className="wrap">
            <div className="ask">
              <SectionHead
                label="Your role is not here?"
                heading="Send us your resume."
                text="We will keep it for the next opening."
              />
              <div className="rv">
                <ApplyForm inbox={company.inbox} />
              </div>
            </div>
          </div>
        </section>
      </div>
      <SiteEffects />
    </>
  );
}
