import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EnhancedSceneController = ({ scenes }) => {
  const [activeScene, setActiveScene] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('down');
  const ticking = useRef(false);
  const lastScrollY = useRef(window.scrollY);
  const containerRef = useRef(null);

  // Calculate scroll progress and active scene
  const calculateScrollState = useCallback(() => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const totalScrollHeight = Math.max(windowHeight * (scenes.length - 1 || 0.5), 100); // Minimum scroll distance to allow for proper progress calculation

    // Determine scroll direction
    if (scrollY > lastScrollY.current) {
      setScrollDirection('down');
    } else if (scrollY < lastScrollY.current) {
      setScrollDirection('up');
    }
    lastScrollY.current = scrollY;

    // Calculate progress as a percentage (0 to 1)
    const progress = Math.min(1, Math.max(0, scrollY / totalScrollHeight));

    // Calculate active scene based on progress with smoother transition
    const rawScene = progress * (scenes.length - 1);
    const calculatedScene = Math.min(
      scenes.length - 1,
      Math.round(rawScene)  // Round to nearest scene for smoother transitions
    );

    // Ensure scene doesn't go negative
    const finalScene = Math.max(0, calculatedScene);

    setScrollProgress(progress);
    setActiveScene(finalScene);
  }, [scenes.length]);

  // Handle scroll with requestAnimationFrame for performance
  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(() => {
        calculateScrollState();
        ticking.current = false;
      });
      ticking.current = true;
    }

    // Clear any ongoing scroll timeout
    if (isScrolling) {
      window.clearTimeout(isScrolling);
    }

    // Set a timeout to detect when scrolling stops
    const newScrollStopTimer = window.setTimeout(() => {
      setIsScrolling(false);
    }, 150);

    setIsScrolling(newScrollStopTimer);
  }, [calculateScrollState, isScrolling]);

  // Add scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initialize scroll state
    calculateScrollState();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (isScrolling) {
        window.clearTimeout(isScrolling);
      }
    };
  }, [handleScroll, isScrolling, calculateScrollState]);

  // Scene transition variants for smooth fade in/out transitions
  const sceneVariants = {
    initial: {
      opacity: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div ref={containerRef}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScene}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={sceneVariants}
          style={{
            height: '100%',
            width: '100%',
          }}
        >
          {scenes[activeScene]}
        </motion.div>
      </AnimatePresence>

      {/* Scroll progress indicator */}
      <div
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          background: 'rgba(0, 0, 0, 0.7)',
          borderRadius: '20px',
          padding: '8px 12px',
          color: 'white',
          fontSize: '14px',
          fontFamily: 'monospace',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        }}
      >
        Scene {activeScene + 1} of {scenes.length}
      </div>

      {/* Visual scroll progress bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${scrollProgress * 100}%`,
          height: '6px',
          background: 'linear-gradient(90deg, #646cff, #61dafb, #ff6b6b, #4ecdc4)',
          backgroundSize: '300% 100%',
          animation: 'shimmer 2s infinite',
          zIndex: 1001,
          transition: 'width 0.1s ease-out',
        }}
      />
    </div>
  );
};

export default EnhancedSceneController;