import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";
import logo1 from "../../assets/logo1.webp";
import { nav } from "../../content/site";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after every page change
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (item) => item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} ${open ? "open" : ""}`} aria-label="Main">
      <Link className="logo" to="/" aria-label="CAPI Group home">
        <img src={logo1} alt="CAPI Global" />
      </Link>

      <ul className="nav-links">
        {nav.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} className={isActive(item) ? "active" : ""}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <Link to="/contact/" className="nav-cta">
        Tell Us Your Stage
      </Link>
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
