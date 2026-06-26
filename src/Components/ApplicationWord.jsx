import React from "react";

const ApplicationWord = () => {
  return (
    <div className="w-full min-h-screen bg-[#FAFAFF] flex flex-col items-center px-4 sm:px-8 lg:px-20 py-16">
      
      {/* Heading */}
      <h1 className="text-3xl sm:text-5xl lg:text-7xl font-semibold text-center tracking-tight mb-6">
        How Our Application Works
      </h1>

      {/* Sub text */}
      <p className="text-base sm:text-lg lg:text-xl text-gray-600 text-center mb-12">
        Multi-layered screening that delivers only the best
      </p>

      {/* Image Section */}
      <div className="w-full max-w-[90rem] ">
        <img
          className="w-full h-auto object-contain"
          src="/application-flow.png"
          alt="Application Flow"
        />
      </div>

    </div>
  );
};

export default ApplicationWord;
