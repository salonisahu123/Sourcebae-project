
import React from "react";
import VideoSection from "./VideoSection";

const TrustedByLeadingTeams = () => {
  return (
    <section className="w-full flex flex-col items-center py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">

      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-center mb-8 sm:mb-10 lg:mb-12">
        Trusted by leading teams
      </h1>

      {/* Brand Logos */}
      <div className="w-full max-w-6xl mt-4 sm:mt-6 flex justify-center">
        <img
          src="/brand-logos-mb.png"
          alt="Brand logos"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Video Section */}
      <div className="w-full max-w-6xl mt-10 sm:mt-12">
        <VideoSection />
      </div>

    </section>
  );
};

export default TrustedByLeadingTeams;
