import Link from "next/link";
import { Fragment } from "react";
import { DemoBand, Glance } from "@/components/Blocks";
import PageTop from "@/components/PageTop";
import Photo from "@/components/Photo";
import ScrollButton from "@/components/ScrollButton";
import SiteEffects from "@/components/SiteEffects";
import { menuServices, type TelecomService } from "@/content/telecom";

export default function TelecomServicePage({
  service,
}: {
  service: TelecomService;
}) {
  // previous and next go round the eight menu services; Drafting sits before the first
  const at = Math.max(0, menuServices.indexOf(service));
  const next = menuServices[(at + 1) % menuServices.length];
  const previous =
    menuServices[(at + menuServices.length - 1) % menuServices.length];

  let row = 0;

  return (
    <>
      <PageTop
        photo={service.listPhoto?.file ?? "telecom-top"}
        alt={
          service.listPhoto?.shows ??
          "Wide photo: a tower site, or a street with poles and cables"
        }
        crumb={
          <>
            <Link href="/telecom">Telecom</Link> ›{" "}
            {service.group && `${service.group} › `}
            {service.name}
          </>
        }
        heading={service.heading}
        lead={service.lead}
      >
        <Link className="btn btn-p" href="/demo">
          Book a demo
        </Link>
        <ScrollButton>See what&apos;s inside</ScrollButton>
      </PageTop>
      <div className="hb">
        <section>
          <div className="wrap">
            <div className="biz sm svl inl">
              <div className="biz-col">
                <div className="biz-head" data-in>
                  <p className="tp-k rise">What&apos;s inside</p>
                  <h2 className="rise">{service.intro.heading}</h2>
                  <p className="sub rise">{service.intro.text}</p>
                </div>
                {service.parts.map((part) => (
                  <Fragment key={part.title}>
                    <div className="part" data-in>
                      <h3 className="rise">{part.title}</h3>
                      <p className="rise">{part.line}</p>
                    </div>
                    <ol className="biz-list">
                      {part.groups.map((group) => (
                        <li key={group.name} data-in>
                          <div className="biz-row">
                            <span className="n rise">0{++row}</span>
                            <b className="rise">{group.name}</b>
                            <p className="rise">
                              {group.items.map((item, i) => (
                                <Fragment key={item}>
                                  {i > 0 && <br />}
                                  {item}
                                </Fragment>
                              ))}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </Fragment>
                ))}
              </div>
              <div className="biz-stage" data-in>
                <div className="sv-pic wipe">
                  <Photo
                    file={service.workPhoto.file}
                    alt={service.workPhoto.shows}
                    on
                  />
                </div>
                <div className="biz-cap">
                  <div className="on">Tools: {service.tools.join(", ")}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Glance name={service.name} items={service.facts}>
          <div className="next">
            <Link className="btn btn-g" href={`/telecom/${previous.key}`}>
              ← {previous.name}
            </Link>
            <Link className="btn btn-g" href={`/telecom/${next.key}`}>
              {next.name} →
            </Link>
          </div>
        </Glance>
        <DemoBand />
      </div>
      <SiteEffects />
    </>
  );
}
