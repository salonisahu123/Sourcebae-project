import React from "react";

const WatchDemoHero = () => {
  return (
    <section className="relative overflow-hidden px-4 pt-4 pb-[37px] md:px-[70px] md:pt-10 md:pb-[64px] lg:px-[100px] lg:pt-[44px] lg:pb-[130px] 2xl:pb-[86px]">
      
      {/* Background Images */}
      <div className="absolute inset-0 -z-10">
        
        {/* Mobile */}
        <img
          src="https://media.homans.ai/watch-demo/watch-demo-hero-mobile.png"
          alt="bg-mobile"
          className="w-full h-full object-cover md:hidden"
        />

        {/* Tablet */}
        <img
          src="https://media.homans.ai/watch-demo/watch-demo-hero-tab.png"
          alt="bg-tablet"
          className="hidden md:block lg:hidden w-full h-full object-cover"
        />

        {/* Desktop */}
        <img
          src="https://media.homans.ai/watch-demo/watch-demo-hero-desktop.png"
          alt="bg-desktop"
          className="hidden lg:block w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[1280px] flex flex-col items-center text-center">
        
        {/* Heading */}
        <h1 className="max-w-[840px] text-[34px] md:text-[56px] font-semibold leading-[42px] md:leading-[60px]">
          Watch Saira Interview Candidates End-to-End
        </h1>

        {/* Subtext */}
        <p className="mt-2.5 md:mt-3 lg:mt-4 max-w-[800px] text-[14px] md:text-[16px] leading-[22px] md:leading-[25px] text-[#45424E]">
          See how Saira runs structured screening, interviews, and scoring so your team can move faster with consistent, job-ready signals.
        </p>

        {/* Buttons */}
        <div className="mt-5 md:mt-[30px] flex flex-col md:flex-row gap-2 md:gap-2.5 w-full justify-center">
          
          <a href="/book-a-demo" className="w-full md:w-fit">
            <button className="w-full md:w-[200px] h-10 md:h-[48px] rounded-[12px] border border-[#744BFF33] bg-white text-[14px] font-bold hover:border-[#9474FF] shadow-[0_6px_10px_rgba(71,44,163,0.1)]">
              Book a demo
            </button>
          </a>

          <a
            href="https://airecruiter.homans.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-fit"
          >
            <button className="w-full md:w-[200px] h-10 md:h-[48px] rounded-[12px] bg-[#744BFF] text-white text-[14px] font-bold hover:bg-[#552EDD] shadow-[0_3px_10px_rgba(34,14,103,0.22),inset_0_-7px_10px_rgba(31,0,135,0.2)]">
              Try AI Interview
            </button>
          </a>
        </div>

        {/* Video */}
        <div className="relative mx-auto mt-[18px] md:mt-[34px] w-full max-w-[900px] aspect-video rounded-[10px] md:rounded-2xl overflow-hidden">
          
          <iframe
            className="w-full h-full rounded-[10px] md:rounded-2xl"
            src="https://www.youtube.com/embed/PbCL8de6C4k?autoplay=1&controls=1&rel=0&modestbranding=1"
            title="AI Recruiter Demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Overlay (optional click layer) */}
          <div className="absolute inset-0 z-10 cursor-pointer pointer-events-none" />
       
        </div>

      </div>
    </section>
  );
};

export default WatchDemoHero;