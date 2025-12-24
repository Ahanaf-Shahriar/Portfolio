import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    overflow: "hidden",
    position: "relative",
  },
  backgroundElements: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: -1,
  },
  circle1: {
    position: "absolute",
    top: "-100px",
    right: "-100px",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(100, 108, 255, 0.2) 0%, transparent 70%)",
  },
  circle2: {
    position: "absolute",
    bottom: "-150px",
    left: "-100px",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(78, 205, 196, 0.15) 0%, transparent 70%)",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "25px 0",
    zIndex: 10,
  },
  logo: {
    fontSize: "32px",
    fontWeight: "800",
    background: "linear-gradient(45deg, #646cff, #4ecdc4)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  navLinks: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
    gap: "35px",
  },
  link: {
    textDecoration: "none",
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: "18px",
    fontWeight: "500",
    position: "relative",
    transition: "color 0.3s ease",
  },
  "link:hover": {
    color: "#646cff",
  },
  "link:after": {
    content: '""',
    position: "absolute",
    width: "0",
    height: "2px",
    bottom: "-5px",
    left: "0",
    backgroundColor: "#646cff",
    transition: "width 0.3s ease",
  },
  "link:hover:after": {
    width: "100%",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    maxWidth: "700px",
    marginTop: "80px",
    zIndex: 2,
  },
  heading: {
    fontSize: "4.5rem",
    fontWeight: "900",
    lineHeight: "1.1",
    marginBottom: "25px",
    background: "linear-gradient(45deg, #fff, #646cff, #4ecdc4)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  subheading: {
    fontSize: "1.4rem",
    color: "rgba(255, 255, 255, 0.85)",
    marginBottom: "50px",
    lineHeight: "1.7",
    maxWidth: "600px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  buttons: {
    display: "flex",
    gap: "25px",
    marginTop: "10px",
  },
  primaryBtn: {
    backgroundColor: "transparent",
    color: "#fff",
    border: "2px solid #646cff",
    padding: "15px 40px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    background: "linear-gradient(45deg, #646cff, #4ecdc4)",
    boxShadow: "0 4px 20px rgba(100, 108, 255, 0.4)",
  },
  "primaryBtn:hover": {
    transform: "translateY(-3px)",
    boxShadow: "0 8px 25px rgba(100, 108, 255, 0.6)",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    color: "#e0e0e0",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    padding: "15px 40px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  "secondaryBtn:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    border: "2px solid #646cff",
    color: "#fff",
  },
  highlight: {
    color: "#646cff",
  },
};

export default function Home() {
  return (
    <div style={styles.container}>
      {/* Animated background elements */}
      <div style={styles.backgroundElements}>
        <div style={styles.circle1}></div>
        <div style={styles.circle2}></div>

        {/* Floating geometric shapes */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              backgroundColor: `rgba(100, 108, 255, ${Math.random() * 0.5})`,
              borderRadius: "50%",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Top Navigation */}
      <motion.nav
        style={styles.nav}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div style={styles.logo}>Ahanaf.</div>

        <ul style={styles.navLinks}>
          <li><Link to="/" style={styles.link}>Home</Link></li>
          <li><Link to="/projects" style={styles.link}>Projects</Link></li>
          <li><Link to="/about" style={styles.link}>About</Link></li>
          <li><Link to="/contact" style={styles.link}>Contact</Link></li>
        </ul>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        style={styles.hero}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 style={styles.heading}>
          Mobile & Web <br /> Developer
        </h1>

        <p style={styles.subheading}>
          I build <span style={styles.highlight}>clean, performant</span> applications with React, Flutter, and modern tools.
          Passionate about creating <span style={styles.highlight}>intuitive user experiences</span> and solving complex problems.
        </p>

        <div style={styles.buttons}>
          <Link to="/projects">
            <motion.button
              style={styles.primaryBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.button>
          </Link>

          <motion.button
            style={styles.secondaryBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert('Contact form would open here!')}
          >
            Contact Me
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}
