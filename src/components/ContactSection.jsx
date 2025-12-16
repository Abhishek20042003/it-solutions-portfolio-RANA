import { Users, CheckCircle, Zap, ArrowRight } from "lucide-react";
import React, { useState } from "react";
import { sendEmail } from "../utils/sendEmail.js";
export default function ContactSection({ theme }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    projectDetails: "",
  });
  const handleSubmitForm = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const companyName = formData.get("companyName");
    const projectDetails = formData.get("projectDetails");

    // Basic validation
    if (!fullName || !email || !projectDetails) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await sendEmail(form);

      alert("Thank you for reaching out! We will contact you soon.");
      form.reset();
    } catch (error) {
      console.error("Email send error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      className={`${theme ? "bg-[#172030]" : "bg-blue-50"} py-24 px-6`}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <span className="inline-block mb-6 rounded-full bg-blue-200 px-5 py-2 text-sm font-medium text-blue-600">
          Get In Touch
        </span>

        {/* Heading */}
        <h2
          className={`text-4xl font-bold ${
            theme ? "text-white" : "text-gray-900"
          } mb-4`}
        >
          Ready to Start Your Project?
        </h2>

        {/* Subtitle */}
        <p className={`${theme ? "text-gray-400" : "text-gray-600"} mb-14`}>
          Let's discuss how we can help transform your business with innovative
          technology solutions.
        </p>

        {/* Form Card */}
        <div
          className={`${
            theme ? "bg-[#1E2939] " : "bg-white"
          } rounded-3xl shadow-xl p-10 text-left`}
        >
          <form onSubmit={handleSubmitForm} className="space-y-8">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className={`block mb-2 text-sm font-medium ${
                  theme ? "text-white" : "text-gray-900"
                }`}
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="John Doe"
                className={`w-full rounded-full ${
                  theme ? "bg-gray-700 text-white" : "bg-gray-200"
                } px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className={`block mb-2 text-sm font-medium ${
                  theme ? "text-white" : "text-gray-900"
                }`}
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@company.com"
                className={`w-full rounded-full ${
                  theme ? "bg-gray-700 text-white" : "bg-gray-200"
                } px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>

            {/* Company Name */}
            <div>
              <label
                htmlFor="companyName"
                className={`block mb-2 text-sm font-medium ${
                  theme ? "text-white " : "text-gray-900"
                }`}
              >
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                placeholder="Your Company"
                className={`w-full rounded-full ${
                  theme ? "bg-gray-700 text-white" : "bg-gray-200"
                } px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>

            {/* Project Details */}
            <div>
              <label
                htmlFor="projectDetails"
                className={`block mb-2 text-sm font-medium ${
                  theme ? "text-white" : "text-gray-900"
                }`}
              >
                Project Details <span className="text-red-500">*</span>
              </label>
              <textarea
                id="projectDetails"
                name="projectDetails"
                rows="5"
                placeholder="Tell us about your project..."
                className={`w-full rounded-2xl ${
                  theme ? "bg-gray-700 text-white" : "bg-gray-200"
                } px-6 py-4 resize-none outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-white font-medium hover:bg-blue-700 transition`}
            >
              Get a Free Quote
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Divider */}
          <div className="my-10 border-t" />

          {/* Bottom Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
                <Users />
              </div>
              <p
                className={`text-sm font-medium ${
                  theme ? "text-white" : "text-gray-700"
                }`}
              >
                24/7 Support
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
                <CheckCircle />
              </div>
              <p
                className={`text-sm font-medium ${
                  theme ? "text-white" : "text-gray-700"
                }`}
              >
                Free Consultation
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
                <Zap />
              </div>
              <p
                className={`text-sm font-medium ${
                  theme ? "text-white" : "text-gray-700"
                }`}
              >
                Quick Response
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
