import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import "./Contact.css";

const phoneNumbers = [
  { display: "+91 74888 97319", link: "917488897319", country: "India" },
  { display: "+91 85069 72001", link: "918506972001", country: "India" },
  { display: "+977 981-2323185", link: "9779812323185", country: "Nepal" },
];

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="section-header">
          <span className="section-eyebrow">Get in Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <div className="section-divider"></div>
        </div>

        <p className="contact-intro">
          DM us or contact us for bookings & consultations. Let's bring your
          vision to life.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>
            <h3>Location</h3>
            <p>Based in India</p>
            <p className="contact-sub">Serving India 🇮🇳 & Nepal 🇳🇵</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <FaPhoneAlt />
            </div>
            <h3>Call Us</h3>
            {phoneNumbers.map((phone, idx) => (
              <a
                key={idx}
                href={`tel:+${phone.link}`}
                className="contact-link"
              >
                {phone.display}
                <span className="contact-flag">
                  {phone.country === "Nepal" ? " 🇳🇵" : " 🇮🇳"}
                </span>
              </a>
            ))}
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <FaWhatsapp />
            </div>
            <h3>WhatsApp</h3>
            {phoneNumbers.map((phone, idx) => (
              <a
                key={idx}
                href={`https://wa.me/${phone.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                {phone.display}
                <span className="contact-flag">
                  {phone.country === "Nepal" ? " 🇳🇵" : " 🇮🇳"}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
