import React from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./Sectors.css";

const icons = [
  <path key="0" d="M3 20h18M6 16V9m6 7V4m6 12v-5" />,
  <path key="1" d="M4 10v4h3l7 4V6L7 10H4zm13-1a4 4 0 010 6" />,
];

const Sectors = () => {
  const { t } = useTranslation();
  const items = t("sectors.items", { returnObjects: true });

  return (
    <section className="sectors-container">
      <div className="sectors-inner">
        <div className="title-container">
          <h2 className="sectors-title">{t("sectors.title")}</h2>
          <p className="sectors-subtitle">{t("sectors.subtitle")}</p>
        </div>
        <div className="sectors-grid">
          {Array.isArray(items) &&
            items.map((s, i) => (
              <motion.article
                key={i}
                className="sector-card"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="sector-watermark" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="sector-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {icons[i % icons.length]}
                  </svg>
                </div>
                <h3 className="sector-name">{s.title}</h3>
                <p className="sector-desc">{s.description}</p>
                <h4 className="sector-services-title">{t("sectors.services")}</h4>
                <ul className="sector-list">
                  {s.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link to="contact" smooth duration={700} offset={-80} className="sector-cta">
                  {t("sectors.cta")} <span aria-hidden="true">→</span>
                </Link>
              </motion.article>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Sectors;
