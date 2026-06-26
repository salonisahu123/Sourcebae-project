import React from "react";

const features = [
  {
    title: "Reduce first-round load",
    desc: "Saira handles repetitive screening + first-level interviews.",
    icon: "https://media.homans.ai/watch-demo/layers.png",
  },
  {
    title: "Consistent evaluation",
    desc: "Structured scoring instead of inconsistent interviewer notes.",
    icon: "https://media.homans.ai/watch-demo/graph.png",
  },
  {
    title: "Works across roles",
    desc: "Runs interviews for almost any job description.",
    icon: "https://media.homans.ai/watch-demo/user-group.png",
  },
  {
    title: "Multi-language support",
    desc: "Interview candidates in major languages.",
    icon: "https://media.homans.ai/watch-demo/translator.png",
  },
];

const WhySwitch = () => {
  return (
    <section className="w-full px-4 md:px-8 lg:px-60 py-10 md:py-[60px]">
      
      <div className="flex flex-col-reverse lg:flex-row items-center gap-4 md:gap-10 lg:gap-16 bg-[#F9F9F9] rounded-[12px] md:rounded-[20px] px-4 md:px-[80px] py-5 md:py-[60px]">
        
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2 px-2 md:px-[63px] lg:px-0">
          
          <h2 className="text-[30px] md:text-[52px] font-semibold leading-[38px] md:leading-[60px] text-[#111111]">
            Why Teams Switched to Saira
          </h2>

          <div className="mt-[30px] flex flex-col gap-5">
            {features.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                
                {/* ICON */}
                <div className="mt-[4px]">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-[22px] h-[22px] md:w-[26px] md:h-[22px] min-w-[22px]"
                  />
                </div>

                {/* TEXT */}
                <div className="flex flex-col gap-1.5 md:gap-2">
                  <h3 className="text-[16px] md:text-[18px] font-bold text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[16px] text-[#45424E]">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="https://media.homans.ai/watch-demo/why-team-switched.png"
            alt="why-team-switched"
            className="w-full max-w-[600px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default WhySwitch;