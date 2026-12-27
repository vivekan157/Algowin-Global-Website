import Link from "next/link";
import { services, type Service } from "@/content/services";
import BeforeAfter from "./BeforeAfter";
import BizList, { type BizRow } from "./BizList";
import { DemoBand } from "./Blocks";
import PageTop from "./PageTop";
import Photo from "./Photo";
import SiteEffects from "./SiteEffects";
import TopicLink from "./TopicLink";

export default function ServicePage({ k }: { k: Service["key"] }) {
  const s = services[k];

  const rows: BizRow[] = s.topics.map((t, i) => {
    const details = (
      <>
        <span className="svl-tl">{t.heading}</span>
        <dl className="pts">
          {t.points.map((p) => (
            <div key={p.name}>
              <dt>{p.name}</dt>
              <dd>{p.detail}</dd>
            </div>
          ))}
        </dl>
      </>
    );
    return {
      key: t.key,
      href: `/${k}#${t.key}`,
      number: `0${i + 1}`,
      name: t.name,
      line: t.text,
      photo: { file: `${k}-${i + 1}`, alt: t.photo },
      caption: details,
      more: <div className="more">{details}</div>,
    };
  });

  // where each block starts in the list
  const starts = s.blocks.map((_, g) =>
    s.blocks.slice(0, g).reduce((n, b) => n + b.count, 0),
  );

  return (
    <>
      <PageTop
        photo={`${k}-top`}
        alt={s.topPhoto}
        heading={s.heading}
        lead={s.lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <TopicLink className="btn btn-g" href={`/${k}#${s.topics[0].key}`}>
          See the {s.flow ? "seven steps" : "five services"}
        </TopicLink>
      </PageTop>

      <div className="hb">
        {s.blocks.map((block, g) => (
          <section key={block.label} className={g ? "lite" : undefined}>
            <div className="wrap">
              <BizList
                rows={rows.slice(starts[g], starts[g] + block.count)}
                variant={g ? "sm svl flip" : "sm svl"}
              >
                <div className="biz-head" data-in>
                  <p className="tp-k rise">{block.label}</p>
                  <h2 className="rise">{block.heading}</h2>
                  <p className="sub rise">{block.text}</p>
                </div>
              </BizList>
            </div>
          </section>
        ))}
      </div>

      {s.flow && (
        <section className="sv-flow">
          <div className="wrap">
            <h2 className="rv">Agents do the work. You make the decisions.</h2>
            <p className="sub rv">
              At each yellow point the work stops and waits until you approve
              it.
            </p>
            <ol className="rv">
              {s.flow.map((f) => (
                <li key={f.step} className={f.approve ? "ok" : undefined}>
                  <b>{f.step}</b>
                  {f.approve && (
                    <>
                      <small>You approve</small>
                      {f.approve}
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {s.compare && (
        <section className="sv-cmp">
          <div className="wrap">
            <h2 className="rv">{s.compare.heading}</h2>
            <p className="sub rv">{s.compare.text}</p>
            <BeforeAfter
              before={{ file: `${k}-before`, alt: s.compare.before }}
              after={{ file: `${k}-after`, alt: s.compare.after }}
            />
          </div>
        </section>
      )}

      <section className="sv-get">
        <div className="wrap">
          <div>
            <h2 className="rv">{s.receive.heading}</h2>
            <p className="sub rv">{s.receive.text}</p>
          </div>
          <dl className="rv">
            {s.receive.items.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {s.projects && (
        <section className="sv-work">
          <div className="wrap">
            <h2 className="rv">Our {s.name} work</h2>
            <div className="sv-pics">
              {s.projects.map((shows, i) => (
                <article key={shows} className="rv">
                  <div>
                    <Photo
                      file={`${k}-project-${i + 1}`}
                      alt={shows}
                      sizes="(max-width: 900px) 80vw, 33vw"
                    />
                  </div>
                  {/* TODO: placeholders, the client must give the real project names */}
                  <h3>Project name</h3>
                  <p>Place, and one line about the work</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="hb">
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
