// src/components/PhoneFrame/PhoneFrame.jsx
import React from "react";
import "./PhoneFrame.css";

export default function PhoneFrame({ children }) {
  return (
    <div className="phone-wrapper">
      <img src="/apple-iphone-17.png" className="phone-frame" alt="iPhone Frame" />
      <div className="phone-screen">
        {children}
      </div>
    </div>
  );
}
