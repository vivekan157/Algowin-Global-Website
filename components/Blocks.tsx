import Link from "next/link";
import { manifesto, numbers } from "@/content/site";
import Manifesto from "./Manifesto";
import Photo from "./Photo";

type Fact = { value: string; label: string };

export function Numbers({
  items = numbers,
  facts,
}: {
  items?: Fact[];
  facts?: boolean;
}) {
  return (
    <ul className={facts ? "nums3 facts" : "nums3"} data-in>
      {items.map((n) => (
        <li key={n.label} className="rise">
          <b>{n.value}</b>
          <span>{n.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Glance({
  name,
  items,
  children,
}: {
  name: string;
  items: Fact[];
  children?: React.ReactNode;
}) {
  return (
    <section className="lite">
      <div className="wrap">
        <p className="tp-k rise" data-in>
          {name} at a glance
        </p>
        <Numbers items={items} facts />
        {children}
      </div>
    </section>
  );
}

export function ProofBand() {
  return (
    <section className="proof">
      <div className="wrap">
        <p className="tp-k rise" data-in>
          Why we exist
        </p>
        <Manifesto text={manifesto} />
        <Numbers />
      </div>
    </section>
  );
}

export function DemoBand() {
  return (
    <section>
      <div className="wrap">
        <div className="cta2" data-in>
          <div>
            <h2 className="rise">See your own project in a demo.</h2>
            <Link className="btn rise" href="/demo">
              Book a demo
            </Link>
          </div>
          <div className="wipe">
            <Photo
              file="home-demo"
              alt="Book a demo: a meeting room, or the team with a client"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
