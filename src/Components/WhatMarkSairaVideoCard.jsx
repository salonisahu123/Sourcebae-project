import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Pagination } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import WhatMarkSairaCard from "./WhatMarkSairaCard";

const WhatMarkSairaVideoCard = () => {
  const clients = [
    {
      id: 1,
      video: "https://media.homans.ai/production/images/video/webm/1748847180693.webm",
      text1: "Three rounds of interviews",
      text2: "The only AI recruiter conducting skill, behavioral, and coding rounds.",
    },
    {
      id: 2,
      video: "https://amzn-homans-testing.s3.ap-south-1.amazonaws.com/Homans-home-vids/AI-Sourcing.webm",
      text1: "AI sourcing",
      text2: "Scout the market to identify top talent for your roles.",
    },
    {
      id: 3,
      video: "https://amzn-homans-testing.s3.ap-south-1.amazonaws.com/Homans-home-vids/Report-card.webm",
      text1: "Interview transparency & insights",
      text2: "Full audio and video recordings paired with powerful report cards.",
    },
    {
      id: 4,
      video: "https://amzn-homans-testing.s3.ap-south-1.amazonaws.com/Homans-home-vids/WhatsApp-reminder.webm",
      text1: "Candidate engagement",
      text2: "Engages candidates instantly via WhatsApp and email.",
    },
    {
      id: 5,
      video: "https://media.homans.ai/production/images/video/webm/1748847471633.webm",
      text1: "Tech and non-tech roles",
      text2: "Works seamlessly across technical and non-technical positions.",
    },
    {
      id: 6,
      video: "https://media.homans.ai/production/images/video/webm/1748847507760.webm",
      text1: "Multi-lingual",
      text2: "She speaks 5 languages and works globally 24/7.",
    },
    {
      id: 7,
      video: "https://media.homans.ai/production/images/video/webm/1748847372317.webm",
      text1: "Fraud detection & proctoring",
      text2: "Secure every interview with video, audio, and biometric verification.",
    },
  ];

  return (
    <div className="relative w-full">

      {/* Left Arrow */}
      <div className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          aria-label="Previous slide"
          className="swiper-button-prev-custom bg-[#6B00B0] hover:bg-[#570091] text-white rounded-full p-3 shadow-lg transition"
        >
          <IoIosArrowBack size={22} />
        </button>
      </div>

      {/* Right Arrow */}
      <div className="hidden sm:block absolute right-2 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          aria-label="Next slide"
          className="swiper-button-next-custom bg-[#6B00B0] hover:bg-[#570091] text-white rounded-full p-3 shadow-lg transition"
        >
          <IoIosArrowForward size={22} />
        </button>
      </div>

      <Swiper
        modules={[Navigation, EffectCoverflow, Pagination]}
        loop
        grabCursor
        centeredSlides
        effect="coverflow"
        coverflowEffect={{
          rotate: 0,
          stretch: -20,   // 🔥 cards paas aate hain
          depth: 60,      // 🔥 zyada door nahi
          slideShadows: false,
        }}
        navigation={{
          prevEl: ".swiper-button-prev-custom",
          nextEl: ".swiper-button-next-custom",
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 10 },
          640: { slidesPerView: 2, spaceBetween: 12 },
          1024: { slidesPerView: 3, spaceBetween: 15 },
        }}
        className="pt-4 pb-12"
      >
        {clients.map((item) => (
          <SwiperSlide key={item.id} className="h-auto flex justify-center pb-2">
            <WhatMarkSairaCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default WhatMarkSairaVideoCard;