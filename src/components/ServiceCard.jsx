import React from "react";
import { Code2, Wrench, Megaphone } from "lucide-react";

const services = [
  {
    icon: <Code2 size={28} />,
    title: "Web Development",
    desc: "Custom web applications built with modern technologies like React, Node.js, and cloud platforms. Scalable, secure, and performance-optimized.",
  },
  {
    icon: <Wrench size={28} />,
    title: "Debugging & Maintenance",
    desc: "24/7 technical support, bug fixes, performance optimization, and continuous monitoring to keep your systems running smoothly.",
  },
  {
    icon: <Megaphone size={28} />,
    title: "Digital Marketing",
    desc: "SEO, social media marketing, content strategy, and analytics to boost your online presence and drive conversions.",
  },
];
const ServiceCard = ({ theme }) => {
  return (
    <section
      id="services"
      className={`${theme ? "bg-[#030712]" : "bg-white"} py-10 md:py-20`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium">
            Our Services
          </span>

          <h2
            className={`mt-6 text-3xl md:text-4xl font-bold ${
              theme ? "text-gray-100" : "text-gray-900"
            }`}
          >
            Comprehensive IT Services
          </h2>

          <p
            className={`mt-4 ${
              theme ? "text-gray-400" : "text-gray-600"
            } text-lg`}
          >
            From development to maintenance, we provide end-to-end solutions
            tailored to your business needs.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group ${
                theme ? "bg-[#0b1220]" : "bg-white"
              } p-8 rounded-2xl shadow-lg hover:shadow-2xl transition`}
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className={`mt-6 text-xl font-semibold ${
                  theme ? "text-gray-100" : "text-gray-900"
                }`}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className={`mt-3 ${
                  theme ? "text-gray-400" : "text-gray-600"
                } leading-relaxed`}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;
