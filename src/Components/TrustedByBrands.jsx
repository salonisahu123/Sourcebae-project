import React from "react";

const TrustedByBrands = () => {
  return (
    <div
      className="
        w-full flex flex-col items-center justify-center
        py-16 sm:py-20 lg:py-28  px-4 sm:px-8  text-center " >
      {/* Heading */}
      <h1
        className="
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl
          font-semibold  mb-8 sm:mb-10 " >
        Trusted by brands
      </h1>

      {/* Image */}
      <img
        src="/trusted-brands.261c49a4.png"
        alt="Trusted brands"
        className="
          w-full max-w-xs sm:max-w-md md:max-w-3xl lg:max-w-7xl h-auto "/>
    </div>
  );
};

export default TrustedByBrands;
