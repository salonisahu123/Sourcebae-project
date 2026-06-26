import React from "react";

const statsData = [
  {
    value: "24 Hrs",
    desc: "Get matched with 3 talents within 24 hours",
    img: "https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/how-sb-born/numbers-1.svg",
    border: "border-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    value: "98%",
    desc: "Client retention driven by consultant AI hiring success",
    img: "https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/how-sb-born/numbers-2.svg",
    border: "border-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    value: "85%",
    desc: "Interviews to hire ratio proves our AI gets it right",
    img: "https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/how-sb-born/numbers-3.svg",
    border: "border-green-500",
    bg: "bg-green-50",
  },
  {
    value: "4x Faster",
    desc: "Hire 4x faster with AI-driven automation workflows",
    img: "https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/how-sb-born/numbers-4.svg",
    border: "border-pink-500",
    bg: "bg-pink-50",
  },
];

const NumbersSection = () => {
  return (
    <div className="flex flex-col items-center w-full px-4 md:px-8 lg:px-24 my-10 md:my-16 lg:my-24">

      {/* Tag */}
      <div className="flex items-center border px-5 py-2 border-gray-300 rounded-xl gap-2 text-purple-700 font-medium">
        ✨ Numbers That Back Our Promises
      </div>

      {/* Heading */}
      <h2 className="text-center mt-2 text-2xl md:text-4xl lg:text-5xl font-bold text-[#120A2C]">
        Sourcebae by the numbers
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full max-w-6xl mt-8">

        {statsData.map((item, index) => (
          <div
            key={index}
            className={`p-4 md:p-6 rounded-2xl border ${item.border} ${item.bg}
            flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-4`}
          >
            {/* Icon */}
            <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
              <img src={item.img} alt={item.value} className="w-full h-full" />
            </div>

            {/* Text */}
            <div className="ml-4 md:ml-0">
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-black mb-2 whitespace-nowrap">
                {item.value}
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                {item.desc}
              </p>
            </div>
          </div>
        ))}

      </div>

      {/* Button */}
      <a href="/access-of-top-developers">
      <button className="mt-8 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
        Start your first hire with us
      </button>
      </a>
    </div>
  );
};

export default NumbersSection;