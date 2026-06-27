import React from "react";
import { Link } from "react-router-dom";
const glossaryData = [
  {
    title: "Buyout Clause",
    description:
      "A buyout clause in recruitment is a contractual provision that lets a new employer compensate the current employer...",
    link: "/glossary/buyout-clause",
  },
  {
    title: "Business Continuity Plan",
    description:
      "A Business Continuity Plan (BCP) for Hiring is the documented, tested playbook that keeps your talent acquisition operations running...",
    link: "/glossary/business-continuity-plan",
  },
  {
    title: "Bulk Import",
    description:
      "Bulk import (candidates) is the controlled process of adding many candidate records at once into an ATS/CRM...",
    link: "/glossary/bulk-import",
  },
  {
    title: "Bulk Email Outreach",
    description:
      "Bulk email outreach in recruitment is the planned, compliant sending of personalized email campaigns...",
    link: "/glossary/bulk-email-outreach",
  },
  {
    title: "Behavioral Interview",
    description:
      "A behavioral interview is a structured hiring technique that asks candidates to describe past situations...",
    link: "/glossary/behavioral-interview",
  },
];

const GlossaryList = () => {
  return (
    <div className="w-full px-4 md:px-[30px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-[16px] border border-gray-200 bg-[#F9F9FB] p-5">

        {glossaryData.map((item, title) => (
          <a
            key={item.title}
            href={item.link}
            className="flex flex-col
            md:flex-row gap-4 rounded-xl border border-gray-200
            bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                        
            {/* Letter Box */}
            <div className="flex items-center justify-center">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14
                items-center justify-center rounded-lg bg-green-200 text-lg sm:text-2xl font-semibold">
                {item.title.charAt(0)}
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-[16px] font-semibold text-[#120A2C] md:text-[20px]">
                {item.title}
              </h2>
              <p className="line-clamp-2 text-sm text-gray-600">
                  {item.description}
              </p>
            </div>
          </a>
        ))}

      </div>
    </div>
  );
};

export default GlossaryList;