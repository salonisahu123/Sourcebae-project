import React from "react";

const WhatMarkSairaCard = ({ item }) => {
  return (
    <div className="flex flex-col  rounded-2xl overflow-hidden shadow-md w-full max-w-sm">
      
      {/* Video */}
      <div className="w-full aspect-video overflow-hidden">
        <video
          className="w-full h-full object-cover"
          loop
          autoPlay
          muted
          src={item.video}
        />
      </div>

      {/* Content */}
      <div className="px-4 py-3">
        <h1 className="text-lg md:text-xl font-bold">
          {item.text1}
        </h1>
        <p className="mt-2 text-sm md:text-base text-gray-600">
          {item.text2}
        </p>
      </div>
    </div>
  );
};

export default WhatMarkSairaCard;