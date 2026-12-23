import React from "react";

const NewsletterBanner = () => {
  return (
    <div
      className="w-full max-w-7xl mx-auto mt-6 md:mt-6 px-4"
    >
      <div
        className="flex flex-col items-center justify-center text-center 
        rounded-2xl md:rounded-3xl border border-gray-300 
        h-[240px] md:h-[310px] gap-3 px-4 md:px-10 
        bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/mobile-home-hero-bg..png')",
        }}
      >
        
        {/* Heading */}
        <h1 className="font-bold text-[#120A2C] text-[26px] xxs:text-[30px] md:text-[52px] lg:text-[58px]">
          Sourcebae Newsletter
        </h1>

        {/* Description */}
        <p className="text-[#120A2C] text-sm md:text-lg max-w-4xl">
          Actionable insights on tech hiring, AI recruitment, and talent strategy curated for modern teams.
        </p>

        {/* Button */}
        <a
          href="https://www.linkedin.com/company/sourcebae/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-4 md:mt-5 flex items-center gap-2 
            border border-[#F2CAEB] bg-white/70 backdrop-blur-sm 
            px-6 h-10 md:h-[48px] rounded-lg font-semibold 
            text-sm md:text-sm hover:bg-white transition">
            
            Follow Sourcebae on <span className="text-blue-500">LinkedIn</span>
            
            <img
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
              alt="linkedin"
              className="w-4 h-4"
            />
          </button>
        </a>

      </div>
    </div>
  );
};

export default NewsletterBanner;