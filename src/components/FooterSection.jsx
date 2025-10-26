import React from "react";
import { motion as Motion } from "framer-motion";
import "./FooterSection.css";
import { FaSnapchatGhost, FaInstagram, FaTiktok, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

const FooterSection = () => {
  return (
    <Motion.footer
      className="footer-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <Motion.div
        className="footer-icon"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img src="/icon.png" alt="Logo" />
      </Motion.div>
      <Motion.div
        className="footer-links"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <span>Our Story</span>
        <span>Menu</span>
        <span>Afternoon Tea</span>
        <span>Events</span>
        <span>Chutnee Family</span>
        <span>Contact</span>
      </Motion.div>
      <Motion.div
        className="footer-info"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <p className="footer-address">
          <FaMapMarkerAlt className="footer-icon-inline" /> 124 The Broadway, Southall, London, UB1 1QF
        </p>
        <p className="footer-phone">
          <FaPhoneAlt className="footer-icon-inline" /> 02085711688
        </p>
      </Motion.div>
      <Motion.div
        className="footer-socials"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 1 }}
      >
        <FaSnapchatGhost />
        <FaInstagram />
        <FaTiktok />
      </Motion.div>
      <hr className="footer-line" />
      <Motion.p
        className="footer-copy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1 }}
      >
        Copyright 2024 © All Right Reserved. Developed By Foood.ai
      </Motion.p>
    </Motion.footer>
  );
};

export default FooterSection;
