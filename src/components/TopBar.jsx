import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { SiSnapchat, SiInstagram, SiTiktok } from "react-icons/si";
import { motion as Motion } from "framer-motion";
import "./TopBar.css";

const TopBar = () => {
  return (
    <Motion.div
      className="topbar-container"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Motion.div
        className="topbar-left"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="topbar-item">
          <FaMapMarkerAlt className="icon" />
          <span>124 The Broadway, Southall, London, UB1 1QF</span>
        </div>
        <div className="topbar-item">
          <FaPhoneAlt className="icon" />
          <span>02085711688</span>
        </div>
      </Motion.div>
      <Motion.div
        className="topbar-right"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <SiSnapchat className="social-icon" />
        <SiInstagram className="social-icon" />
        <SiTiktok className="social-icon" />
      </Motion.div>
    </Motion.div>
  );
};

export default TopBar;
