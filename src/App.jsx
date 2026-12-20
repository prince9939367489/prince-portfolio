import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import ScrollProgress from "./components/ScrollProgress";

function App() {

  // Dark and Light Mode

  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme = localStorage.getItem("theme");

    return savedTheme ? savedTheme === "dark" : true;

  });

  // Selected Service

  const [selectedService, setSelectedService] =
    useState("");

  // Theme Management

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add("dark");

      localStorage.setItem("theme", "dark");

    } else {

      document.documentElement.classList.remove("dark");

      localStorage.setItem("theme", "light");

    }

  }, [darkMode]);

  return (

    <div className="min-h-screen
    bg-white dark:bg-slate-950
    text-slate-900 dark:text-white
    transition-colors duration-500">

      {/* Scroll Progress Bar */}

      <ScrollProgress />

      {/* Navigation */}

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Website */}

      <main>

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Services
          setSelectedService={setSelectedService}
        />

        <Contact
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />

      </main>

      {/* Footer */}

      <Footer
        setSelectedService={setSelectedService}
      />

      {/* Floating Buttons */}

      <FloatingButtons />

    </div>

  );

}

export default App;