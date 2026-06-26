import React from "react";

const AutomateSection = () => {
  return (
    <section className="w-full py-16 px-4 md:px-10 lg:px-20 ">
      
      <div className="flex flex-col justify-center lg:flex-row items-center gap-7 ">
        
        {/* LEFT TEXT */}
        <div
          className=" flex flex-col items-center lg:items-start justify-center
          rounded-[12px] md:rounded-[20px] p-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://media.homans.ai/watch-demo/automate-bg.png')",
          }}
        >
          <h2 className="text-white font-ivy-presto-headline1 text-center lg:text-left font-semibold text-[28px] md:text-[52px] tracking-tight leading-[32px] md:leading-[64px]">
            Automate up to 80% of <br /> your hiring workflow 
          </h2>

          <p className="text-white text-center lg:text-left mt-3 md:mt-6 text-[13px] md:text-[20px] leading-[18px] md:leading-[28px]">
            Saira sources, screens, and pre-vets candidates <br />automatically - so
            your team can focus on interviews,<br /> decisions, and onboarding great
            hires.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center items-center">
          <img
            src="https://media.homans.ai/watch-demo/automate.png"
            alt="automate"
            className="w-full max-w-[650px] object-contain"
          />
        </div>
      </div>

    </section>
  );
};

export default AutomateSection;