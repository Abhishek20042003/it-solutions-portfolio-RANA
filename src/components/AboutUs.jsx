import React from "react";

const AboutUs = ({ theme }) => {
  return (
    <section
      id="aboutUs"
      className={`${theme ? "bg-[#030712]" : "bg-white"} py-20 px-6 md:px-12`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src="https://res.cloudinary.com/dqawto0z4/image/upload/v1765647330/Collaborating_in_a_modern_workspace_fmxjrs.png" // replace with your image path
            alt="Team working together"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          {/* Badge */}
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
            About Us
          </span>

          {/* Heading */}
          <h2
            className={`text-4xl font-bold ${
              theme ? "text-white" : "text-gray-900"
            } leading-tight mb-6`}
          >
            Innovating Technology Solutions <br /> Since 2015
          </h2>

          {/* Description */}
          <p
            className={`${
              theme ? "text-gray-400" : "text-gray-700"
            } mb-6 leading-relaxed`}
          >
            TechSolutions is a leading IT services company dedicated to helping
            businesses thrive in the digital age. With a team of experienced
            developers, designers, and strategists, we deliver innovative
            solutions that drive real business results.
          </p>

          <p
            className={`${
              theme ? "text-gray-400" : "text-gray-700"
            } mb-8 leading-relaxed`}
          >
            Our mission is to empower businesses with cutting-edge technology
            solutions that are scalable, secure, and tailored to their unique
            needs. We believe in building long-term partnerships based on trust,
            transparency, and exceptional results.
          </p>

          {/* Mission & Vision */}
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Mission */}
            <div
              className={`flex items-center gap-4 p-4 rounded-xl ${
                theme ? "bg-gray-800" : "bg-gray-50"
              } w-full`}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                🎯
              </div>
              <div>
                <h4
                  className={`font-semibold ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                >
                  Our Mission
                </h4>
                <p
                  className={`text-sm ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Drive digital transformation
                </p>
              </div>
            </div>

            {/* Vision */}
            <div
              className={`flex items-center gap-4 p-4 rounded-xl ${
                theme ? "bg-gray-800" : "bg-gray-50"
              } w-full`}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                💡
              </div>
              <div>
                <h4
                  className={`font-semibold ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                >
                  Our Vision
                </h4>
                <p
                  className={`text-sm ${
                    theme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Lead innovation globally
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
