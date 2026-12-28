import React from "react";
import { PageHero, Section, Paragraphs, Card } from "../components/ui/ui";
import { values } from "../content/site";
import useSeo from "../hooks/useSeo";

const Values = () => {
  useSeo("/who-we-are/values-and-culture/");
  return (
    <>
      <PageHero eyebrow={values.eyebrow} title={values.title} intro={values.intro} />

      <Section title={values.valuesTitle}>
        <div className="grid-2">
          {values.values.map((v, i) => (
            <Card key={v.strong} kicker={`0${i + 1}`} title={v.strong}>
              <p>{v.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={values.cultureTitle} tone="alt" narrow>
        <Paragraphs items={values.culture} className="prose rv" />
      </Section>

      <Section title={values.commitmentsTitle}>
        <div className="grid-2">
          {values.commitments.map((c) => (
            <Card key={c.strong} title={c.strong.replace(":", "")}>
              <p>{c.text}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
};

export default Values;
