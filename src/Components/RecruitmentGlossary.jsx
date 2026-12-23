import React, { useState } from "react";

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const RecruitmentGlossary = () => {
  const [search, setSearch] = useState("");
  const [activeLetter, setActiveLetter] = useState("C");

  return (
    <div className="flex w-full flex-col bg-[url('/backgorund-111-1.webp')] bg-cover bg-center items-center justify-center px-4 pt-8 md:px-[30px] md:pt-[64px] lg:px-[80px]">
      
      {/* Heading */}
      <h1 className="mt-1 text-center text-[32px] font-bold text-[#120A2C] md:text-[52px] lg:text-[68px]">
        Recruitment Glossary
      </h1>

      {/* Subtitle */}
      <p className="my-2 text-center text-[16px] text-[#4D4761] md:text-[18px] md:leading-[34px]">
        Master essential terminology with our comprehensive glossary guide
      </p>

      {/* Search Bar */}
      <div className="mt-8 w-full max-w-[552px]">
        <div className="flex items-center gap-2 md:gap-4">
          <input
            type="text"
            placeholder="Search by title or keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 rounded-[12px] border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 shadow-sm outline-none md:text-base"
          />
          <button className="h-[44px] rounded-[12px] bg-[#744BFF] px-4 font-semibold text-white shadow-md hover:bg-[#5d3fd3] md:px-8">
            Search
          </button>
        </div>
      </div>

      {/* Alphabet Filter */}
      <div className="my-8 w-full overflow-x-auto">
        <div className="flex flex-wrap items-center justify-center gap-2 pb-2 lg:flex-nowrap">

          {/* All Articles */}
          <button
            onClick={() => setActiveLetter("ALL")}
            className={`rounded-[8px] px-4 py-2 text-sm font-medium border ${
              activeLetter === "ALL"
                ? "bg-[#E0F7FA] text-[#0D9488] border-[#0D9488]"
                : "bg-white text-[#4D4761] border-gray-300 hover:bg-gray-50"
            }`}
          >
            All Articles
          </button>

          {/* Alphabet Buttons */}
          {alphabets.map((letter) => (
            <button
              key={letter}
              onClick={() => setActiveLetter(letter)}
              className={`h-8 w-8 rounded-md text-sm font-medium border transition ${
                activeLetter === letter
                  ? "bg-[#E0F7FA] text-[#0D9488] border-[#0D9488]"
                  : "bg-white text-[#4D4761] border-gray-300 hover:bg-gray-50"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecruitmentGlossary;