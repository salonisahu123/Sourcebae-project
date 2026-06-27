import React from "react";

const results = [
  {
    value: "50,000+",
    label: "AI Interviews completed",
    image: "https://media.homans.ai/watch-demo/proven-result-1.png",
  },
  {
    value: "4.6/5",
    label: "Candidate experience rating",
    image: "https://media.homans.ai/watch-demo/proven-result-2.png",
  },
  {
    value: "80%",
    label: "Cost savings",
    image: "https://media.homans.ai/watch-demo/proven-result-3.png",
  },
];

const ProvenResults = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#111111] leading-tight">
            Proven results with our AI Recruiter Platform
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {results.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row xl:flex-col 2xl:flex-row items-center gap-6 p-6 rounded-2xl border border-[#D8DADF] bg-gradient-to-b from-white to-[#F6F7FA]"
            >

              {/* Image */}
              <div className="flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
                />
              </div>

              {/* Text */}
              <div className="text-center sm:text-left xl:text-center 2xl:text-left">

                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111111] leading-none">
                  {item.value}
                </h3>

                <p className="mt-2 text-base sm:text-lg font-semibold text-[#111111]">
                  {item.label}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default ProvenResults;