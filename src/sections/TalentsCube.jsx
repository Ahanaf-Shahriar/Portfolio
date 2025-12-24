import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PhoneFrame from "../components/PhoneFrame/PhoneFrame";

// TalentsCube screenshots
const talentsCubeScreenshots = [
  { name: "Dashboard", src: "/screenshots/home.png" },
  { name: "Profile", src: "/screenshots/map.png" },
  { name: "Report", src: "/screenshots/report.png" },
];

// Screen component to display project screenshots
const TalentsCubeScreen = ({ screenshot }) => {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <img
        src={screenshot.src}
        alt={screenshot.name}
        style={{ width: "100%", height: "100%", objectFit: "contain", background: "#f0f0f0" }}
      />
    </div>
  );
};

export default function TalentsCube() {
  // Create scenes from talents cube screenshots
  const scenes = talentsCubeScreenshots.map((screenshot, index) => (
    <TalentsCubeScreen key={index} screenshot={screenshot} />
  ));

  const [activeScene, setActiveScene] = useState(0);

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

  // Handle scene transitions with keyboard controls
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        setActiveScene(prev => (prev + 1) % scenes.length);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        setActiveScene(prev => (prev - 1 + scenes.length) % scenes.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scenes.length]);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      padding: "20px",
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Enhanced animated background elements */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        overflow: "hidden",
      }}>
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: "absolute",
            top: "-10%",
            right: "-5%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(100, 108, 255, 0.3) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          style={{
            position: "absolute",
            bottom: "-15%",
            left: "-8%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(78, 205, 196, 0.25) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(156, 100, 255, 0.2) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        
        {/* Subtle grid pattern overlay */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          opacity: 0.3,
        }}/>
      </div>

      {/* Phone frame positioned on the right side */}
      <div style={{
        position: "absolute",
        right: "100px",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 100
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <PhoneFrame>
            <div style={{ width: "100%", height: "100%" }}>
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
            </div>

            {/* Enhanced scene indicator */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                zIndex: 1000,
                background: 'linear-gradient(135deg, rgba(100, 108, 255, 0.95) 0%, rgba(78, 205, 196, 0.95) 100%)',
                borderRadius: '25px',
                padding: '10px 16px',
                color: 'white',
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                backdropFilter: 'blur(15px)',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              {activeScene + 1} / {scenes.length}
            </motion.div>
          </PhoneFrame>
        </motion.div>
      </div>

      {/* Enhanced project information panel on the left side */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        style={{
          width: "50%",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "50px",
          paddingRight: "100px",
          color: "white",
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          zIndex: 10,
        }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            padding: "45px",
            background: "rgba(15, 15, 35, 0.85)",
            borderRadius: "24px",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
          }}>
          {/* Title with gradient */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 style={{
              margin: "0 0 16px 0",
              background: "linear-gradient(135deg, #646cff 0%, #4ecdc4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: "3rem",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              lineHeight: "1.2",
            }}>
              TalentsCube
            </h2>
            <div style={{
              width: "80px",
              height: "4px",
              background: "linear-gradient(90deg, #646cff 0%, #4ecdc4 100%)",
              borderRadius: "2px",
              marginBottom: "30px",
            }}/>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            style={{
              margin: "0 0 35px 0",
              fontSize: "1.15rem",
              lineHeight: "1.75",
              color: "rgba(255, 255, 255, 0.85)",
              fontWeight: "400",
            }}
          >
            Use the arrow keys to interact with the TalentsCube app demo in the iPhone frame.
            Each key press will transition between different app screens.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            style={{ marginTop: "30px" }}
          >
            <h3 style={{
              margin: "0 0 20px 0",
              color: "#4ecdc4",
              fontSize: "1.4rem",
              fontWeight: "700",
              letterSpacing: "-0.01em",
            }}>
              App Screens
            </h3>
            <ul style={{
              margin: "0",
              padding: "0",
              listStyle: "none",
            }}>
              {talentsCubeScreenshots.map((screen, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + (index * 0.1) }}
                  style={{
                    marginBottom: "16px",
                    padding: "16px 20px",
                    background: index === activeScene
                      ? "linear-gradient(135deg, rgba(100, 108, 255, 0.15) 0%, rgba(78, 205, 196, 0.15) 100%)"
                      : "rgba(255, 255, 255, 0.03)",
                    borderRadius: "12px",
                    border: index === activeScene
                      ? "1px solid rgba(100, 108, 255, 0.3)"
                      : "1px solid rgba(255, 255, 255, 0.05)",
                    transition: "all 0.3s ease",
                    cursor: "default",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {index === activeScene && (
                    <motion.div
                      layoutId="activeIndicator"
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "4px",
                        background: "linear-gradient(180deg, #646cff 0%, #4ecdc4 100%)",
                        borderRadius: "0 4px 4px 0",
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <strong style={{
                        color: index === activeScene ? "#646cff" : "#ffffff",
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        transition: "color 0.3s ease",
                      }}>
                        {screen.name}
                      </strong>
                      <span style={{
                        color: "rgba(255, 255, 255, 0.5)",
                        fontSize: "0.95rem",
                        marginLeft: "8px",
                      }}>
                        — {screen.name} view
                      </span>
                    </div>
                    {index === activeScene && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        style={{
                          fontSize: "0.9rem",
                          color: "#4ecdc4",
                          fontWeight: "600",
                          background: "rgba(78, 205, 196, 0.1)",
                          padding: "4px 12px",
                          borderRadius: "20px",
                          border: "1px solid rgba(78, 205, 196, 0.3)",
                        }}
                      >
                        Active
                      </motion.span>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            style={{
              marginTop: "35px",
              paddingTop: "25px",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(100, 108, 255, 0.08)",
              padding: "16px 20px",
              borderRadius: "12px",
              border: "1px solid rgba(100, 108, 255, 0.15)",
            }}>
              <div style={{
                fontSize: "1.5rem",
              }}>
                ⌨️
              </div>
              <p style={{
                fontSize: "0.95rem",
                color: "rgba(255, 255, 255, 0.75)",
                margin: 0,
                fontWeight: "500",
              }}>
                Press{" "}
                <kbd style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  fontWeight: "700",
                  color: "#646cff",
                  border: "1px solid rgba(100, 108, 255, 0.3)",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
                  fontFamily: "monospace",
                }}>
                  ↑↓←→
                </kbd>{" "}
                to navigate
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}