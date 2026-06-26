import React from "react";

const CTASection = () => {
  return (
    <div className="w-full flex flex-col md:flex-row">
      
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 bg-gradient-to-r from-purple-800 to-purple-600 flex flex-col justify-center px-10 md:px-20 py-16 text-white">
        
        <h2 className="text-3xl md:text-5xl  font-bold leading-tight mb-8 ml-40">
          Find the talent you <br /> need today
        </h2>
        <a href="">
        <button className="bg-white text-purple-700 px-6 py-3 rounded-md w-fit ml-40 font-medium hover:bg-gray-100 transition">
          Book a demo
        </button>
        </a>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-purple-200 flex flex-col justify-center px-10 md:px-20 py-16">
        
        <h2 className="text-2xl md:text-4xl font-bold text-purple-800 mb-6">
          Subscribe to Sourcebae newsletters
        </h2>

        <div className="flex w-full max-w-xl">
          <input
            type="email"
            placeholder="Enter email to subscribe"
            className="flex-1 px-4 py-3 rounded-l-md bg-gray-200 outline-none"
          />

          <button className="bg-purple-700 text-white px-6 py-3 rounded-r-md hover:bg-purple-800 transition">
            Subscribe
          </button>
        </div>

      </div>
    </div>
  );
};

export default CTASection;