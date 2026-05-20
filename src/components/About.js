import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <span className="section-eyebrow">About Us</span>
          <h2 className="section-title">Who We Are</h2>
          <div className="section-divider"></div>
        </div>

        <p className="about-intro">
          Sanam Luxe is a modern interior design and décor company specializing
          in creating sophisticated, stylish, and functional spaces. With a
          passion for innovation and detail, we design environments that reflect
          personality and elegance.
        </p>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-card-icon">◆</div>
            <h3>Our Mission</h3>
            <p>
              To deliver high-quality interior solutions that blend luxury with
              comfort.
            </p>
          </div>
          <div className="about-card">
            <div className="about-card-icon">◆</div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted name in premium interior design across India
              and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
