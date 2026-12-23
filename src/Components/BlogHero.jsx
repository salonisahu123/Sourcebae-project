import React from "react";

const BlogHero = () => {
  const categories = [
    ".Net","AI","AI Market Insights","All","Android","Angular",
    "Artificial Intelligence","AWS","Blockchain","C++","CSS",
    "DevOps","Django","Docker","Express.js","Flutter","Git",
    "Golang","HTML","Java","JavaScript","Kotlin","Laravel",
    "MERN","ML","Next.js","NodeJS","PHP","Python","React","SQL",
    "iOS","java","Javascript","jQuery","Kotlin","Laravel","MERN",
    "Minimal","ML","Mobile Application","Next.JS","NodeJS","Pega",
    "PHP","Python","Rubi","React","Recruitment","Regular Expression",
    "RPO","Salesforce","Skills","SQL","Staffing","SwiftUI",
  ];

  return (
    <section className="w-full py-28 px-4 flex  items-center justify-center">
      <div
        className="max-w-6xl mx-auto text-center bg-[url('https://sourcebae.com/blog/wp-content/uploads/2024/12/Sourcebae-logo-1.png')] bg-cover bg-center rounded-xl p-6"
      >
     <div className="w-full flex flex-col items-center justify-center text-center mt-20">
  {/* Heading */}
  <h1 className="text-sm sm:text-sm md:text-sm  text-gray-900 border rounded-3xl px-4 py-2">
    Sourcebae Blog & Insights
  </h1>
</div>
        {/* Subheading */}
        <p className="mt-4 text-lg sm:text-3xl md:text-5xl font-semibold  max-w-2xl tracking-tighter leading-14 mx-auto">
          Insights, ideas, and inspiration for modern recruiters & job <br /> seekers
        </p>
        

      <div className="mt-6 w-full max-w-2xl mx-auto">
  <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 shadow-sm">

    {/* Search Icon */}
    <svg
      className="w-5 h-5 text-gray-500 mr-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
      />
    </svg>

    {/* Input */}
    <input
      type="text"
      placeholder="Technology, Artificial Intelligence"
      className="flex-1 min-w-0 bg-transparent outline-none text-sm sm:text-base"
    />

    {/* Button */}
    <button className="ml-3 shrink-0 bg-gray-200 text-gray-900 px-5 py-2 rounded-full hover:bg-gray-400 transition">
      Search
    </button>

  </div>
</div>
        {/* Categories */}
        <div className="mt-10 text-center">
          <div className="flex flex-wrap gap-3  justify-center sm:justify-center">
            {categories.map((cat, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm  border border-gray-500 py-2 px-4 bg-white/80 backdrop-blur rounded-full hover:bg-blue-100 cursor-pointer transition"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default BlogHero;