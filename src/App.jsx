import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServiceCard from "./components/ServiceCard";
import SolutionCard from "./components/SolutionCard";
import AdditionBenefits from "./components/AdditionBenefits";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, []);

  return (
    <div>
      <Navbar />
      <HeroSection />
      <ServiceCard />
      <SolutionCard />
      <AdditionBenefits />
      <Footer />
    </div>
  );
}
export default App;
