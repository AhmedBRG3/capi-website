import React from "react";
import { Link } from "react-router-dom";
import "./ui.css";

// Links to another website (starting with http) open in a new tab.
const isExternal = (to) => /^https?:\/\//.test(to || "");
const EXT = { target: "_blank", rel: "noopener noreferrer" };

export const Btn = ({ to, children, variant = "gold", className = "" }) =>
  isExternal(to) ? (
    <a href={to} className={`btn btn-${variant} ${className}`} {...EXT}>
      {children}
    </a>
  ) : (
    <Link to={to} className={`btn btn-${variant} ${className}`}>
      {children}
    </Link>
  );

export const ArrowLink = ({ to, href, children }) =>
  href || isExternal(to) ? (
    <a href={href || to} className="arrow-link" {...EXT}>
      {children} <span aria-hidden="true">→</span>
    </a>
  ) : (
    <Link to={to} className="arrow-link">
      {children} <span aria-hidden="true">→</span>
    </Link>
  );

export const PageHero = ({ eyebrow, title, intro, children }) => (
  <header className="page-hero">
    <div className="page-hero-grid" aria-hidden="true" />
    <div className="page-hero-inner">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 className="page-title">{title}</h1>
      {intro && <p className="page-intro">{intro}</p>}
      {children && <div className="page-hero-actions">{children}</div>}
    </div>
  </header>
);

export const Section = ({ id, title, intro, children, tone, narrow }) => (
  <section id={id} className={`section ${tone ? `section-${tone}` : ""}`}>
    <div className={`section-inner ${narrow ? "section-narrow" : ""}`}>
      {title && <h2 className="section-heading rv">{title}</h2>}
      {intro && <p className="section-intro rv">{intro}</p>}
      {children}
    </div>
  </section>
);

export const Paragraphs = ({ items, className = "prose" }) => (
  <div className={className}>
    {items.map((p, i) => (
      <p key={i}>{p}</p>
    ))}
  </div>
);

// List of { strong?, text } items: bold lead-in followed by the rest of the sentence.
export const Points = ({ items, ordered, className = "" }) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`points ${ordered ? "points-ordered" : ""} ${className}`}>
      {items.map((it, i) => (
        <li key={i}>
          {it.strong && <strong>{it.strong}</strong>} {it.text}
        </li>
      ))}
    </Tag>
  );
};

export const ComingSoon = ({ text, children }) => (
  <div className="coming-soon rv">
    <span className="coming-soon-tag">Coming soon</span>
    <p>{text}</p>
    {children}
  </div>
);

export const CtaBand = ({ title, text, button }) => (
  <section className="cta-band">
    <div className="cta-band-inner rv">
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {button && <Btn to={button.to}>{button.label}</Btn>}
    </div>
  </section>
);

export const Card = ({ kicker, title, children, className = "" }) => (
  <article className={`card rv ${className}`}>
    {kicker && <span className="card-kicker">{kicker}</span>}
    {title && <h3 className="card-title">{title}</h3>}
    {children}
  </article>
);

export const StageCards = ({ stages }) => (
  <div className="grid-3">
    {stages.map((s) => (
      <Card key={s.key} kicker={s.stage} title={s.title} className="stage-card">
        <p>{s.text}</p>
        <ArrowLink to={s.link.to}>{s.link.label}</ArrowLink>
      </Card>
    ))}
  </div>
);
