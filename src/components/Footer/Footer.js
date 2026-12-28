import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import logo1 from "../../assets/logo1.webp";
import { EMAIL, TAGLINE } from "../../content/site";

const columns = [
  {
    title: "Who We Are",
    links: [
      ["About CAPI Group", "/who-we-are/"],
      ["Values and Culture", "/who-we-are/values-and-culture/"],
      ["Our Thinking", "/our-thinking/"],
    ],
  },
  {
    title: "What We Do",
    links: [
      ["All brands", "/what-we-do/"],
      ["Founders", "/what-we-do/founders/"],
      ["Nexus", "/what-we-do/nexus/"],
      ["Nova", "/what-we-do/nova/"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Questions people ask", "/faq/"],
      ["Contact", "/contact/"],
    ],
  },
];

const Footer = () => (
  <footer className="footer-container">
    <div className="footer-grid">
      <div className="footer-left">
        <img src={logo1} alt="CAPI Global" className="footer-logo" />
        <p className="footer-text">{TAGLINE}</p>
        <a className="footer-contact" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
      {columns.map((col) => (
        <div key={col.title}>
          <h3 className="footer-title">{col.title}</h3>
          <ul className="footer-links">
            {col.links.map(([label, to]) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} CAPI Group</span>
      <span className="footer-created">
        This website was created by
        <a className="footer-credit" href="https://novaadv.com" target="_blank" rel="noopener noreferrer">
          NOVA
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
