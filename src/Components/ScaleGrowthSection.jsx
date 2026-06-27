

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScaleGrowthSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-10 sm:py-14 lg:py-20 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl h-[300px] sm:h-[380px] md:h-[460px] lg:h-[520px] xl:h-[600px]">

          {/* Background Image */}
          <img
            ref={imageRef}
            src="https://media.homans.ai/production/images/image/webp/1748493704797.webp"
            alt="Scale Growth"
            className="absolute -top-24 left-0 w-full h-[160%] object-cover scale-110"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/10"></div>

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">

            <h2
              className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                font-bold
                text-black
                leading-tight
              "
            >
              Built for Scale
              <br />
              Designed for Growth
            </h2>

            <a href="/book-a-demo" className="mt-8">
              <button
                className="
                  px-7
                  sm:px-8
                  py-3
                  text-sm
                  sm:text-base
                  font-semibold
                  rounded-xl
                  bg-white
                  text-[#744BFF]
                  hover:bg-gray-100
                  transition-all
                  duration-300
                  shadow-lg
                "
              >
                Get Started
              </button>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ScaleGrowthSection;