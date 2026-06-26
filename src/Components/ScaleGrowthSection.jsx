import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScaleGrowthSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;

    gsap.to(image, {
      y: 120, 
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative mt-[46px] w-full px-[15px] md:px-[30px] xl:px-[60px]"
    >
      
  
      <div className="relative overflow-hidden rounded-[16px] md:rounded-[26px] h-[300px] md:h-[400px] xl:h-[450px]">
        
       
        <img
          ref={imageRef}
          src="https://media.homans.ai/production/images/image/webp/1748493704797.webp"
          alt="bg"
          className="absolute top-0 left-0 w-full h-[150%] object-cover"
        />

  
        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-[22px] px-4 text-center">
          
          <h3 className="text-[28px] md:text-[44px] xl:text-[40px] font-extrabold text-black leading-[30px] md:leading-[56px]">
            Built for Scale <br /> Designed for growth
          </h3>

          <a href="/book-a-demo">
            <button className="w-[222px] h-[40px] md:w-[156px] md:h-[50px] rounded-[8px] md:rounded-[12px] text-[14px] md:text-[16px] font-bold bg-white text-[#744BFF] hover:bg-gray-100 transition">
              Get Started
            </button>
          </a>

        </div>
      </div>
    </section>
  );
};

export default ScaleGrowthSection;