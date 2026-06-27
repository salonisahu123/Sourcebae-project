import React from "react";

const CTASection = () => {
  return (
    <div className="w-full flex flex-col md:flex-row">

      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 bg-gradient-to-r from-purple-800 to-purple-600 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16 text-white">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-8">
          Find the talent you need today
        </h2>

        <button className="bg-white text-purple-700 px-6 py-3 rounded-md w-fit font-medium hover:bg-gray-100 transition">
          Book a demo
        </button>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-purple-200 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-800 mb-6">
          Subscribe to Sourcebae newsletters
        </h2>

        {/* responsive input stack */}
        <div className="flex flex-col sm:flex-row w-full max-w-xl gap-3">

          <input
            type="email"
            placeholder="Enter email to subscribe"
            className="flex-1 px-4 py-3 rounded-md sm:rounded-r-none bg-white outline-none border border-gray-300"
          />

          <button className="bg-purple-700 text-white px-6 py-3 rounded-md sm:rounded-l-none hover:bg-purple-800 transition">
            Subscribe
          </button>

        </div>

      </div>

    </div>
  );
};

export default CTASection;