import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Projects() {
  // Project options with TalentsCube as a special project
  const projectOptions = [
    {
      name: "TalentsCube",
      description: "Interactive mobile app with advanced UI/UX features",
      route: "/talentscube",
      color: "#646cff",
      icon: "📱"
    },
    {
      name: "Project Dashboard",
      description: "Comprehensive analytics and reporting system",
      route: "#",
      color: "#4ecdc4",
      icon: "📊"
    },
    {
      name: "Mobile Interface",
      description: "Intuitive navigation and user-friendly design",
      route: "#",
      color: "#ff6b6b",
      icon: "📱"
    },
    {
      name: "AI Integration",
      description: "Emotion-aware animations and smart interactions",
      route: "#",
      color: "#ffbe0b",
      icon: "🤖"
    }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      padding: "40px 20px",
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      fontFamily: "system-ui, -apple-system, sans-serif",
      overflowX: "hidden",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <h1 style={{
            fontSize: "3.5rem",
            fontWeight: "800",
            marginBottom: "20px",
            background: "linear-gradient(45deg, #fff, #646cff, #4ecdc4)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Project Showcase
          </h1>
          <p style={{
            fontSize: "1.4rem",
            color: "rgba(255, 255, 255, 0.8)",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.6"
          }}>
            Explore my diverse portfolio of projects showcasing expertise in React, Flutter, and modern web technologies.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          marginBottom: "60px"
        }}>
          {projectOptions.map((project, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                borderRadius: "20px",
                padding: "30px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                cursor: project.route !== "#" ? "pointer" : "default",
                transition: "transform 0.3s ease",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "20px", textAlign: "center" }}>
                {project.icon}
              </div>
              <h2 style={{
                fontSize: "1.8rem",
                marginBottom: "15px",
                color: project.color,
                textAlign: "center"
              }}>
                {project.name}
              </h2>
              <p style={{
                fontSize: "1.1rem",
                color: "rgba(255, 255, 255, 0.8)",
                marginBottom: "25px",
                textAlign: "center",
                lineHeight: "1.6"
              }}>
                {project.description}
              </p>

              {project.route !== "#" ? (
                <Link to={project.route}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: "100%",
                      padding: "12px",
                      backgroundColor: project.color,
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  >
                    Explore Project
                  </motion.button>
                </Link>
              ) : (
                <button
                  style={{
                    width: "100%",
                    padding: "12px",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    color: "rgba(255, 255, 255, 0.5)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "not-allowed",
                  }}
                >
                  Coming Soon
                </button>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          style={{
            textAlign: "center",
            padding: "40px",
            background: "rgba(255, 255, 255, 0.03)",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <h2 style={{
            fontSize: "2rem",
            color: "#646cff",
            marginBottom: "20px"
          }}>
            Special Feature: TalentsCube App
          </h2>
          <p style={{
            fontSize: "1.2rem",
            color: "rgba(255, 255, 255, 0.9)",
            maxWidth: "800px",
            margin: "0 auto 30px",
            lineHeight: "1.7"
          }}>
            The TalentsCube project features an interactive iPhone demo where you can scroll to navigate through
            different app screens. This showcases advanced UI/UX techniques with emotion-aware animations and
            scroll-driven interactions.
          </p>
          <Link to="/talentscube">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "15px 40px",
                backgroundColor: "#646cff",
                color: "white",
                border: "none",
                borderRadius: "30px",
                fontSize: "18px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 20px rgba(100, 108, 255, 0.4)",
              }}
            >
              Experience TalentsCube Demo
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
