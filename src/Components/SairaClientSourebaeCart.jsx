import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Pagination } from "swiper/modules";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const SairaClientSourebaeCart = () => {

  const clients = [
    {
      id: 1,
      text1:
        "The test was perfect! It was a unique and comfortable experience, unlike any in-person interview. I loved how intuitive it was.",
      name: "Arjun K",
      role: "React Developer",
    },
    {
      id: 2,
      text1:
        "My first AI interview felt like talking to a non-judgmental friend. No nerves, no pressure—just a genuine conversation. I'm amazed at how easy it was.",
      name: "Anubhav P",
      role: "Frontend Developer",
    },
    {
      id: 3,
      text1:
        "AI interviews are revolutionary! They eliminate human errors and ensure accurate assessments. This technology is a game-changer.",
      name: "Krishna",
      role: "React Developer",
    },
    {
      id: 4,
      text1:
        "The test was perfect! It was a unique and comfortable experience, unlike any in-person interview. I loved how intuitive it was.",
      name: "Arjun K",
      role: "React Developer",
    },
  ];

  return (
    <div className="flex justify-center pt-12 ">
    <div className="relative w-[70%] flex items-center justify-center min-h-[440px] p-15">

      {/* Left Arrow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden lg:flex">
        <button className="swiper-button-prev-custom bg-[#6B00B0] text-white rounded-full p-3">
          <IoIosArrowBack size={28} />
        </button>
      </div>

      {/* Right Arrow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden lg:flex ">
        <button className="swiper-button-next-custom bg-[#6B00B0] text-white rounded-full p-3">
          <IoIosArrowForward size={28} />
        </button>
      </div>

      <Swiper
        modules={[Navigation, EffectCoverflow, Pagination]}
        loop={true}
        grabCursor={true}
        centeredSlides={true}
        effect="coverflow"
        spaceBetween={50}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        navigation={{
          prevEl: ".swiper-button-prev-custom",
          nextEl: ".swiper-button-next-custom",
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
            navigation: false,
          },
          500: {
            slidesPerView: 2,
            navigation: false,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >

{clients.map((item) => (
  <SwiperSlide key={item.id} className="flex justify-center">

    <div className="bg-white w-full p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">

      <div>
        <img src="/quotes.svg" alt="quote" className="h-5 mb-4" />

        <p className="text-gray-700 text-[16px] leading-relaxed">
          {item.text1}
        </p>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold text-lg">
          {item.name}
        </h4>

        <p className="text-sm text-gray-500">
          {item.role}
        </p>
      </div>

    </div>

  </SwiperSlide>
))}

      </Swiper>

    </div>
    </div>
  );
};

export default SairaClientSourebaeCart;