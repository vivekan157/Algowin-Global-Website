import type { ReactNode } from "react";
import SiteEffects from "./SiteEffects";

// A page of plain text (privacy policy, terms and conditions). Styles: .ty in app/styles/text.css
export default function TextPage({
  heading,
  lead,
  parts,
}: {
  heading: string;
  lead: string;
  parts: { heading: string; text: ReactNode }[];
}) {
  return (
    <>
      <div className="hb">
        <section className="ty">
          <div className="wrap">
            <h1>{heading}</h1>
            <p className="lead">{lead}</p>
            {parts.map((part) => (
              <div key={part.heading} style={{ marginTop: 36 }}>
                <h2 className="t-h3">{part.heading}</h2>
                <p className="sub">{part.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <SiteEffects />
    </>
  );
}
