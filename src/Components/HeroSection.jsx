import React from "react";
import { Star } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="w-full py-12 px-4 bg-[url('/aboutHeaderBG.d872643f.svg')] bg-cover bg-left">
      <div className="max-w-6xl mx-auto text-center ">

        {/* Tag */}
        <div className="flex items-center   justify-center gap-2 text-purple-700 font-medium mb-4 ">
          <div className="border px-5 py-2 border-gray-300 rounded-xl">

          <span>✨</span>
          <span>Welcome to Sourcebae</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-6xl font-bold text-gray-900 leading-tight">
          The Talent{" "}
          <span className="bg-gradient-to-r to-purple-600 from-pink-400 text-transparent bg-clip-text ">
            Intelligence
          </span>{" "}
          Platform
        </h1>

        {/* Subheading */}
        <p className="text-gray-600 mt-4  max-w-4xl mx-auto text-sm md:text-base">
          Hiring shouldn't be slow, complicated, or frustrating. At Sourcebae,
          we’ve made it our mission to simplify <br /> hiring with AI, making the
          process 10x faster, bias-free, and highly efficient.
        </p>

        {/* Ratings */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">

          {/* Google */}
          <div className="flex items-center gap-2 bg-white/70  rounded-lg px-3 py-1 shadow-sm">
            <img
              src="https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/google-icon.svg"
              alt="Google"
              className="h-6"
            />
            <span className="text-sm font-medium">5.0</span>
            <Star className="w-4 h-4 fill-black" />
          </div>

          {/* Trustpilot */}
          <div className="flex items-center gap-2 bg-white/70 rounded-lg px-3 py-1 shadow-sm">
            <img
              src="https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/trustpilot-icon.svg"
              alt="Trustpilot"
              className="h-6"
            />
            <span className="text-sm font-medium">4.7</span>
            <Star className="w-4 h-4 fill-black" />
          </div>

          {/* G2 */}
          <div className="flex items-center gap-2 bg-white/70  rounded-lg px-3 py-1 shadow-sm">
            <img
              src="https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/g2.svg"
              alt="G2"
              className="h-6"
            />
            <span className="text-sm font-medium">4.9</span>
            <Star className="w-4 h-4 fill-black" />
          </div>

        </div>

        {/* Image Section */}
        <div className="relative mt-10 md:mt-16">
          <img
            src="/AboutHeader.2c8dc9b1.png"
            alt="Hero"
            className="w-full h-auto max-h-[500px] object-contain relative z-10"
          />

        
        </div>
      </div>
    </div>
  );
};

export default HeroSection;