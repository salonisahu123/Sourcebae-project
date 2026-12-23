import { CheckCircle } from 'lucide-react';
import React from 'react'

const  CandidateLovesSaira = () => {


    const points = [
    "Candidates are evaluated fairly using clear, consistent criteria.",
    "Interviews feel conversational, not robotic or stressful.",
    "Skills and experience matter more than personal bias.",
    "Interview anytime, anywhere, without scheduling back and forth.",
    "Multilingual interviews make hiring accessible across regions.",
  ];

  const testimonials = [
    {
      text: "AI interviews are revolutionary! They eliminate human errors and ensure accurate assessments. This technology is a game-changer.",
      name: "KRISHNA",
      role: "REACT DEVELOPER",
    },
    {
      text: "The test was perfect! It was a unique and comfortable experience, unlike any in-person interview. I loved how intuitive it was.",
      name: "ARJUN K",
      role: "FULL STACK DEVELOPER",
    },
    {
      text: "My first AI interview felt like talking to a non-judgmental friend. No nerves, no pressure—just a genuine conversation. I'm amazed at how easy it was.",
      name: "ANUBHAV P",
      role: "AI/ML DEVELOPER",
    },
  ];

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Image */}
          <div className="w-full">
            <img
              src="/saira.webp"
              alt="Candidate during Saira AI interview"
              className="w-full h-auto rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-ivy-presto-headline tracking-tight font-semibold leading-tight text-gray-900 mb-6">
              Candidate loves Saira
            </h2>

            <ul className="space-y-4">
              {points.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-base sm:text-lg leading-relaxed tracking-tight"
                >
                  <CheckCircle className="text-green-500 mt-1 shrink-0" size={20} />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 sm:mt-16">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white h-full p-6 sm:p-7 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <img
                  className="mb-5 h-5 w-auto block"
                  src="/quotes.svg"
                  alt=""
                />
                <p className="text-gray-700 text-base leading-relaxed font-medium">
                  {item.text}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-100">
                <h4 className="font-bold text-lg text-gray-900">{item.name}</h4>
                <p className="text-xs font-semibold tracking-wide text-gray-500 mt-0.5">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


export default  CandidateLovesSaira


