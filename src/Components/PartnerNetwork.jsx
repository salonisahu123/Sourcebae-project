import React from "react";
import { Link } from "react-router-dom";

const PartnerNetwork = () => {
  return (
    <section className="w-full min-h-screen 
                        px-4 sm:px-8 md:px-12 lg:px-20 
                        py-12 md:py-40">

      <div className="max-w-[1400px] mx-auto 
                      flex flex-col-reverse lg:flex-row 
                       items-center gap-10 lg:gap-14">

        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2">

          <h1 className="text-[32px] sm:text-[40px] md:text-[52px] lg:text-[64px]
                         font-semibold tracking-tight mb-6">
            Partner Network
          </h1>

          <p className="text-[#4D4761] 
                        text-[16px] sm:text-[18px] md:text-[20px]
                        leading-6 md:leading-8
                        max-w-[650px] mb-6">
            Join a thriving ecosystem of 500+ top technology vendors and service
            providers trusted by industry leaders!
          </p>

          <p className="text-[#4D4761] 
                        text-[16px] sm:text-[18px] md:text-[20px]
                        leading-6 md:leading-8
                        max-w-[650px] mb-8">
            At Sourcebae, our partner network connects innovation-driven
            companies, fast-growing startups, and renowned enterprises with the
            best technology solutions and expertise. Our platform empowers
            partners to collaborate, expand their reach, and accelerate business
            growth alongside a vibrant ecosystem of industry leaders and
            technology experts.
          </p>

          <Link to="/navneet-sourcebae">
            <button className="py-3 sm:py-4 px-6 sm:px-10 
                               text-base sm:text-lg md:text-xl 
                               bg-gradient-to-r from-pink-400 to-purple-600 
                               text-white rounded-lg 
                               transition-transform duration-200 
                               hover:scale-105">
              Join 500+ Top Vendors
            </button>
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="/vendor-image.png"
            alt="Partner Network"
            className="w-full max-w-[550px] md:max-w-[650px]
                       h-auto object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default PartnerNetwork;
