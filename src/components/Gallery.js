import React, { useState, useEffect, useCallback } from "react";
import "./Gallery.css";

const galleryImages = [
  // Interior (7)
  { src: "/gallery/in0.jpeg", title: "Luxury Living Room", category: "Interior" },
  { src: "/gallery/in1.jpeg", title: "Outdoor Patio Lounge", category: "Interior" },
  { src: "/gallery/in2.jpeg", title: "Master Bedroom Suite", category: "Interior" },
  { src: "/gallery/in3.jpeg", title: "Entertainment Wall", category: "Interior" },
  { src: "/gallery/in4.jpeg", title: "Sacred Pooja Room", category: "Interior" },
  { src: "/gallery/in5.jpeg", title: "Modular Kitchen", category: "Interior" },
  { src: "/gallery/in6.jpeg", title: "Dining & Staircase", category: "Interior" },
  // Fountain (4)
  { src: "/gallery/f1.jpeg", title: "Classic Garden Fountain", category: "Fountain" },
  { src: "/gallery/f2.jpeg", title: "Stone Waterfall Feature", category: "Fountain" },
  { src: "/gallery/f3.jpeg", title: "LED Night Fountain", category: "Fountain" },
  { src: "/gallery/f4.jpeg", title: "Grand Open Fountain", category: "Fountain" },
  // Swimming Pool (4)
  { src: "/gallery/sp1.jpeg", title: "Private Luxury Pool", category: "Swimming Pool" },
  { src: "/gallery/sp2.jpeg", title: "Landscaped Resort Pool", category: "Swimming Pool" },
  { src: "/gallery/sp3.jpeg", title: "Mosaic Tile Pool", category: "Swimming Pool" },
  { src: "/gallery/sp4.jpeg", title: "Garden Plunge Pool", category: "Swimming Pool" },
  // Landscape (5)
  { src: "/gallery/l1.jpeg", title: "Vibrant Flower Bed", category: "Landscape" },
  { src: "/gallery/l2.jpeg", title: "Lush Green Garden", category: "Landscape" },
  { src: "/gallery/l3.jpeg", title: "Fern & Hydrangea Border", category: "Landscape" },
  { src: "/gallery/l4.jpeg", title: "Modern Backyard Lounge", category: "Landscape" },
  { src: "/gallery/l5.jpeg", title: "Resort-Style Lawn", category: "Landscape" },
];

const categories = ["All", "Interior", "Swimming Pool", "Fountain", "Landscape"];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);

  const goNext = useCallback(() => {
    setLightbox((prev) =>
      prev !== null ? (prev + 1) % filtered.length : null
    );
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setLightbox((prev) =>
      prev !== null ? (prev - 1 + filtered.length) % filtered.length : null
    );
  }, [filtered.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (lightbox === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, goNext, goPrev]);

  useEffect(() => {
    if (lightbox !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  // Close lightbox when category changes
  useEffect(() => { setLightbox(null); }, [activeCategory]);

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <div className="section-header">
          <span className="section-eyebrow">Our Portfolio</span>
          <h2 className="section-title">Gallery</h2>
          <div className="section-divider"></div>
        </div>

        <p className="gallery-intro">
          A curated showcase of our finest projects — from luxury interiors to
          stunning swimming pools and elegant fountain installations.
        </p>

        {/* Category Filter Tabs */}
        <div className="gallery-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery-tab ${activeCategory === cat ? "gallery-tab-active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map((image, index) => (
            <div
              className={`gallery-item ${index === 0 ? "gallery-item-large" : ""}`}
              key={image.src}
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="gallery-img"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <span className="gallery-category">{image.category}</span>
                <h3 className="gallery-title">{image.title}</h3>
                <span className="gallery-view">View ↗</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>✕</button>
            <button className="lightbox-nav lightbox-prev" onClick={goPrev}>‹</button>
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].title}
              className="lightbox-img"
            />
            <button className="lightbox-nav lightbox-next" onClick={goNext}>›</button>
            <div className="lightbox-info">
              <span className="lightbox-category">{filtered[lightbox].category}</span>
              <h3 className="lightbox-title">{filtered[lightbox].title}</h3>
              <span className="lightbox-counter">{lightbox + 1} / {filtered.length}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
