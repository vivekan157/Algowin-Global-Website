import { services, type Service, type ServiceKey } from "@/content/services";
import BizList, { type BizRow } from "./BizList";
import { DemoBand, FactBand, SectionHead } from "./Blocks";
import DemoLink from "./DemoLink";
import PageTop from "./PageTop";
import Photo from "./Photo";
import SiteEffects from "./SiteEffects";
import TopicLink from "./TopicLink";

type Topic = Service["blocks"][number]["topics"][number];

export default function ServicePage({ k }: { k: ServiceKey }) {
  const s = services[k];
  const topics = s.blocks.flatMap((block) => block.topics);

  const toRow = (t: Topic): BizRow => {
    const details = (
      <>
        <span className="svl-tl t-h3">{t.heading}</span>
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
      number: `0${topics.indexOf(t) + 1}`, // goes on in the second block
      name: t.name,
      line: t.text,
      photo: { file: `${k}/${t.key}`, alt: t.photo },
      caption: details,
      more: <div className="more sr">{details}</div>,
    };
  };

  return (
    <>
      <PageTop
        photo={`${k}/top`}
        alt={s.topPhoto}
        heading={s.heading}
        lead={s.lead}
      >
        <DemoLink />
        <TopicLink className="btn btn-g" href={`/${k}#${topics[0].key}`}>
          {s.button}
        </TopicLink>
      </PageTop>

      <div className="hb">
        {s.blocks.map((block, g) => (
          <section key={block.label} className={g ? "lite" : undefined}>
            <div className="wrap">
              <BizList
                rows={block.topics.map(toRow)}
                variant={g ? "sm svl flip" : "sm svl"}
              >
                <SectionHead {...block} />
              </BizList>
            </div>
          </section>
        ))}

        <FactBand
          label="What you receive"
          {...s.receive}
          light={s.blocks.length > 1}
        />

        {s.projects && (
          <section>
            <div className="wrap">
              <SectionHead label="Projects" heading={`Our ${s.name} work`} />
              <div className="sv-pics">
                {s.projects.map((shows, i) => (
                  <article key={shows} data-in>
                    <div>
                      <Photo
                        file={`${k}/project-${i + 1}`}
                        alt={shows}
                        sizes="(max-width: 900px) 342px, (max-width: 1939px) 33vw, 640px"
                      />
                    </div>
                    {/* TODO: placeholders, the client must give the real projects (the best one, a second one, the team at work) */}
                    <h3 className="t-h3">Project name</h3>
                    <p>Place, and one line about the work</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
