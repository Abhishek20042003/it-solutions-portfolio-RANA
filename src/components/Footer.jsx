import {
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { useContext } from "react";
import ThemeContext from "../store/theme";
import { navigateToSection } from "../assets/data";
function Footer() {
  const { theme } = useContext(ThemeContext);
  return (
    <footer
      className={`${theme ? "bg-[#030712]" : "bg-gray-200"} ${
        theme ? "text-gray-300" : "text-black"
      } `}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        {/* Brand Section */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gray-200 text-white font-bold px-1 py-2 rounded-lg">
              <img
                src="https://res.cloudinary.com/dqawto0z4/image/upload/v1767691631/logo_crop_vjfjnf.png"
                alt="Dhilabs Logo"
                className="w-10 h-10 object-contain rounded-md"
              />
            </div>
            <h2 className="text-2xl font-semibold ">Dhilabs Solutions </h2>
          </div>

          <p className=" leading-relaxed mb-6">
            Transforming businesses through innovative Dhilabs Solutions and
            cutting-edge technology.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibolde mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li
              className="hover:text-gray-500 cursor-pointer"
              onClick={() => navigateToSection("hero")}
            >
              Home
            </li>
            <li
              className="hover:text-gray-500 cursor-pointer"
              onClick={() => navigateToSection("services")}
            >
              Services
            </li>
            <li
              className="hover:text-gray-500 cursor-pointer"
              onClick={() => navigateToSection("solutions")}
            >
              Solutions
            </li>
            <li
              className="hover:text-gray-500 over:text-white cursor-pointer"
              onClick={() => navigateToSection("aboutUs")}
            >
              About Us
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold  mb-4">Services</h3>
          <ul className="space-y-3">
            <li>Web Development</li>
            {/* <li>E-commerce Solutions</li> */}
            <li>Debugging & Maintenance</li>
            <li>Digital Marketing</li>
            <li>UI/UX Design</li>
            <li>IT Consulting & Support</li>
            <li>Data Analysis & Visualization</li>
          </ul>
        </div>

        {/* Founders */}

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold  mb-4">Contact Us</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-blue-500 mt-1" />
              <p>Operating remotely across India.</p>
            </div>

            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-blue-500" />
              <p>+91 6205013565 , 6207058960</p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-blue-500" />
              <p>dhilabs82@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-6 ">
        © {new Date().getFullYear()} Dhilabs Solutions. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
