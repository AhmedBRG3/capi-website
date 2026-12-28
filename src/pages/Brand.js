import React from "react";
import { PageHero, Section, Paragraphs, Points, ComingSoon, CtaBand, Btn, ArrowLink } from "../components/ui/ui";
import { brands } from "../content/site";
import { articles } from "../content/articles";
import useSeo from "../hooks/useSeo";

const Brand = ({ id }) => {
  const b = brands[id];
  useSeo(`/what-we-do/${id}/`);
  const reading = articles.filter((a) => a.team === b.name);

  return (
    <>
      <PageHero eyebrow={`${b.name} · ${b.stage}`} title={b.title} intro={b.lead}>
        <Btn to={b.button.to}>{b.button.label}</Btn>
      </PageHero>

      <Section narrow>
        <Paragraphs items={b.paragraphs} className="prose rv" />
      </Section>

      <Section title="Services" tone="alt">
        <Points items={b.services} className="points-cards rv" />
      </Section>

      {b.extra && (
        <Section narrow>
          <div className="callout rv">
            <h2 className="sub-heading">{b.extra.title}</h2>
            <p>{b.extra.text}</p>
          </div>
        </Section>
      )}

      {b.work && (
        <Section id="selected-work" title={b.work.title}>
          <ComingSoon text={b.work.soon} />
        </Section>
      )}

      {reading.length > 0 && (
        <Section title="From Our Thinking" tone="alt">
          <div className="grid-3">
            {reading.map((a) => (
              <article key={a.slug} className="card rv">
                <span className="card-kicker">{a.kicker || a.stage}</span>
                <h3 className="card-title">{a.title}</h3>
                <p>{a.summary}</p>
                <ArrowLink to={`/our-thinking/${a.slug}/`}>Read Article</ArrowLink>
              </article>
            ))}
          </div>
        </Section>
      )}

      <CtaBand title={`Talk to ${b.name}`} button={b.button} />
    </>
  );
};

export default Brand;
