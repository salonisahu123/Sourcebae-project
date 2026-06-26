import React from "react";

const SairaCandidateExperience = () => {

  const features = [
    {
      title: "Tailored questions",
      desc: "Questions are tailored to your skills and experience."
    },
    {
      title: "Consistent & fair evaluations",
      desc: "Every candidate is evaluated using the same clear criteria."
    },
    {
      title: "Natural and enjoyable format",
      desc: "Conversational interviews that feel natural and less stressful."
    },
    {
      title: "Flexible scheduling",
      desc: "Interview anytime, anywhere, without scheduling back and forth."
    }
  ];

  return (
    <div className="w-full py-20 px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <h2 className="pb-6 text-center md:text-left text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
            A better interview experience for candidates
          </h2>

          <div className="space-y-8">

            {features.map((item, index) => (
              <div key={index} className="flex gap-4 items-start">

                {/* Icon */}
                <div className="bg-blue-700 p-2 rounded-full flex items-center justify-center">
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
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Right Image */}
        <div className="relative w-full aspect-square">
          <img
            src="https://media.homans.ai/production/images/image/webp/1749036650833.webp"
            alt="Saira Candidate Interview"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

      </div>

    </div>
  );
};

export default SairaCandidateExperience;