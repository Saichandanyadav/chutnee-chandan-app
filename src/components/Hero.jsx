import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import "./Hero.css";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Motion.div
      className="hero-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      <div className="hero-overlay">
        <Motion.div
          className="hero-nav"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Motion.img
            src="/icon.png"
            alt="icon"
            className="hero-icon"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <Motion.nav
            className={`hero-menu ${menuOpen ? "open" : ""}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span>Our Story</span>
            <span>Menu</span>
            <span>Afternoon Tea</span>
            <span>Events</span>
            <span>Chutnee Family</span>
            <span>Contact</span>
          </Motion.nav>
          <div className="hero-nav-right">
            <Motion.button
              className="reservation-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              RESERVATION {">"}
            </Motion.button>
            <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX size={28} color="#fff" /> : <FiMenu size={28} color="#fff" />}
            </div>
          </div>
        </Motion.div>

        <Motion.div
          className="hero-center"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <Motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            WELCOME TO<br />CHUTNEE
          </Motion.h1>
          <div className="hero-buttons">
            <Motion.button
              className="view-menu-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              VIEW MENU {">"}
            </Motion.button>
            <Motion.button
              className="book-table-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              BOOK A TABLE {">"}
            </Motion.button>
          </div>
        </Motion.div>
      </div>
    </Motion.div>
  );
};

export default Hero;
