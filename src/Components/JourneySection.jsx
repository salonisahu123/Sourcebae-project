
import React from "react";

const journeyData = [
  {
    year: "2021",
    title: "The Idea",
    desc: "While working on mobile app development, our founders, Shubham Kumar and Bindu Patidar, encountered the biggest challenge in recruitment: Finding the right talent for the right job was frustratingly slow and inefficient. That’s where they got the idea to build Sourcebae. ",
    bg: "bg-indigo-100",
    img: "/sb-1.svg",
  },
  {
    year: "2022",
    title: "The Foundation",
    desc: "Product and team building began. Achieved $200k in revenue, validating AI-driven hiring.",
    bg: "bg-purple-100",
    img: "/sb-2.svg",
  },
  {
    year: "2023",
    title: "The Growth",
    desc: "Expanded to enterprise clients. Team grew to 35 members. Achieved 200% revenue growth.",
    bg: "bg-red-100",
    img: "/sb-3.svg",
  },
  {
    year: "2024",
    title: "Scaling Up",
    desc: "Recognized as Top 10 Startup in India. Started AI interviewer development and expanded teams.",
    bg: "bg-yellow-100",
    img: "/sb-4.svg",
  },
  {
    year: "2025",
    title: "Innovation",
    desc: "Launched AI Interviewer, built new dashboard, and formed strategic partnerships.",
    bg: "bg-green-100",
    img: "/sb-5.svg",
  },
];

const JourneySection = () => {
  return (
    <div className="w-full flex flex-col items-center px-4 md:px-8 lg:px-24 mt-10">

      {/* Tag */}
      <div className="flex items-center gap-2 text-purple-700 font-medium">
        ✨ Our Journey
      </div>

      {/* Heading */}
      <h2 className="text-center mt-2 text-[30px] md:text-[44px] lg:text-[54px] font-bold text-[#120A2C]">
        How Sourcebae was born
      </h2>

      {/* Timeline */}
      <div className="mt-10 w-full max-w-6xl space-y-6">
        {journeyData.map((item, index) => (
          <div
            key={index}
            className={`flex min-h-[360px] md:min-h-[440px] flex-col md:flex-row items-center justify-between gap-8 rounded-2xl p-6 sm:p-10 md:p-14 ${item.bg}`}
          >
            {/* LEFT */}
            <div className="w-full md:w-[50%]">
               <h3 className="px-4 w-fit py-1 text-xl font-bold bg-white rounded-lg  mb-5
                    bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-600">
                    {item.year}
                </h3>

              <h4 className="text-2xl  font-bold mt-2 mb-6">
                {item.title}
              </h4>

              <p className="text-gray-600 mt-2 text-[15px] font-medium  leading-relaxed">
                {item.desc}
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="w-full md:w-[50%] mt-4 md:mt-0 flex justify-center">
              <img
                src={item.img}
                alt={item.title}
                className="w-full max-w-[260px] md:max-w-[440px] h-auto object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JourneySection;