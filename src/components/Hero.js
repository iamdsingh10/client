import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-eyebrow">Dream · Design · Build</span>
        <h1 className="hero-title">
          Designing Luxury,<br />Crafting Dreams
        </h1>
        <p className="hero-subtitle">
          We transform spaces into timeless experiences — elegant interiors and
          premium décor solutions, brought to life with creativity, precision, and luxury.
        </p>
        <div className="hero-cta">
          <a href="#services" className="btn-primary">Explore Services</a>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span></span>
      </div>
    </section>
  );
};

export default Hero;
