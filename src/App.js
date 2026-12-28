import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { ScrollProgress, CursorGlow, useRevealObserver } from "./components/Effects/Effects";
import Home from "./pages/Home";
import WhoWeAre from "./pages/WhoWeAre";
import Values from "./pages/Values";
import Brand from "./pages/Brand";
import WhatWeDo from "./pages/WhatWeDo";
import OurThinking from "./pages/OurThinking";
import Article from "./pages/Article";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// New page: start at the top. Link with #id: scroll to that section.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
};

const Layout = () => {
  const { pathname } = useLocation();
  useRevealObserver(".rv, .section-heading", [pathname]);

  return (
    <>
      <ScrollManager />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/who-we-are/values-and-culture" element={<Values />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/what-we-do/founders" element={<Brand id="founders" key="founders" />} />
          <Route path="/what-we-do/nexus" element={<Brand id="nexus" key="nexus" />} />
          <Route path="/what-we-do/nova" element={<Brand id="nova" key="nova" />} />
          <Route path="/our-thinking" element={<OurThinking />} />
          <Route path="/our-thinking/:slug" element={<Article />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

const App = () => (
  <Router>
    <Layout />
  </Router>
);

export default App;
