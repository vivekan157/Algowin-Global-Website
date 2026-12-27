import type { Metadata } from "next";
import Link from "next/link";
import HowScene from "@/components/HowScene";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import Timeline from "@/components/Timeline";
import { stages } from "@/content/site";

const lead =
  "The wireless engineering lifecycle, from choosing a site to tuning it after launch.";

export const metadata: Metadata = { title: "How it works", description: lead };

export default function HowPage() {
  return (
    <>
      <header className="hero">
        <HowScene />
        <div className="hero-copy">
          <div className="eyebrow fade">How it works</div>
          <h1 className="fade" style={{ animationDelay: ".15s" }}>
            Six stages. <em>One accountable team.</em>
          </h1>
          <p className="lead fade" style={{ animationDelay: ".3s" }}>
            {lead}
          </p>
          <div className="actions fade" style={{ animationDelay: ".45s" }}>
            <Link className="btn btn-p" href="/demo">
              Book a demo
            </Link>
            <ScrollButton>Walk the stages</ScrollButton>
          </div>
        </div>
        <div className="stats fade" style={{ animationDelay: ".8s" }}>
          <div className="wrap">
            <div>
              <b>6</b>
              <span>Stages</span>
            </div>
            <div>
              <b>1</b>
              <span>Accountable team</span>
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="eyebrow rv">The lifecycle</div>
          <h2 className="rv">From a pin on the map to a tuned, live site.</h2>
          <Timeline>
            {stages.map((stage, i) => (
              <article key={stage.name} className="tl-row rv">
                <div className="tl-n">0{i + 1}</div>
                <div>
                  <h3>{stage.name}</h3>
                  <p>{stage.text}</p>
                  <div className="chips" style={{ marginTop: 18 }}>
                    {stage.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
                <div className="tl-ic">
                  {/* safe: our own fixed SVG from content/site.ts */}
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: stage.icon }}
                  />
                </div>
              </article>
            ))}
          </Timeline>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta rv">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              Get started
            </div>
            <h2>See your own project in a demo.</h2>
            <Link className="btn btn-p" href="/demo">
              Book a demo
            </Link>
          </div>
        </div>
      </section>
      <SiteEffects />
    </>
  );
}
