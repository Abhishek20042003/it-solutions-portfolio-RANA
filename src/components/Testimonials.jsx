import { motion } from "framer-motion";
import { useContext } from "react";
import ThemeContext from "../store/theme";
import testimonials from "../assets/testtimonialData";

function Testimonials() {
  const { theme } = useContext(ThemeContext);
  return (
    <section
      className={`py-20 px-6 
          ${theme ? "bg-black" : "bg-white"}
          ${theme ? "text-white" : "text-gray-900"}`}
    >
      <h2
        className={`text-3xl font-bold text-center mb-12
          ${theme ? "bg-black" : "bg-white"}
          ${theme ? "text-white" : "text-gray-900"}`}
      >
        What Our Clients Say
      </h2>

      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className={`rounded-2xl p-6 shadow-xl border
              ${
                theme
                  ? "bg-gray-900 border-white/10 text-gray-200"
                  : "bg-white border-gray-200 text-gray-700"
              }`}
          >
            <p className="text-sm leading-relaxed mb-6">“{item.feedback}”</p>

            <div className="flex items-center gap-4">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{item.name}</p>
                {/* <p className="text-xs opacity-70">{item.role}</p> */}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
