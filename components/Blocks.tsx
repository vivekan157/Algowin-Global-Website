import { demoPhoto } from "@/content/site";
import DemoLink from "./DemoLink";
import Em from "./Em";
import Photo from "./Photo";

// The parts every page is built from. Their order: README, house rule 5.

export function SectionHead({
  label,
  heading,
  text = [],
}: {
  label: string;
  heading: string;
  text?: string | string[]; // several: one paragraph each
}) {
  return (
    <div className="biz-head" data-in>
      <p className="tp-k rise">{label}</p>
      <h2 className="rise">
        <Em text={heading} />
      </h2>
      {[text].flat().map((paragraph) => (
        <p key={paragraph} className="sub rise">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

// the head on the left, a list of names and details on the right
export function FactBand({
  items,
  light,
  children,
  ...head
}: {
  items: { name: string; detail: string }[];
  light?: boolean; // right after another blue band
  children?: React.ReactNode; // under the head
} & React.ComponentProps<typeof SectionHead>) {
  return (
    <section className={light ? "facts" : "facts lite"}>
      <div className="wrap">
        <div>
          <SectionHead {...head} />
          {children}
        </div>
        <dl className="rv">
          {items.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function DemoBand() {
  return (
    <section className="demo">
      <div className="wrap">
        <div className="cta2" data-in>
          <div>
            <h2 className="rise">
              <Em text="See your own project in a demo." />
            </h2>
            <DemoLink className="btn rise" />
          </div>
          <div className="wipe">
            <Photo {...demoPhoto} />
          </div>
        </div>
      </div>
    </section>
  );
}
