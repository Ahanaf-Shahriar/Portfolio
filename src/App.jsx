import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./sections/Home";
import Projects from "./sections/Projects";
import About from "./sections/About";
import TalentsCube from "./sections/TalentsCube";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/talentscube" element={<TalentsCube />} />
      </Routes>
    </BrowserRouter>
  );
}
