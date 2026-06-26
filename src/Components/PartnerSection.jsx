import React from "react";

const PartnerSection = () => {
  return (
    <main className="flex flex-col overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="flex flex-col xl:flex-row items-center justify-between gap-8 bg-gradient-to-b from-[#efebff] via-[#f6f2ff] to-white px-4 md:px-8 xl:px-14 py-8 md:pt-12">
        
        {/* Left Content */}
        <div className="max-w-xl">
          <h1 className="text-3xl md:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight text-neutral-900">
            Power the future of hiring with Homans.ai
          </h1>

          <p className="mt-4 md:mt-6 text-neutral-600 md:text-lg font-medium">
            Help businesses scale faster with AI recruiters—
            <br className="hidden xl:block" />
            and earn as you grow.
          </p>
            <a href="/meet-schedule">
          <button className="mt-6 md:mt-8 bg-violet-600 text-white font-bold rounded-xl px-6 py-3">
            Apply to join the program
          </button>
          </a>
        </div>

        {/* Right Image */}
        <div className="w-full max-w-xl">
          <img
            src="https://media.homans.ai/production/images/image/webp/1749479297125.webp"
            alt="header"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </section>

      {/* WHY PARTNER SECTION */}
      <section className="mt-10 md:mt-16 xl:mt-24 px-4 md:px-8 xl:px-32 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-900">
            Why partner with Homans.ai?
          </h2>

          <p className="mt-4 text-neutral-600 md:text-lg">
            We're not just another HR tool—we're building an AI workforce that empowers industries to scale with zero hiring friction.
          </p>
        </div>

        {/* Content */}
        <div className="mt-10 flex flex-col lg:flex-row gap-10 w-full">
          
          {/* Left List */}
          <div className="flex-1 text-neutral-700">
            <h3 className="text-xl md:text-2xl font-bold text-black">
              Our partners:
            </h3>

            <div className="mt-4 space-y-4">
              {[
                "Earn recurring revenue for every successful referral",
                "Reducing time-to-hire by 80% with smarter, faster hiring solutions",
                "Get dedicated support and co-marketing opportunities",
                "Offer clients a game-changing solution in talent acquisition",
              ].map((item, i) => (
                <p key={i} className="flex items-start gap-3">
                  <span className="text-violet-600 text-lg">✔</span>
                  {item}
                </p>
              ))}
            </div>

            {/* Highlight Box */}
            <div className="mt-6 flex gap-3">
              <div className="w-1 bg-violet-300 rounded-full"></div>
              <p className="text-sm md:text-base">
                Whether you're a staffing agency, recruitment consultant,
                tech influencer, or HR service provider—there's a way to partner with us.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/39f9a242a29acd37bf9673ea9cac16ec5194a2b4"
              alt="Partnership"
              className="w-full rounded-2xl object-contain"
            />
          </div>
        </div>

        {/* Button */}
        <a href="/meet-schedule">
        <button className="mt-10 bg-violet-600 text-white font-bold px-6 py-3 rounded-xl">
          Apply to join the program
        </button>
        </a>
      </section>

    </main>
  );
};

export default PartnerSection;