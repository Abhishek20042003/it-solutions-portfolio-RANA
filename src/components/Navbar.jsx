import React, { useState } from "react";
import Button from "./Button";
import { Sun, Moon } from "lucide-react";

function Navbar() {
  const [theme, setTheme] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* LOGO */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">IT</span>
            </div>
            <span className="ml-3 font-bold text-xl text-gray-900 dark:text-white">
              TechSolutions
            </span>
          </div>
          {/* Desktop Navigation */}

          <div className="hidden md:flex items-center space-x-8">
            <button
              // onClick={() => scrollToSection("home")}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Home
            </button>
            <button
              // onClick={() => scrollToSection("services")}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Services
            </button>
            <button
              // onClick={() => scrollToSection("solutions")}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Solutions
            </button>
            <button
              // onClick={() => scrollToSection("about")}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              About
            </button>

            {/* Theme Toggle  */}
            <Button
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              )}
            </Button>

            <Button className="bg-blue-600 hover:bg-blue-700">
              Get a Quote
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
