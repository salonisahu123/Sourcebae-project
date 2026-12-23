import React from "react";

const WhatMakesUsDifferent = () => {
  const feature = [
    {
      icon: "/staffing-1.png",
      title: "Speed to Hire",
      desc: "Get qualified candidate matches within 48 hours.",
    },
    {
      icon: "/staffing-3.png",
      title: "Vetting & Quality",
      desc: "AI + expert screening ensures only top talent reaches you",
      alt: true,
    },
    {
      icon: "/Scanner.f42f71cf.png",
      title: "Role-Specific Screening",
      desc: "Tailored assessments based on your exact job requirements.",
    },
    {
      icon: "/staffing-4.png",
      title: "Pre-vetted Talent Pool",
      desc: "Access 75,000+ ready-to-hire, job-fit professionals.",
      alt: true,
    },
    {
      icon: "/staffing-2.png",
      title: "Transparent Pricing",
      desc: "Clear, no-surprise pricing with flexible hiring models.",
    },
    {
      icon: "/staffing-6.png",
      title: "Flexible Hiring Models",
      desc: "Hire full-time, part-time, contract, or remote—your choice.",
      alt: true,
    },
    {
      icon: "/verify-blue.7ef7d5d7.png",
      title: "Quality Guarantee",
      desc: "Free replacement if the hire doesn’t meet expectations.",
    },
    {
      icon: "/person-orange.20c933a5.png",
      title: "Human + AI Expertise",
      desc: "Smart automation backed by experienced hiring specialists.",
      alt: true,
    },
  ];

  return (
    <div
      className="
        w-full
        px-4 sm:px-8 md:px-12 lg:px-24 xl:px-32 2xl:px-40
        flex flex-col items-center gap-6 sm:gap-8
        bg-[#F8F8FA]
      "
    >
      {/* Heading */}
      <h2
        className="
          font-urbanist
          text-[#120A2C]
          font-bold
          text-[26px] sm:text-[32px] md:text-[42px] lg:text-[46px]
          mt-10 sm:mt-14 lg:mt-17
          mb-4 sm:mb-5
          text-center
        "
      >
        What Makes Us Different
      </h2>

      {/* Table Container */}
      <div className="w-full bg-[#F6F7FB] rounded-[16px] relative mb-14 sm:mb-20">
        
        {/* Scroll wrapper for mobile */}
        <div className="w-full overflow-x-auto">
          <div
            className="
              w-full
              bg-white
              rounded-[16px]
              overflow-hidden
              min-w-[600px]
              md:border-b-[2px]
              relative
              z-[1]
            "
            style={{
              borderImageSource:
                "linear-gradient(90deg, rgba(154,73,254,0) 0%, rgba(154,73,254,0) 5%, rgb(154,73,254) 46.65%, rgb(255,128,148) 56.75%, rgba(154,73,254,0) 95.03%, rgba(154,73,254,0) 100.03%)",
              borderImageSlice: 1,
            }}
          >
            <table
              className="w-full min-w-[600px]"
              style={{ border: "1px solid #E1E3EC" }}
            >
              <thead className="bg-[#EEEEF5]">
                <tr>
                  <th className="text-left px-3 py-4 md:px-6 md:py-6 font-semibold text-[#120A2C] text-[13px] md:text-[18px] border border-[#E1E3EC]">
                    Feature
                  </th>
                  <th className="text-left px-3 py-4 md:px-6 md:py-6 font-semibold text-[#120A2C] text-[13px] md:text-[18px] border border-[#E1E3EC]">
                    Sourcebae Advantage
                  </th>
                </tr>
              </thead>

              <tbody>
                {feature.map((row, i) => (
                  <tr
                    key={i}
                    className={`font-inter ${
                      row.alt ? "bg-[#F8F8FA]" : ""
                    }`}
                  >
                    <td className="px-3 py-4 md:px-6 md:py-6 flex items-center border border-[#E1E3EC]">
                      <img
                        src={row.icon}
                        alt={row.title}
                        className="w-6 h-6 md:w-7 md:h-7 mr-3"
                      />
                      <span className="font-semibold text-[#120A2C] text-[13px] md:text-[16px]">
                        {row.title}
                      </span>
                    </td>
                    <td className="px-3 py-4 md:px-6 md:py-6 text-[#4D4761] font-medium text-[13px] md:text-[16px] border border-[#E1E3EC]">
                      {row.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Pink Effect */}
        <img
          src="/pink-bottom-effect.5211cc56.png"
          alt="Pink Background"
          className="
            absolute
            bottom-[-70px] sm:bottom-[-90px] 2xl:bottom-[-100px]
            left-0
            w-full
            hidden md:block
          "
        />
      </div>
    </div>
  );
};

export default WhatMakesUsDifferent;
