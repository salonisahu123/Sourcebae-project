import React from "react";

const ApplicationWord = () => {
  return (
    <section className="w-full bg-[#FAFAFF] flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12 sm:py-16 lg:py-20">

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-center tracking-tight mb-5 sm:mb-6">
        How Our Application Works
      </h1>

      {/* Sub text */}
      <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 text-center mb-8 sm:mb-10 lg:mb-12 max-w-3xl">
        Multi-layered screening that delivers only the best
      </p>

      {/* Image Section */}
      <div className="w-full max-w-7xl">
        <img
          src="/application-flow.png"
          alt="Application Flow"
          className="w-full h-auto object-contain"
        />
      </div>

    </section>
  );
};

export default ApplicationWord;