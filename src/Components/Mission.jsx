import React from "react";

const Mission = () => {
  return (
    <div className="min-h-screen w-full">
      
      {/* Parent */}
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
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <h1
              className="
                text-4xl sm:text-5xl lg:text-7xl
                font-bold
                leading-tight
                mb-6 sm:mb-8 lg:mb-10
              "
            >
              Our Mission
            </h1>

            <p
              className="
                text-base sm:text-lg lg:text-2xl
                text-gray-600
                mb-6 sm:mb-8 lg:mb-10
                leading-7 sm:leading-8
              "
            >
              At Sourcebae, we believe hiring should be fast, reliable, and stress-free.
              That’s why we’ve built a smart platform that uses AI to match companies with
              pre-vetted, job-ready talent. Our goal is simple — to help businesses of all
              sizes hire better people, faster. We understand that long hiring processes can
              slow down growth, so we’ve designed a system that cuts down hiring time from
              weeks to just a few days.
            </p>

            <p
              className="
                text-base sm:text-lg lg:text-2xl
                text-gray-600
                leading-7 sm:leading-8
              "
            >
              Our talent pool is made up of skilled professionals across tech, product,
              design, and operations — all evaluated through AI-led interviews and expert
              reviews. Whether you’re a startup building your first team or a growing company
              looking to scale, Sourcebae gives you access to top-quality talent with flexible
              hiring options like contract, remote, or full-time. With Sourcebae, you're not
              just hiring to fill roles — you're building a stronger, more capable team from
              day one.
            </p>
          </div>

          {/* Right Section */}
          <div className="w-full lg:w-1/2 flex items-center justify-center relative mt-10 lg:mt-0">
            
            {/* LEFT SHADOW (hide on small screens) */}
            <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-[220px] sm:w-[260px] lg:w-[300px] h-[220px] sm:h-[260px] lg:h-[300px] bg-pink-300 blur-[60px] lg:blur-[80px] opacity-60 z-0 " />

            {/* IMAGE */}
            <img
              src="/why-sb-our-mission.d434f02f.png"
              alt="Sourcebae Hiring"
              className="relative z-10 w-full max-w-[620px] h-auto"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Mission;
