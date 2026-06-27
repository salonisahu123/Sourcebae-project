import React from "react";

const SairaReplace = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-20">

      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">

          <h1 className="font-ivy-presto-headline1 font-semibold tracking-tight leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
            Replace first-round interviews with AI interviews
          </h1>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            Saira interviews candidates, asks smart follow-up questions, and
            delivers clear report cards, so your team spends time only on final
            decisions.
          </p>

          <button className="bg-blue-700 hover:bg-blue-800 transition text-white font-semibold px-6 sm:px-8 py-3 rounded-lg">
            Start interviews - Get Started
          </button>

          <p className="text-sm text-gray-600 mt-4">
            No credit card required · Set up in minutes
          </p>

        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 flex justify-center">

          <img
            src="/ReplaceImage.webp"
            alt="Replace AI Interview"
            className="w-full max-w-md sm:max-w-lg lg:max-w-xl h-auto object-contain"
          />

        </div>

      </div>

    </section>
  );
};

export default SairaReplace;