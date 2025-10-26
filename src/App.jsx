/* eslint-disable no-unused-vars */
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import BestSellersSection from "./components/BestSellersSection";
import ReserveSection from "./components/ReservationSection";
import MostPopularDishes from "./components/MostPopularDishes";
import StayConnected from "./components/StayConnected";
import GallerySection from "./components/GallerySection";
import FooterSection from "./components/FooterSection";

const AnimatedSection = ({ children }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

function App() {
  return (
    <div>
      <TopBar />
      <AnimatedSection><Hero /></AnimatedSection>
      <AnimatedSection><AboutSection /></AnimatedSection>
      <AnimatedSection><BestSellersSection /></AnimatedSection>
      <AnimatedSection><ReserveSection /></AnimatedSection>
      <AnimatedSection><MostPopularDishes /></AnimatedSection>
      <AnimatedSection><StayConnected /></AnimatedSection>
      <AnimatedSection><GallerySection /></AnimatedSection>
      <AnimatedSection><FooterSection /></AnimatedSection>
    </div>
  );
}

export default App;
