import React from "react";
import Hero from "../components/Hero/Hero";
import { Section, StageCards, Card, Paragraphs, Points, ComingSoon, CtaBand, Btn, ArrowLink } from "../components/ui/ui";
import { home, stages, brands } from "../content/site";
import useSeo from "../hooks/useSeo";

// Turns b.linkText inside a paragraph into a link to b.url (opens in a new tab).
const withLink = (text, b) => {
  if (!b.url || !b.linkText || !text.includes(b.linkText)) return text;
  const [before, after] = text.split(b.linkText);
  return (
    <>
      {before}
      <a href={b.url} target="_blank" rel="noopener noreferrer" className="inline-link">
        {b.linkText}
      </a>
      {after}
    </>
  );
};

const Home = () => {
  useSeo("/");
  return (
    <>
      <Hero eyebrow="CAPI Group" {...home.hero} />

      <Section title={home.stagesTitle}>
        <StageCards stages={stages} />
      </Section>

      <Section title={home.brandsTitle} intro={home.brandsIntro} tone="alt">
        <div className="grid-3">
          {home.brands.map((b) => (
            <Card key={b.key} kicker={b.stage} title={brands[b.key].name} className="brand-card">
              {b.paragraphs.map((p, i) => (
                <p key={i}>{withLink(p, b)}</p>
              ))}
              <ArrowLink to={`/what-we-do/${b.key}/`} href={b.url}>
                Explore {brands[b.key].name}
              </ArrowLink>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid-2 split">
          <div className="rv">
            <h2 className="section-heading">{home.why.title}</h2>
            <Paragraphs items={[home.why.text]} />
          </div>
          <div className="rv">
            <h2 className="section-heading">{home.get.title}</h2>
            <Points items={home.get.items.map((text) => ({ text }))} />
          </div>
        </div>
      </Section>

      <Section title={home.work.title} tone="alt">
        <ComingSoon text={home.work.soon}>
          <Btn to={home.work.button.to} variant="ghost">{home.work.button.label}</Btn>
        </ComingSoon>
      </Section>

      <Section title={home.people.title}>
        <ComingSoon text={home.people.soon}>
          <Btn to={home.people.button.to} variant="ghost">{home.people.button.label}</Btn>
        </ComingSoon>
      </Section>

      <CtaBand {...home.cta} />
    </>
  );
};

export default Home;
