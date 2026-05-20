import React from "react";
import "./Team.css";

const team = [
  {
    name: "Golu Gandhi",
    role: "Founder & Lead Designer",
    bio: "The visionary behind Sanam Luxe. Golu specializes in luxury interior concepts and modern design aesthetics, ensuring every project reflects elegance, innovation, and perfection.",
    image: "/team/golu.jpeg",
    initials: "GG",
  },
  {
    name: "Sanam",
    role: "Co-Founder & Creative Director",
    bio: "Sanam brings fresh creativity and trend-driven ideas into every project. She focuses on styling, color combinations, and delivering a premium client experience.",
    image: "/team/sanam.jpeg",
    initials: "S",
  },
  {
    name: "Aryan Sharma",
    role: "Project Manager",
    bio: "Aryan handles project planning and execution with precision. He ensures smooth workflow, timely delivery, and coordination between design and on-site teams.",
    image: "/team/aryan.jpeg",
    initials: "AS",
  },
  {
    name: "Adnan Siddiqui",
    role: "Interior Designer & Civil Engineering Execution Head",
    bio: "Adnan oversees on-site work and ensures high-quality craftsmanship. His attention to detail guarantees that every design is executed perfectly.",
    image: "/team/adnan.jpeg",
    initials: "AS",
  },
  {
    name: "Execution Team",
    role: "Skilled Professionals",
    bio: "Our team of expert craftsmen, architects, and workers bring designs to life with quality, precision, and dedication.",
    image: null,
    initials: "★",
  },
];

const Team = () => {
  return (
    <section id="team" className="team">
      <div className="team-container">
        <div className="section-header">
          <span className="section-eyebrow">Our Team</span>
          <h2 className="section-title">The Creative Minds</h2>
          <div className="section-divider"></div>
        </div>
        <p className="team-intro">
          Meet the people behind Sanam Luxe — a passionate team of designers,
          managers, and craftsmen dedicated to bringing your vision to life.
        </p>

        <div className="team-grid">
          {team.map((member, idx) => (
            <div className="team-card" key={idx}>
              <div className="team-image-wrap">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image"
                  />
                ) : (
                  <div className="team-placeholder">{member.initials}</div>
                )}
                <div className="team-overlay"></div>
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p className="team-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
