import React from 'react';
import VideoSection from './VideoSection';

const TrustedByLeadingTeams = () => {
  return (
    <div className="w-full flex flex-col items-center py-12 px-4 md:px-20">
      
      {/* Heading */}
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-center mb-8">
        Trusted by leading teams
      </h1>

      {/* Brand Logos */}
      <div className="w-full md:w-4/5 lg:w-3/5 bg-emerald-200 mt-6 text-center relative">
        <img
          className="w-full h-auto object-contain"
          src="/brand-logos-mb.png"
          alt="Brand logos"
        />
      </div>

      {/* Video Section */}
      <div className="w-full mt-10 flex justify-center">
        <div className="w-full md:w-4/5 lg:w-3/5">
          <VideoSection />
        </div>
      </div>
    </div>
  );
};

export default TrustedByLeadingTeams;
