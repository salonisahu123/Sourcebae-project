import React from "react";

const SairaCandidateExperience = () => {
  const features = [
    {
      title: "Tailored questions",
      desc: "Questions are tailored to your skills and experience.",
    },
    {
      title: "Consistent & fair evaluations",
      desc: "Every candidate is evaluated using the same clear criteria.",
    },
    {
      title: "Natural and enjoyable format",
      desc: "Conversational interviews that feel natural and less stressful.",
    },
    {
      title: "Flexible scheduling",
      desc: "Interview anytime, anywhere, without scheduling back and forth.",
    },
  ];

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-center lg:text-left font-semibold leading-tight text-3xl sm:text-4xl md:text-5xl mb-8">
            A better interview experience for candidates
          </h2>

          <div className="space-y-6 sm:space-y-8">
            {features.map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                
                {/* Icon */}
                <div className="bg-blue-700 rounded-full p-2 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://media.homans.ai/production/images/image/webp/1749036650833.webp"
            alt="Saira Candidate Interview"
            className="w-full max-w-xl lg:max-w-full h-auto object-cover rounded-2xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
};

export default SairaCandidateExperience;