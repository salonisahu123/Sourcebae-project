import React from "react";
import ButtonHAI from "./ButtonHAI";

const HAIHomepage = () => {
  return (
    <div className="w-full flex flex-col items-center px-4 sm:px-6 md:px-10 lg:px-20">

      {/* Background wrapper */}
      <div
        className="
          relative w-full
          flex flex-col items-center
          bg-[url('/home-mob-bg.png')] sm:bg-[url('/home-bg.png')]
          bg-cover bg-center bg-no-repeat
          pt-24 sm:pt-32 lg:pt-40
          pb-20 sm:pb-32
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
              px-6 py-3
              font-inter font-semibold
              text-sm sm:text-base md:text-lg
            "
          >
            <img src="/spark.png" alt="spark-icon" className="h-5 w-5 md:h-6 md:w-6" />
            <h3>The AI Workforce Company</h3>
          </div>
        </div>

        {/* Heading */}
        <h1
          className="
            text-center font-ivy-presto-headline font-normal tracking-tighter
            text-[32px] leading-[40px]
            sm:text-[56px] sm:leading-[60px]
            md:text-[62px] md:leading-[78px]
            lg:text-[80px] lg:leading-[86px]
            mb-6
          "
        >
          Introducing Saira <br />
          World’s Smartest AI Recruiter
        </h1>

        {/* CTA Button */}
        <div className="mb-10">
          <ButtonHAI />
        </div>

        {/* Hero Image */}
        <div className="w-full flex justify-center px-4 sm:px-8">
          <img
            src="/home-hero-banner.png"
            alt="Hero"
            className="w-full max-w-[1300px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default HAIHomepage;
