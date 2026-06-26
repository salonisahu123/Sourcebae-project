import React, { useState } from "react";

const steps = [
  {
    title: "Share your role requirements",
    desc: "Paste your JD and highlight the must-haves like skills, experience, and deal breakers.",
    icon: "https://media.homans.ai/watch-demo/step1.svg",
    image: "https://media.homans.ai/watch-demo/how-it-work-step-1.png",
  },
  {
    title: "Choose your interview format",
    desc: "Pick the rounds you want based on the role Skill-based round, Behavioral round, Coding round.",
    icon: "https://media.homans.ai/watch-demo/step-2.svg",
    image: "https://media.homans.ai/watch-demo/how-it-work-step-2.png",
  },
  {
    title: "Automatic Whatsapp and Email Reminders",
    desc: "Saira sends emails and WhatsApp reminders before interviews, so candidates actually show up.",
    icon: "https://media.homans.ai/watch-demo/step3.svg",
    image: "https://media.homans.ai/watch-demo/how-it-work-step-3.png",
  },
  {
    title: "Saira screens and interviews candidates",
    desc: "She runs up to 3 structured rounds with smart follow-ups, consistently every time.",
    icon: "https://media.homans.ai/watch-demo/step4.svg",
    image: "https://media.homans.ai/watch-demo/how-it-work-step-4.png",
  },
  {
    title: "Built-in cheating detection",
    desc: "Our video interview platform flags tab switching, suspicious movements, multiple faces or voices, eye gaze anomalies, and unusual background activity.",
    icon: "https://media.homans.ai/watch-demo/step5.svg",
    image: "https://media.homans.ai/watch-demo/how-it-work-step-5.png",
  },
  {
    title: "Get scorecards and a shortlist ready",
    desc: "You receive evidence-backed scorecards with strengths, risks, and a fit score, plus a ranked shortlist ready for final interviews.",
    icon: "https://media.homans.ai/watch-demo/step6.svg",
    image: "https://media.homans.ai/watch-demo/how-it-work-step-6.png",
  },
];

const HowItWorks = () => {
  const [active, setActive] = useState(4); // default open step

  return (
    <section className="mx-auto max-w-[1280px] px-4 md:px-[30px] lg:px-0">
      
      {/* Heading */}
      <h2 className="text-center font-semibold text-[30px] md:text-[52px] leading-[38px] md:leading-[60px] text-[#111111]">
        How It Works
      </h2>

      <p className="mx-auto mt-4 md:mt-[21px] max-w-[800px] text-center text-[14px] md:text-[16px] text-[#45424E] leading-[21px] md:leading-[26px]">
        Tell us the role, pick the interview style, and let Saira deliver a shortlist you can trust.
      </p>

      <div className="flex flex-col items-center lg:flex-row lg:items-start lg:gap-[60px] mt-6">
        
        {/* LEFT IMAGE */}
        <div className="relative w-full lg:w-1/2 flex justify-center">
          <div className="aspect-square w-full max-w-[600px] overflow-hidden rounded-[24px]">
            <img
              src={steps[active].image}
              alt="step"
              className="w-full h-full object-contain transition-all duration-500 ease-in-out"
            />
          </div>
        </div>

        {/* RIGHT STEPS */}
        <div className="w-full lg:w-1/2 lg:pt-[20px]">
          {steps.map((step, index) => (
            <div key={index} className="group cursor-pointer">
              
              {/* STEP HEADER */}
              <div
                onClick={() => setActive(index)}
                className="py-3 md:py-[24px]"
              >
                <div className="flex gap-2.5 items-center">
                  <img
                    src={step.icon}
                    alt="icon"
                    className="w-[22px] h-[22px] md:w-[24px] md:h-[24px]"
                  />
                  <span className="text-[16px] md:text-[20px] font-semibold text-[#111111]">
                    {step.title}
                  </span>
                </div>

                {/* ACCORDION */}
                <div
                  className={`grid transition-all duration-500 ${
                    active === index
                      ? "grid-rows-[1fr] mt-2"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="ml-10 md:ml-12 text-[14px] md:text-[16px] text-[#45424E]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>

            
              <div className="relative h-[1.5px] bg-[#E8E8E8] overflow-hidden">
                <div
                    className={`absolute left-0 top-0 h-full bg-[#7C5CFF] transition-all duration-900 ease-in-out ${
                    active === index ? "w-[100%]" : "w-0"
                    }`}
                />
                </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;