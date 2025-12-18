import React from "react";

const AdditionBenefits = ({ theme }) => {
  return (
    <section className={`${theme ? "bg-[#030712]" : "bg-white"} py-10`}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`${
            theme ? "bg-gray-800" : "bg-blue-50"
          } rounded-3xl p-10 lg:p-16 grid gap-10 lg:grid-cols-2 items-center`}
        >
          {/* Left Content */}
          <div>
            <h2
              className={`text-3xl md:text-4xl font-bold ${
                theme ? "text-white" : "text-gray-900"
              }`}
            >
              Why Choose Our Services?
            </h2>

            <p
              className={`mt-4 ${
                theme ? "text-gray-300" : "text-gray-600"
              } max-w-lg`}
            >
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
                  <h4
                    className={`font-semibold ${
                      theme ? "text-stone-100" : "text-gray-900"
                    } `}
                  >
                    Experienced Team
                  </h4>
                  <p
                    className={` text-sm mt-1 ${
                      theme ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Expert developers with 5+ years average experience
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-600 text-blue-600 font-semibold">
                  ✓
                </div>
                <div>
                  <h4
                    className={`font-semibold ${
                      theme ? "text-stone-100" : "text-gray-900"
                    } `}
                  >
                    Agile Methodology
                  </h4>
                  <p
                    className={` text-sm mt-1 ${
                      theme ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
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
                  <h4
                    className={`font-semibold ${
                      theme ? "text-stone-100" : "text-gray-900"
                    } `}
                  >
                    Cost-Effective
                  </h4>
                  <p
                    className={`text-sm mt-1 ${
                      theme ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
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
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionBenefits;
