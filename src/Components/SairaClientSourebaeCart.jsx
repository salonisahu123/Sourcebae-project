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
    <div className="w-full flex justify-center px-4 sm:px-6 lg:px-10 py-12">
      <div className="relative w-full max-w-7xl min-h-[380px] sm:min-h-[420px] lg:min-h-[480px]">

        {/* Left Arrow */}
        <div className="absolute left-0 lg:-left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex">
          <button className="swiper-button-prev-custom bg-[#6B00B0] text-white rounded-full p-3 hover:bg-[#5a0095] transition">
            <IoIosArrowBack size={26} />
          </button>
        </div>

        {/* Right Arrow */}
        <div className="absolute right-0 lg:-right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex">
          <button className="swiper-button-next-custom bg-[#6B00B0] text-white rounded-full p-3 hover:bg-[#5a0095] transition">
            <IoIosArrowForward size={26} />
          </button>
        </div>

        <Swiper
          modules={[Navigation, EffectCoverflow, Pagination]}
          loop={true}
          grabCursor={true}
          centeredSlides={true}
          effect="coverflow"
          spaceBetween={20}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 120,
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
              spaceBetween: 15,
            },
            640: {
              slidesPerView: 2,
              navigation: false,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              navigation: {
                prevEl: ".swiper-button-prev-custom",
                nextEl: ".swiper-button-next-custom",
              },
              spaceBetween: 25,
            },
          }}
        >
          {clients.map((item) => (
            <SwiperSlide key={item.id} className="py-4 px-2">
              <div className="bg-white h-full min-h-[280px] rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 flex flex-col justify-between">

                <div>
                  <img
                    src="/quotes.svg"
                    alt="quote"
                    className="h-5 mb-5"
                  />

                  <p className="text-gray-700 text-sm sm:text-base leading-7">
                    {item.text1}
                  </p>
                </div>

                <div className="mt-8">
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