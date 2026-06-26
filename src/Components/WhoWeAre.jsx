import React from "react";
import { PiSealCheckBold } from "react-icons/pi";

const WhoWeAre = () => {
  return (
    <div className="py-10 sm:py-14 lg:py-20 px-6 sm:px-12 lg:px-32">
      
      {/* Content */}
      <div
        className="
          min-h-[80vh]
          w-full
          flex
          flex-col
          lg:flex-row
          gap-12 lg:gap-30
        "
      >
        {/* Left Section */}
        <div
          className="
            w-full lg:w-1/2
            flex
            items-center
            justify-center
            bg-[url('/who-we-r-bg.png')]
            bg-cover
            bg-right
            pr-0 lg:pr-10
          "
        >
          <img
            src="/sb-vision.png"
            alt="Sourcebae Hiring"
            className="w-full max-w-[620px] h-auto mt-6 lg:mt-15"
          />
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <h1
            className="
              text-4xl sm:text-5xl lg:text-7xl
              font-bold
              leading-tight
              mb-4 sm:mb-6
            "
          >
            Who We Are
          </h1>

          <h2
            className="
              text-lg sm:text-xl lg:text-2xl
              font-semibold
              mb-5 sm:mb-7
            "
          >
            A Smarter Way to Hire—Powered by AI, Backed by Humans
          </h2>

          <p
            className="
              text-base sm:text-lg lg:text-2xl
              text-gray-600
              mb-6 sm:mb-8 lg:mb-10
              leading-7 sm:leading-8 lg:leading-9
            "
          >
            Sourcebae is an end-to-end, AI-driven talent platform built for modern hiring teams.
            We blend cutting-edge automation with expert human oversight to streamline sourcing,
            screening, and evaluating top talent—so you can focus on what truly matters: building
            and scaling your business.
          </p>

          <p
            className="
              text-base sm:text-lg lg:text-2xl
              text-gray-600
              leading-7 sm:leading-8 lg:leading-9
              mb-6 sm:mb-8
            "
          >
            We’re not just another recruitment service. We’re a partner in your growth journey—
            designed to remove the guesswork from hiring and deliver quality candidates faster,
            more reliably, and at scale.
          </p>

          <p
            className="
              text-base sm:text-lg lg:text-2xl
              text-gray-600
              leading-7 sm:leading-8 lg:leading-9
            "
          >
            With deep expertise across tech, product, operations, and go-to-market roles, we help
            companies of all sizes—from startups to scaling enterprises—find talent that’s not just
            qualified on paper, but aligned in mindset and mission.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
