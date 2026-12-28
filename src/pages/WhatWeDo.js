import React from "react";
import { PageHero, Section, Card, CtaBand, ArrowLink } from "../components/ui/ui";
import { whatWeDo, home, brands } from "../content/site";
import useSeo from "../hooks/useSeo";

const WhatWeDo = () => {
  useSeo("/what-we-do/");
  return (
    <>
      <PageHero eyebrow={whatWeDo.eyebrow} title={whatWeDo.title} intro={whatWeDo.intro} />
      <Section title={home.brandsTitle} intro={home.brandsIntro}>
        <div className="grid-3">
          {home.brands.map((b) => (
            <Card key={b.key} kicker={b.stage} title={brands[b.key].name} className="brand-card">
              <p>{brands[b.key].lead}</p>
              <ArrowLink to={`/what-we-do/${b.key}/`}>Explore {brands[b.key].name}</ArrowLink>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand {...home.cta} />
    </>
  );
};

export default WhatWeDo;
