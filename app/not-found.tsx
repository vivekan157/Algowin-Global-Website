import Link from "next/link";
import SiteEffects from "@/components/SiteEffects";

export default function NotFound() {
  return (
    <>
      <div className="hb">
        <section className="ty">
          <div className="wrap">
            <p className="tp-k">Page not found</p>
            <h1>This page does not exist.</h1>
            <p className="lead">
              The address may be wrong, or the page may have moved.
            </p>
            <div className="actions">
              <Link className="btn btn-p" href="/">
                Go to the home page
              </Link>
              <Link className="btn btn-g" href="/demo">
                Book a demo
              </Link>
            </div>
          </div>
        </section>
      </div>
      <SiteEffects />
    </>
  );
}
