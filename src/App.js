import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./index.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Element, scroller } from "react-scroll";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Footer from "./components/Footer/Footer";
import About from "./components/About/About";
import Sectors from "./components/Sectors/Sectors";
import Companies from "./components/Companies/Companies";
import ContactUs from "./components/ContactUs/ContactUs";
import { ScrollProgress, CursorGlow, Marquee, useRevealObserver } from "./components/Effects/Effects";
import "./i18n"; // Import the i18n configuration

const App = () => {
  const { i18n } = useTranslation();
  useEffect(() => {
    const ar = i18n.language === "ar";
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.body.classList.toggle("arabic", ar);

    // Keep the address and head tags in step with the language
    const url = new URL(window.location.href);
    if (ar) url.searchParams.set("lang", "ar");
    else url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);

    const set = (selector, attr, value) =>
      document.querySelector(selector)?.setAttribute(attr, value);
    const title = i18n.t("seo.title");
    const description = i18n.t("seo.description");
    document.title = title;
    set('meta[name="description"]', "content", description);
    ["og:title", "twitter:title"].forEach((n) =>
      set(`meta[property="${n}"], meta[name="${n}"]`, "content", title));
    ["og:description", "twitter:description"].forEach((n) =>
      set(`meta[property="${n}"], meta[name="${n}"]`, "content", description));
    set('meta[property="og:locale"]', "content", ar ? "ar_AR" : "en_US");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const c = new URL(canonical.href);
      c.search = ar ? "?lang=ar" : "";
      canonical.href = c.href;
      set('meta[property="og:url"]', "content", c.href);
    }
  }, [i18n, i18n.language]);

  useRevealObserver(".about-title, .sectors-title, .companies-title, .contact-title, .rv", [i18n.language]);
  const items = i18n.t("sectors.items", { returnObjects: true });
  const marqueeItems = Array.isArray(items) ? items.flatMap((x) => [x.title, ...x.tags]) : [];

  const scrollToSection = (section) => {
    scroller.scrollTo(section, {
      duration: 800,
      delay: 0,
      smooth: "easeInOutQuart",
    });
  };

  return (
    <Router>
      <ScrollProgress />
      <CursorGlow />
      <Navbar scrollToSection={scrollToSection} />
      <Routes>
        <Route
          path="/"
          element={
            <main className="main-content">
              <Element name="hero">
                <Hero />
              </Element>
              <Marquee items={marqueeItems} />
              <Element name="about">
                <About />
              </Element>
              <Element name="sectors">
                <Sectors />
              </Element>
              <Element name="companies">
                <Companies />
              </Element>
              <Element name="contact">
                <ContactUs />
              </Element>
            </main>
          }
        />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
