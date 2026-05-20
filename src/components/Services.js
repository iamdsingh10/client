import React from "react";
import "./Services.css";

const services = [
  {
    title: "Interior Design",
    description:
      "Bespoke residential and commercial interior design tailored to your taste and lifestyle.",
    icon: "❖",
  },
  {
    title: "Luxury Home Décor",
    description:
      "Curated décor pieces and styling that transform every room into a statement.",
    icon: "✦",
  },
  {
    title: "Modular Kitchen & Furniture",
    description:
      "Functional, elegant modular kitchens and custom furniture built to last.",
    icon: "◈",
  },
  {
    title: "Wedding & Event Styling",
    description:
      "Unforgettable wedding and event décor — from intimate gatherings to grand celebrations.",
    icon: "✧",
  },
  {
    title: "Custom Design Solutions",
    description:
      "One-of-a-kind design solutions crafted around your unique vision and space.",
    icon: "◆",
  },
  {
    title: "Cross-border Services",
    description:
      "Premium interior design services across India 🇮🇳 and Nepal 🇳🇵.",
    icon: "❈",
  },
  {
    title: "Farmhouse Construction",
    description:
      "End-to-end luxury farmhouse construction blending nature, comfort, and elegance.",
    icon: "⌂",
    brochure: "/brochures/farmhouse-brochure.pdf",
  },
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="section-header">
          <span className="section-eyebrow">What We Offer</span>
          <h2 className="section-title">Our Services</h2>
          <div className="section-divider"></div>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              {service.brochure && (
                <a
                  href={service.brochure}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-brochure-btn"
                >
                  Download Brochure ↓
                </a>
              )}
              <div className="service-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
