import React, { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./Effects.css";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
};

export const CursorGlow = () => {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    const move = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      if (ref.current) ref.current.style.transform = `translate(${x - 250}px, ${y - 250}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />;
};

// Adds .in-view to targeted elements once they scroll into view.
export const useRevealObserver = (selector, deps = []) => {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      }),
      { threshold: 0.2 }
    );
    const t = setTimeout(() => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.style.setProperty("--i", i % 6);
        io.observe(el);
      });
    }, 100);
    return () => { clearTimeout(t); io.disconnect(); };
    // eslint-disable-next-line
  }, deps);
};

export const Marquee = ({ items }) => {
  const row = (k) => (
    <div className="marquee-row" key={k} aria-hidden={k === 1}>
      {items.map((it, i) => (
        <span className="marquee-item" key={i}>
          {it}
          <i className="marquee-dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" dir="ltr">
      <div className="marquee-track">{row(0)}{row(1)}</div>
    </div>
  );
};
