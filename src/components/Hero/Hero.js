import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./Hero.css";
import poster from "../../assets/hero-poster.jpg";
import jolee from "../../assets/jolee.mp4";

const ease = [0.22, 1, 0.36, 1];

const Rings = () => {
  const draw = (delay) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 2.2, delay, ease },
  });
  return (
    <svg className="rings-svg" viewBox="0 0 400 400" fill="none">
      <g className="rings-spin">
        <motion.circle cx="150" cy="200" r="120" stroke="#fff" strokeWidth="22" {...draw(0.3)} />
        <motion.circle cx="250" cy="200" r="120" stroke="#070f20" strokeWidth="44" {...draw(0.9)} />
        <motion.circle cx="250" cy="200" r="120" stroke="#ad8f58" strokeWidth="22" {...draw(0.9)} />
      </g>
    </svg>
  );
};

const Hero = ({ eyebrow, title, intro, button, link }) => {
  const videoRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rx = useTransform(sx, (v) => v * -40);
  const ry = useTransform(sy, (v) => v * -40);
  const tx = useTransform(sx, (v) => v * 14);
  const ty = useTransform(sy, (v) => v * 14);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 0.5;
  }, []);

  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const words = title.split(" ");
  const after = 0.3 + words.length * 0.06;

  return (
    <header className="hero" onMouseMove={onMove}>
      <video ref={videoRef} autoPlay loop muted playsInline preload="metadata" poster={poster} className="hero-video" aria-hidden="true">
        <source src={jolee} type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      <div className="hero-grid" aria-hidden="true" />
      <motion.div className="hero-rings" style={{ x: rx, y: ry }} aria-hidden="true">
        <Rings />
      </motion.div>
      <motion.div className="hero-inner" style={{ x: tx, y: ty }}>
        <motion.span
          className="hero-eyebrow"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          {eyebrow}
        </motion.span>
        <h1 className="hero-text" aria-label={title}>
          {words.map((w, i) => (
            <React.Fragment key={i}>
            <span className="word-mask" aria-hidden="true">
              <motion.span
                className="word"
                initial={{ y: "110%", rotate: 4 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.06, ease }}
              >
                {w}
              </motion.span>
            </span>{" "}
            </React.Fragment>
          ))}
        </h1>
        <motion.p
          className="hero-intro"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: after, ease }}
        >
          {intro}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: after + 0.2, ease }}
        >
          <Link to={button.to} className="btn btn-gold">
            {button.label}
          </Link>
          {link && (
            <Link to={link.to} className="hero-link">
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </motion.div>
      </motion.div>
      <div className="hero-scroll" aria-hidden="true"><span /></div>
    </header>
  );
};

export default Hero;
