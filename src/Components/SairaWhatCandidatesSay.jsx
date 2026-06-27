import React from "react";
import SairaClientSourebaeCart from "./SairaClientSourebaeCart";

const SairaWhatCandidatesSay = () => {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white px-4 sm:px-8 lg:px-24 py-12 lg:py-20">

      {/* Heading */}
      <div className="text-center mb-10 lg:mb-14">
        <h1 className="font-ivy-presto-headline1 font-semibold text-[#120A2C] text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Clients Love Sourcebae
        </h1>
      </div>

      {/* Slider */}
      <SairaClientSourebaeCart />

    </section>
  );
};

export default SairaWhatCandidatesSay;