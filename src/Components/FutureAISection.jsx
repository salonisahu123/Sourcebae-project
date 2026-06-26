import React from "react";

const FutureAISection = () => {
  return (
    <div className="mt-10 mb-4">
      <div
        className="mx-[15px] md:mx-[30px] xl:mx-[60px] flex flex-col items-center justify-center 
        rounded-[26px] px-4 py-[58px] md:min-h-[368px] text-center 
        bg-[url('/cta-bg-book-demo.9cfba5a9.png')] 
        bg-cover bg-center"
      >
        {/* Heading */}
        <h2 className="text-[36px] md:text-[42px] lg:text-[52px] font-semibold text-white mb-1">
          The Future of the AI Workforce
        </h2>

        {/* Subheading */}
        <p className="text-[20px] md:text-[24px] text-white mb-1">
          Recruitment is just the beginning.
        </p>

        {/* Description */}
        <p className="mt-2 mb-6 max-w-[700px] text-[14px] md:text-[16px] leading-[24px] text-white">
          At Homans, we are building AI agents that transform not only hiring
          but also the future of operations across industries
        </p>

        {/* Button */}
        <div className="w-full max-w-md flex flex-col md:flex-row justify-center gap-3">
          <a href="/book-a-demo">
            <button className="w-full md:w-[180px] h-[50px] flex items-center justify-center rounded-lg bg-[#744BFF] text-white px-6 py-3 hover:opacity-90 transition">
              Book a demo
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FutureAISection;