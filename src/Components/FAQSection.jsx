import React, { useState } from "react";

const faqs = [
  {
    question: "Can Saira adapt to our job descriptions?",
    answer:
      "Yes. Saira's interview flow and evaluation criteria are role-specific.",
  },
  {
    question: "Is the final decision AI-made?",
    answer:
      "No. AI provides insights, but final hiring decisions are always made by your team.",
  },
  {
    question: "Can we run technical interviews too?",
    answer:
      "Yes, Saira supports technical, behavioral, and role-specific interviews.",
  },
  {
    question: "Can I book a live demo?",
    answer:
      "Yes, you can easily book a demo to see how Saira works in real-time.",
  },
  {
    question: "Do we get any free trials?",
    answer:
      "Yes, we offer trial options so you can test the platform before committing.",
  },
];

const FAQSection = () => {
  const [active, setActive] = useState(0);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden bg-white px-4 md:px-0 py-10 md:py-16">
      
      <div className="w-[960px] max-w-full">
        
        {/* HEADER */}
        <header className="text-center">
          <h1 className="text-[30px] md:text-[42px] lg:text-[52px] font-ivy-presto-headline1 font-semibold text-[#111111]">
            Frequently asked questions
          </h1>
          <p className="mt-2.5 text-[14px] md:text-base text-neutral-600">
            Explore how Saira automates interviews and delivers data-driven candidate reports.
          </p>
        </header>

        {/* FAQ LIST */}
        <div className="mt-10 space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className={`cursor-pointer rounded-[14px] p-4 md:p-6 transition-all duration-300 border ${
                active === index
                  ? "border-violet-600"
                  : "border-neutral-200"
              }`}
            >
              
              <div className="flex justify-between items-start gap-4">
                
                {/* TEXT */}
                <div className="flex-1">
                  <h3 className="text-[16px] md:text-lg font-bold text-black">
                    {item.question}
                  </h3>

                  <div
                    className={`grid transition-all duration-500 ${
                      active === index
                        ? "grid-rows-[1fr] mt-3"
                        : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[14px] md:text-base text-neutral-600">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ICON */}
                <span className="text-xl font-bold text-[#7C5CFF]">
                  {active === index ? "-" : "+"}
                </span>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;