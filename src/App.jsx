import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Services from "./components/ServiceCard";
import WhyChooseUs from "./components/AdditionBenefits";

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <Services/>
      <WhyChooseUs/>
    </div>
  );
}

export default App;
