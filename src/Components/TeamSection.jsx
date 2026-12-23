import React, { useState } from "react";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";

const images = [
    "/meet1.png",
    "/meet2.jpeg",
    "/meet3.jpeg",
    "/meet4.jpeg",
    "/meet5.jpeg",
    "/meet6.svg",
    "/meet7.svg",
];

const TeamSection = () => {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full px-4 md:px-8 lg:px-24 py-10 bg-[url('/mobile-home-hero-bg..png')] bg-cover bg-center">

      {/* Heading */}
      <h2 className="text-center text-2xl md:text-4xl font-bold text-[#120A2C]">
        Meet our team
      </h2>

      {/* Subheading */}
      <p className="text-center text-gray-600 mt-3 max-w-3xl mx-auto text-sm md:text-base">
        At the heart of Sourcebae is a team of tech enthusiasts, hiring experts,
        and AI innovators committed to making recruitment smarter and easier
        for businesses.
      </p>

      {/* Slider */}
      <div className="mt-8 flex items-center justify-center gap-4 ">

        {/* Left Button */}
        <button
          type="button"
          aria-label="Previous team photo"
          onClick={prevSlide}
          className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-full border hover:bg-gray-100"
        >
          <IoMdArrowRoundBack/>

        </button>

        {/* Image */}
        <div className="w-full max-w-3xl overflow-hidden rounded-xl">
          <img
            src={images[index]}
            alt="Team"
            className="w-full h-auto object-cover transition duration-300"
          />
        </div>

        {/* Right Button */}
        <button
          type="button"
          aria-label="Next team photo"
          onClick={nextSlide}
          className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-full border hover:bg-gray-100"
        >
         <IoMdArrowRoundForward />
        </button>
      </div>
    </div>
  );
};

export default TeamSection;