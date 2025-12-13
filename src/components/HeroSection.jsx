import React from "react";
// import heroImg from "../assets/hero.jpg"; // replace with your image path
import { ArrowRight } from "lucide-react";
import Button from "./Button";

const Hero = () => {
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          {/* Heading */}
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Transform Your <br />
            Business with <br />
            <span className="text-gray-900">Cutting-Edge</span> <br />
            Technology
          </h1>

          {/* Description */}
          <p className="mt-6 text-gray-600 max-w-xl text-lg">
            We deliver world-class IT services and custom software solutions
            that drive growth, efficiency, and innovation for businesses of all
            sizes.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex items-center gap-4">
            <Button>Get Started</Button>
            <Button color="white" textColor="black">
              View Services
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <img
            src="https://res.cloudinary.com/dqawto0z4/image/upload/v1765621063/hero_j3nmjg.jpg"
            alt="Hero"
            className="mt-12 w-full h-[550px] object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
