import React from "react";

export default function About() {
  return (
    <div style={{
      padding: "20px",
      fontFamily: "system-ui, -apple-system, sans-serif",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
    }}>
      <div style={{ maxWidth: "800px", textAlign: "center" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "20px", color: "#646cff" }}>About Me</h1>

        <p style={{ fontSize: "1.2rem", lineHeight: "1.6", marginBottom: "30px" }}>
          I'm Ahanaf Shahriyer, a passionate software engineer specializing in mobile and web development.
          With expertise in React, Flutter, and Kotlin, I create intuitive and performant applications
          that solve real-world problems.
        </p>

        <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", marginTop: "30px" }}>
          <div style={{ flex: "1", minWidth: "250px", padding: "20px", margin: "10px" }}>
            <h2 style={{ color: "#646cff", marginBottom: "15px" }}>My Skills</h2>
            <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• React & React Native</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Flutter Development</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Kotlin Native</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• UI/UX Design</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• API Integration</li>
            </ul>
          </div>

          <div style={{ flex: "1", minWidth: "250px", padding: "20px", margin: "10px" }}>
            <h2 style={{ color: "#646cff", marginBottom: "15px" }}>Experience</h2>
            <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Cross-platform app development</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Interactive UI/UX experiences</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Modern web technologies</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Agile development methodologies</li>
              <li style={{ padding: "8px 0", fontSize: "1.1rem" }}>• Emotion-aware animations</li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: "40px" }}>
          <h2 style={{ color: "#646cff", marginBottom: "20px" }}>Get In Touch</h2>
          <p style={{ fontSize: "1.1rem", marginBottom: "20px" }}>
            Interested in working together? Feel free to reach out!
          </p>
          <button
            style={{
              backgroundColor: "#646cff",
              color: "white",
              border: "none",
              padding: "12px 30px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onClick={() => alert("Contact form would open here!")}
          >
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
}