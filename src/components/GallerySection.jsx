import React from "react";
import { motion as Motion } from "framer-motion";
import "./GallerySection.css";

const galleryImages = [
  { img: "/reel-1.jpg" },
  { img: "/reel-2.jpg" },
  { img: "/reel-3.jpg" },
  { img: "/reel-4.jpg" },
];

const GallerySection = () => {
  return (
    <Motion.section
      className="gallery-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        OUR GALLERY
      </Motion.h1>
      <Motion.div
        className="gallery-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, staggerChildren: 0.2 }}
      >
        {galleryImages.map((item, index) => (
          <Motion.div
            className="gallery-item"
            key={index}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 * index, duration: 0.8 }}
          >
            <img src={item.img} alt={`Gallery ${index + 1}`} />
          </Motion.div>
        ))}
      </Motion.div>
    </Motion.section>
  );
};

export default GallerySection;
