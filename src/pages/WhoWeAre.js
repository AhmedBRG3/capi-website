import React from "react";
import { PageHero, Section, Paragraphs, Card, ComingSoon, CtaBand, ArrowLink } from "../components/ui/ui";
import { whoWeAre, stages } from "../content/site";
import useSeo from "../hooks/useSeo";

const WhoWeAre = () => {
  useSeo("/who-we-are/");
  return (
    <>
      <PageHero eyebrow={whoWeAre.eyebrow} title={whoWeAre.title} />

      <Section narrow>
        <Paragraphs items={whoWeAre.paragraphs} className="prose rv" />
        <div className="stage-strip rv" aria-label="The three stages">
          {stages.map((s) => (
            <div key={s.key} className="stage-strip-item">
              <span>{s.stage}</span>
              <ArrowLink to={s.link.to}>{s.link.label.replace("Go to ", "")}</ArrowLink>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <div className="grid-3">
          {whoWeAre.pillars.map((p) => (
            <Card key={p.title} title={p.title}>
              <p>{p.text}</p>
            </Card>
          ))}
        </div>
        <p className="see-also rv">
          <ArrowLink to="/who-we-are/values-and-culture/">Our values and culture</ArrowLink>
        </p>
      </Section>

      <Section id="leadership" title={whoWeAre.leadership.title}>
        <ComingSoon text={whoWeAre.leadership.soon} />
      </Section>

      <CtaBand title="Talk to us about your business" button={whoWeAre.button} />
    </>
  );
};

export default WhoWeAre;
