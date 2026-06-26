import React from "react";

const Founders = () => {
  return (
    <section className="w-full py-12 md:py-16 ">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 rounded-3xl bg-blue-50">
        
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#120A2C]">
            Our founders
          </h2>

          <h3 className="mt-3 w-fit px-4 py-2 text-white rounded-4xl text-sm md:text-lg font-semibold bg-gradient-to-r from-pink-400 to-purple-600">
            Shubham Kumar & Bindu Patidar
          </h3>

          <p className="mt-4 text-gray-600 max-w-md leading-relaxed">
            Hiring should be a competitive advantage, not a bottleneck.{" "}
            <span className="font-semibold text-[#120A2C]">
              We built Sourcebae
            </span>{" "}
            to empower companies with{" "}
            <span className="font-semibold">faster</span>,{" "}
            <span className="font-semibold">smarter</span>, and{" "}
            <span className="font-semibold">bias-free recruitment</span>.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end">
          
          {/* Image */}
          <img
            src="/public/foundersImage-removebg-preview.png" // 👈 apna image path yaha daalo
            alt="Founders"
            className="w-full max-w-md md:max-w-lg rounded-2xl relative z-10"
          />

        </div>
      </div>
    </section>
  );
};

export default Founders;