import React from "react";
// import chooseImg from "../assets/choose-us.jpg"; // replace with your image

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-blue-50 rounded-3xl p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose Our Services?
            </h2>

            <p className="mt-4 text-gray-600 max-w-lg">
              We combine technical excellence with business understanding to
              deliver solutions that truly make a difference.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-6">
              {/* Item 1 */}
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 font-semibold">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Experienced Team
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Expert developers with 10+ years average experience
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 font-semibold">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Agile Methodology
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Fast iterations and continuous delivery
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 font-semibold">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    Cost-Effective
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    Transparent pricing with no hidden costs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="https://res.cloudinary.com/dqawto0z4/image/upload/v1765622656/codeimage_gmc7l1.jpg "
              alt="Why choose us"
              className="w-full h-[320px] object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
