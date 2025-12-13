import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Services from "./components/ServiceCard";
import WhyChooseUs from "./components/AdditionBenefits";
import ServiceCard from "./components/ServiceCard";
import Footer from "./components/Footer"


function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <Services/>
      <WhyChooseUs/>
      <ServiceCard />
      <AdditionBenefits />
       <Footer/>
    </div>
  );
}

export default App;
