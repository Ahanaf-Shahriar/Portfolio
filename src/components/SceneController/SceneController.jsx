// src/components/SceneController/SceneController.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SceneController({ scenes }) {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const newScene = Math.min(
        scenes.length - 1,
        Math.floor(scrollY / (window.innerHeight * 0.8))
      );
      setActiveScene(newScene);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scenes.length]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeScene}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        {scenes[activeScene]}
      </motion.div>
    </AnimatePresence>
  );
}
