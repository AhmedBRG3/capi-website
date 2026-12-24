import React from "react";
import "./Footer.css";
import logo1 from "../../assets/logo1.webp";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer-container">
      <div className="footer-grid">
        <div className="footer-left">
          <img src={logo1} alt="CAPI Logo" className="footer-logo" />
          <p className="footer-text">{t("footer.text")}</p>
        </div>
        <div className="footer-right">
          <h3 className="footer-title">{t("footer.contacts.title")}</h3>
          <a className="footer-contact" href={`mailto:${t("footer.contacts.email")}`}>
            {t("footer.contacts.email")}
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} CAPI</span>
        <span className="footer-created">
          {t("footer.created_by")}
          <a className="footer-credit" href="https://novaadv.com" target="_blank" rel="noopener noreferrer">
            NOVA
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
