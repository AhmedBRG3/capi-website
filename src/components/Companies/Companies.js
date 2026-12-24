import React, { useState } from "react";
import { useTranslation } from "react-i18next"; // Import translation hook
import "./Companies.css";
import egyptFlag from "../../assets/egyptFlag.webp";
import ksaFlag from "../../assets/ksaFlag.webp";
import nova from "../../assets/nova.svg";
import uaeFlag from "../../assets/uaeFlag.webp";

const Companies = () => {
  const { t } = useTranslation(); // Initialize translation hook
  const [, setHoveredCountry] = useState(null);

  return (
    <div className="companies-container">
      <div className="loaction-background">
        <h2 className="companies-title">{t("companies.where_are_we")}</h2>
        <div className="locations">
          <div className="background-overlay"></div>
          <div
            className="location rv"
            onMouseEnter={() => setHoveredCountry("egypt")}
            onMouseLeave={() => setHoveredCountry(null)}
          >
            <img src={egyptFlag} loading="lazy" alt={t("companies.countries.egypt")} />
            <p>{t("companies.countries.egypt")}</p>
          </div>
          <div
            className="location rv"
            onMouseEnter={() => setHoveredCountry("ksa")}
            onMouseLeave={() => setHoveredCountry(null)}
          >
            <img src={ksaFlag} loading="lazy" alt={t("companies.countries.ksa")} />
            <p>{t("companies.countries.ksa")}</p>
          </div>
          <div
            className="location rv"
            onMouseEnter={() => setHoveredCountry("uae")}
            onMouseLeave={() => setHoveredCountry(null)}
          >
            <img src={uaeFlag} loading="lazy" alt={t("companies.countries.uae")} />
            <p>{t("companies.countries.uae")}</p>
          </div>
        </div>
      </div>

      <h2 className="companies-title">{t("companies.our_companies")}</h2>
      <div className="company-grid">
        <a
          className="rv"
          href="https://novaadv.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nova Advertising"
        >
          <img src={nova} alt="Nova Advertising" width="290" height="107" loading="lazy" className="company-logo" />
        </a>
      </div>
    </div>
  );
};

export default Companies;
