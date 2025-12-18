import React from "react";
import { Zap } from "lucide-react";
import Button from "./Button";
import { navigateToSection } from "../assets/data";

const HeroSection = ({ theme }) => {
  return (
    <section
      id="hero"
      className={`${theme ? "bg-[#070E1B]" : "bg-gray-50"} mt-6`}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}

        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-blue-600">
            <Zap size={16} />
            <span className="text-sm font-medium">
              Innovative Dhilabs Solutions
            </span>
          </div>
          {/* Heading */}
          <h1
            className={`mt-6 text-4xl md:text-5xl lg:text-6xl font-bold ${
              theme ? "text-gray-100" : "text-gray-900"
            } leading-tight`}
          >
            Transform Your <br />
            Business with <br />
            <span className={theme ? "text-gray-100" : "text-gray-900"}>
              Cutting-Edge
            </span>{" "}
            <br />
            Technology
          </h1>

          {/* Description */}
          <p
            className={`mt-6  max-w-xl text-lg ${
              theme ? "text-gray-500" : "text-gray-600"
            }`}
          >
            We deliver world-class IT services and custom software solutions
            that drive growth, efficiency, and innovation for businesses of all
            sizes.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex items-center gap-4">
            <Button navigate={navigateToSection}>Get Started</Button>

            <button
              onClick={() => navigateToSection("services")}
              className={`px-5 py-2 ${theme ? "text-gray-200" : "text-gray-800"}
              ${theme ? "bg-gray-600" : "bg-gray-100"}
               rounded-md hover:bg-blue-600`}
            >
              View Services
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative ">
          <img
            src="https://res.cloudinary.com/dqawto0z4/image/upload/v1765621063/hero_j3nmjg.jpg"
            alt="Hero"
            className="mt-12 w-full h-137.5 object-cover rounded-2xl shadow-lg transition-all duration-500 ease-out
                hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(59,130,246,0.8)]
                hover:ring-1 hover:ring-blue-500/50"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
