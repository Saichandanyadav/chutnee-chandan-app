import React from "react";
import { motion as Motion } from "framer-motion";
import "./StayConnected.css";

const platforms = [
  { img: "/share-1.jpg", name: "TikTok" },
  { img: "/item-1.jpg", name: "Ig" },
  { img: "/reel-2.jpg", name: "Snap" },
];

const StayConnected = () => {
  return (
    <Motion.section
      className="stay-connected-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Stay Connected & Share <br /> Your Experience With Us!
      </Motion.h1>
      <Motion.div
        className="platforms-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {platforms.map((platform, index) => (
          <Motion.div
            className="platform-item"
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * index, duration: 0.8 }}
          >
            <img src={platform.img} alt={platform.name} />
            <div className="overlay-text">{platform.name}</div>
          </Motion.div>
        ))}
      </Motion.div>
    </Motion.section>
  );
};

export default StayConnected;
