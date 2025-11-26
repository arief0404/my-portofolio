import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Skills from "./components/Skills";

import ProjectDetail from "./pages/ProjectDetail"; // ← Tambahkan ini

function HomePage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".skill-anim");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Portfolio />
      <Contact />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* HOMEPAGE */}
        <Route path="/" element={<HomePage />} />

        {/* PAGE DETAIL PROJECT */}
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
