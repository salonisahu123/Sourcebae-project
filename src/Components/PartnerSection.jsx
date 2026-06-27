import React from "react";

const PartnerSection = () => {
  return (
    <main className="w-full flex flex-col overflow-hidden">

      {/* HERO SECTION */}
      <section className="w-full bg-gradient-to-b from-[#efebff] via-[#f6f2ff] to-white px-5 sm:px-8 lg:px-12 xl:px-20 py-12 lg:py-20">

        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight text-neutral-900">
              Power the future of hiring with Homans.ai
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-neutral-600 font-medium">
              Help businesses scale faster with AI recruiters—
              <br className="hidden lg:block" />
              and earn as you grow.
            </p>

            <a href="/meet-schedule">
              <button className="mt-8 bg-violet-600 hover:bg-violet-700 transition text-white font-bold rounded-xl px-7 py-3">
                Apply to join the program
              </button>
            </a>

          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src="https://media.homans.ai/production/images/image/webp/1749479297125.webp"
              alt="header"
              className="w-full max-w-xl rounded-2xl object-cover"
            />
          </div>

        </div>

      </section>

      {/* WHY PARTNER */}
      <section className="w-full py-14 sm:py-16 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-20">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto">

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900">
              Why partner with Homans.ai?
            </h2>

            <p className="mt-5 text-base sm:text-lg text-neutral-600">
              We're not just another HR tool—we're building an AI workforce
              that empowers industries to scale with zero hiring friction.
            </p>

          </div>

          {/* Content */}
          <div className="mt-14 flex flex-col lg:flex-row items-center gap-12">

            {/* Left */}
            <div className="w-full lg:w-1/2">

              <h3 className="text-2xl font-bold mb-6">
                Our partners:
              </h3>

              <div className="space-y-5">

                {[
                  "Earn recurring revenue for every successful referral",
                  "Reducing time-to-hire by 80% with smarter, faster hiring solutions",
                  "Get dedicated support and co-marketing opportunities",
                  "Offer clients a game-changing solution in talent acquisition",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-gray-700"
                  >
                    <span className="text-violet-600 text-xl">✔</span>

                    <p className="text-base sm:text-lg">
                      {item}
                    </p>
                  </div>
                ))}

              </div>

              {/* Highlight */}
              <div className="mt-8 flex gap-4">

                <div className="w-1 rounded-full bg-violet-400"></div>

                <p className="text-sm sm:text-base text-gray-600 leading-7">
                  Whether you're a staffing agency, recruitment consultant,
                  tech influencer, or HR service provider—there's a way to
                  partner with us.
                </p>

              </div>

            </div>

            {/* Right */}
            <div className="w-full lg:w-1/2 flex justify-center">

              <img
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/39f9a242a29acd37bf9673ea9cac16ec5194a2b4"
                alt="Partnership"
                className="w-full max-w-xl object-contain rounded-2xl"
              />

            </div>

          </div>

          {/* Button */}
          <div className="flex justify-center mt-14">

            <a href="/meet-schedule">
              <button className="bg-violet-600 hover:bg-violet-700 transition text-white font-bold px-8 py-3 rounded-xl">
                Apply to join the program
              </button>
            </a>

          </div>

        </div>

      </section>

    </main>
  );
};

export default PartnerSection;