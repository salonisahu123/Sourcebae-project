import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Pagination } from "swiper/modules";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";


const ClientsSourcebaeCart = () => {
  
      const clients = [
    {
      id: 1,
      text1:
        "The Sourcebae team is highly cooperative, friendly, and always proactive. They consistently provide top-quality candidates in a timely manner, saving us valuable time.",
      text2:
        "We've successfully onboarded numerous candidates through their service. Additionally, they address any queries promptly and efficiently.",
      name: "Meghal M.",
      firstL: "M",
    },
    {
      id: 2,
      text1:
        "Sourcebae has been instrumental in helping us scale our engineering team quickly without compromising on quality.",
      text2:
        "Their talent pool and responsiveness make them a trusted hiring partner for our growth.",
      name: "Sanket N.",
      firstL: "N",
    },
    {
      id: 3,
      text1:
        "An excellent platform for finding highly skilled professionals across multiple domains.",
      text2:
        "The hiring process was smooth, transparent, and extremely efficient.",
      name: "Navin T.",
      firstL: "N",
    },
    {
      id: 4,
      text1:
        "We were able to close critical positions much faster than expected with Sourcebae.",
      text2:
        "Their team understands requirements deeply and delivers consistently.",
      name: "Mamaja M.",
      firstL: "M",
    },
    {
      id: 5,
      text1:
        "Sourcebae helped us access global talent without operational hassles.",
      text2:
        "Highly reliable service with outstanding support throughout the hiring journey.",
      name: "Chandan Kumar M.",
      firstL: "C",
    },
    {
      id: 6,
      text1:
        "The quality of candidates and turnaround time exceeded our expectations.",
      text2:
        "We highly recommend Sourcebae for fast and intelligent hiring solutions.",
      name: "Amit D",
      firstL: "A",
    },
  ];

  return (
          <div className="relative mx-auto min-h-[400px] sm:min-h-[440px] md:h-[60vh]  px-20 py-10  ">
        {/* Desktop Arrows */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 z-10 hidden lg:flex ">
          <button className="swiper-button-prev-custom bg-[#6B00B0] text-white rounded-full p-3">
            <IoIosArrowBack size={28} />
          </button>
        </div>
        <div className="absolute right-10 top-1/2 -translate-y-1/2 z-10 hidden lg:flex">
          <button className=" swiper-button-next-custom bg-[#6B00B0] text-white rounded-full p-3">
            <IoIosArrowForward size={28} />
          </button>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation, EffectCoverflow, Pagination]}
          loop
          grabCursor
          centeredSlides
          touchRatio={1.2}
          effect="coverflow"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 110,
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
          spaceBetween={5}
          breakpoints={{
            0: {
              slidesPerView: 1,
              navigation: false,
            },
            640: {
              slidesPerView: 2,
              navigation: false,
            },
            1024: {
              slidesPerView: 3,
              navigation: {
                prevEl: ".swiper-button-prev-custom",
                nextEl: ".swiper-button-next-custom",
              },
            },
          }}
          className="h-full"
        >
          {clients.map((item) => (
            <SwiperSlide key={item.id} className="p-3 sm:p-5">
              <div className="bg-[#f4f4f4] h-full flex flex-col justify-between p-5 sm:p-6 rounded-xl">
                {/* Text */}
                <div>
                  <p className="text-[#4D4761] text-[16px] sm:text-[18px] md:text-[20px] leading-relaxed mb-4">
                    “{item.text1}”
                  </p>

                  <p className="text-[#4D4761] text-[16px] sm:text-[18px] md:text-[20px] leading-relaxed mb-6">
                    {item.text2}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="h-10 w-10 flex items-center justify-center bg-black text-white rounded-full font-semibold">
                    {item.firstL}
                  </div>
                  <h4 className="font-semibold text-black text-sm sm:text-base">
                    {item.name}
                  </h4>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
  )
}

export default ClientsSourcebaeCart