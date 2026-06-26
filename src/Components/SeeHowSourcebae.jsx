import React from "react";
import BookingUI from "./BookingUI";

const SeeHowSourcebae = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-100 to-purple-50  flex flex-col items-center justify-start py-10 px-4">

      {/* Button */}
      <button className="mb-4 px-6 py-2 bg-white shadow-2xl border border-gray-300 rounded-xl text-lg tracking-tight font-medium flex items-center gap-2">
        ⭐ Book a demo
      </button>

      {/* Heading */}
     <h1 className="text-4xl md:text-6xl font-bold text-center max-w-7xl leading-tight tracking-tight">
  See how{" "}
  <span
    className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
    Sourcebae
  </span>{" "}
  can help you hire the right person, faster
</h1>   

      {/* Subheading */}
      <p className="text-gray-600 mt-4 text-lg text-center max-w-4xl">
        Discover how Sourcebae makes hiring faster, leaner, and consistently
        right end-to-end staffing done for you.
      </p>

      {/* Card Section */}
      <BookingUI/>
    </div>
  );
};

export default SeeHowSourcebae;