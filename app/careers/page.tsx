import type { Metadata } from "next";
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
    text: "Work on live fiber and wireless builds, not exercises.",
  },
  {
    name: "Modern tools",
    text: "ArcGIS, AutoCAD, O-Calc Pro and our own ALGO technology.",
  },
  {
    name: "Room to grow",
    text: "Move across telecom, GIS, BIM and AI as you learn.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageTop
        photo="demo-top"
        alt="A presenter shows Algowin on a wall screen to seven people at a meeting table"
        heading="Build the networks *people rely on.*"
        lead={lead}
      >
        <ScrollButton className="btn btn-p">See open roles</ScrollButton>
      </PageTop>
      <section>
        <div className="wrap jobs">
          <div>
            <h2 className="rv">Open roles</h2>
            <p className="sub rv">
              {jobs.length
                ? "Choose a role to read more and apply."
                : "There are no open roles right now."}
            </p>
          </div>
          <div>
            {jobs.map((job) => (
              <details key={job.title} className="job rv">
                <summary>
                  <h3>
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
                  <ApplyForm role={job.title} inbox={company.careersEmail} />
                </div>
              </details>
            ))}
            <details className="job-any rv">
              <summary>
                Your role is not here? <span>Send us your resume</span> and we
                will keep it for the next opening.
              </summary>
              <ApplyForm inbox={company.careersEmail} />
            </details>
          </div>
        </div>
      </section>
      <section className="sv-get">
        <div className="wrap">
          <div>
            <h2 className="rv">Why work here.</h2>
          </div>
          <dl className="rv">
            {reasons.map((reason) => (
              <div key={reason.name}>
                <dt>{reason.name}</dt>
                <dd>{reason.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <SiteEffects />
    </>
  );
}
