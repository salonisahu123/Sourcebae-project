import React from "react";
import { Link } from "react-router-dom";

const SourcebaeVision = () => {
  return (
    <section className="w-full bg-gray-50 py-10 md:py-16 lg:py-24 
                        px-4 md:px-12 lg:px-24 2xl:px-[144px]
                        ">
      
      <div className="relative flex flex-col lg:flex-row 
                      gap-10 md:gap-12 lg:gap-16 
                      items-center justify-center 
                      max-w-[1400px] mx-auto">

        {/* LEFT IMAGE */}
        <div className="w-full lg:w-1/2 relative z-10 flex justify-center">
          <img
            src="/sb-vision.png"
            alt="Sourcebae Vision"
            className="w-full max-w-[480px] md:max-w-[520px] lg:max-w-[593px]
                       h-auto rounded-3xl object-cover"
            loading="lazy"
          />
        </div>

        {/* Background Image */} 
        <img 
        src="https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/sourcebae-vision-bg.png" 
        alt="sb-bg" 
        className="absolute top-0 hidden md:flex 
                    w-[593px] h-[558px] md:right-[-70px] 
                    lg:right-0 lg:left-[43px] 2xl:left-[250px]" 
        loading="lazy"
        />

        {/* RIGHT CONTENT */}
        <div className="w-full lg:w-1/2 relative z-10 
                        flex flex-col gap-6 
                        items-center lg:items-start 
                        text-center lg:text-left">

          <h2 className="font-urbanist font-bold tracking-tight text-[#120A2C]
                         text-[32px] sm:text-[40px] 
                         md:text-[52px] lg:text-[64px] xl:text-[72px]">
            Sourcebae Vision
          </h2>

          <p className="text-[#4D4761] max-w-[560px]
                        text-[16px] sm:text-[18px] md:text-[20px]
                        leading-6 md:leading-7">
            At Sourcebae, we're building the world's leading AI-powered talent
            platform — transforming hiring from weeks to hours with unmatched
            precision, speed, and scale.
          </p>

          <p className="text-[#4D4761] max-w-[560px]
                        text-[16px] sm:text-[18px] md:text-[20px]
                        leading-6 md:leading-7">
            Whether you're a startup or an enterprise, Sourcebae helps you find
            the right people, instantly and intelligently — across borders,
            skills, and time zones.
          </p>

          <Link to="/about-us" className="mt-6 w-full sm:w-auto">
            <button className="bg-neutral-900 text-white 
                               h-12 md:h-14 px-8 
                               rounded-xl font-urbanist font-semibold
                               w-full sm:w-auto
                               hover:bg-neutral-800 transition">
              Read More About Us
            </button>
          </Link>

        </div>
      </div>
    </section>
  );
};

export default SourcebaeVision;
