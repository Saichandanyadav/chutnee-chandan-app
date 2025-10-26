import React from "react";
import { motion as Motion } from "framer-motion";
import "./MostPopularDishes.css";

const dishes = [
  { img: "/item-1.jpg", name: "Chicken Burger" },
  { img: "/item-2.jpg", name: "Panni poori" },
  { img: "/item-3.jpg", name: "Chocolate Cake" },
  { img: "/item-4.jpg", name: "Mango shake" },
];

const reels = [
  { img: "/reel-1.jpg" },
  { img: "/reel-2.jpg" },
  { img: "/reel-3.jpg" },
  { img: "/reel-4.jpg" },
];

const MostPopularDishes = () => {
  return (
    <Motion.section
      className="popular-dishes-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Motion.div
        className="popular-dishes-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>Most Popular Dishes</h1>
        <p>
          Get a taste of what everyone’s talking about. These are the Chutnée
          favorites our guests keep coming back for:
        </p>
      </Motion.div>
      <Motion.div
        className="dishes-container"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {dishes.map((dish, index) => (
          <Motion.div
            className="dish-item"
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img src={dish.img} alt={dish.name} />
            <p>{dish.name}</p>
          </Motion.div>
        ))}
      </Motion.div>
      <Motion.div
        className="popular-dishes-button-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <button className="popular-dishes-button">View About us</button>
      </Motion.div>
      <Motion.div
        className="reels-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <h1>Watch Our Reels</h1>
        <p>
          Get a taste of what everyone’s talking about. These are the Chutnée
          favorites our guests keep coming back for:
        </p>
        <Motion.div className="reels-container">
          {reels.map((reel, index) => (
            <Motion.div
              className="reel-item"
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.8 }}
            >
              <img src={reel.img} alt={`Reel ${index + 1}`} />
            </Motion.div>
          ))}
        </Motion.div>
      </Motion.div>
    </Motion.section>
  );
};

export default MostPopularDishes;
