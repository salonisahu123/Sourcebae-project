import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SairaFAQ = () => {
  const faqs = [
    {
      question: "What does Saira do?",
      answer:
        "Saira automates technical interviews using AI and generates structured candidate reports for hiring teams.",
    },
    {
      question: "How does it conduct interviews?",
      answer:
        "Saira uses AI-driven interview flows where candidates answer technical and behavioral questions through an automated system.",
    },
    {
      question: "How is candidate performance evaluated?",
      answer:
        "Saira analyzes responses using AI models and provides detailed insights including technical skills, communication, and problem-solving ability.",
    },
    {
      question: "What does the report include?",
      answer:
        "The report includes candidate strengths, weaknesses, skill scores, and a recommendation to help recruiters make faster decisions.",
    },
    {
      question: "What if a candidate doesn’t complete the interview?",
      answer:
        "Incomplete interviews are flagged in the dashboard and you can request the candidate to reattempt or review partial responses.",
    },
    {
      question: "Can I get a demo of Saira?",
      answer:
        "Yes, you can request a demo from the website to understand how Saira works for your hiring needs.",
    },
    {
      question: "What is the pricing?",
      answer:
        "We offer custom pricing based on your requirements. You can book a meeting with our team to discuss pricing.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(6);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-5xl">

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#111]">
            Frequently asked questions
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-neutral-600 max-w-2xl mx-auto">
            Explore how Saira automates interviews and delivers
            data-driven candidate reports.
          </p>
        </div>

        {/* FAQ */}
        <div className="mt-8 sm:mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className={`cursor-pointer rounded-xl border p-4 sm:p-5 lg:p-6 transition-all duration-300 ${
                openIndex === index
                  ? "border-violet-600 shadow-sm"
                  : "border-neutral-200"
              }`}
            >
              {/* Question */}
              <div className="flex justify-between items-start gap-4">
                <h3 className="font-semibold text-base sm:text-lg lg:text-xl leading-7">
                  {faq.question}
                </h3>

                <div className="flex-shrink-0 mt-1">
                  {openIndex === index ? (
                    <FiChevronUp size={22} />
                  ) : (
                    <FiChevronDown size={22} />
                  )}
                </div>
              </div>

              {/* Answer */}
              {openIndex === index && (
                <p className="mt-4 text-sm sm:text-base leading-7 text-neutral-600">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SairaFAQ;