import React from "react";

const ATS = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">

      <div className="max-w-7xl mx-auto bg-gray-50 rounded-3xl py-10 sm:py-14 lg:py-20 px-6 sm:px-8 lg:px-12 xl:px-16">

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Image Section */}
          <div className="flex-1 flex justify-center">
            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg w-full max-w-xl">
              <img
                src="/easly-connect.svg"
                alt="ATS Integration"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Text Section */}
          <div className="flex-1 text-center lg:text-left">

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-ivy-presto-headline1 font-bold text-gray-800 tracking-tight leading-tight mb-5">
              Easily connect with ATS
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed tracking-wide">
              The AI recruiter integrates seamlessly into your existing
              workflow, learning from your company's open roles and syncing
              data directly to your ATS.
            </p>

            <a
              href="/book-a-demo"
              className="inline-block mt-8 sm:mt-10"
            >
              <button
                className="
                  w-full sm:w-auto
                  bg-black
                  text-white
                  rounded-xl
                  px-8 sm:px-12
                  py-3.5
                  text-base sm:text-lg
                  font-semibold
                  border border-[#d9d7e0]
                  shadow-md
                  transition-all
                  duration-300
                  hover:shadow-lg
                  active:scale-95
                "
              >
                Book a demo
              </button>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ATS;