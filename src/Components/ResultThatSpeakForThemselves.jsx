import React from "react";
import { PiStarFour } from "react-icons/pi";

const ResultThatSpeakForThemselves = () => {
  const hiringStats = [
    {
      bg: "bg-[#F7F6FF] border-[#6B5CFF]",
      image: "/numbers-1.png",
      value: "60%",
      description:
        "Faster average time-to-hire, helping you fill roles quickly",
    },
    {
      bg: "bg-[#FFF8E8] border-[#FFB547]",
      image: "/numbers-4.png",
      value: "85%+",
      description:
        "Proven hiring accuracy based on skills and fit assessments",
    },
    {
      bg: "bg-[#ECFFF6] border-[#4ADE80]",
      image: "/curly-percent.7a685ede.png",
      value: "$80K",
      description:
        "Potential savings per hire vs. traditional methods",
    },
    {
      bg: "bg-[#FFF1F6] border-[#F472B6]",
      image: "/numbers-2.png",
      value: "70%",
      description:
        "Lower candidate drop-off rate during the hiring process",
    },
  ];

  return (
    <div className="relative w-full h-[630px] overflow-hidden">
      {/* TOP PINK GRADIENT */}
      <div
        className="
          w-full min-h-screen
          bg-[url('/full-top-pink-gradiant.e0cc8a38.png')]
          bg-no-repeat bg-top bg-cover
          flex flex-col items-center
          pt-2 sm:pt-5 lg:pt-10
          text-center
          px-4 sm:px-8
        "
      >
        {/* Badge */}
        <div className="inline-flex gap-2 border border-gray-200 shadow-md px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-xl bg-white">
          <PiStarFour className="text-[#6B00B0] text-xl sm:text-xl" />
          Numbers That Back Our Promises
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-xl sm:text-2xl lg:text-[vh] font-bold leading-tight">
          Results That Speak for Themselves
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-10">
          {hiringStats.map((item, index) => (
            <div
              key={index}
              className={`
                ${item.bg}
                border rounded-3xl
                py-8 sm:py-10 px-5 sm:px-8
                w-full sm:w-[80%] md:w-[38vw]
                max-w-[300px]
                text-left
              `}
            >
              <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-xl bg-white flex items-center justify-center mb-5 sm:mb-6">
                <img src={item.image} alt="" className="h-6 sm:h-8" />
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold mb-3 sm:mb-4">
                {item.value}
              </h2>

              <p className="text-sm sm:text-lg tracking-tight text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Button */}
        <a href="/access-of-top-developers">
          <button className="mt-10 px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-semibold bg-black rounded-2xl text-white hover:opacity-90 transition">
            Start your first hire with us
          </button>
        </a>
      </div>

      {/* BOTTOM PINK GRADIENT */}
      <div
        className="
          w-full h-10 sm:h-26
          bg-[url('/full-bottom-pink-gradiant.png')]
          bg-no-repeat bg-bottom bg-cover
        "
      />
    </div>
  );
};

export default ResultThatSpeakForThemselves;
