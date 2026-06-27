import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Pagination } from "swiper/modules";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const ClientsSourcebaeCart = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  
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
    <div className="relative mx-auto w-full min-h-[380px] sm:min-h-[420px] md:min-h-[500px] lg:h-[60vh] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 sm:py-10">

      {/* Left Arrow */}
      <div className="absolute left-2 xl:left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex">
        <button
          ref={prevRef}
          className="bg-[#6B00B0] text-white rounded-full p-3 hover:bg-purple-700 transition"
        >
          <IoIosArrowBack size={28} />
        </button>
      </div>

      {/* Right Arrow */}
      <div className="absolute right-2 xl:right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex">
        <button
          ref={nextRef}
          className="bg-[#6B00B0] text-white rounded-full p-3 hover:bg-purple-700 transition"
        >
          <IoIosArrowForward size={28} />
        </button>
      </div>

      <Swiper
        modules={[Navigation, EffectCoverflow, Pagination]}
        loop={true}
        grabCursor={true}
        centeredSlides={true}
        touchRatio={1.2}
        effect="coverflow"
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 110,
          modifier: 1,
          slideShadows: false,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 16,
          },
          640: {
            slidesPerView: 1.3,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        }}
        className="h-full"
      >
        {clients.map((item) => (
          <SwiperSlide key={item.id} className="p-2 sm:p-4 lg:p-5">
            <div className="bg-[#f4f4f4] h-full flex flex-col justify-between rounded-xl p-5 sm:p-6 lg:p-7">

              <div>
                <p className="text-[#4D4761] text-sm sm:text-base md:text-lg lg:text-xl leading-7 mb-4">
                  “{item.text1}”
                </p>

                <p className="text-[#4D4761] text-sm sm:text-base md:text-lg lg:text-xl leading-7 mb-6">
                  {item.text2}
                </p>
              </div>

              <div className="flex items-center gap-4 mt-auto">
                <div className="h-10 w-10 sm:h-11 sm:w-11 flex items-center justify-center bg-black text-white rounded-full font-semibold">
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
  );
};

export default ClientsSourcebaeCart;