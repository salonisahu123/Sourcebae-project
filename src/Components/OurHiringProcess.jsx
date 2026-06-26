import React from "react";
import { PiStarFour } from "react-icons/pi";

const hiringSteps = [
  {
    step: "1",
    title: "Tell Us What You Need",
    description:
      "Share your job requirements — role, skills, experience, budget, and timeline.",
  },
  {
    step: "2",
    title: "AI Curates the Best Matches",
    description:
      "Our AI instantly scans our talent network to shortlist top-fit profiles.",
  },
  {
    step: "3",
    title: "Expert Screening & Validation",
    description:
      "Every candidate goes through human-led validation, skill assessment, and soft-skill checks.",
  },
  {
    step: "4",
    title: "Share Profiles Within 48 Hours",
    description:
      "Receive a curated list of qualified, available candidates in less than 2 days.",
  },
  {
    step: "5",
    title: "Interview, Hire & Onboard",
    description:
      "Move directly to interviews or offers — we assist with coordination and onboarding.",
  },
  {
    step: "6",
    title: "Post-Hire Support & Guarantee",
    description:
      "Get ongoing support, performance tracking, and a free replacement if things don’t work out.",
  },
];

const OurHiringProcess = () => {
  return (
    <div className="w-full min-h-screen px-6 sm:px-12 md:px-16 lg:px-24 py-14 pb-40 flex flex-col lg:flex-row gap-12 lg:gap-16">
      
      {/* LEFT CONTENT */}
      <div className="lg:w-3/5 w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-gray-200 shadow-md px-4 sm:px-5 py-2 sm:py-3 rounded-xl font-semibold text-base sm:text-lg">
          <PiStarFour className="text-[#6B00B0] text-xl sm:text-2xl" />
          How we work
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-snug sm:leading-tight md:leading-[1.1] font-bold tracking-tight text-[#120A2C]">
          Our Hiring Process, Simplified
        </h1>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-12 gap-y-6 mt-10 sm:mt-14">
          {hiringSteps.map((item) => (
            <div key={item.step} className="space-y-2 sm:space-y-3">
              <h2 className="text-[#6B00B0] italic text-3xl sm:text-4xl font-semibold">
                {item.step}
              </h2>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#120A2C]">
                {item.title}
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Section */}
      <div className="lg:w-2/5 w-full flex items-center justify-center relative mt-8 sm:mt-12 lg:mt-25">
        {/* LEFT SHADOW */}
        <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-[150px] sm:w-[220px] md:w-[260px] lg:w-[300px] h-[150px] sm:h-[220px] md:h-[260px] lg:h-[300px] bg-pink-300 blur-[40px] sm:blur-[60px] lg:blur-[80px] opacity-60 z-0" />

        {/* IMAGE */}
        <img
          src="/hiring-process-mob.d9f09250.png"
          alt="Sourcebae Hiring"
          className="relative z-10 w-full h-full max-w-[500px]"
        />
      </div>
    </div>
  );
};

export default OurHiringProcess;
