import React from "react";
import ButtonHAI from "./ButtonHAI";

const HAIHomepage = () => {
  return (
<div className="w-full flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      {/* Background wrapper */}
      <div
        className="
          relative w-full
          flex flex-col items-center
          bg-[url('/home-mob-bg.png')] sm:bg-[url('/home-bg.png')]
          bg-cover bg-center bg-no-repeat
          pt-20 sm:pt-24 md:pt-28 lg:pt-36 xl:pt-40
          pb-16 sm:pb-24 lg:pb-32
          "
      >
        {/* Badge */}
        <div
          className="
            w-fit inline-block rounded-[85px]
            p-[2px]
            bg-[linear-gradient(95.74deg,#D0C2FF_23.99%,#744BFF_40.86%,#D0C2FF_82.96%)]
            shadow-[0_0_30px_rgba(167,109,240,0.55)]
            mb-6
          "
        >
          <div
            className="
              flex items-center justify-center gap-2
              rounded-[85px] bg-white
              border-y-2 border-[#CCBEFF]
              px-4 sm:px-6 py-2.5 sm:py-3
              font-inter font-semibold
              text-xs sm:text-sm md:text-base lg:text-lg
            "
          >
            <img src="/spark.png" alt="spark-icon" className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6"/>
            <h3>The AI Workforce Company</h3>
          </div>
        </div>

        {/* Heading */}
        <h1
         className="text-center font-ivy-presto-headline
              font-normal tracking-tight  text-3xl sm:text-5xl md:text-6xl lg:text-7xl
              xl:text-8xl leading-tight mb-6 max-w-6xl px-2 ">
          Introducing Saira <br />
          World’s Smartest AI Recruiter
        </h1>

        {/* CTA Button */}
        <div className="mb-8 sm:mb-10">
          <ButtonHAI />
        </div>

        {/* Hero Image */}
        <div className="w-full flex justify-center px-2 sm:px-6 lg:px-8">
          <img
            src="/home-hero-banner.png"
            alt="Hero"
            className="w-full max-w-7xl h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default HAIHomepage;
