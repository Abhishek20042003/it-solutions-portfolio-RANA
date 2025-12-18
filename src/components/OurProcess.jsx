const steps = [
  {
    id: 1,
    title: "Discovery",
    description:
      "Understanding your business goals, challenges, and requirements.",
  },
  {
    id: 2,
    title: "Planning",
    description:
      "Creating a detailed roadmap with clear milestones and deliverables.",
  },
  {
    id: 3,
    title: "Development",
    description:
      "Building your solution with agile methodologies and best practices.",
  },
  {
    id: 4,
    title: "Launch & Support",
    description:
      "Deploying your solution and providing ongoing maintenance and support.",
  },
];

export default function OurProcess({ theme }) {
  return (
    <section className={`${theme ? "bg-[#030712]" : "bg-white"} py-20 px-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl font-bold ${
              theme ? "text-white" : "text-gray-900"
            }`}
          >
            Our Process
          </h2>
          <p className={`mt-4 ${theme ? "text-gray-400" : "text-gray-600"}`}>
            We follow a proven methodology to ensure successful project delivery
            every time.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`rounded-2xl border   p-8 hover:shadow-lg 
             ${theme ? " bg-slate-900" : "bg-white"}  border-slate-800 
shadow-lg transition-all duration-300 
hover:-translate-y-1 hover:shadow-blue-600/20
              `}
            >
              {/* Step Number */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-600 text-white text-lg font-semibold mb-6">
                {step.id}
              </div>

              {/* Title */}
              <h3
                className={`text-xl font-semibold ${
                  theme ? "text-white" : "text-gray-900"
                } mb-3`}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className={`text-gray-600 text-sm leading-relaxed ${
                  theme ? "text-white" : "text-gray-600"
                }`}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
