import React from "react";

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
    <div className="w-full px-4 md:px-[30px] lg:px-[80px]">
      <div className="flex flex-col gap-4 rounded-[16px] border border-gray-200 bg-[#F9F9FB] p-5">

        {glossaryData.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="flex flex-col gap-3 rounded-[12px] border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md md:flex-row"
          >
            
            {/* Letter Box */}
            <div className="flex items-center justify-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-200 text-lg font-semibold md:h-[50px] md:w-[50px] md:text-[25px]">
                {item.title.charAt(0)}
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-[16px] font-semibold text-[#120A2C] md:text-[20px]">
                {item.title}
              </h2>
              <p className="mt-1 text-[14px] text-[#4D4761] md:text-[16px] md:leading-[24px]">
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