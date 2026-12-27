import type { Metadata } from "next";
import SiteEffects from "@/components/SiteEffects";

export const metadata: Metadata = { title: "Privacy policy" };

// TODO: placeholder text. The real policy must come from the client before launch.
export default function PrivacyPage() {
  return (
    <>
      <div className="hb">
        <section className="ty">
          <div className="wrap">
            <h1>Privacy policy</h1>
            <div className="ph" style={{ marginTop: 40 }}>
              Placeholder. The privacy policy is still to come from the client.
              It should say what the Book a demo form and the job application
              form collect, why, how long it is kept, and how to ask for it to
              be removed.
            </div>
          </div>
        </section>
      </div>
      <SiteEffects />
    </>
  );
}
