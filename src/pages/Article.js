import React from "react";
import { useParams, Link } from "react-router-dom";
import { PageHero, Points, Btn, ArrowLink } from "../components/ui/ui";
import { getArticle } from "../content/articles";
import useSeo from "../hooks/useSeo";
import NotFound from "./NotFound";
import "./Article.css";

const Block = ({ block }) => {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "list":
      return <Points items={block.items} ordered={block.ordered} />;
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    case "read": {
      const a = getArticle(block.slug);
      return (
        <p className="article-read">
          <strong>Read:</strong> <Link to={`/our-thinking/${a.slug}/`}>{a.title}</Link>
        </p>
      );
    }
    default:
      return <p>{block.text}</p>;
  }
};

const Article = () => {
  const { slug } = useParams();
  const a = getArticle(slug);
  useSeo(`/our-thinking/${slug}/`);
  if (!a) return <NotFound />;
  const next = getArticle(a.next.readNext);

  return (
    <>
      <PageHero eyebrow={a.kicker || `Our Thinking · ${a.stage}`} title={a.title}>
        <p className="article-byline">
          By the {a.team} team
          {a.lastChecked && <> · Last checked: {a.lastChecked}</>}
        </p>
      </PageHero>

      <article className="article-body">
        {a.blocks.map((b, i) => (
          <Block key={i} block={b} />
        ))}

        {a.sources && (
          <>
            <h2>Sources</h2>
            <ul className="article-sources">
              {a.sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}

        {a.disclaimer && <p className="article-disclaimer">{a.disclaimer}</p>}

        <div className="article-next">
          <h2>Next step</h2>
          <p>{a.next.text}</p>
          <div className="article-next-actions">
            <Btn to={a.next.button.to}>{a.next.button.label}</Btn>
            <span>
              Read next: <ArrowLink to={`/our-thinking/${next.slug}/`}>{next.title}</ArrowLink>
            </span>
          </div>
        </div>

        <p className="article-back">
          <Link to="/our-thinking/#articles">← All articles</Link>
        </p>
      </article>
    </>
  );
};

export default Article;
