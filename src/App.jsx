import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AdditionBenefits from "./components/AdditionBenefits";
import ServiceCard from "./components/ServiceCard";
import SolutionCard from "./components/SolutionCard";

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ServiceCard />
      <SolutionCard />
      <AdditionBenefits />
    </div>
  );
}
export default App;
