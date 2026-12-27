import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import {
  assets,
  cards,
  fiberParts,
  fiberSections,
  steps,
  topics,
  type Asset,
} from "@/content/story";
import StoryEngine from "./StoryEngine";

// StoryEngine finds these words and panels by class name and order: keep both as they are.

const width = (percent: number) => ({ "--w": `${percent}%` }) as CSSProperties;

function Extra({ extra }: { extra: Asset["extra"] }) {
  if (extra.kind === "condition")
    return (
      <div className="cond">
        Condition
        <i style={width(extra.percent)} />
        <b>{`${extra.percent}%`}</b>
      </div>
    );
  if (extra.kind === "scale")
    return (
      <div className="cond">
        {extra.low}
        <u style={{ background: `linear-gradient(90deg,${extra.colors})` }} />
        {extra.high}
      </div>
    );
  if (extra.kind === "states")
    return (
      <div className="state">
        {extra.items.map((item) => (
          <b key={item}>{item}</b>
        ))}
      </div>
    );
  return (
    <div className="gantt">
      {extra.bars.map((bar) => (
        <Fragment key={bar.name}>
          <span>{bar.name}</span>
          <i>
            <b
              style={{
                left: `${bar.start}%`,
                width: `${bar.length}%`,
                background: bar.color,
              }}
            />
          </i>
        </Fragment>
      ))}
    </div>
  );
}

export default function Story() {
  return (
    <StoryEngine>
      <header className="stage">
        <h1 className="sr">Algowin: telecom, GIS, BIM and AI solutions</h1>
        <canvas aria-hidden="true" />
        <canvas className="wait" aria-hidden="true" />
        <svg className="globe" aria-hidden="true" />

        <div className="st-copy">
          <div className="words">
            {topics.map((topic, k) => (
              <div className={k ? "wg" : "wg on"} key={topic.name}>
                <button
                  className={k ? undefined : "on"}
                  data-go={topic.steps[0]}
                >
                  {topic.name}
                </button>
              </div>
            ))}
          </div>
          <div className="say">
            {steps.map((step, i) => (
              <div className={i ? undefined : "on"} key={step.label}>
                <small>{step.label}</small>
                <p>{step.text}</p>
                {step.chips.length > 0 && (
                  <div className="st-del">
                    {step.chips.map((chip) =>
                      chip.href ? (
                        <Link href={chip.href} key={chip.label}>
                          {chip.label}
                        </Link>
                      ) : (
                        <span key={chip.label}>{chip.label}</span>
                      ),
                    )}
                  </div>
                )}
                <Link
                  className={step.button.primary ? "btn btn-p" : "btn btn-g"}
                  href={step.button.href}
                >
                  {step.button.label}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {assets.map((asset) => (
          <div
            className={`asset ${asset.side}`}
            data-a={asset.from}
            data-b={asset.to}
            data-l={asset.side.endsWith("l") ? "" : undefined}
            aria-hidden="true"
            key={asset.name}
          >
            {/* line from the panel to its target, moved by the 3D code */}
            <svg width="1" height="1">
              <path d="M6 -4L44 -34H84" />
            </svg>
            <i />
            <article>
              <header>
                <div>
                  <h3>{asset.name}</h3>
                  <p>{asset.line}</p>
                </div>
                <svg
                  viewBox="0 0 46 46"
                  dangerouslySetInnerHTML={{ __html: asset.drawing }}
                />
              </header>
              <dl>
                {asset.rows.map((row) => (
                  <div key={row.name}>
                    <dt>{row.name}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <Extra extra={asset.extra} />
              <em>Example data</em>
            </article>
          </div>
        ))}

        {cards.map((card) => (
          <div
            className={card.rows.length > 9 ? "hud pla" : "hud"}
            aria-hidden="true"
            key={card.title}
          >
            <h3>{card.title}</h3>
            <b>{card.figure}</b>
            <span>{card.line}</span>
            {"pass" in card.drawing ? (
              <div className="pass">
                <span aria-hidden="true">✓</span>
                {card.drawing.pass}
              </div>
            ) : (
              <svg
                viewBox={card.drawing.viewBox}
                dangerouslySetInnerHTML={{ __html: card.drawing.svg }}
              />
            )}
            <dl>
              {card.rows.map((row) => (
                <Fragment key={row.name}>
                  <div data-k={row.key}>
                    <dt>{row.name}</dt>
                    <dd>{row.value}</dd>
                  </div>
                  {row.bar ? <i style={width(row.bar)} /> : null}
                </Fragment>
              ))}
            </dl>
            <em>Example figures</em>
          </div>
        ))}

        <div
          className="ftth"
          role="img"
          aria-label={`Fiber to the home, end to end: ${fiberParts.map((part) => part.name).join(", ")}`}
        >
          {fiberParts.map((part) => (
            <div key={part.name}>
              <svg viewBox="0 0 30 30">
                <path d={part.drawing} />
              </svg>
              {part.name}
            </div>
          ))}
          {fiberSections.map((section) => (
            <h4
              style={{ gridColumn: `span ${section.parts}` }}
              key={section.name}
            >
              {section.name}
            </h4>
          ))}
        </div>

        <button className="cue" data-go="1">
          Scroll to explore
          <i aria-hidden="true" />
        </button>
      </header>
    </StoryEngine>
  );
}
