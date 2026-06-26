import React from "react";

const results = [
  {
    value: "50,000+",
    label: "AI Interviews completed",
    image: "https://media.homans.ai/watch-demo/proven-result-1.png",
  },
  {
    value: "4.6/5",
    label: "Candidate experience rating",
    image: "https://media.homans.ai/watch-demo/proven-result-2.png",
  },
  {
    value: "80%",
    label: "Cost savings",
    image: "https://media.homans.ai/watch-demo/proven-result-3.png",
  },
];

const ProvenResults = () => {
  return (
    <section className="w-full my-10 md:my-[70px] lg:my-[100px] px-4 md:px-8 lg:px-16">
      
      <div className="px-40">
      {/* HEADING */}
      <h2 className="text-center font-bold text-[26px] leading-[32px] text-[#111111]">
        Proven results with our AI Recruiter Platform
      </h2>

      {/* CARDS */}
      <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5">
        
        {results.map((item, index) => (
          <div
            key={index}
            className="flex items-center md:flex-col lg:flex-row gap-3 md:gap-0 lg:gap-5 
            p-4 md:p-[30px] rounded-[12px] md:rounded-[20px] border border-[#D8DADF]"
            style={{
              background:
                "linear-gradient(180deg, #ffffff 0%, #f6f7fa 100%)",
            }}
          >
            
            {/* IMAGE */}
            <div className="shrink-0">
              <img
                src={item.image}
                alt={item.label}
                className="w-[60px] h-[60px] md:w-[100px] md:h-[100px] object-contain"
              />
            </div>

            {/* TEXT */}
            <div className="flex flex-col">
              <h3 className="text-[42px] md:text-[45px] lg:text-[58px] font-semibold leading-[52px] md:leading-[58px] lg:leading-[72px] text-[#111111] text-left md:text-center lg:text-left">
                {item.value}
              </h3>
              <span className="text-[14px] md:text-[16px] font-semibold text-[#111111] text-left md:text-center lg:text-left">
                {item.label}
              </span>
            </div>

          </div>
        ))}

      </div>
      </div>
    </section>
  );
};

export default ProvenResults;