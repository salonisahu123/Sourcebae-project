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
    <div className="w-full  py-16 flex justify-center">
      <div className="max-w-6xl w-full px-6">

        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div>
            <img
              src="saira.webp"
              alt="Interview"
              className="rounded-2xl shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-5xl font-ivy-presto-headline tracking-tight font-semibold mb-6">
              Candidate loves Saira
            </h2>

            <ul className="space-y-4">
              {points.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-lg tracking-tight ">
                  <CheckCircle className="text-green-500 mt-1" size={20} />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-300"
            >
              <p className="font-medium mb-6  ">
                <img className='mb-5 h-5' src="quotes.svg" alt="" />
                {item.text}</p>


              <h4 className="font-bold text-xl">{item.name}</h4>
              <p className="text-xs font-semibold text-gray-500">{item.role}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};


export default  CandidateLovesSaira


