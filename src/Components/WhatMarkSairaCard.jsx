import React from "react";

const WhatMarkSairaCard = ({ item }) => {
  return (
    <div className="flex flex-col bg-white h-full rounded-2xl overflow-hidden shadow-md border border-gray-100 w-full max-w-sm">
      
      {/* Video */}
      <div className="w-full aspect-video overflow-hidden bg-gray-100">
        <video
          className="w-full h-full object-cover"
          loop
          autoPlay
          muted
          playsInline
          src={item.video}
        />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h1 className="text-lg md:text-xl font-bold text-gray-900">
          {item.text1}
        </h1>
        <p className="mt-2 text-sm md:text-base text-gray-600 leading-relaxed">
          {item.text2}
        </p>
      </div>
    </div>
  );
};

export default WhatMarkSairaCard;