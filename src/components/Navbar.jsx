import React from "react";
import Button from "./Button";
import { Sun, Moon } from "lucide-react";

function Navbar({ theme, setTheme }) {
  const navigateToSection = (id) => {
    // Change endpoint (hash) without reload
    window.history.pushState({}, "", `#${id}`);

    // Scroll to section
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 ${
        theme ? "bg-gray-900/95" : "bg-white/95"
      }  backdrop-blur-sm shadow-sm z-50 `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* LOGO */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">QV</span>
            </div>
            <span
              className={`ml-3 font-bold text-xl ${
                theme ? "text-gray-100" : "text-black"
              }`}
            >
              TechSolutions
            </span>
          </div>
          {/* Desktop Navigation */}

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => navigateToSection("hero")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
            >
              Home
            </button>

            <button
              onClick={() => navigateToSection("services")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
            >
              Services
            </button>

            <button
              onClick={() => navigateToSection("solutions")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
            >
              Solutions
            </button>

            <button
              onClick={() => navigateToSection("aboutUs")}
              className={`${
                theme ? "text-gray-100" : "text-gray-800"
              } hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
            >
              About
            </button>

            {/* Theme Toggle  */}
            <Button aria-label="Toggle theme" btnClick={setTheme}>
              {theme === false ? (
                <Sun className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              )}
            </Button>
            <Button>Get a Quote</Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
