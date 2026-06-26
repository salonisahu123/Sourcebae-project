import React, { useState } from "react";

const frequentlyPricing = [
  {
    question: "What’s the cost of the Complete Plan?",
    answer:
      "The Complete Plan is $99 per interviewer per month, billed annually. A 14-day free trial is available with no credit card required.",
  },
  {
    question: "How does the Enterprise Plan pricing work?",
    answer: "Enterprise pricing is customized based on your company’s needs.",
  },
  {
    question: "Can I try it for free?",
    answer: "Yes, you get a 14-day free trial with no credit card required.",
  },
  {
    question: "Which plan is right for me?",
    answer: "Choose based on your hiring scale and feature requirements.",
  },
  {
    question: "Are AI interviewer credit add-ons available?",
    answer: "Yes, additional credits can be purchased anytime.",
  },
];

const FrequentlyPricing = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="mt-10 md:mt-16 xl:mt-20 px-4 md:px-8 xl:px-16 flex justify-center bg-white">
      <div className="max-w-3xl w-full">

        {/* Header */}
        <div className="text-center">
          <h2 className="text-5xl md:text-5xl  font-ivy-presto-headline1 tracking-tight font-extrabold text-neutral-900">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm md:text-base text-neutral-600 tracking-wide">
            Explore how Saira automates interviews and delivers data-driven reports.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mt-6 md:mt-10 space-y-4">
          {frequentlyPricing.map((faq, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className={`cursor-pointer rounded-xl p-4 md:p-6 border transition ${
                activeIndex === index
                  ? "border-violet-600 border-2"
                  : "border-gray-200 border-2"
              }`}
            >
              <div className="flex justify-between items-start gap-4">

                {/* Question + Answer */}
                <div className="flex-1">
                  <h3 className="text-sm md:text-lg font-bold text-black">
                    {faq.question}
                  </h3>

                  {activeIndex === index && (
                    <p className="mt-3 text-sm md:text-base text-neutral-600">
                      {faq.answer}
                    </p>
                  )}
                </div>

                {/* Icon */}
                <span className="text-3xl font-semibold text-blue-400">
                  {activeIndex === index ? "−" : "+"}
                </span>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FrequentlyPricing;