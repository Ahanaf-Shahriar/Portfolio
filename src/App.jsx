import React from "react";
import PhoneFrame from "./components/PhoneFrame/PhoneFrame";
import EnhancedSceneController from "./components/SceneController/EnhancedSceneController";
import HomeScreen from "./sections/Home";
import MapScreen from "./sections/Projects";
import ReportScreen from "./sections/About";

export default function App() {
  const scenes = [
    <HomeScreen />,
    <MapScreen />,
    <ReportScreen />,
  ];

  return (
    <div style={{
      display: "flex",
      justifyContent: "flex-end", // Align items to the right
      alignItems: "center",
      minHeight: "300vh", // Increased height for scrolling
      padding: "20px"
    }}>
      {/* Phone frame positioned on the right side */}
      <div style={{
        position: "fixed",  // Fixed position to stay in view while scrolling
        right: "50px",
        top: "50%",
        transform: "translateY(-50%)", // Center vertically
        zIndex: 100
      }}>
        <PhoneFrame>
          <EnhancedSceneController scenes={scenes} />
        </PhoneFrame>
      </div>

      {/* Empty content to allow scrolling */}
      <div style={{ width: "100%", height: "100vh" }}></div>
    </div>
  );
}
