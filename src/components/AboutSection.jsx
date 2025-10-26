import React, { useRef } from "react";
import { motion as Motion } from "framer-motion";
import { FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./AboutSection.css";

const AboutSection = () => {
  const gridOneRef = useRef(null);
  const gridTwoRef = useRef(null);
  const scrollDistance = 300;

  const scroll = (ref, direction) => {
    if (ref.current) {
      const distance = direction === "left" ? -scrollDistance : scrollDistance;
      ref.current.scrollBy({ left: distance, behavior: "smooth" });
    }
  };

  return (
    <div>
      <Motion.div
        className="about-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="about-content">
          <Motion.div
            className="about-text"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1>where tradition meets innovation in every bite.</h1>
            <p>
              Founded by a passionate husband-and-wife duo, Chutnée is London’s
              go-to for a bold and refreshing twist on South Asian street food.
              Our dishes are crafted from cherished family recipes using
              hand-picked ingredients, blending authentic flavours with Western
              finesse. From signature chaii to inventive plates paired with our
              vibrant chutneys, every bite is made to surprise and comfort. More
              than a café, our House of Chaii is an experience—where rich teas,
              soulful food, and fusion delights bring the warmth of home to every
              dish
            </p>
            <Motion.button
              className="about-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View About Us {">"}
            </Motion.button>
          </Motion.div>
          <Motion.div
            className="about-image-container"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <img src="/image-1.jpg" alt="about" className="about-image" />
            <div className="corner-icon">
              <img src="/icon.png" alt="corner-icon" />
            </div>
            <div className="play-icon">
              <FaPlay size={30} color="#fff" />
            </div>
          </Motion.div>
        </div>
      </Motion.div>

      <Motion.div
        className="offer-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="offer-heading">What we offer</h1>

        <div className="offer-carousel-wrapper">
          <button
            className="offer-nav-btn left-nav"
            onClick={() => scroll(gridOneRef, "left")}
            aria-label="Scroll left for top offers"
          >
            <FaChevronLeft color="#874063" size={30} />
          </button>
          <Motion.div
            className="offer-grid"
            ref={gridOneRef}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="offer-card">
              <div
                className="offer-image-container butterfly-shape"
                style={{ backgroundColor: "#FFECB7" }}
              >
                <img src="/food-1.png" alt="Breakfast" />
              </div>
              <p className="offer-text">Breakfast</p>
            </div>
            <div className="offer-card">
              <div
                className="offer-image-container butterfly-shape"
                style={{ backgroundColor: "#FDD4D5" }}
              >
                <img src="/food-2.png" alt="Street Food" />
              </div>
              <p className="offer-text">Street Food</p>
            </div>
            <div className="offer-card">
              <div
                className="offer-image-container butterfly-shape"
                style={{ backgroundColor: "#FFD9C0" }}
              >
                <img src="/food-3.png" alt="Desserts" />
              </div>
              <p className="offer-text">Desserts</p>
            </div>
          </Motion.div>
          <button
            className="offer-nav-btn right-nav"
            onClick={() => scroll(gridOneRef, "right")}
            aria-label="Scroll right for top offers"
          >
            <FaChevronRight color="#874063" size={30} />
          </button>
        </div>

        <div className="offer-carousel-wrapper">
          <button
            className="offer-nav-btn left-nav"
            onClick={() => scroll(gridTwoRef, "left")}
            aria-label="Scroll left for bottom offers"
          >
            <FaChevronLeft color="#874063" size={30} />
          </button>
          <Motion.div
            className="offer-grid"
            ref={gridTwoRef}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="offer-card">
              <div
                className="offer-image-container butterfly-shape"
                style={{ backgroundColor: "#CEE9EA" }}
              >
                <img src="/food-4.png" alt="Chaii" />
              </div>
              <p className="offer-text">Chaii</p>
            </div>
            <div className="offer-card">
              <div
                className="offer-image-container butterfly-shape"
                style={{ backgroundColor: "#FFE9CA" }}
              >
                <img src="/food-5.png" alt="Hot Drinks" />
              </div>
              <p className="offer-text">Hot Drinks</p>
            </div>
            <div className="offer-card">
              <div
                className="offer-image-container butterfly-shape"
                style={{ backgroundColor: "#FDEAB4" }}
              >
                <img src="/food-6.png" alt="Cold Drinks" />
              </div>
              <p className="offer-text">Cold Drinks</p>
            </div>
          </Motion.div>
          <button
            className="offer-nav-btn right-nav"
            onClick={() => scroll(gridTwoRef, "right")}
            aria-label="Scroll right for bottom offers"
          >
            <FaChevronRight color="#874063" size={30} />
          </button>
        </div>
      </Motion.div>

      <Motion.div
        className="choose-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="choose-content">
          <Motion.div
            className="choose-image"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <img src="/image-2.png" alt="Why Choose Chutnée" />
          </Motion.div>
          <Motion.div
            className="choose-text"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="choose-heading">Why Choose Chutnée</h1>
            <h3 className="choose-subheading">Fresh Flavours. Authentic Vibes.</h3>
            <p className="choose-paragraph">
              Discover bold, South Asian-inspired cuisine in the heart of Southall.
              From indulgent halal breakfasts to refined fusion plates, Chutnée
              blends tradition with modern flair — all served in a vibrant, welcoming space.
            </p>
            <div className="stats-row">
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Locally Sourced Ingredients</div>
              </div>
              <div className="stat">
                <div className="stat-number">98%</div>
                <div className="stat-label">Friendly, Attentive Service</div>
              </div>
              <div className="stat">
                <div className="stat-number">99%</div>
                <div className="stat-label">Perfect for Social Gatherings</div>
              </div>
            </div>
          </Motion.div>
        </div>
      </Motion.div>
    </div>
  );
};

export default AboutSection;
