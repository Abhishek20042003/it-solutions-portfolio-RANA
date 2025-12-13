import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AdditionBenefits from "./components/AdditionBenefits";
import ServiceCard from "./components/ServiceCard";
import SolutionCard from "./components/SolutionCard";
import Footer from "./components/Footer";

function App() {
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
