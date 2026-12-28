import React from "react";
import { PageHero, Section, CtaBand } from "../components/ui/ui";
import { faq, home } from "../content/site";
import useSeo from "../hooks/useSeo";

const Faq = () => {
  useSeo("/faq/");
  return (
    <>
      <PageHero eyebrow={faq.eyebrow} title={faq.title} />
      <Section narrow>
        <div className="faq-list">
          {faq.items.map((item, i) => (
            <details key={item.q} className="faq-item rv" open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <CtaBand {...home.cta} />
    </>
  );
};

export default Faq;
