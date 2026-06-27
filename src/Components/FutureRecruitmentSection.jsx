import React from "react";

const stats = [
  { value: "10X", label: "Faster hiring" },
  { value: "90%", label: "Reduction in costs" },
  { value: "200%", label: "Quality in report cards" },
  { value: "30%", label: "Better candidate experience" },
];

const FutureRecruitmentSection = () => {
  return (
    <section
      className="w-full px-4 py-20 md:px-8 lg:px-16 lg:py-40 flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/future-bg.png')",
      }}
    >
      {/* overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="max-w-6xl w-full relative z-10">

        {/* Top Content */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-16 mb-16 items-center lg:items-start">

          {/* Left */}
          <div className="flex-1">
            <h2 className="text-white text-[30px] md:text-[48px] lg:text-[52px] xl:text-[60px] font-semibold leading-tight tracking-tight text-center md:text-left">
              The future of <br /> recruitment is here
            </h2>
          </div>

          {/* Right */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-white/90 text-sm md:text-lg leading-6 md:leading-7 mb-6 max-w-lg">
              Saira automates the repetitive tasks of hiring so your recruiters
              can focus on building relationships and making the right decisions.
            </p>

            <button className="w-[221px] h-[50px] border border-white rounded-lg text-white font-semibold hover:bg-white hover:text-black transition">
              See how it works
            </button>
          </div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white/90 border border-[#DCDCDC] rounded-[16px] px-4 py-6 md:px-6 md:py-8 text-center shadow-[0px_14px_40px_rgba(60,23,187,0.05)]"
            >
              <div className="text-4xl md:text-5xl font-bold text-[#111111] mb-2">
                {item.value}
              </div>
              <div className="text-sm md:text-base font-medium text-[#45424E]">
                {item.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FutureRecruitmentSection;