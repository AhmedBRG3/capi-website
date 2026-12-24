import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import "./Navbar.css";
import logo1 from "../../assets/logo1.webp";

const labels = {
  en: { about: "About", sectors: "Our Sectors", companies: "Our Companies", contact: "Contact Us" },
  ar: { about: "من نحن", sectors: "قطاعاتنا", companies: "شركاتنا", contact: "اتصل بنا" },
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const L = labels[isAr ? "ar" : "en"];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleLanguage = () => i18n.changeLanguage(isAr ? "en" : "ar");
  const close = () => setOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <Link className="logo" to="hero" smooth duration={500} offset={-100} onClick={close}>
        <img src={logo1} alt="CAPI Logo" />
      </Link>

      <ul className="nav-links">
        {["about", "sectors", "companies", "contact"].map((k) => (
          <li key={k}>
            <Link to={k} smooth duration={600} offset={-80} onClick={close}>
              {L[k]}
            </Link>
          </li>
        ))}
      </ul>

      <button className="lang-btn" onClick={toggleLanguage} aria-label="Switch language">
        {isAr ? "English" : "العربية"}
      </button>
      <button
        className="burger"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        aria-expanded={open}
      >
        <span /><span /><span />
      </button>
    </nav>
  );
};

export default Navbar;
