import React from "react";
import "./WhyChooseUs.css";

const reasons = [
  {
    title: "Unique & Creative Designs",
    description: "Every space tells a unique story crafted around your personality.",
  },
  {
    title: "Affordable Luxury",
    description: "Premium quality and elegance, within reach.",
  },
  {
    title: "Professional Team",
    description: "Skilled designers and craftsmen committed to excellence.",
  },
  {
    title: "Timely Project Delivery",
    description: "We respect your time — every project, on schedule.",
  },
  {
    title: "Personalized Approach",
    description: "Your vision, our craft — tailored to perfection.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="why-us">
      <div className="why-us-container">
        <div className="section-header">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">The Sanam Luxe Promise</h2>
          <div className="section-divider"></div>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => (
            <div className="why-card" key={index}>
              <div className="why-star">★</div>
              <h3 className="why-title">{reason.title}</h3>
              <p className="why-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
