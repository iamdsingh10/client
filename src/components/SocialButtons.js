import React, { useState } from "react";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";
import "./SocialButtons.css";

const SocialButtons = () => {
  const [hovered, setHovered] = useState(null);

  // WhatsApp config
  const phoneNumber = "918521181475";
  const message = encodeURIComponent(
    "Hi Sanam Luxe, I'm interested in your services. Could you share more details?"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  // Instagram config
  const instagramHandle = "sanamluxehere";
  const instagramUrl = `https://www.instagram.com/${instagramHandle}/`;

  // Email config
  const emailAddress = "sanamluxe@gmail.com";
  const emailUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
    "Inquiry from Sanam Luxe Website"
  )}&body=${encodeURIComponent(
    "Hi Sanam Luxe,\n\nI'm interested in your services. Could you share more details?\n\nThanks!"
  )}`;

  return (
    <div className="social-container">
      {/* Email */}
      <div className="social-item">
        <span className={`social-tooltip ${hovered === "em" ? "show" : ""}`}>
          Email us
        </span>
        <a
          href={emailUrl}
          className="social-btn email-btn"
          aria-label="Send us an email"
          onMouseEnter={() => setHovered("em")}
          onMouseLeave={() => setHovered(null)}
        >
          <FaEnvelope className="social-icon" />
        </a>
      </div>

      {/* Instagram */}
      <div className="social-item">
        <span className={`social-tooltip ${hovered === "ig" ? "show" : ""}`}>
          Follow on Instagram
        </span>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn instagram-btn"
          aria-label="Follow on Instagram"
          onMouseEnter={() => setHovered("ig")}
          onMouseLeave={() => setHovered(null)}
        >
          <FaInstagram className="social-icon" />
        </a>
      </div>

      {/* WhatsApp */}
      <div className="social-item">
        <span className={`social-tooltip ${hovered === "wa" ? "show" : ""}`}>
          Chat with us
        </span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn whatsapp-btn"
          aria-label="Chat on WhatsApp"
          onMouseEnter={() => setHovered("wa")}
          onMouseLeave={() => setHovered(null)}
        >
          <FaWhatsapp className="social-icon" />
          <span className="pulse-ring"></span>
        </a>
      </div>
    </div>
  );
};

export default SocialButtons;
