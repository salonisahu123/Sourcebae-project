import React from "react";

const VideoDiv = () => {
  const text = [
    {
      id: 1,
      h1: "Discovery Call",
      p: "We get on a 30 minute call to understand your JDs, priorities & timelines.",
    },
    {
      id: 2,
      h1: "Get AI + Human Vetted Talent",
      p: "Receive a curated list of qualified candidates tailored to your requirements.",
    },
    {
      id: 3,
      h1: "Schedule Interview",
      p: "You interview the selected candidates, while we handle all operational logistics.",
    },
    {
      id: 4,
      h1: "Offer and Onboarding",
      p: "We manage everything post-selection, including contracts & HR docs.",
    },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col px-4 sm:px-8 lg:px-24 py-16 gap-24">
      
      {/* 🎥 Video Section */}
      <div className="w-full max-w-[90rem] mx-auto aspect-video relative overflow-hidden rounded-3xl">
        <video
          className="w-full h-full object-cover"
          src="/video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      {/* 📝 Steps Section */}
      <div className="w-full flex flex-wrap gap-8 sm:gap-12 justify-center">
        {text.map((e) => (
          <div
            key={e.id}
            className="w-full sm:w-[22rem] bg-white rounded-2xl p-6 sm:p-8 text-center shadow-sm hover:shadow-xl transition"
          >
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900 mb-3">
              {e.h1}
            </h1>
            <p className="text-gray-600 text-base sm:text-lg">
              {e.p}
            </p>
          </div>
        ))}
      </div>

      {/* 🖼 Image Section */}
      <div className="w-full max-w-[90rem] mx-auto rounded-3xl overflow-hidden">
        <img
          className="w-full h-auto object-contain"
          src="/whySb.png"
          alt="Why SB"
        />
      </div>

    </div>
  );
};

export default VideoDiv;
