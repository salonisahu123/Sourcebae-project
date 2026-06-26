import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import Button from './Button';

const Offer = () => {

  const cardData = [
    {
      id: 1,
      title: "Hire Human Data Experts",
      description:
        "Boost your AI with Sourcebae's human data experts—trainers,\nengineers, and domain specialists enhancing accuracy, safety, and\nreal-world performance.",
      image: "./public/Train&Tune.png",
      buttonText: "Know More",
    },
    {
      id: 2,
      title: "Train & Tune AI Models",
      description:
        "Improve AI models with high-quality labeled data and expert\ntuning for better real-world results.",
      image: "./public/train&Tune2.png",
      buttonText: "Know More",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-0">
      
      {/* Heading */}
      <div className="text-center pt-16 sm:pt-20">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold">
          Solution We Offer
        </h1>
        <p className="pt-5 sm:pt-7 text-base sm:text-lg lg:text-xl -tracking-tight leading-relaxed text-gray-600">
          We combine AI automation with domain expertise to deliver flexible staffing
          <br className="hidden sm:block" />
          solutions for modern hiring teams
        </p>
      </div>

      {/* Cards */}
<div className="flex flex-col lg:flex-row gap-7 lg:gap-6 py-12 sm:py-16 lg:py-20 px-4 sm:px-10 lg:px-30  ">
  {cardData.map((item) => (
    <div
      key={item.id}
      className="w-full lg:w-1/2 bg-white border border-gray-300 rounded-2xl
                 shadow-[0_0_20px_rgba(216,75,153,0.30)]
                 p-6 sm:p-8 lg:p-10 flex flex-col hover:border-2 border-purple-800 "
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5">
        <h1 className="text-2xl sm:text-3xl font-bold font-Fontfamily">
          {item.title}
        </h1>

        <button className="flex items-center gap-2 text-base sm:text-xl font-medium text-purple-800">
          {item.buttonText}
          <IoIosArrowRoundForward className="text-2xl sm:text-3xl" />
        </button>
      </div>

      {/* Description */}
      <p className="mt-2 text-base sm:text-lg lg:text-xl leading-relaxed text-[#120A2C] whitespace-pre-line">
        {item.description}
      </p>

      {/* Image (Responsive FIXED) */}
      <div className="mt-6 flex-1 flex items-center justify-center">
        <img
          src={item.image}
          alt={item.title}
          className="max-w-full max-h-[260px] object-contain"
        />
      </div>
    </div>
  ))}
</div>

      {/* Bottom Button */}
<div className="w-full flex items-center justify-center px-4 sm:px-0 pb-12 sm:pb-16 lg:pb-20">
  <Button className="w-full sm:w-auto " >
    Book a Consulting Call
  </Button>
</div>


    </div>
  )
}

export default Offer
