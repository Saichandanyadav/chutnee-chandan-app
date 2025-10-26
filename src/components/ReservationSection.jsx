import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';
import './ReservationSection.css';

const ReservationSection = () => {
  return (
    <Motion.div
      className="reservation-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Motion.div
        className="reservation-content"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="reservation-text-container">
          <Motion.h1
            className="reservation-title"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            Reserve Your Table at Chutnée
          </Motion.h1>
          <Motion.p
            className="reservation-description"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            Whether you're planning a cozy breakfast, a family dinner, or a stylish catch-up with friends — we’ve got the perfect seat waiting for you.
          </Motion.p>
          <Motion.button
            className="reservation-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Now
          </Motion.button>
        </div>
      </Motion.div>
      <Motion.div
        className="play-icon-container"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <FaPlay className="play-icon" />
      </Motion.div>
    </Motion.div>
  );
};

export default ReservationSection;
