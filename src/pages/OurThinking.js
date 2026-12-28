import React from "react";
import { PageHero, Section, Paragraphs, Card, CtaBand, Btn, ArrowLink } from "../components/ui/ui";
import { thinking } from "../content/site";
import { getArticle } from "../content/articles";
import useSeo from "../hooks/useSeo";

const OurThinking = () => {
  useSeo("/our-thinking/");
  const t = thinking;
  const guide = getArticle(t.guide.slug);

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <Section>
        <div className="grid-2 split">
          <div className="rv">
            <h2 className="section-heading">{t.purpose.title}</h2>
            <Paragraphs items={t.purpose.paragraphs} />
          </div>
          <div className="rv">
            <h2 className="section-heading">{t.strategy.title}</h2>
            <Paragraphs items={t.strategy.paragraphs} />
          </div>
        </div>
      </Section>

      <Section title={t.work.title} tone="alt">
        <div className="grid-3">
          {t.work.items.map((w) => (
            <Card key={w.brand} kicker={w.stage} title={w.brand}>
              <p>{w.text}</p>
              <ArrowLink to={w.link.to}>{w.link.label}</ArrowLink>
            </Card>
          ))}
        </div>
        <div className="callout rv">
          <h3 className="sub-heading">{t.decisions.title}</h3>
          <p>{t.decisions.text}</p>
        </div>
      </Section>

      <CtaBand {...t.stageCta} />

      <Section id="articles" title={t.answers.title} tone="alt">
        <Paragraphs items={t.answers.paragraphs} className="prose rv" />

        <h3 className="sub-heading rv guide-heading">{t.guide.title}</h3>
        <article className="guide-card rv">
          <span className="card-kicker">{guide.title}</span>
          <h3 className="card-title">{guide.summaryStrong}</h3>
          <p>{guide.summary}</p>
          <Btn to={`/our-thinking/${guide.slug}/`}>{t.guide.button}</Btn>
        </article>
      </Section>

      <Section title={t.byStageTitle}>
        <div className="grid-3">
          {t.byStage.map((group) => (
            <div key={group.stage} className="stage-column rv">
              <h3 className="stage-column-title">{group.stage}</h3>
              {group.slugs.map((slug) => {
                const a = getArticle(slug);
                return (
                  <article key={slug} className="article-teaser">
                    <h4>{a.title}</h4>
                    <p>{a.summary}</p>
                    <ArrowLink to={`/our-thinking/${slug}/`}>Read Article</ArrowLink>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </Section>

      <CtaBand {...t.ask} />
    </>
  );
};

export default OurThinking;
