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
    <section className="flex flex-col items-center bg-white px-4 py-20">

      <div className="w-[960px] max-w-full">

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-[30px] md:text-[42px] lg:text-[52px] font-semibold text-[#111]">
            Frequently asked questions
          </h1>

          <p className="mt-3 text-neutral-600 text-sm md:text-base">
            Explore how Saira automates interviews and delivers
            data-driven candidate reports.
          </p>
        </div>

        {/* FAQ */}
        <div className="mt-10 space-y-4">
          

          {faqs.map((faq, index) => (

            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className={`cursor-pointer rounded-xl border p-5 transition-all
              ${
                openIndex === index
                  ? "border-violet-600"
                  : "border-neutral-200"
              }`}
            >

              {/* Question */}
              <div className="flex justify-between items-start gap-6">

                <h3 className="font-bold text-[16px] md:text-lg">
                  {faq.question}
                </h3>

                {openIndex === index ? (
                  <FiChevronUp size={20} />
                ) : (
                  <FiChevronDown size={20} />
                )}

              </div>

              {/* Answer */}
              {openIndex === index && (
                <p className="mt-3 text-neutral-600 text-sm md:text-base leading-6">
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