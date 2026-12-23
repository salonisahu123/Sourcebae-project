import React from "react";

const TeamComponent = () => {
  return (
    <section
      className="
        bg-[url('/mobile-home-hero-bg..png')]
        bg-cover
        bg-bottom
        font-Fontfamily
      "
    >
      {/* top background image section */}
      <div className="w-full bg-[url('/mobile-home-hero-bg..png')] bg-cover bg-bottom">
        <img
          src="/home-hero-black.png"
          alt="hero"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* white content section */}
      <div
        className="
          w-full
         
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          px-4
          sm:px-8
          md:px-16
          py-12
          md:py-16
          gap-10
        
        "
      >
        {/* left text */}
        <div
          className="
            w-full
            md:w-[40%]
            md:pr-10
            md:border-r-2
            md:border-gray-200
            pl-4 
            sm:pl-6  
            md:pl-10    
            lg:pl-20    
          "
        >
          <h1
            className="
              text-2xl
              sm:text-3xl
              md:text-[38px]
              font-extrabold
              leading-tight
              tracking-tight
            "
          >
            Companies <br />
            Our Talent Has <br />
            <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
              Worked At
            </span>
          </h1>
        </div>

        {/* right logos */}
        <div className="w-full md:w-[60%]">
          <img
            src="/10-logos.png"
            alt="company logos"
            className="w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default TeamComponent;
