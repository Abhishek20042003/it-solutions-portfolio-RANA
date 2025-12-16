import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServiceCard from "./components/ServiceCard";
import SolutionCard from "./components/SolutionCard";
<<<<<<< HEAD
import Footer from "./components/Footer";

=======
import AdditionBenefits from "./components/AdditionBenefits";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
import OurProcess from "./components/OurProcess";
import ContactSection from "./components/ContactSection";
>>>>>>> 3134990aa74bd9d346a0711336b5bbec41f9f3ce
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
<<<<<<< HEAD
      <Navbar />
      <HeroSection />
      <ServiceCard />
      <SolutionCard />
      <AdditionBenefits />
=======
      <Navbar theme={theme} setTheme={setTheme} />
      <HeroSection theme={theme} />
      <ServiceCard theme={theme} />
      <AdditionBenefits theme={theme} />
      <SolutionCard theme={theme} />
      <AboutUs theme={theme} />
      <OurProcess theme={theme} />
      <ContactSection theme={theme} />
>>>>>>> 3134990aa74bd9d346a0711336b5bbec41f9f3ce
      <Footer />
    </div>
  );
}
export default App;
