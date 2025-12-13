import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AdditionBenefits from "./components/AdditionBenefits";
import ServiceCard from "./components/ServiceCard";

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ServiceCard />
      <AdditionBenefits />
    </div>
  );
}

export default App;
