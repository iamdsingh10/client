import React from "react";
import "./Work.css";

const workFocus = [
  { title: "Modern & Minimalist Designs", number: "01" },
  { title: "Luxury Spaces", number: "02" },
  { title: "Functional Layouts", number: "03" },
  { title: "Premium Finishing", number: "04" },
];

const Work = () => {
  return (
    <section id="projects" className="work">
      <div className="work-container">
        <div className="section-header">
          <span className="section-eyebrow">Our Work</span>
          <h2 className="section-title">Crafted with Passion</h2>
          <div className="section-divider"></div>
        </div>

        <p className="work-intro">
          At Sanam Luxe, every project is a reflection of creativity and
          craftsmanship. Here's what defines our work:
        </p>

        <div className="work-grid">
          {workFocus.map((item, index) => (
            <div className="work-item" key={index}>
              <span className="work-number">{item.number}</span>
              <h3 className="work-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
