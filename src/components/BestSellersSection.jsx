import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./BestSellersSection.css";

const bestSellers = [
  { img: "/food-1.png", text: "Breakfast" },
  { img: "/food-2.png", text: "Street Food" },
  { img: "/food-3.png", text: "Desserts" },
  { img: "/food-4.png", text: "Chaii" },
  { img: "/food-5.png", text: "Hot Drinks" },
  { img: "/food-6.png", text: "Cold Drinks" },
];

const BestSellersSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? bestSellers.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === bestSellers.length - 1 ? 0 : prev + 1));
  };

  const getIndex = (offset) => {
    const newIndex = (currentIndex + offset) % bestSellers.length;
    return newIndex < 0 ? bestSellers.length + newIndex : newIndex;
  };

  return (
    <Motion.div
      className="best-sellers-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h1 className="best-sellers-title">BEST SELLERS</h1>
      <div className="carousel-container">
        <FaChevronLeft className="carousel-arrow left" onClick={prevSlide} />
        <div className="carousel-content-wrapper">
          <div className="item-slot prev-item">
            <div className="carousel-item small">
              <Motion.img
                key={bestSellers[getIndex(-1)].img}
                src={bestSellers[getIndex(-1)].img}
                alt={bestSellers[getIndex(-1)].text}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <p className="item-name small-name">{bestSellers[getIndex(-1)].text}</p>
          </div>

          <div className="item-slot current-item">
            <div className="carousel-item large-bg">
              <Motion.div
                key={bestSellers[getIndex(0)].img}
                className="item-inner"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 1 }}
              >
                <img
                  src={bestSellers[getIndex(0)].img}
                  alt={bestSellers[getIndex(0)].text}
                />
              </Motion.div>
            </div>
            <p className="item-name large-name">{bestSellers[getIndex(0)].text}</p>
          </div>

          <div className="item-slot next-item">
            <div className="carousel-item small">
              <Motion.img
                key={bestSellers[getIndex(1)].img}
                src={bestSellers[getIndex(1)].img}
                alt={bestSellers[getIndex(1)].text}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 50, opacity: 0 }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <p className="item-name small-name">{bestSellers[getIndex(1)].text}</p>
          </div>
        </div>
        <FaChevronRight className="carousel-arrow right" onClick={nextSlide} />
      </div>
    </Motion.div>
  );
};

export default BestSellersSection;
