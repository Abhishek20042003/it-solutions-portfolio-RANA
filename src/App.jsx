import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServiceCard from "./components/ServiceCard";
import SolutionCard from "./components/SolutionCard";
import AdditionBenefits from "./components/AdditionBenefits";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
import OurProcess from "./components/OurProcess";
import ContactSection from "./components/ContactSection";
function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ServiceCard />
      <AdditionBenefits />
      <SolutionCard />
      <AboutUs />
      <OurProcess />
      <ContactSection />
      <Footer />
    </div>
  );
}
export default App;
