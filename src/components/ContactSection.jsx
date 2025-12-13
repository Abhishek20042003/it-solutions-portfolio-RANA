import { Users, CheckCircle, Zap, ArrowRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="bg-blue-50 py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <span className="inline-block mb-6 rounded-full bg-blue-100 px-5 py-2 text-sm font-medium text-blue-600">
          Get In Touch
        </span>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Ready to Start Your Project?
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 mb-14">
          Let's discuss how we can help transform your business with innovative
          technology solutions.
        </p>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl p-10 text-left">
          <form className="space-y-8">
            {/* Full Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-full bg-gray-100 px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="john@company.com"
                className="w-full rounded-full bg-gray-100 px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Your Company"
                className="w-full rounded-full bg-gray-100 px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Project Details */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Project Details <span className="text-red-500">*</span>
              </label>
              <textarea
                rows="5"
                placeholder="Tell us about your project..."
                className="w-full rounded-2xl bg-gray-100 px-6 py-4 resize-none outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-white font-medium hover:bg-blue-700 transition"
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
              <p className="text-sm font-medium text-gray-700">24/7 Support</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
                <CheckCircle />
              </div>
              <p className="text-sm font-medium text-gray-700">
                Free Consultation
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
                <Zap />
              </div>
              <p className="text-sm font-medium text-gray-700">
                Quick Response
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
