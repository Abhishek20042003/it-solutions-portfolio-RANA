import React, { useState, useContext } from "react";
import Button from "./Button";
import { Sun, Moon, Menu, X } from "lucide-react";
import { navigateToSection } from "../assets/data";
import ThemeContext from "../store/theme.js";

function Navbar() {
  const [open, setOpen] = useState(false);

  const { theme } = useContext(ThemeContext);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 ${
        theme ? "bg-gray-900/95" : "bg-white/95"
      } backdrop-blur-sm shadow-sm z-50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* LOGO */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigateToSection("hero")}
          >
            <div className="flex items-center gap-3 cursor-pointer">
              <img
                src="https://res.cloudinary.com/dqawto0z4/image/upload/v1767691631/logo_crop_vjfjnf.png"
                alt="Dhilabs Logo"
                className="w-30 h-30 object-contain rounded-md"
              />

              <div
                className={`text-xl font-bold tracking-wide whitespace-nowrap
      ${theme ? "text-gray-100" : "text-gray-800"}
      hover:text-blue-600 transition-colors duration-300`}
              >
                Dhilabs Solutions
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigateToSection("hero")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              Home
            </button>

            <button
              onClick={() => navigateToSection("services")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              Services
            </button>

            <button
              onClick={() => navigateToSection("solutions")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              Solutions
            </button>

            <button
              onClick={() => navigateToSection("aboutUs")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 transition-colors`}
            >
              About
            </button>

            {/* Theme Toggle */}
            <Button aria-label="Toggle theme">
              {!theme ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            <Button navigate={navigateToSection}>Get a Quote</Button>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? (
              <X className={theme ? "text-white" : "text-black"} size={28} />
            ) : (
              <Menu className={theme ? "text-white" : "text-black"} size={28} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className={`md:hidden ${
            theme ? "bg-gray-900" : "bg-white"
          } shadow-lg ${theme ? "text-white" : "text-balck"}  `}
        >
          <div className="flex flex-col gap-4 px-6 py-6 ">
            <button
              onClick={() => {
                navigateToSection("hero");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              Home
            </button>

            <button
              onClick={() => {
                navigateToSection("services");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              Services
            </button>

            <button
              onClick={() => {
                navigateToSection("solutions");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              Solutions
            </button>

            <button
              onClick={() => {
                navigateToSection("aboutUs");
                setOpen(false);
              }}
              className="hover:font-bold "
            >
              About
            </button>
            <div className="flex justify-around">
              <Button aria-label="Toggle theme">
                {!theme ? <Sun /> : <Moon />}
              </Button>

              <Button navigate={navigateToSection}>Get a Quote</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
