import React from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "E-commerce Websites",
    desc: "Full-featured online stores with payment integration, inventory management, and analytics.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625205/ecommerce_x1lxv3.png",
    points: [
      "Secure payment gateways",
      "Inventory management system",
      "Customer analytics dashboard",
      "Mobile-responsive design",
    ],
  },
  {
    title: "Food Delivery Platforms",
    desc: "End-to-end solutions for restaurants and delivery services with real-time tracking.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625095/food_r0hxbt.jpg",
    points: [
      "Real-time order tracking",
      "Multi-restaurant support",
      "Driver management system",
      "Customer loyalty programs",
    ],
  },
  {
    title: "Business Management Systems",
    desc: "Admin dashboards, CRM, and ERP systems to streamline your operations.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625132/bussiness_wprupt.jpg",
    points: [
      "Custom CRM solutions",
      "ERP integration",
      "Advanced reporting & analytics",
      "Role-based access control",
    ],
  },
];

const SolutionCard = ({ theme }) => {
  return (
    <section id="solutions" className={`${theme ? "bg-[#1C2636]" : "bg-white"} py-10`}>
      <div className="max-w-7xl mx-auto px-6">
        <section
          className={`${theme ? "bg-[#1C2636]" : "bg-white"} py-20 px-6`}
        >
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <span className="inline-block mb-6 rounded-full bg-blue-100 px-5 py-2 text-sm font-medium text-blue-600">
              Platform Solutions
            </span>

            {/* Heading */}
            <h1
              className={`text-4xl md:text-5xl font-bold ${
                theme ? "text-white" : "text-gray-900"
              } mb-6`}
            >
              Custom Platform Development
            </h1>

            {/* Description */}
            <p
              className={`text-lg ${
                theme ? "text-gray-300" : "text-gray-600"
              } max-w-3xl mx-auto`}
            >
              We build powerful, scalable platforms tailored to your industry
              and business model.
            </p>
          </div>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <div
              key={index}
              className={`group ${
                theme ? "bg-[#1c26368a]" : "bg-white"
              } border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3
                  className={`text-xl font-semibold ${
                    theme ? "text-white" : "text-gray-900"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-3 ${
                    theme ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {item.desc}
                </p>
                {/* Bullet Points */}
                <ul className="mt-6 space-y-3">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-3 ${
                        theme ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More */}
                <button className="mt-8 inline-flex items-center gap-2 text-blue-600 font-medium group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionCard;
